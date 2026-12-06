const AiArtifact     = require("../Model/AiArtifact");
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

/* ─────────────────────── Cost estimate (3-tier) ─────────────────────── */

// POST /api/projects/:pid/ai/cost-estimate
exports.costEstimate = async (req, res) => {
    try {
        const userId  = callerId(req);
        const project = req.project;

        const area   = Number(req.body.area_sqft) || project.area_sqft || 1500;
        const floors = Number(req.body.floors)    || project.floors    || 1;
        const city   = req.body.city || project.address || "Bengaluru";

        const system =
            "You are a construction cost estimator for Indian residential projects. " +
            "Return ONLY a JSON object with three tier estimates. Schema: " +
            '{"tiers":{"economy":T,"standard":T,"premium":T},"notes":string} where T is ' +
            '{"total_cost_inr":number,"cost_per_sqft":number,"timeline_months":number,' +
            '"labour_cost_inr":number,"material_cost_inr":number,"equipment_cost_inr":number,' +
            '"finishing_cost_inr":number,"builder_margin_inr":number,"contingency_inr":number,' +
            '"breakdown":[{"category":string,"cost_inr":number,"percent":number}],' +
            '"materials":[{"name":string,"quantity":string,"cost_inr":number}]}';

        const prompt =
            `Estimate 3-tier construction cost (Economy / Standard / Premium) for a ${area} sqft ` +
            `residential build with ${floors} floor(s) at ${city}, India. Include cement, steel, ` +
            `bricks, sand, aggregates, tiles, paint, plumbing and electrical. Include material, ` +
            `labour, equipment and finishing cost, builder margin (8-12%) and contingency (~5%). ` +
            `All amounts in INR. Return only JSON.`;

        const out = await ai.run({
            userId,
            plan: await planOf(userId),
            cacheSeed: `cost_estimate|${area}|${floors}|${city}`,
            system, prompt,
            structured: true,
            maxTokens: 2600,
        });

        if (!out.ok) return guardFailure(res, out);

        const artifact = await saveArtifact({
            project_id: project._id, user_id: userId, kind: "cost_estimate",
            input: { area_sqft: area, floors, city }, result: out.data, cached: out.cached,
        });

        return ok(res, { id: artifact?._id, estimate: out.data, cached: out.cached, usage: out.usage });
    } catch (err) {
        console.error("costEstimate error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

/* ───────────────────────────── Quotation ────────────────────────────── */

// POST /api/projects/:pid/ai/quotation   (builder only)
exports.quotation = async (req, res) => {
    try {
        const userId  = callerId(req);
        const project = req.project;
        const { scope } = req.body;
        if (!scope) return fail(res, 400, "scope is required");

        // Ground the quote in the real BOQ when one exists — a quotation built
        // off actual quantities is worth far more than one the model invented.
        const boq = await BOQ.findOne({ project_id: project._id, is_delete: 0 }).sort({ createdAt: -1 }).lean();
        const boqContext = boq
            ? `\nUse these BOQ quantities as the basis:\n` +
              boq.items.slice(0, 40).map((i) => `- ${i.material}: ${i.quantity} ${i.unit} @ ₹${i.rate}`).join("\n")
            : "";

        const system =
            "You are a professional construction quotation writer for Indian residential projects. " +
            "Return ONLY a JSON object matching: " +
            '{"summary":string,"line_items":[{"description":string,"qty":string,"rate_inr":number,' +
            '"amount_inr":number}],"subtotal_inr":number,"tax_inr":number,"total_inr":number,' +
            '"validity_days":number,"terms":[string]}';

        const prompt =
            `Generate a detailed line-item quotation for "${project.name}" at ${project.address || "site"}. ` +
            `Scope: ${scope}. Budget target: ₹${(project.budget || 0).toLocaleString("en-IN")}. ` +
            `Include GST at 18%.${boqContext}\nReturn only JSON.`;

        const out = await ai.run({
            userId,
            plan: await planOf(userId),
            cacheSeed: `quotation|${project._id}|${scope}|${boq?._id || "noboq"}`,
            system, prompt,
            structured: true,
            maxTokens: 2600,
            cache: false,     // project-specific and money-bearing — always fresh
        });

        if (!out.ok) return guardFailure(res, out);

        const artifact = await saveArtifact({
            project_id: project._id, user_id: userId, kind: "quotation",
            input: { scope, boq_id: boq?._id }, result: out.data,
        });

        await notifyProject(project._id, {
            title: "Quotation ready",
            body:  `A quotation was drafted for ${project.name}`,
            kind:  "ai",
            route: `/project/${project._id}/ai/floor-plan`,
            excludeUserId: userId,
        });

        return ok(res, { id: artifact?._id, quotation: out.data, usage: out.usage });
    } catch (err) {
        console.error("quotation error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

/* ────────────────────────────── Vastu ───────────────────────────────── */

// POST /api/projects/:pid/ai/vastu
exports.vastu = async (req, res) => {
    try {
        const userId = callerId(req);
        const { description } = req.body;
        if (!description) return fail(res, 400, "description is required");

        const system =
            "You are a Vastu Shastra expert for Indian residential floor plans. " +
            "Return ONLY a JSON object matching: " +
            '{"score":number,"verdict":string,"positives":[string],"negatives":[string],' +
            '"suggestions":[{"area":string,"recommendation":string}],"summary":string}';

        const prompt =
            `Analyse this residential layout for Vastu compliance. Give a score out of 100, ` +
            `positives, negatives and specific improvements. Layout: ${description}. ` +
            `Consider entrance direction, kitchen (SE preferred), master bedroom (SW), ` +
            `pooja room (NE), toilets, staircase and water sources. Return only JSON.`;

        const out = await ai.run({
            userId,
            plan: await planOf(userId),
            cacheSeed: `vastu|${description}`,
            system, prompt,
            structured: true,
            maxTokens: 1800,
        });

        if (!out.ok) return guardFailure(res, out);

        const artifact = await saveArtifact({
            project_id: req.project._id, user_id: userId, kind: "vastu",
            input: { description }, result: out.data, cached: out.cached,
        });

        return ok(res, { id: artifact?._id, vastu: out.data, cached: out.cached, usage: out.usage });
    } catch (err) {
        console.error("vastu error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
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

        // Ground the inspection in the actual recent log record rather than
        // asking a text model to imagine what photos might show.
        const logs = await DailyLog.find({ project_id: project._id, is_delete: 0 })
            .sort({ log_date: -1 }).limit(7).lean();

        if (!logs.length) {
            return fail(res, 400, "Post at least one daily log before running an inspection.");
        }

        const logSummary = logs.map((l) =>
            `- ${new Date(l.log_date).toISOString().slice(0, 10)}: ${l.total_workers} workers, ` +
            `weather ${l.weather}. Work: ${l.work_done || "not recorded"}. ` +
            `Issues: ${l.issues || "none"}.`
        ).join("\n");

        const system =
            "You are a construction quality-and-safety inspector reviewing site reports. " +
            "Return ONLY JSON: " +
            '{"summary":string,"safety_issues":[string],"quality_issues":[string],' +
            '"missing_work":[string],"suggestions":[string],"risk_score":number}';

        const prompt =
            `Review the last ${logs.length} daily logs for "${project.name}" ` +
            `(${project.area_sqft || "?"} sqft, ${project.progress || 0}% complete). Focus: ` +
            `${req.body.focus || "general"}.\n${logSummary}\n` +
            `Identify safety, quality and missing-work risks, give actionable suggestions ` +
            `and a risk score 0-100 (higher = more risk). Return only JSON.`;

        const out = await ai.run({
            userId,
            plan: await planOf(userId),
            cacheSeed: `inspection|${project._id}|${logs[0]?._id}`,
            system, prompt,
            structured: true,
            maxTokens: 2000,
            cache: false,
        });

        if (!out.ok) return guardFailure(res, out);

        const artifact = await saveArtifact({
            project_id: project._id, user_id: userId, kind: "inspection",
            input: { focus: req.body.focus || "general", logs_reviewed: logs.length },
            result: out.data,
        });

        await notifyProject(project._id, {
            title: "Site inspection complete",
            body:  String(out.data?.summary || "Inspection finished").slice(0, 120),
            kind:  "ai",
            route: `/project/${project._id}`,
            excludeUserId: userId,
        });

        return ok(res, { id: artifact?._id, inspection: out.data, logs_reviewed: logs.length, usage: out.usage });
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

        const [updates, milestones, payments] = await Promise.all([
            ProjectUpdate.find({ project_id: project._id, is_delete: 0 }).sort({ createdAt: -1 }).limit(15).lean(),
            Milestone.find({ project_id: project._id, is_delete: 0 }).lean(),
            ProjectPayment.find({ project_id: project._id, is_delete: 0 }).lean(),
        ]);

        const paid    = payments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0);
        const done    = milestones.filter((m) => m.completed).map((m) => m.title);
        const pending = milestones.filter((m) => !m.completed).map((m) => m.title);

        const context =
            `Project: ${project.name} at ${project.address || "site"}\n` +
            `Budget: ₹${(project.budget || 0).toLocaleString("en-IN")}, ` +
            `Spent: ₹${(project.spent || 0).toLocaleString("en-IN")}, Progress: ${project.progress || 0}%\n` +
            `Completed milestones: ${done.join(", ") || "none"}\n` +
            `Pending milestones: ${pending.join(", ") || "none"}\n` +
            `Payments: ${payments.length} entries, ₹${paid.toLocaleString("en-IN")} paid\n\n` +
            `Recent site updates:\n` +
            updates.map((u) => `- ${new Date(u.createdAt).toISOString().slice(0, 10)}: ${u.title} (${u.category})`).join("\n");

        const system =
            "You are a construction project manager writing a progress report FOR THE HOMEOWNER. " +
            "Write clear markdown with these sections: Executive Summary, Work Completed, " +
            "Upcoming Work, Budget & Payments, Issues & Delays, Next Steps. " +
            "Plain language, no jargon, under 500 words. Do not invent facts not present in the data.";

        const out = await ai.run({
            userId,
            plan: await planOf(userId),
            cacheSeed: `report|${project._id}|${updates[0]?._id || ""}|${project.progress}`,
            system,
            prompt: `Write the progress report from this data:\n\n${context}`,
            structured: false,
            maxTokens: 1800,
            cache: false,
        });

        if (!out.ok) return guardFailure(res, out);

        const artifact = await saveArtifact({
            project_id: project._id, user_id: userId, kind: "report",
            input: { progress: project.progress }, text: out.text,
        });

        await notifyProject(project._id, {
            title: "Progress report ready",
            body:  `A new report for ${project.name}`,
            kind:  "ai",
            route: `/project/${project._id}?tab=documents`,
            excludeUserId: userId,
        });

        return ok(res, { id: artifact?._id, content: out.text, project_name: project.name, usage: out.usage });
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
const plan3d = require("../Utils/plan3d");
const { planToWadi } = require("../Utils/planToWadi");
const { wallQuantities } = require("../Utils/wallQuantities");
const { dollhouse } = require("../Utils/dollhouse");
const mongoose = require("mongoose");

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

/**
 * Plot frontage (width, along the road) and depth. From the request first,
 * then the last site plan of this project, then the project's area at about
 * 3:4, then 30 × 40.
 */
async function plotOf(body, project) {
    let width = sane(body.plot_width), depth = sane(body.plot_length);
    if (width && depth) return { width, depth, from: "request" };
    const last = await AiArtifact.findOne({ project_id: project._id, kind: "site_plan", is_delete: 0 })
        .sort({ createdAt: -1 }).select("input").lean();
    width = sane(last?.input?.plot_width); depth = sane(last?.input?.plot_length);
    if (width && depth) return { width, depth, from: "site_plan" };
    if (project.area_sqft >= 100) {
        const w = Math.round(Math.sqrt(project.area_sqft * 0.75));
        return { width: w, depth: Math.round(project.area_sqft / w), from: "area" };
    }
    return { width: 30, depth: 40, from: "default" };
}

// POST /api/projects/:pid/ai/site-plan   (builder)
exports.sitePlan = async (req, res) => {
    try {
        const userId  = callerId(req);
        const project = req.project;
        const { width, depth } = await plotOf(req.body, project);
        const facing = String(req.body.facing || "North").slice(0, 20);

        const drawn = plans.sitePlanSvg({
            plotWidth: width, plotDepth: depth, facing,
            road: `${facing} side`,
            title: `Site plan · ${project.name}`,
            place: project.address || "",
            setbacks: req.body,
        });
        const b = drawn.summary.buildable, sb = drawn.summary.setbacks_ft;
        const notes =
            `Plot ${plans.ftIn(width)} × ${plans.ftIn(depth)}, ${facing}-facing. ` +
            `Leaving ${plans.ftIn(sb.front)} in front, ${plans.ftIn(sb.rear)} at the back and ${plans.ftIn(sb.side)} on each side, ` +
            `you can build ${plans.ftIn(b.width_ft)} × ${plans.ftIn(b.depth_ft)} — about ${b.area_sqft.toLocaleString("en-IN")} sq ft per floor. ` +
            `Setbacks differ by city and road width; confirm them with your local authority.`;

        const img = await _uploadSvgAsPng(drawn.svg, `bricksagent/projects/${project._id}/site-plans`);
        const artifact = await saveArtifact({
            project_id: project._id, user_id: userId, kind: "site_plan",
            input: { plot_length: depth, plot_width: width, facing },
            text: notes,
            result: { svg: drawn.svg, ...drawn.summary },
            image_url: img.url, image_public_id: img.public_id,
            is_preliminary: true,
        });

        return ok(res, {
            id: artifact?._id, image_url: img.url, svg: drawn.svg, notes,
            summary: drawn.summary, is_preliminary: true,
            context: { plot_length: depth, plot_width: width, facing },
        }, 201);
    } catch (err) {
        console.error("sitePlan error:", err);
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
// rental | flat), floors (else the project's), area_sqft (flats), setbacks.
exports.floorPlan = async (req, res) => {
    try {
        const userId  = callerId(req);
        const project = req.project;
        const brief = String(req.body.prompt || "").trim().slice(0, 600);
        if (!brief) return fail(res, 400, "prompt is required (describe the layout you want)");

        const kind   = building.typeOf(req.body.type, brief);
        const facing = String(req.body.facing || (await lastFacing(project)) || "North").slice(0, 20);
        const floors = Math.max(1, Math.min(4, Number(req.body.floors) || Number(project.floors) || 1));

        // a flat has no plot: its footprint comes from its carpet area
        let plot, fp, sb;
        if (kind === "flat") {
            const area = Math.max(300, Math.min(5000, Number(req.body.area_sqft) || 1200));
            const w = Math.round(Math.sqrt(area * 0.85));
            fp = { width: w, depth: Math.round(area / w) };
            plot = { width: fp.width, depth: fp.depth, from: "area" };
            sb = { front: 0, rear: 0, side: 0 };
        } else {
            plot = await plotOf(req.body, project);
            sb = plans.setbacksFor(req.body);
            fp = plans.footprint(plot.width, plot.depth, sb);
        }

        let planned = building.planBuilding({ brief, type: kind, floors, facing, fpWidth: fp.width, fpDepth: fp.depth });
        if (!planned) {
            // nothing in the rules fits this footprint: the single-floor planner always answers
            const one = plans.layoutFromBrief({ brief, floors: 1, facing, fpWidth: fp.width, fpDepth: fp.depth });
            planned = { type: "house", label: building.LABELS.house, floors: [{ label: "Ground floor", rows: one.rows, entrance: true }],
                notes: [...one.notes, "This footprint is too tight for that building type — drawn as one floor."] };
        }

        // the planner may build less than the whole buildable area (and says so in the notes)
        if (planned.footprint) fp = { ...fp, width: planned.footprint.width, depth: planned.footprint.depth };
        const checked = planned.check || null;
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
            : plot.from === "area" ? "Plot size estimated from the project area — make a site plan with the exact sizes for a truer layout."
            : plot.from === "default" ? "No plot size yet, so this is drawn on a 30' × 40' plot — make a site plan with your sizes first."
            : "";
        const notes = [...planned.notes, plotLine, ...checkLines].filter(Boolean).join("\n");

        const first = drawnFloors[0];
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
            project_id: project._id, user_id: userId, kind: "floor_plan",
            input: { prompt: brief, type: kind, floors, plot_width: plot.width, plot_length: plot.depth, facing },
            text: notes, result,
            image_url: img.url, image_public_id: img.public_id,
            is_preliminary: true,
        });

        await notifyProject(project._id, {
            title: "Floor plan ready",
            body:  `A new ${planned.label.toLowerCase()} plan is available for ${project.name}`,
            kind:  "ai",
            route: `/project/${project._id}/ai/floor-plan`,
            excludeUserId: userId,
        });

        return ok(res, {
            id: artifact?._id, image_url: img.url, notes, is_preliminary: true,
            type: planned.type, type_label: planned.label,
            svg: first.svg, rooms: first.rooms,
            floors: drawnFloors.map(({ label, svg, rooms }) => ({ label, svg, rooms })),
            checks,
            // the first 3D views come with the plan; other angles via GET /ai/plan-3d
            view3d: plan3d.dollhouseSvg(first.geometry, { title: project.name, floorLabel: first.label }),
            building3d: kind === "flat" ? null : plan3d.buildingSvg(drawnFloors.map((f) => f.geometry), { title: project.name, plot: { width: plot.width, depth: plot.depth }, setbacks: sb }),
        }, 201);
    } catch (err) {
        console.error("floorPlan error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

// GET /api/projects/:pid/ai/plan-3d?id=<artifact>&floor=0&view=0[&building=1]
// A 3D view of a saved plan from any of four corners, made on the spot from the
// plan's geometry (milliseconds, nothing stored).
exports.plan3d = async (req, res) => {
    try {
        const q = { project_id: req.project._id, kind: "floor_plan", is_delete: 0 };
        if (req.query.id) q._id = req.query.id;
        const a = await AiArtifact.findOne(q).sort({ createdAt: -1 }).select("result").lean().catch(() => null);
        const floorsGeo = (a?.result?.floors || []).map((f) => f.geometry).filter(Boolean);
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
    const q = { project_id: req.project._id, kind: "floor_plan", is_delete: 0 };
    if (req.query.id) {
        if (!mongoose.isValidObjectId(req.query.id)) return { status: 400, message: "Unknown plan" };
        q._id = req.query.id;
    }
    const a = await AiArtifact.findOne(q).sort({ createdAt: -1 }).select("result").lean().catch(() => null);
    const r = a?.result;
    const floors = (r?.floors || []).filter((f) => f.geometry).map((f) => ({ label: f.label, geometry: f.geometry }));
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
        return ok(res, { scene: dollhouse(p.floors, p.opts), viewer: "/viewer3d/" });
    } catch (err) {
        console.error("planDollhouse error:", err);
        return fail(res, 500, "Server error");
    }
};

/** The saved plan (latest, or ?id=) as a Wadi design; { status, message } when there isn't one. */
async function savedPlanAsWadi(req) {
    const q = { project_id: req.project._id, kind: "floor_plan", is_delete: 0 };
    if (req.query.id) {
        if (!mongoose.isValidObjectId(req.query.id)) return { status: 400, message: "Unknown plan" };
        q._id = req.query.id;
    }
    const a = await AiArtifact.findOne(q).sort({ createdAt: -1 }).select("result").lean().catch(() => null);
    const r = a?.result;
    const floors = (r?.floors || []).filter((f) => f.geometry).map((f) => ({ label: f.label, geometry: f.geometry }));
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
    const last = await AiArtifact.findOne({ project_id: project._id, kind: "site_plan", is_delete: 0 })
        .sort({ createdAt: -1 }).select("input").lean();
    return last?.input?.facing || null;
}

/* ────────────────────────────── Listing ─────────────────────────────── */

// GET /api/projects/:pid/ai/artifacts?kind=floor_plan
exports.listArtifacts = async (req, res) => {
    try {
        const q = { project_id: req.project._id, is_delete: 0 };
        if (req.query.kind) q.kind = req.query.kind;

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
exports._planInternals = { plotOf };
