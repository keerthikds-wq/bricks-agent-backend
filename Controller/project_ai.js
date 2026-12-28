const AiArtifact     = require("../Model/AiArtifact");
const { withWindows } = require("../Utils/planWindows");   // a plan saved before the window rule changed gets today's windows
const Project        = require("../Model/Project");
const ProjectUpdate  = require("../Model/ProjectUpdate");
const Milestone      = require("../Model/Milestone");
const ProjectPayment = require("../Model/ProjectPayment");
const DailyLog       = require("../Model/DailyLog");
const BOQ            = require("../Model/BOQ");
const User           = require("../Model/User");

const { callerId }      = require("../Middleware/projectAccess");
const { notifyProject } = require("../Utils/projectNotify");
const ai = require("../Utils/aiGuard");

const ok   = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message)    => res.status(s).json({ success: false, message });

/**
 * Project AI suite — the seven features ported from Bricks_agent_v2's ai.py.
 *
 * Two deliberate changes from v2:
 *   1. Every call goes through Utils/aiGuard (cache + per-user daily cap).
 *      v2 hit a paid API on every request with neither.
 *   2. Provider is Utils/aiProvider (RapidRouter, Groq backup) rather than
 *      the Emergent proxy, removing both the
 *      markup and the platform lock-in. Plans are drawn to scale by
 *      Utils/planDrawing rather than painted by an image model.
 */

async function planOf(userId) {
    const u = await User.findById(userId).select("role plan").lean();
    if (!u) return "free";
    return u.role === "builder" ? (u.plan || "trial") : "free";
}

/** Respond consistently to the two aiGuard failure shapes. */
function guardFailure(res, out) {
    if (out.limitReached) {
        return res.status(429).json({
            success: false, limit_reached: true,
            message: out.message, usage: out.usage,
        });
    }
    return res.status(502).json({
        success: false, parse_failed: true,
        message: "The AI returned an unexpected format. Please try again.",
        raw: out.text?.slice(0, 500),
    });
}

async function saveArtifact(fields) {
    try { return await AiArtifact.create(fields); }
    catch (e) { console.error("saveArtifact (non-fatal):", e.message); return null; }
}

/* ───────────────────────────── Quotation ────────────────────────────── */

// POST /api/projects/:pid/ai/quotation   (builder only)
exports.quotation = async (req, res) => {
    // Was: a model writing a line-item quote from a sentence of scope. Now laid
    // out from the site's estimate (the adopted tier, else a fresh standard
    // one) — the builder's own rates, the floor plan's quantities — grouped the
    // way an owner reads a quote, the builder's margin spread across the lines
    // (as builders quote), GST on top, and paid in the same stages as the
    // owner payment plan. No model, no AI allowance.
    try {
        const project = req.project;
        const { estimateForRequest } = require("./builder_book");
        const baseline = await AiArtifact.findOne({ project_id: project._id, kind: "cost_estimate", is_delete: 0, "input.baseline": true })
            .sort({ createdAt: -1 }).lean();
        let est, estimateId, tierName;
        if (baseline) {
            est = baseline.result; estimateId = baseline._id; tierName = baseline.input.baseline_tier;
        } else {
            const out = await estimateForRequest(req);
            est = out.est; estimateId = out.id; tierName = ["economy", "standard", "premium"].includes(req.body.tier) ? req.body.tier : "standard";
        }
        const t = est.tiers[tierName];
        const gstPct = req.body.gst_pct != null ? Math.max(0, Math.min(28, Number(req.body.gst_pct) || 0)) : 18;

        // owner-facing groups; margin and contingency spread in proportion
        const groups = new Map();
        for (const l of t.lines) {
            const key = l.category;
            groups.set(key, (groups.get(key) || 0) + l.amount);
        }
        groups.set("Labour — masonry, concrete, plaster, tiling, painting", t.labour.amount);
        groups.set("Equipment, scaffolding and tools", t.equipment_cost_inr);
        const base = [...groups.values()].reduce((a, v) => a + v, 0);
        const uplift = (t.builder_margin_inr + t.contingency_inr) / base;
        const sqft = est.basis.built_up_sqft;
        const line_items = [...groups.entries()].map(([description, amount]) => {
            const amt = Math.round(amount * (1 + uplift));
            return { description, qty: `${sqft.toLocaleString("en-IN")} sq ft`, rate_inr: Math.round(amt / sqft), amount_inr: amt };
        });
        // rounding lands on the largest line, so the lines add up to the total exactly
        const subtotal_inr = t.total_cost_inr;
        const drift = subtotal_inr - line_items.reduce((a, l) => a + l.amount_inr, 0);
        line_items.sort((a, b) => b.amount_inr - a.amount_inr)[0].amount_inr += drift;
        const tax_inr = Math.round(subtotal_inr * gstPct / 100);
        const { TEMPLATE } = require("./billing");
        const quote = {
            summary: `${tierName[0].toUpperCase()}${tierName.slice(1)} specification for ${project.name}: ${sqft.toLocaleString("en-IN")} sq ft built-up over ${est.basis.floors} floor${est.basis.floors > 1 ? "s" : ""}` +
                (req.body.scope ? ` — ${String(req.body.scope).slice(0, 300)}` : "") + ".",
            tier: tierName,
            line_items,
            subtotal_inr,
            gst_pct: gstPct,
            tax_inr,
            total_inr: subtotal_inr + tax_inr,
            cost_per_sqft_inr: Math.round((subtotal_inr + tax_inr) / sqft),
            validity_days: 30,
            payment_schedule: TEMPLATE.map((s) => ({ stage: s.stage_name, percent: s.percent, amount_inr: Math.round((subtotal_inr + tax_inr) * s.percent / 100) })),
            terms: [
                `Rates hold for 30 days from the date of this quotation.`,
                `Payment in stages as scheduled; each stage is due when that stage of work is complete.`,
                `Changes to the agreed scope or specification are quoted and approved in writing before the work.`,
                `GST at ${gstPct}% is shown separately.`,
            ],
            basis: { estimate_id: String(estimateId), from: est.basis.from },
        };
        const artifact = await saveArtifact({
            project_id: project._id, user_id: callerId(req), kind: "quotation",
            input: { estimate_id: estimateId, tier: tierName, gst_pct: gstPct, scope: req.body.scope || "" }, result: quote,
        });
        return ok(res, { id: artifact?._id, quotation: quote, usage: null });
    } catch (err) {
        if (err.status) return fail(res, err.status, err.message);
        console.error("quotation error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

// POST /api/projects/:pid/ai/quotation/accept   { id }
// The owner agreed: the quote's total becomes the contract value, and — when
// the site has no payment plan yet — the stages are laid out from it, through
// the payment plan's own rules (Controller/billing setPlan).
exports.acceptQuotation = async (req, res) => {
    try {
        const q = { project_id: req.project._id, kind: "quotation", is_delete: 0 };
        if (req.body && req.body.id) {
            if (!mongoose.isValidObjectId(req.body.id)) return fail(res, 400, "Unknown quotation");
            q._id = req.body.id;
        }
        const art = await AiArtifact.findOne(q).sort({ createdAt: -1 });
        if (!art || !art.result || !art.result.total_inr) return fail(res, 404, "Make a quotation first.");
        const ProjectPayment = require("../Model/ProjectPayment");
        const hasPlan = await ProjectPayment.exists({ project_id: req.project._id, is_delete: 0, status: { $ne: "cancelled" } });
        const billing = require("./billing");
        let plan = null;
        if (!hasPlan) {
            const items = billing.templateFor(await require("../Utils/stageStore").ensureStages(req.project));
            plan = await new Promise((resolve) => {
                const fake = { statusCode: 200, status(c) { this.statusCode = c; return this; }, json(b) { resolve({ code: this.statusCode, body: b }); } };
                billing.setPlan({ ...req, project: req.project, body: { contract_value: art.result.total_inr, items } }, fake);
            });
            if (plan.code >= 400) return fail(res, plan.code, plan.body.message || "Could not lay out the payment plan");
        } else {
            await Project.updateOne({ _id: req.project._id }, { $set: { budget: art.result.total_inr } });
        }
        art.input = { ...(art.input || {}), accepted: true, accepted_at: new Date() };
        art.markModified("input");
        await art.save();
        return ok(res, { contract_inr: art.result.total_inr, plan_created: !hasPlan, plan: plan ? plan.body.data : null });
    } catch (err) {
        console.error("accept quotation error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────── Site analysis ────────────────────────────── */

// POST /api/projects/:pid/ai/site-analysis
exports.siteAnalysis = async (req, res) => {
    try {
        const userId  = callerId(req);
        const project = req.project;
        const visited = req.body.visited === true;

        const photoCount = await ProjectUpdate.countDocuments({
            project_id: project._id, is_delete: 0, images: { $exists: true, $ne: [] },
        });

        const system =
            "You are a senior civil site engineer. Return ONLY JSON: " +
            '{"summary":{"orientation":string,"road_position":string,"plot_size":string},' +
            '"insights":{"suggested_entrance":string,"building_orientation":string,"sunlight":string,' +
            '"ventilation":string,"drainage":string,"accessibility":string},' +
            '"recommendations":[string],"is_preliminary":boolean}';

        const prompt =
            `Project: ${project.name} at ${project.address || "unknown location"}. ` +
            `Plot: ${project.area_sqft || "unknown"} sqft, ${project.floors || 1} floor(s). ` +
            `The builder was ${visited ? "on site" : "NOT on site — this is a preliminary desk analysis"}. ` +
            `Notes: ${req.body.notes || "none"}.\n` +
            `Produce 5-10 practical recommendations covering drainage, entrance placement, ` +
            `tree preservation, debris, plinth height, material storage and vehicle access. ` +
            `Set is_preliminary to ${!visited}. Return only JSON.`;

        const out = await ai.run({
            userId,
            plan: await planOf(userId),
            cacheSeed: `site_analysis|${project._id}|${visited}|${req.body.notes || ""}`,
            system, prompt,
            structured: true,
            maxTokens: 2000,
            cache: false,
        });

        if (!out.ok) return guardFailure(res, out);

        const artifact = await saveArtifact({
            project_id: project._id, user_id: userId, kind: "site_analysis",
            input: { visited, photo_count: photoCount }, result: out.data,
            is_preliminary: !visited,
        });

        return ok(res, {
            id: artifact?._id, analysis: out.data,
            is_preliminary: !visited, photo_count: photoCount, usage: out.usage,
        });
    } catch (err) {
        console.error("siteAnalysis error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

/* ────────────────────────── Site inspection ─────────────────────────── */

// POST /api/projects/:pid/ai/inspection
exports.inspection = async (req, res) => {
    try {
        const userId  = callerId(req);
        const project = req.project;

        // The site's own record: the last week of daily logs and the IS site
        // checks of the last month (what failed, and whether it was critical).
        // The model reads these and words them; the risk score is counted from
        // them, not guessed; any sentence quoting a figure the record doesn't
        // contain is dropped (Utils/grounded).
        const SiteCheck = require("../Model/SiteCheck");
        const since = new Date(Date.now() - 30 * 864e5);
        const [logs, checks] = await Promise.all([
            DailyLog.find({ project_id: project._id, is_delete: 0 }).sort({ log_date: -1 }).limit(7).lean(),
            SiteCheck.find({ project_id: project._id, is_delete: { $ne: 1 }, updatedAt: { $gte: since } }).sort({ updatedAt: -1 }).limit(12).lean(),
        ]);

        if (!logs.length && !checks.length) {
            return fail(res, 400, "Post at least one daily log or site check before running a site review.");
        }

        const failed = [];
        for (const c of checks) for (const it of c.items || []) if (it.result === "fail") failed.push({ check: c.title, item: it.label, critical: !!it.critical, note: it.note || "", stage: c.stage || "" });
        const logIssues = logs.filter((l) => l.issues && String(l.issues).trim());
        const logSummary = logs.map((l) =>
            `- ${new Date(l.log_date).toISOString().slice(0, 10)}: ${l.total_workers} workers, ` +
            `weather ${l.weather}. Work: ${l.work_done || "not recorded"}. ` +
            `Issues: ${l.issues || "none"}.`
        ).join("\n");
        const checkSummary = failed.length
            ? failed.map((f) => `- FAILED${f.critical ? " (critical)" : ""}: ${f.item} — ${f.check}${f.stage ? `, ${f.stage}` : ""}${f.note ? `. Note: ${f.note}` : ""}`).join("\n")
            : checks.length ? "- All recorded site checks passed." : "- No site checks recorded this month.";

        // counted, not guessed: a critical failed check weighs most, then any failed check, then reported issues
        const criticalFails = failed.filter((f) => f.critical).length;
        const risk_score = Math.min(100, 10 + criticalFails * 25 + (failed.length - criticalFails) * 8 + logIssues.length * 6 + (logs.length ? 0 : 10));

        const facts =
            `Site: "${project.name}", ${project.area_sqft || "?"} sq ft, ${project.progress || 0}% complete.\n` +
            `Daily logs (last ${logs.length}):\n${logSummary || "- none"}\n` +
            `Site checks (last 30 days):\n${checkSummary}`;
        const system =
            "You are a construction quality-and-safety inspector reviewing this site's own record. " +
            "Use ONLY the facts given; never add, change or estimate a number. Return ONLY JSON: " +
            '{"summary":string,"safety_issues":[string],"quality_issues":[string],' +
            '"missing_work":[string],"suggestions":[string]}';
        const prompt = `Focus: ${req.body.focus || "general"}.\n${facts}\n` +
            "Name the safety and quality risks the record shows (failed checks first), what work looks missing, and practical next steps. Return only JSON.";

        const out = await ai.run({
            userId,
            plan: await planOf(userId),
            cacheSeed: `inspection|${project._id}|${logs[0]?._id}|${checks[0]?._id}`,
            system, prompt,
            structured: true,
            maxTokens: 2000,
            cache: false,
        });

        if (!out.ok) return guardFailure(res, out);

        const { keepGrounded, keepGroundedList } = require("../Utils/grounded");
        const d = out.data || {};
        const result = {
            summary: keepGrounded(d.summary || "", facts).text,
            safety_issues: keepGroundedList(d.safety_issues, facts),
            quality_issues: keepGroundedList(d.quality_issues, facts),
            missing_work: keepGroundedList(d.missing_work, facts),
            suggestions: keepGroundedList(d.suggestions, facts),
            risk_score,
            // what the score is made of, so it can be explained and trusted
            basis: { failed_checks: failed.length, critical_failed: criticalFails, logs_with_issues: logIssues.length, logs_reviewed: logs.length, checks_reviewed: checks.length },
            failed_checks: failed.slice(0, 10),
        };

        const artifact = await saveArtifact({
            project_id: project._id, user_id: userId, kind: "inspection",
            input: { focus: req.body.focus || "general", logs_reviewed: logs.length, checks_reviewed: checks.length },
            result,
        });

        await notifyProject(project._id, {
            title: "Site review ready",
            body:  String(result.summary || "Site review finished").slice(0, 120),
            kind:  "ai",
            route: `/project/${project._id}`,
            excludeUserId: userId,
        });

        return ok(res, { id: artifact?._id, inspection: result, logs_reviewed: logs.length, usage: out.usage });
    } catch (err) {
        console.error("inspection error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

/* ────────────────────────── Progress report ─────────────────────────── */

// POST /api/projects/:pid/ai/report
exports.progressReport = async (req, res) => {
    try {
        const userId  = callerId(req);
        const project = req.project;

        // FOR THE OWNER: the stages, what happened on site, and the owner's own
        // payment stages — never the builder's costs, rates or margins. Every
        // line comes from the site's record (the timeline, Controller/memory);
        // the model writes it up, and a line quoting a figure the record doesn't
        // contain is dropped (Utils/grounded).
        const { timelineFor } = require("./memory");
        const [updates, milestones, payments, timeline] = await Promise.all([
            ProjectUpdate.find({ project_id: project._id, is_delete: 0 }).sort({ createdAt: -1 }).limit(15).lean(),
            Milestone.find({ project_id: project._id, is_delete: 0 }).lean(),
            ProjectPayment.find({ project_id: project._id, is_delete: 0, status: { $ne: "cancelled" } }).sort({ sort: 1, createdAt: 1 }).lean(),
            timelineFor(project._id, 60),
        ]);
        const day = (d) => new Date(d).toISOString().slice(0, 10);
        const rs = (v) => `₹${Math.round(Number(v) || 0).toLocaleString("en-IN")}`;
        const phases = (project.phases || []).map((p) => `${p.name}: ${p.status === "completed" ? `done${p.completed_at ? ` ${day(p.completed_at)}` : ""}` : p.status === "in_progress" ? "under way" : "to come"}`);
        const paid = payments.filter((p) => p.status === "paid"), due = payments.filter((p) => p.status === "pending"), next = payments.filter((p) => p.status === "scheduled").slice(0, 2);
        const fortnight = Date.now() - 14 * 864e5;
        // what happened on site lately — not the builder's bills or wages
        const happened = timeline
            .filter((e) => new Date(e.at).getTime() >= fortnight && ["site", "update", "milestone", "approval"].includes(e.kind))
            .slice(0, 20)
            .map((e) => `- ${day(e.at)}: ${e.title}${e.detail ? ` (${e.detail})` : ""}`);

        const context =
            `Project: ${project.name} at ${project.address || "site"}\n` +
            `Overall progress: ${project.progress || 0}%\n` +
            `Stages:\n${phases.map((p) => `- ${p}`).join("\n") || "- none recorded"}\n` +
            `Milestones done: ${milestones.filter((m) => m.completed).map((m) => m.title).join(", ") || "none"}\n` +
            `Milestones to come: ${milestones.filter((m) => !m.completed).map((m) => m.title).join(", ") || "none"}\n` +
            `Your payments: ${paid.length ? paid.map((p) => `${p.stage_name || p.purpose} ${rs(p.amount)} paid`).join("; ") : "none paid yet"}\n` +
            `Due now: ${due.length ? due.map((p) => `${p.stage_name || p.purpose} ${rs(p.amount)}`).join("; ") : "nothing"}\n` +
            `Next stages to pay: ${next.length ? next.map((p) => `${p.stage_name || p.purpose} ${rs(p.amount)}`).join("; ") : "none scheduled"}\n` +
            `On site in the last two weeks:\n${happened.join("\n") || "- nothing recorded"}\n` +
            `Recent updates:\n` + updates.slice(0, 8).map((u) => `- ${day(u.createdAt)}: ${u.title} (${u.category})`).join("\n");

        const system =
            "You are a construction project manager writing a progress report FOR THE HOMEOWNER. " +
            "Write clear markdown with these sections: Executive Summary, Work Completed, " +
            "Upcoming Work, Payments, Issues & Delays, Next Steps. " +
            "Plain language, no jargon, under 500 words. Use ONLY the facts given: never add, change or estimate a number, " +
            "and quote amounts and dates exactly as given.";

        const out = await ai.run({
            userId,
            plan: await planOf(userId),
            cacheSeed: `report|${project._id}|${updates[0]?._id || ""}|${project.progress}|${timeline[0]?.ref?.id || ""}`,
            system,
            prompt: `Write the progress report from this data:\n\n${context}`,
            structured: false,
            maxTokens: 1800,
            cache: false,
        });

        if (!out.ok) return guardFailure(res, out);

        const { keepGrounded } = require("../Utils/grounded");
        const grounded = keepGrounded(out.text, context, "line");
        const artifact = await saveArtifact({
            project_id: project._id, user_id: userId, kind: "report",
            input: { progress: project.progress, lines_dropped: grounded.dropped }, text: grounded.text,
        });

        await notifyProject(project._id, {
            title: "Progress report ready",
            body:  `A new report for ${project.name}`,
            kind:  "ai",
            route: `/project/${project._id}?tab=documents`,
            excludeUserId: userId,
        });

        return ok(res, { id: artifact?._id, content: grounded.text, project_name: project.name, usage: out.usage });
    } catch (err) {
        console.error("progressReport error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};


/* ───────────────────────── Plans drawn to scale ─────────────────────── */

/**
 * Site and floor plans are DRAWN (Utils/planDrawing), not painted by an image
 * model. The image model garbled dimension labels and its rooms never added up
 * to the plot — and it needed a separate Gemini key that was never set, so the
 * buttons simply failed. Now the site plan is pure geometry (no AI at all) and
 * for the floor plan the AI picks which rooms go where while the drawing makes
 * every number exact.
 *
 * The SVG is kept on the artifact (the app draws it crisply at any zoom) and a
 * PNG copy goes to Cloudinary for older app builds and for sharing.
 */
const plans = require("../Utils/planDrawing");
const building = require("../Utils/planBuilding");
const { planInWorker } = require("../Utils/planWorker");
const { readUses } = require("../Utils/planMixed");
const plan3d = require("../Utils/plan3d");
const { planToWadi } = require("../Utils/planToWadi");
const { wallQuantities } = require("../Utils/wallQuantities");
const { dollhouse } = require("../Utils/dollhouse");
const planRender = require("../Utils/planRender");
const planIso = require("../Utils/planIso");
const mongoose = require("mongoose");
const { planHome } = require("../Utils/planHome");

async function _uploadSvgAsPng(svg, folder) {
    try {
        const { cloudinary } = require("../config");
        const uploaded = await cloudinary.uploader.upload(
            `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`,
            { folder, resource_type: "image", format: "png" }
        );
        return { url: uploaded.secure_url, public_id: uploaded.public_id };
    } catch (e) {
        // The drawing itself is saved either way; only the PNG copy is missing.
        console.error("plan PNG upload (non-fatal):", e.message || e);
        return { url: null, public_id: null };
    }
}

const sane = (v) => (Number.isFinite(Number(v)) && Number(v) >= 10 && Number(v) <= 500 ? Number(v) : null);

const typed = (v) => v != null && String(v).trim() !== "";
const say = (status, message, code) => Object.assign(new Error(message), { status, code });

/**
 * Plot frontage (width, along the road) and depth: this request's, else the last
 * site plan's. There is no third choice. A plan on a plot nobody gave is a wrong
 * plan that looks right, so without a size we ask for one.
 */
async function plotOf(body, project) {
    const width = sane(body.plot_width), depth = sane(body.plot_length);
    if (width && depth) return { width, depth, from: "request" };
    if (typed(body.plot_width) || typed(body.plot_length)) throw say(400, "Give both plot sizes in feet: the width along the road and the depth, each from 10 to 500.", "PLOT_SIZE");
    const last = await lastSite(project);
    if (last) return { width: last.width, depth: last.depth, from: "site_plan" };
    throw say(400, "Your plot size is needed first. Open Site plan, enter the plot length and width, then draw again.", "PLOT_NEEDED");
}

/** The plot as last drawn for this home: { id, width, depth, facing, setbacks }, setbacks only where the builder gave them. */
async function lastSite(project) {
    const a = await AiArtifact.findOne({ ...planHome(project), kind: "site_plan", is_delete: 0 })
        .sort({ createdAt: -1 }).select("input result.setbacks_ft").lean();
    const width = sane(a?.input?.plot_width), depth = sane(a?.input?.plot_length);
    if (!width || !depth) return null;
    const s = a.result?.setbacks_ft;
    return { id: String(a._id), width, depth, facing: a.input.facing || "", setbacks: s && !s.assumed && s.front != null ? s : null };
}

// GET /api/projects/:pid/ai/plot
// What the floor plan form starts from: the plot of the last site plan, or nothing. The
// area saved on the site is only a hint (it says how big, never how wide).
exports.plot = async (req, res) => {
    try {
        const s = await lastSite(req.project);
        return ok(res, {
            plot: s ? { width_ft: s.width, depth_ft: s.depth } : null,
            facing: s ? s.facing : "",
            setbacks: s && s.setbacks ? { front: s.setbacks.front, rear: s.setbacks.rear, side: s.setbacks.side, left: s.setbacks.left ?? s.setbacks.side, right: s.setbacks.right ?? s.setbacks.side } : null,
            area_sqft: Number(req.project.area_sqft) || 0,
            floors: Number(req.project.floors) || 1,
        });
    } catch (err) {
        console.error("plot error:", err);
        return fail(res, 500, "Server error");
    }
};

/**
 * The house on part of the buildable area: `area` sq ft on each floor. It keeps its
 * full frontage and gives up depth, until it would be a corridor; then both.
 */
function smaller(fp, area) {
    if (!(area > 0) || area >= fp.width * fp.depth) return fp;
    let w = fp.width, d = area / w;
    if (d < w * 0.8) { w = Math.sqrt(area / 0.8); d = area / w; }
    const half = (v) => Math.round(v * 2) / 2;
    w = Math.max(10, Math.min(fp.width, half(w)));
    return { ...fp, width: w, depth: Math.max(10, Math.min(fp.depth, half(area / w))) };
}
const LEAST = 250;   // sq ft on a floor: a room, a kitchen and a bath

/** The setbacks to build within: this request's, else the last site plan's (when it was given them). */
async function setbacksOf(body, project) {
    const keys = ["front_setback", "rear_setback", "side_setback", "left_setback", "right_setback"];
    if (keys.some((k) => body[k] != null && body[k] !== "")) return body;
    const last = await AiArtifact.findOne({ ...planHome(project), kind: "site_plan", is_delete: 0 }).sort({ createdAt: -1 }).select("result.setbacks_ft").lean().catch(() => null);
    const s = last && last.result && last.result.setbacks_ft;
    if (!s || s.assumed || s.front == null) return body;
    return { ...body, front_setback: s.front, rear_setback: s.rear, side_setback: s.side, ...(s.left != null ? { left_setback: s.left } : {}), ...(s.right != null ? { right_setback: s.right } : {}) };
}

/** Draw the site plan and keep it: { artifact, img, drawn, notes }. */
async function makeSitePlan({ project, userId, width, depth, facing, body }) {
        const drawn = plans.sitePlanSvg({
            plotWidth: width, plotDepth: depth, facing,
            road: `${facing} side`,
            title: `Site plan · ${project.name}`,
            place: project.address || "",
            setbacks: body,
        });
        const b = drawn.summary.buildable, sb = drawn.summary.setbacks_ft;
        const notes =
            `Plot ${plans.ftIn(width)} × ${plans.ftIn(depth)}, ${facing}-facing. ` +
            `Leaving ${plans.ftIn(sb.front)} in front, ${plans.ftIn(sb.rear)} at the back and ${sb.left === sb.right ? `${plans.ftIn(sb.left)} on each side` : `${plans.ftIn(sb.left + sb.right)} on one side`}, ` +
            `you can build ${plans.ftIn(b.width_ft)} × ${plans.ftIn(b.depth_ft)} — about ${b.area_sqft.toLocaleString("en-IN")} sq ft per floor. ` +
            `Setbacks differ by city and road width; confirm them with your local authority.`;

        const img = await _uploadSvgAsPng(drawn.svg, `bricksagent/projects/${project._id}/site-plans`);
        const artifact = await saveArtifact({
            ...planHome(project), user_id: userId, kind: "site_plan",
            input: { plot_length: depth, plot_width: width, facing },
            text: notes,
            result: { svg: drawn.svg, ...drawn.summary },
            image_url: img.url, image_public_id: img.public_id,
            is_preliminary: true,
        });
        return { artifact, img, drawn, notes };
}

// POST /api/projects/:pid/ai/site-plan   (builder)
exports.sitePlan = async (req, res) => {
    try {
        const { width, depth } = await plotOf(req.body, req.project);
        const facing = String(req.body.facing || "North").slice(0, 20);
        const { artifact, img, drawn, notes } = await makeSitePlan({ project: req.project, userId: callerId(req), width, depth, facing, body: req.body });
        return ok(res, {
            id: artifact?._id, image_url: img.url, svg: drawn.svg, notes,
            summary: drawn.summary, is_preliminary: true,
            context: { plot_length: depth, plot_width: width, facing },
        }, 201);
    } catch (err) {
        if (err.code === "PLOT_NEEDED") return fail(res, 400, "Enter the plot length and width in feet.");
        if (!err.status) console.error("sitePlan error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

// POST /api/projects/:pid/ai/floor-plan   (builder)
//
// The whole building, floor by floor (Utils/planBuilding), drawn to scale,
// with a 3D cut-away of each floor and a 3D view of the building (Utils/plan3d).
// No model is called and no AI quota is spent — see planBuilding for why
// templates are authored from conventions rather than copied from anywhere.
//
// Body: prompt (required), facing, type (house | duplex | villa | villament |
// rental | flat), floors (else the project's), area_sqft (flats), plot_width and
// plot_length (else the last site plan's; without either it asks), setbacks, and
// built_up_sqft, the area wanted on each floor (else all that can be built).
// A plot given here is also kept as the site plan, so every tool works on the same land.
/**
 * Draw a floor plan for a home (a site or a saved plan) and keep it. `ready` is a plan already
 * worked out for this very plot (a model house); without it the planner makes one.
 * Throws { status, message } for anything the person can put right.
 */
async function drawFloorPlan({ body, project, userId, ready = null }) {
        const no = (status, message) => Object.assign(new Error(message), { status });
        const brief = String(body.prompt || "").trim().slice(0, 600);
        if (!brief) throw no(400, "prompt is required (describe the layout you want)");

        const kind   = building.typeOf(body.type, brief);
        const facing = String(body.facing || (await lastFacing(project)) || "North").slice(0, 20);
        // a building with a different use on every floor says them all, ground first
        const uses = kind === "mixed" ? readUses(body.floor_uses) : null;
        if (kind === "mixed" && !uses) throw no(400, "Choose what each floor is for. Parking can only be on the ground floor.");
        const floors = uses ? uses.length : Math.max(1, Math.min(4, Number(body.floors) || Number(project.floors) || 1));

        // a flat has no plot: its footprint comes from its carpet area
        let plot, fp, sb, buildable = 0, asked = 0, site = null;
        if (kind === "flat") {
            const area = Math.max(300, Math.min(5000, Number(body.area_sqft) || 1200));
            const w = Math.round(Math.sqrt(area * 0.85));
            fp = { width: w, depth: Math.round(area / w) };
            plot = { width: fp.width, depth: fp.depth, from: "area" };
            sb = { front: 0, rear: 0, side: 0 };
        } else {
            plot = await plotOf(body, project);
            // the setbacks of this request, else the ones in the project's site plan, else typical ones (said below)
            // a plot given here comes with its own open space (left blank means typical), not the old site plan's
            const land = plot.from === "request" ? body : await setbacksOf(body, project);
            sb = plans.setbacksFor(land, plot);
            if (plot.width - sb.left - sb.right < 10 || plot.depth - sb.front - sb.rear < 10) {
                throw no(400, `After the open space around the house, too little of the ${plot.width}' × ${plot.depth}' plot is left to build on. Check the plot size and the setbacks.`);
            }
            fp = plans.footprint(plot.width, plot.depth, sb);
            buildable = Math.round(fp.width * fp.depth);
            asked = typed(body.built_up_sqft) ? Math.round(Number(body.built_up_sqft)) : 0;
            if (Number.isNaN(asked) || (asked && asked < LEAST)) throw no(400, `Built-up area on a floor should be ${LEAST} sq ft or more.`);
            if (asked > buildable) throw no(400, `This plot allows about ${buildable.toLocaleString("en-IN")} sq ft on each floor after the open space. Lower the built-up area or change the setbacks.`);
            fp = smaller(fp, asked);
            if (plot.from === "request") site = { land, last: await lastSite(project) };
        }

        let planned = ready || await planInWorker({ brief, type: kind, uses, floors, facing, fpWidth: fp.width, fpDepth: fp.depth, setbacks: kind === "flat" ? null : sb, plotWidth: plot.width });
        if (!planned && uses) throw no(400, `These floors do not fit on ${fp.width}' × ${fp.depth}' after the open space. This kind of building needs about 17' × 30' to build on. Try fewer or smaller homes, or change the open space.`);
        if (!planned) {
            // nothing in the rules fits this footprint: the single-floor planner always answers
            const one = plans.layoutFromBrief({ brief, floors: 1, facing, fpWidth: fp.width, fpDepth: fp.depth });
            planned = { type: "house", label: building.LABELS.house, floors: [{ label: "Ground floor", rows: one.rows, entrance: true }],
                notes: [...one.notes, "This footprint is too tight for that building type — drawn as one floor."] };
        }

        // the planner may build less than the whole buildable area (and says so in the notes)
        if (planned.footprint) fp = { ...fp, width: planned.footprint.width, depth: planned.footprint.depth };
        const checked = planned.check || null;
        // which side stands against the neighbour, once the planner has chosen
        const party = planned.party || [];
        if (sb.oneSide) {
            const gap = Math.max(sb.left, sb.right), left = party.includes("right") ? gap : 0;
            sb = { ...sb, left, right: gap - left, side: left };
        }
        // doors and the stair drawn exactly as the rules checked them
        const drawnFloors = building.drawBuilding(planned, {
            fpWidth: fp.width, fpDepth: fp.depth, plotWidth: plot.width, plotDepth: plot.depth, facing,
            title: `${kind === "flat" ? "Flat plan" : "Floor plan"} · ${project.name}`,
        });
        // what the rules found, said plainly — errors first
        const findings = checked ? checked.findings.map((x) => ({ severity: x.severity, rule: x.rule, floor: x.floor || null, message: x.message })) : [];
        const checkLines = findings.filter((x) => x.severity === "error").map((x) => `⚠ ${x.floor ? x.floor + ": " : ""}${x.message}`)
            .concat(findings.filter((x) => x.severity === "warning").map((x) => `Check: ${x.floor ? x.floor + ": " : ""}${x.message}`));
        const checks = {
            ok: !findings.some((x) => x.severity === "error"), planner: planned.planner || "rows", findings,
            stairs: checked ? checked.stairs.filter(Boolean) : [],
        };

        const plotLine = kind === "flat" ? `Flat of about ${fp.width * fp.depth} sq ft.`
            : plot.from === "site_plan" ? `Plot size and facing taken from your site plan (${plot.width}' × ${plot.depth}').`
            : `Drawn on your ${plot.width}' × ${plot.depth}' plot.`;
        const builtLine = kind === "flat" || !asked ? ""
            : `You asked for about ${asked.toLocaleString("en-IN")} sq ft on each floor; the plot allows ${buildable.toLocaleString("en-IN")}.`;
        const ft = plans.ftIn;
        const setbackLine = kind === "flat" || !sb.assumed ? ""
            : sb.oneSide ? `Open space assumed: ${ft(sb.front)} in front, ${ft(sb.rear)} at the back, ${ft(sb.left + sb.right)} on the ${sb.left ? "left" : "right"}; the ${sb.left ? "right" : "left"} wall stands on the boundary, so it has no windows. Towns differ — put your setbacks in the site plan and draw again.`
                : `Open space assumed: ${ft(sb.front)} in front, ${ft(sb.rear)} at the back, ${ft(sb.left)} on each side. Towns differ — put your setbacks in the site plan and draw again.`;
        const notes = [...planned.notes, plotLine, builtLine, setbackLine, ...checkLines].filter(Boolean).join("\n");

        // each floor as a finished sheet (Utils/planRender): real walls, furniture, dimension chains, schedule, title block
        const builderName = await User.findById(project.builder_id).select("name").lean().then((u) => (u && u.name) || "").catch(() => "");
        for (const [fi, fl] of drawnFloors.entries()) {
            try {
                fl.svg = planRender.renderPlan({ ...fl.geometry, facing: fl.geometry.facing || facing }, {
                    style: "furnished", floorLabel: fl.label, title: kind === "flat" ? "Flat plan" : "Floor plan",
                    plot: kind === "flat" ? null : { width: plot.width, depth: plot.depth }, project: project.name, builder: builderName,
                    upper: fi > 0,
                }).svg;
            } catch (e) { console.error("plan sheet (kept the plain drawing):", e.message); }
        }
        const first = drawnFloors[0];
        // the plot given with this plan becomes the home's site plan, unless it is the one already there
        if (site) {
            const s = site.last, was = s && s.setbacks, k = ["front", "rear", "left", "right"];
            const same = s && s.width === plot.width && s.depth === plot.depth && s.facing === facing && (sb.assumed ? !was : !!was && k.every((q) => (was[q] ?? was.side) === (sb[q] ?? sb.side)));
            if (!same) await makeSitePlan({ project, userId, width: plot.width, depth: plot.depth, facing, body: site.land }).catch((e) => console.error("site plan with the floor plan (non-fatal):", e.message));
        }
        const img = await _uploadSvgAsPng(first.svg, `bricksagent/projects/${project._id}/floor-plans`);
        const result = {
            type: planned.type, type_label: planned.label,
            svg: first.svg, rooms: first.rooms,   // the ground floor, for older app builds
            floors: drawnFloors.map(({ label, svg, rooms, geometry }) => ({ label, svg, rooms, geometry })),
            footprint: { width_ft: fp.width, depth_ft: fp.depth },
            plot: { width_ft: plot.width, depth_ft: plot.depth }, setbacks_ft: sb,
            checks,
        };
        const artifact = await saveArtifact({
            ...planHome(project), user_id: userId, kind: "floor_plan",
            input: { prompt: brief, type: kind, floors, ...(uses ? { floor_uses: uses } : {}), plot_width: plot.width, plot_length: plot.depth, facing, ...(asked ? { built_up_sqft: asked } : {}) },
            text: notes, result,
            image_url: img.url, image_public_id: img.public_id,
            is_preliminary: true,
        });

        if (!project.is_saved_plan) await notifyProject(project._id, {
            title: "Floor plan ready",
            body:  `A new ${planned.label.toLowerCase()} plan is available for ${project.name}`,
            kind:  "ai",
            route: `/project/${project._id}/ai/floor-plan`,
            excludeUserId: userId,
        });

        return {
            id: artifact?._id, image_url: img.url, notes, is_preliminary: true,
            type: planned.type, type_label: planned.label,
            svg: first.svg, rooms: first.rooms,
            floors: drawnFloors.map(({ label, svg, rooms }) => ({ label, svg, rooms })),
            checks,
            // the first 3D views come with the plan; other angles via GET /ai/plan-3d
            view3d: plan3d.dollhouseSvg(first.geometry, { title: project.name, floorLabel: first.label }),
            building3d: kind === "flat" ? null : plan3d.buildingSvg(drawnFloors.map((f) => f.geometry), { title: project.name, plot: { width: plot.width, depth: plot.depth }, setbacks: sb }),
        };
}
exports.drawFloorPlan = drawFloorPlan;

exports.floorPlan = async (req, res) => {
    try {
        return ok(res, await drawFloorPlan({ body: req.body, project: req.project, userId: callerId(req) }), 201);
    } catch (err) {
        if (!err.status) console.error("floorPlan error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

// GET /api/projects/:pid/ai/plan-sheet?id=<artifact>&floor=0&style=furnished&units=imperial|metric[&furniture=0]
// A saved plan drawn as a finished sheet in any style (Utils/planRender), on the spot from its
// geometry — every style draws the same walls, so switching style never moves one. Nothing stored.
exports.planSheet = async (req, res) => {
    try {
        const q = { ...planHome(req.project), kind: "floor_plan", is_delete: 0 };
        if (req.query.id) {
            if (!mongoose.isValidObjectId(req.query.id)) return fail(res, 400, "Unknown plan");
            q._id = req.query.id;
        }
        const a = await AiArtifact.findOne(q).sort({ createdAt: -1 }).select("result input").lean().catch(() => null);
        const floors = (a?.result?.floors || []).filter((f) => f.geometry);
        if (!floors.length) return fail(res, 404, "Draw a floor plan first.");
        const fi = Math.max(0, Math.min(floors.length - 1, parseInt(req.query.floor, 10) || 0));
        const iso = req.query.style === "isometric";
        const style = iso ? "isometric" : planRender.STYLES[req.query.style] ? String(req.query.style) : "furnished";
        const units = req.query.units === "metric" ? "metric" : "imperial";
        const r = a.result;
        const builder = await User.findById(req.project.builder_id).select("name").lean().then((u) => (u && u.name) || "").catch(() => "");
        const g = { ...withWindows(floors[fi].geometry), facing: floors[fi].geometry.facing || (a.input && a.input.facing) || "" };
        const styles = [...planRender.STYLE_KEYS.map((k) => ({ key: k, label: planRender.STYLES[k].label })), { key: "isometric", label: "3D cutaway" }];
        if (iso) {
            // the same plan as a cutaway from one of four corners
            const v = planIso.isoSvg(g, { view: parseInt(req.query.view, 10) || 0, title: req.project.name, floorLabel: floors[fi].label, furniture: req.query.furniture === "0" ? false : undefined });
            const sheet = planRender.renderPlan(g, { style: "technical", units, furniture: false, upper: fi > 0 });
            return ok(res, {
                svg: v.svg, floor: fi, floors: floors.map((f) => f.label), style, units, view: v.view, styles,
                carpet_sqft: sheet.carpet_sqft, builtup_sqft: sheet.builtup_sqft, vastu: sheet.vastu,
            });
        }
        const sheet = planRender.renderPlan(g, {
            style, units,
            furniture: req.query.furniture === "0" ? false : undefined,
            floorLabel: floors[fi].label, title: r.type === "flat" ? "Flat plan" : "Floor plan",
            plot: r.type !== "flat" && r.plot ? { width: r.plot.width_ft, depth: r.plot.depth_ft } : null,
            project: req.project.name, builder,
            vastuGrid: req.query.grid === "1", upper: fi > 0,
        });
        return ok(res, {
            svg: sheet.svg, floor: fi, floors: floors.map((f) => f.label), style, units,
            styles,
            carpet_sqft: sheet.carpet_sqft, builtup_sqft: sheet.builtup_sqft, vastu: sheet.vastu, grid: req.query.grid === "1",
        });
    } catch (err) {
        console.error("planSheet error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/:pid/ai/plan-3d?id=<artifact>&floor=0&view=0[&building=1]
// A 3D view of a saved plan from any of four corners, made on the spot from the
// plan's geometry (milliseconds, nothing stored).
exports.plan3d = async (req, res) => {
    try {
        const q = { ...planHome(req.project), kind: "floor_plan", is_delete: 0 };
        if (req.query.id) q._id = req.query.id;
        const a = await AiArtifact.findOne(q).sort({ createdAt: -1 }).select("result").lean().catch(() => null);
        const floorsGeo = (a?.result?.floors || []).map((f) => withWindows(f.geometry)).filter(Boolean);
        if (!floorsGeo.length) return fail(res, 404, "Draw a floor plan first.");
        const view = ((parseInt(req.query.view, 10) || 0) % 4 + 4) % 4;
        const name = req.project.name;
        if (req.query.building === "1" || req.query.building === "true") {
            if (a.result.type === "flat") return fail(res, 400, "A flat has no building view.");
            const r = a.result;
            return ok(res, { view, svg: plan3d.buildingSvg(floorsGeo, {
                view, title: name,
                plot: r.plot ? { width: r.plot.width_ft, depth: r.plot.depth_ft } : null,
                setbacks: r.setbacks_ft || null,
            }) });
        }
        const fi = Math.max(0, Math.min(floorsGeo.length - 1, parseInt(req.query.floor, 10) || 0));
        return ok(res, { view, floor: fi, svg: plan3d.dollhouseSvg(floorsGeo[fi], { view, title: name, floorLabel: a.result.floors[fi].label }) });
    } catch (err) {
        console.error("plan3d error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/:pid/ai/plan-wadi?id=<artifact>
// The saved plan as a Wadi design (Utils/planToWadi) for the in-app 3D viewer:
// a real model with dimensioned plans, elevations and wall areas, built from
// the same rooms, doors and windows the drawing shows. Nothing stored; the
// app hands this JSON to the viewer itself, so no token ever reaches the page.
/** The saved plan's floors and site (latest, or ?id=); { status, message } when there isn't one. */
async function savedPlan(req) {
    const q = { ...planHome(req.project), kind: "floor_plan", is_delete: 0 };
    if (req.query.id) {
        if (!mongoose.isValidObjectId(req.query.id)) return { status: 400, message: "Unknown plan" };
        q._id = req.query.id;
    }
    const a = await AiArtifact.findOne(q).sort({ createdAt: -1 }).select("result").lean().catch(() => null);
    const r = a?.result;
    const floors = (r?.floors || []).filter((f) => f.geometry).map((f) => ({ label: f.label, geometry: withWindows(f.geometry) }));
    if (!floors.length) return { status: 404, message: "Draw a floor plan first." };
    return { floors, opts: { name: req.project.name, kind: r.type, plot: r.plot ? { width: r.plot.width_ft, depth: r.plot.depth_ft } : null, setbacks: r.setbacks_ft || null } };
}

// GET /api/projects/:pid/ai/plan-dollhouse?id=<artifact>
// The saved plan as our own 3D dollhouse scene (Utils/dollhouse → viewer3d/):
// walls with their doors and windows, finishes, stairs, furniture, the plot.
// The app hands it to the viewer page itself; no token reaches the page.
exports.planDollhouse = async (req, res) => {
    try {
        const p = await savedPlan(req);
        if (p.status) return fail(res, p.status, p.message);
        // in the project's chosen elevation (?style= previews another without saving it)
        const { sceneFor } = require("../Utils/elevation");
        const saved = req.project.elevation || {};
        const choice = { ...(req.query.style ? { style: String(req.query.style) } : { style: saved.style, overrides: saved.overrides }), decor: req.project.decor };
        return ok(res, { scene: sceneFor(p.floors, p.opts, choice), viewer: "/viewer3d/", elevation: { ...saved, note: saved.note || "" } });
    } catch (err) {
        console.error("planDollhouse error:", err);
        return fail(res, 500, "Server error");
    }
};

/** The saved plan (latest, or ?id=) as a Wadi design; { status, message } when there isn't one. */
async function savedPlanAsWadi(req) {
    const q = { ...planHome(req.project), kind: "floor_plan", is_delete: 0 };
    if (req.query.id) {
        if (!mongoose.isValidObjectId(req.query.id)) return { status: 400, message: "Unknown plan" };
        q._id = req.query.id;
    }
    const a = await AiArtifact.findOne(q).sort({ createdAt: -1 }).select("result").lean().catch(() => null);
    const r = a?.result;
    const floors = (r?.floors || []).filter((f) => f.geometry).map((f) => ({ label: f.label, geometry: withWindows(f.geometry) }));
    if (!floors.length) return { status: 404, message: "Draw a floor plan first." };
    return planToWadi(floors, {
        name: req.project.name,
        kind: r.type,
        plot: r.plot ? { width: r.plot.width_ft, depth: r.plot.depth_ft } : null,
        setbacks: r.setbacks_ft || null,
    });
}

exports.planWadi = async (req, res) => {
    try {
        const out = await savedPlanAsWadi(req);
        if (out.status) return fail(res, out.status, out.message);
        return ok(res, { design: out.config, issues: out.issues, stairs: out.stairs, skipped: out.skipped, viewer: "/wadi/app/?load" });
    } catch (err) {
        console.error("planWadi error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/:pid/ai/plan-quantities?id=<artifact>
// Wall areas, brickwork and the material they take, measured from the saved
// plan's walls, doors and windows (Utils/wallQuantities) — the same walls the
// drawing and the 3D model show. Milliseconds; nothing stored.
exports.planQuantities = async (req, res) => {
    try {
        const out = await savedPlanAsWadi(req);
        if (out.status) return fail(res, out.status, out.message);
        return ok(res, wallQuantities(out.config));
    } catch (err) {
        console.error("planQuantities error:", err);
        return fail(res, 500, "Server error");
    }
};

/** The facing chosen on this project's last site plan, if any. */
async function lastFacing(project) {
    const last = await AiArtifact.findOne({ ...planHome(project), kind: "site_plan", is_delete: 0 })
        .sort({ createdAt: -1 }).select("input").lean();
    return last?.input?.facing || null;
}

/* ────────────────────────────── Listing ─────────────────────────────── */

// GET /api/projects/:pid/ai/artifacts?kind=floor_plan
exports.listArtifacts = async (req, res) => {
    try {
        const q = { ...planHome(req.project), is_delete: 0 };
        if (req.query.kind) q.kind = req.query.kind;
        // an estimate carries the builder's own rates and margin — theirs alone; the owner sees the quotation
        if (!["builder", "admin"].includes(req.projectRole)) q.kind = req.query.kind && req.query.kind !== "cost_estimate" ? req.query.kind : { $ne: "cost_estimate" };

        // a plan artifact carries its drawings, so screens that show only the latest ask for one
        const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 100));
        const items = await AiArtifact.find(q).sort({ createdAt: -1 }).limit(limit).lean();
        return ok(res, items);
    } catch (err) {
        console.error("listArtifacts error:", err);
        return fail(res, 500, "Server error");
    }
};

// Exposed for tests.
/**
 * The saved floor plan as an estimate basis: the built-up area it draws (its
 * footprint × floors) and its walls measured (Utils/wallQuantities). Null when
 * the site has no plan yet — the estimate then works from the site details.
 */
async function planBasis(req) {
    const a = await AiArtifact.findOne({ ...planHome(req.project), kind: "floor_plan", is_delete: 0 })
        .sort({ createdAt: -1 }).select("result").lean().catch(() => null);
    const r = a && a.result;
    if (!r || !r.footprint || !Array.isArray(r.floors) || !r.floors.length) return null;
    const out = await savedPlanAsWadi({ ...req, query: {} });
    const walls = out && out.config ? wallQuantities(out.config) : null;
    const floors = r.floors.length;
    return { id: String(a._id), floors, built_up_sqft: Math.round(r.footprint.width_ft * r.footprint.depth_ft * floors), walls };
}

exports._planInternals = { plotOf, planBasis, smaller };

/* ─────────────────────────── the elevation (outside style) ─────────────────────────── */

/**
 * PUT /api/projects/:pid/elevation
 *   { style }                    a style from the picker
 *   { prompt }                   "grey contemporary with wooden louvers and a glass railing"
 *   { image: "data:image/…" }    a reference photo of a house front
 * The description or photo is turned into a style and overrides from a fixed
 * list (Utils/elevation resolve), so nothing outside it can reach the scene.
 */
exports.setElevation = async (req, res) => {
    try {
        const E = require("../Utils/elevation");
        const b = req.body || {};
        let choice, source, note = "";
        if (b.style) {
            if (!E.STYLES.some((s) => s.id === b.style)) return fail(res, 400, "Unknown style");
            choice = { style: b.style, overrides: b.overrides && typeof b.overrides === "object" ? b.overrides : undefined };
            source = "picker";
        } else if (typeof b.prompt === "string" && b.prompt.trim()) {
            choice = await elevationFromWords(b.prompt.trim().slice(0, 400));
            source = "words"; note = choice.note || "";
        } else if (typeof b.image === "string" && /^data:image\/(jpeg|jpg|png|webp);base64,/.test(b.image)) {
            if (b.image.length > 6 * 1024 * 1024) return fail(res, 413, "That photo is too large — under 4 MB please.");
            const got = await elevationFromPhoto(b.image);
            if (!got) return fail(res, 422, "Couldn't read a house front in that photo. Try a clear, straight-on picture of the front.");
            choice = got; source = "photo"; note = got.note || "";
        } else {
            return fail(res, 400, "Send a style, a description or a photo.");
        }
        const st = E.resolve(choice);
        await req.project.constructor.updateOne({ _id: req.project._id }, { $set: { elevation: { style: st.id, overrides: choice.overrides || undefined, source, note } } });
        return ok(res, { style: st.id, name: st.name, note, overrides: choice.overrides || null });
    } catch (err) {
        console.error("setElevation error:", err);
        return fail(res, 500, "Server error");
    }
};

/**
 * PUT /api/projects/:pid/decor — the inside of the house as the builder changed it by hand in
 * the 3D (Utils/decor): paint, floors, curtains, furniture. Sent whole each time; null puts the
 * house back as it was designed.
 */
exports.setDecor = async (req, res) => {
    try {
        const D = require("../Utils/decor");
        const sent = (req.body || {}).decor, decor = D.clean(sent);
        if (sent && typeof sent !== "object") return fail(res, 400, "Nothing to save.");
        await req.project.constructor.updateOne({ _id: req.project._id }, decor ? { $set: { decor } } : { $unset: { decor: 1 } });
        return ok(res, { decor: decor || null });
    } catch (err) {
        console.error("setDecor error:", err);
        return fail(res, 500, "Server error");
    }
};

/** What the AI may answer with: a style id and overrides from the fixed lists — nothing else. */
function elevationSchemaText(E) {
    return `Styles (id — what it is): ${E.STYLES.map((s) => `${s.id} — ${s.name}: ${s.blurb}`).join(" | ")}.\n` +
        `Reply ONLY with JSON: {"style": one style id, "overrides": {` +
        `"palette": {"wall":"#rrggbb","trim":"#rrggbb","accent":"#rrggbb","roofColor":"#rrggbb"} (only colours you are sure of), ` +
        `"roof": ${JSON.stringify(E.ENUM.roof)}, "parapet": ${JSON.stringify(E.ENUM.parapet)}, "windows": ${JSON.stringify(E.ENUM.windows)}, ` +
        `"frame": {"material": ${JSON.stringify(E.ENUM.frameMaterial)}} or null, "fins": {"material": ${JSON.stringify(E.ENUM.finMaterial)}} or null, ` +
        `"clad": [{"material": ${JSON.stringify(E.ENUM.cladMaterial)}, "where": ${JSON.stringify(E.ENUM.cladWhere)}}], ` +
        `"jaali": true or null, "portico": ${JSON.stringify(E.ENUM.portico)} or null, "verandah": ${JSON.stringify(E.ENUM.verandah)} or null, "cornice": true/false}, ` +
        `"note": "one short line for the builder: what you picked and why"}. Leave out anything you are unsure of.`;
}

async function elevationFromWords(prompt) {
    const E = require("../Utils/elevation");
    const guess = E.fromWords(prompt);
    try {
        const aiProvider = require("../Utils/aiProvider");
        if (!aiProvider.configured()) return { ...guess, note: "" };
        const r = await aiProvider.chat({
            messages: [{ role: "user", content: `A builder in India describes the front of a house they want: "${prompt}".\nPick the closest style and set only what the description asks for.\n${elevationSchemaText(E)}` }],
            json: true, maxTokens: 700, temperature: 0.2, tier: "structured", timeoutMs: 60000,
        });
        const t = String(r.text || "");
        const j = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
        if (!E.STYLES.some((s) => s.id === j.style)) return { ...guess, note: "" };
        // what the words say outright wins over what the AI inferred
        return { style: j.style, overrides: { ...(j.overrides || {}), ...guess.overrides }, note: String(j.note || "").slice(0, 160) };
    } catch (_) {
        return { ...guess, note: "" };
    }
}

async function elevationFromPhoto(dataUrl) {
    const E = require("../Utils/elevation");
    try {
        const aiProvider = require("../Utils/aiProvider");
        const r = await aiProvider.chat({
            vision: true, json: true, maxTokens: 800, temperature: 0.1, tier: "structured", timeoutMs: 90000,
            messages: [{ role: "user", content: [
                { type: "text", text: `This is a reference photo of a house front a builder in India likes. Read its style: roof shape, parapet, window treatment, cladding (stone, brick, wood), louvers, jaali, porch or verandah, and the main colours (walls, trim, accent, roof).\nIf the photo is not a building front, reply {"style": null}.\n${elevationSchemaText(E)}` },
                { type: "image_url", image_url: { url: dataUrl } },
            ] }],
        });
        const t = String(r.text || "");
        const j = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
        if (!j || !E.STYLES.some((s) => s.id === j.style)) return null;
        return { style: j.style, overrides: j.overrides || {}, note: String(j.note || "").slice(0, 160) };
    } catch (e) {
        console.error("elevationFromPhoto:", String(e.message).slice(0, 160));
        return null;
    }
}
