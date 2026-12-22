/**
 * Site staff report the day without the app.
 *
 * The builder sends a supervisor (or mestri) a link on WhatsApp. It opens a one-minute
 * day card in the phone's browser — no install, no password — in the builder's
 * language: who came, what got done (the keyboard's mic speaks it), material, photos.
 * What they send waits as a draft (Model/DayDraft) until the builder approves it;
 * approving saves it through Close today and locks it.
 *
 * Builder (signed in):
 *   POST   /api/projects/:pid/day-links              a link for one person
 *   GET    /api/projects/:pid/day-links              the live links
 *   DELETE /api/projects/:pid/day-links/:lid         withdraw one
 *   GET    /api/projects/:pid/day-drafts             reports waiting (status=pending by default)
 *   POST   /api/projects/:pid/day-drafts/:did/approve   save it (optional edits in the body)
 *   POST   /api/projects/:pid/day-drafts/:did/reject
 * Public (the link is the key):
 *   GET    /s/:token               the day card
 *   GET    /s/:token/data.json     what it pre-fills
 *   POST   /s/:token/submit        send the day (a draft)
 *
 * The page never shows money: no wages, no rates, no balances, no phone numbers.
 */
const crypto = require("crypto");
const ShareLink = require("../Model/ShareLink");
const Project = require("../Model/Project");
const DayDraft = require("../Model/DayDraft");
const DailyLog = require("../Model/DailyLog");
const Attendance = require("../Model/Attendance");
const Worker = require("../Model/Worker");
const MaterialMove = require("../Model/MaterialMove");
const subcall = require("../Utils/subcall");
const dayClose = require("./day_close");
const { checkFiles, storeFiles, UploadError } = require("../Utils/upload");
const { t: tr, L, LANGS, langOf } = require("../Utils/i18n");
const { stepsFor } = require("../Utils/stageWork");

/** The plain work steps of the stage under way that staff can tick (not engineer checks, not curing). */
function openSteps(now) {
    if (!now) return [];
    const list = now.steps && now.steps.length ? now.steps : stepsFor(now);
    return list.filter((s) => s.status !== "done" && s.status !== "skipped" && !["gate", "curing"].includes(s.kind));
}

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const baseUrl = (req) => (process.env.PUBLIC_URL || process.env.RENDER_EXTERNAL_URL || `${req.headers["x-forwarded-proto"] || req.protocol}://${req.get("host")}`).replace(/\/$/, "");
const DAY = 864e5;
const IST = 5.5 * 3600e3;
const todayIST = () => new Date(Date.now() + IST).toISOString().slice(0, 10);
const TRADES = ["mason", "helper", "carpenter", "bar bender", "electrician", "plumber", "painter", "tile layer", "welder"];

/* ───────────────────────────── the builder's side ───────────────────────────── */

exports.create = async (req, res) => {
    try {
        const b = req.body || {};
        const name = String(b.to_name || "").trim().slice(0, 60);
        if (!name) return fail(res, 400, "Whose link is it? Add their name.");
        const lang = LANGS[b.lang] ? b.lang : (LANGS[langOf(req)] ? langOf(req) : "en");
        const l = await ShareLink.create({
            token: crypto.randomBytes(18).toString("base64url"),
            kind: "day", project_id: req.project._id, created_by: req.callerId || req.user.id,
            to_name: name, to_phone: String(b.to_phone || "").replace(/[^\d+]/g, "").slice(0, 15), lang,
            include: { house3d: false, floorPlans: false, sitePlan: false, price: false, contact: false },
        });
        return ok(res, view(l, req, req.project), 201);
    } catch (err) {
        console.error("day link create error:", err);
        return fail(res, 500, "Server error");
    }
};

function view(l, req, p) {
    const url = `${baseUrl(req)}/s/${l.token}`;
    const T = (x, v) => tr(l.lang || "en", x, v);
    return {
        id: l._id, to_name: l.to_name, to_phone: l.to_phone, url, lang: l.lang,
        last_sent_at: l.last_sent_at, created_at: l.createdAt,
        whatsapp: T("{name}, please send today's report for {site} here before you leave the site — it takes a minute, no app needed: {url}", { name: l.to_name, site: p ? p.name : "", url }),
    };
}

exports.list = async (req, res) => {
    try {
        const links = await ShareLink.find({ project_id: req.project._id, kind: "day", revoked: false }).sort({ createdAt: -1 }).lean();
        return ok(res, links.map((l) => view(l, req, req.project)));
    } catch (err) {
        console.error("day link list error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.revoke = async (req, res) => {
    try {
        const r = await ShareLink.updateOne({ _id: req.params.lid, project_id: req.project._id, kind: "day" }, { $set: { revoked: true } });
        if (!r.matchedCount) return fail(res, 404, "Link not found");
        return ok(res, { revoked: true });
    } catch (err) {
        console.error("day link revoke error:", err);
        return fail(res, 500, "Server error");
    }
};

function draftView(d) {
    const b = d.body || {};
    return {
        id: d._id, from_name: d.from_name, date: d.date, status: d.status, sent_at: d.createdAt,
        decided_at: d.decided_at, reason: d.reason, result: d.result,
        summary: {
            workers: (b.labour || []).reduce((a, l) => a + (Number(l.count) || 0), 0),
            labour: b.labour || [], named: (b.attendance || []).length,
            work_done: b.work_done || "", steps: (b.steps || []).length,
            received: b.received || [], used: b.used || [], photos: (b.photos || []).length, issues: b.issues || "",
        },
        body: b,
    };
}

exports.drafts = async (req, res) => {
    try {
        const status = ["pending", "approved", "rejected", "superseded"].includes(req.query.status) ? req.query.status : "pending";
        const list = await DayDraft.find({ project_id: req.project._id, status }).sort({ date: -1, createdAt: -1 }).limit(30).lean();
        return ok(res, list.map(draftView));
    } catch (err) {
        console.error("day drafts error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.approve = async (req, res) => {
    try {
        const d = await DayDraft.findOne({ _id: req.params.did, project_id: req.project._id });
        if (!d) return fail(res, 404, "Report not found");
        if (d.status !== "pending") return fail(res, 409, d.status === "approved" ? "This report was already approved — it is locked." : "This report is no longer waiting.");
        const edits = req.body && typeof req.body === "object" ? req.body : {};
        const body = { ...(d.body || {}), ...edits, date: d.date };
        const r = await subcall(dayClose.close, req, { body });
        if (r.status >= 300) return fail(res, r.status, (r.body && r.body.message) || "Could not save the report");
        d.status = "approved";
        d.decided_by = req.callerId || req.user.id;
        d.decided_at = new Date();
        d.result = r.body.data;
        if (Object.keys(edits).length) d.body = body;
        await d.save();
        return ok(res, draftView(d.toObject()));
    } catch (err) {
        console.error("day draft approve error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.reject = async (req, res) => {
    try {
        const d = await DayDraft.findOneAndUpdate(
            { _id: req.params.did, project_id: req.project._id, status: "pending" },
            { $set: { status: "rejected", decided_by: req.callerId || req.user.id, decided_at: new Date(), reason: String((req.body || {}).reason || "").slice(0, 300) } },
            { new: true },
        ).lean();
        if (!d) return fail(res, 404, "Report not found, or no longer waiting");
        return ok(res, draftView(d));
    } catch (err) {
        console.error("day draft reject error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── the public side ───────────────────────────── */

async function live(token) {
    if (!/^[A-Za-z0-9_-]{16,40}$/.test(String(token || ""))) return null;
    const l = await ShareLink.findOne({ token, kind: "day", revoked: false }).lean();
    if (!l) return null;
    const p = await Project.findOne({ _id: l.project_id, is_delete: 0 }).lean();
    if (!p) return null;
    return { l, p };
}

// every word on the page, in the link's language
const WORDS = [
    L("Today's report"), L("Who came today"), L("Same as yesterday"), L("What got done"), L("Tap the mic on your keyboard to speak it"),
    L("Material that came"), L("Material used"), L("Anything stuck or a problem?"), L("Photos"), L("Add photo"), L("Send today's report"),
    L("Sent. The builder will check it."), L("Could not send — check the signal and press send again."), L("Your report for today was already sent. Sending again replaces it."),
    L("Add"), L("qty"), L("e.g. Shuttering finished, steel started on the east side"), L("Ticked"), L("Not ticked"), L("This link is no longer active. Ask your builder for a new one."),
    L("Steps done today"), L("Nobody marked yet"), L("Sending…"),
];

const PAGE_CSS = "/s/_/day.css?v=1", PAGE_JS = "/s/_/day.js?v=1";

exports.page = async (req, res) => {
    const x = await live(req.params.token).catch(() => null);
    const lang = x ? x.l.lang || "en" : "en";
    const T = (s, v) => tr(lang, s, v);
    res.set("Cache-Control", "no-store").type("html");
    if (!x) {
        return res.status(404).send(`<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>BricksAgent</title><link rel="stylesheet" href="${PAGE_CSS}"></head><body><main class="closed"><h1>${esc(T("This link is no longer active. Ask your builder for a new one."))}</h1></main></body></html>`);
    }
    return res.send(`<!doctype html>
<html lang="${esc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0A1022">
<title>${esc(T("Today's report"))} · ${esc(x.p.name)}</title>
<meta property="og:title" content="${esc(T("Today's report"))} · ${esc(x.p.name)}">
<link rel="stylesheet" href="${PAGE_CSS}">
</head>
<body>
<main id="app" data-token="${esc(req.params.token)}"><p class="loading">…</p></main>
<script src="${PAGE_JS}"></script>
</body>
</html>`);
};

exports.data = async (req, res) => {
    try {
        const x = await live(req.params.token);
        if (!x) return fail(res, 404, "This link is no longer active.");
        const { l, p } = x;
        const lang = l.lang || "en";
        const T = (s, v) => tr(lang, s, v);
        const date = todayIST();
        const day = new Date(date);

        // who usually comes to this site: marked here in the last two weeks
        const recent = await Attendance.find({ project_id: p._id, is_delete: 0, date: { $gte: new Date(day.getTime() - 14 * DAY), $lt: day } }).sort({ date: -1 }).select("worker_id status date").lean();
        const lastDay = recent.length ? new Date(recent[0].date).toISOString().slice(0, 10) : null;
        const ids = [...new Set(recent.map((r) => String(r.worker_id)))];
        const workers = ids.length ? await Worker.find({ _id: { $in: ids }, is_delete: 0 }).select("name trade").lean() : [];
        const crew = workers.map((w) => ({
            id: w._id, name: w.name, trade: w.trade,
            last: recent.some((r) => String(r.worker_id) === String(w._id) && new Date(r.date).toISOString().slice(0, 10) === lastDay && r.status !== "absent"),
        }));

        const lastLog = await DailyLog.findOne({ project_id: p._id, is_delete: 0, log_date: { $lt: day } }).sort({ log_date: -1 }).select("labour work_done").lean();
        const moves = await MaterialMove.find({ project_id: p._id, is_delete: { $ne: 1 }, date: { $gte: new Date(day.getTime() - 45 * DAY) } }).sort({ date: -1 }).limit(40).select("material label unit").lean();
        const seen = new Set(); const materials = [];
        for (const m of moves) { const k = m.material || m.label; if (k && !seen.has(k)) { seen.add(k); materials.push({ material: m.material, label: T(m.label || m.material), unit: m.unit }); } if (materials.length >= 5) break; }

        const now = (p.phases || []).find((s) => s.status === "in_progress");
        const steps = openSteps(now).slice(0, 4).map((s) => ({ key: s.key, title: T(s.title || s.name || s.key) }));
        const sent = await DayDraft.exists({ link_id: l._id, date, status: { $in: ["pending", "approved"] } });

        const words = {}; for (const w of WORDS) words[w] = T(w);
        return ok(res, {
            site: p.name, to_name: l.to_name, date, lang,
            stage: now ? { key: now.key, name: T(now.name) } : null, steps,
            trades: TRADES.map((k) => ({ key: k, label: T(k.charAt(0).toUpperCase() + k.slice(1)) })),
            last_labour: lastLog ? (lastLog.labour || []).filter((x2) => x2.count).map((x2) => ({ trade: x2.trade, count: x2.count })) : [],
            last_work: lastLog ? lastLog.work_done || "" : "",
            crew, materials, already_sent: !!sent, words,
        });
    } catch (err) {
        console.error("day link data error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.submit = async (req, res) => {
    try {
        const x = await live(req.params.token);
        if (!x) return fail(res, 404, "This link is no longer active.");
        const { l, p } = x;
        const b = req.body || {};
        const date = todayIST();
        let photos = [];
        try { photos = checkFiles(Array.isArray(b.photos) ? b.photos.slice(0, 4) : [], { max: 4 }); } catch (e) { if (e instanceof UploadError) return fail(res, 400, e.message); throw e; }
        if (photos.length) photos = await storeFiles(photos, "day_reports");

        const num = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
        const labour = (Array.isArray(b.labour) ? b.labour : []).filter((r) => r && r.trade && num(r.count, 500) > 0).slice(0, 12).map((r) => ({ trade: String(r.trade).slice(0, 30), count: num(r.count, 500) }));
        const crewIds = new Set((await Attendance.find({ project_id: p._id, is_delete: 0, date: { $gte: new Date(Date.now() - 15 * DAY) } }).distinct("worker_id")).map(String));
        const attendance = (Array.isArray(b.present) ? b.present : []).map(String).filter((id) => crewIds.has(id)).slice(0, 100).map((id) => ({ worker_id: id, status: "present" }));
        const now = (p.phases || []).find((s) => s.status === "in_progress");
        const stepKeys = new Set(openSteps(now).map((s) => s.key));
        const steps = (Array.isArray(b.steps) ? b.steps : []).map(String).filter((k) => stepKeys.has(k)).slice(0, 6).map((k) => ({ step_key: k }));
        const mats = (list) => (Array.isArray(list) ? list : []).filter((m) => m && (m.material || m.label) && Number(m.qty) > 0).slice(0, 6)
            .map((m) => ({ material: String(m.material || "").slice(0, 40), label: String(m.label || m.material).slice(0, 60), unit: String(m.unit || "").slice(0, 12), qty: Number(m.qty) }));
        const body = {
            date, labour, attendance, steps, stage_key: now && steps.length ? now.key : "",
            work_done: String(b.work_done || "").trim().slice(0, 2000), issues: String(b.issues || "").trim().slice(0, 1000),
            received: mats(b.received), used: mats(b.used), photos,
        };
        if (!labour.length && !attendance.length && !body.work_done && !photos.length && !steps.length) return fail(res, 400, "Add who came, what got done or a photo.");

        // a second report today replaces the waiting one; an approved day stays locked
        if (await DayDraft.exists({ link_id: l._id, date, status: "approved" })) return fail(res, 409, "Today's report was already approved. Tell the builder what changed.");
        await DayDraft.updateMany({ link_id: l._id, date, status: "pending" }, { $set: { status: "superseded" } });
        const d = await DayDraft.create({ project_id: p._id, link_id: l._id, from_name: l.to_name, date, body });
        await ShareLink.updateOne({ _id: l._id }, { $set: { last_sent_at: new Date() } });
        try {
            const { notifyUsers } = require("../Utils/projectNotify");
            await notifyUsers([p.builder_id], { projectId: p._id, title: `${l.to_name} sent today's report`, body: `${p.name} · ${labour.reduce((a, r) => a + r.count, 0)} on site — tap to approve`, kind: "day_report", route: "/home" });
        } catch (e) { console.error("day report notify (non-fatal):", e.message); }
        return ok(res, { id: d._id, status: "pending" }, 201);
    } catch (err) {
        console.error("day link submit error:", err);
        return fail(res, 500, "Server error");
    }
};
