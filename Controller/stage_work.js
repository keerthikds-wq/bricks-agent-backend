/**
 * Inside a stage, and the site's day around it — the Stages screens.
 *
 *   GET   /:pid/stages/board                 the builder's morning page: who's on site, today so far,
 *                                            the next pour (slab day), days lost and one way to win them
 *                                            back, money in and out this week
 *   GET   /:pid/stages/today                 the supervisor's day: tasks, who's here, what's coming
 *   GET   /:pid/stages/:key/work             one stage: steps, materials, money, photos, people, alerts
 *   PATCH /:pid/stages/:key/steps/:step      tick / untick / skip a step (with a photo and a note)
 *   PATCH /:pid/stages/:key/plan             slab-day prep, the pour date, people, alerts, mason teams
 *   GET   /:pid/stages/:key/story            what the owner sees: photos, checks, the stage payment, next
 *   POST  /:pid/stages/:key/film-link        a WhatsApp link to the stage film (/f/<token>)
 *
 * Steps come from Utils/stageWork. The stage is done when the last step is ticked by
 * a person — that raises the stage payment (Controller/stages.applyStatus). Records
 * can tick a step on their own (a curing log means the pour happened; a passed site
 * check signs a gate), but never finish a stage: a payment to the owner is a person's call.
 *
 * Builder costs never reach the owner: `money` is the builder's only, and the story
 * carries the owner's own payment and nothing else.
 */
const mongoose = require("mongoose");
const Project = require("../Model/Project");
const ProjectPayment = require("../Model/ProjectPayment");
const ProjectUpdate = require("../Model/ProjectUpdate");
const DailyLog = require("../Model/DailyLog");
const LedgerEntry = require("../Model/LedgerEntry");
const Attendance = require("../Model/Attendance");
const MaterialMove = require("../Model/MaterialMove");
const CuringLog = require("../Model/CuringLog");
const SiteCheck = require("../Model/SiteCheck");
const ProjectMember = require("../Model/ProjectMember");
const User = require("../Model/User");
const { stepsFor, needFor, catchUp, WHY, HAND_WORK } = require("../Utils/stageWork");
const { MATERIALS } = require("../Utils/materialNorms");
const { ensureStages } = require("../Utils/stageStore");
const { checkFiles, storeFiles, UploadError } = require("../Utils/upload");
const { record, needsConfirm, refuse } = require("../Utils/entryEdit");
const { t: tr, langOf } = require("../Utils/i18n");
const { callerId } = require("../Middleware/projectAccess");
const { emitToProject } = require("../Utils/realtime");
const stagesCtl = require("./stages");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });

const DAY = 864e5;
const IST = 5.5 * 3600e3;
const istDate = (d = Date.now()) => new Date(new Date(d).getTime() + IST).toISOString().slice(0, 10);
const istMidnight = (d = Date.now()) => new Date(Date.parse(istDate(d) + "T00:00:00Z") - IST);
const hhmm = (d) => new Date(new Date(d).getTime() + IST).toISOString().slice(11, 16);
const daysBetween = (a, b) => Math.round((istMidnight(b) - istMidnight(a)) / DAY);
const isBuilder = (req) => req.projectRole === "builder" || req.projectRole === "admin";
const rupees = (paise) => Math.round((Number(paise) || 0) / 100);
const oid = (x) => new mongoose.Types.ObjectId(String(x));

/* ── Steps ─────────────────────────────────────────────────────────────────────────── */

/** A stage's steps, made from the library the first time; planned dates spread over the stage's window. */
function stepsOf(stage) {
    if (Array.isArray(stage.steps) && stage.steps.length) return { steps: stage.steps.map((s) => ({ ...s })), made: false };
    const lib = stepsFor(stage);
    const total = lib.reduce((a, s) => a + (s.days || 1), 0) || 1;
    const ps = stage.planned_start ? new Date(stage.planned_start).getTime() : null;
    const pe = stage.planned_end ? new Date(stage.planned_end).getTime() : null;
    const span = ps != null && pe != null ? Math.max(0, pe - ps) + DAY : null;
    let at = ps;
    const done = stage.status === "completed";
    const steps = lib.map((s) => {
        const len = span != null ? (span * (s.days || 1)) / total : 0;
        const planned = at != null ? new Date(at) : null;
        if (at != null) at += len;
        return {
            key: s.key, name: s.name, kind: s.kind, days: s.days || 1, why: s.why || null,
            status: done ? "done" : "pending", planned,
            done_at: done ? stage.completed_at || null : null, done_by: null, note: "", auto: done ? "stage" : "",
        };
    });
    return { steps, made: true };
}

const closed = (st) => st.status === "done" || st.status === "skipped";
/** The gate a step waits for: an unsigned check before it. */
const blockerOf = (steps, i) => steps.slice(0, i).find((s) => s.kind === "gate" && !closed(s)) || null;

/** The check template whose passed run signs each gate. */
const GATE_CHECK = { pit_check: ["planning", "foundation"], ftg_check: ["foundation"], col_check: ["structure"], prepour: ["structure", "roofing"], ptest: ["services"], snag: ["handover"] };
const CURING_TYPE = (key) => (key.startsWith("slab_") ? "slab" : key.startsWith("columns_") ? "column" : key === "footings" ? "footing" : key === "plinth" ? "beam" : null);

/**
 * Steps the site's own records prove, ticked: a curing log of this stage's element →
 * its pour happened (and, once the curing days are over, the curing is done); a site
 * check of the right kind, finished with no critical fail → the gate is signed.
 * Returns true when something changed.
 */
async function autoTick(project, stage, steps, cache) {
    if (stage.status === "completed") return false;
    let changed = false;
    const since = stage.started_at ? new Date(stage.started_at).getTime() - 2 * DAY : stage.planned_start ? new Date(stage.planned_start).getTime() - 7 * DAY : null;
    if (since == null) return false;
    const type = CURING_TYPE(stage.key);
    if (type) {
        if (!cache.curing) cache.curing = await CuringLog.find({ project_id: project._id, is_delete: { $ne: 1 } }).lean();
        const log = cache.curing.filter((l) => l.element_type === type && new Date(l.poured_on).getTime() >= since).sort((a, b) => new Date(a.poured_on) - new Date(b.poured_on))[0];
        if (log) {
            const pour = steps.find((s) => s.kind === "pour" && s.status === "pending" && /pour/.test(s.key));
            if (pour) { Object.assign(pour, { status: "done", done_at: log.poured_on, auto: "curing_log" }); changed = true; }
            const cure = steps.find((s) => s.kind === "curing" && s.status === "pending");
            if (cure) {
                const { curingView } = require("./site_checks");
                const v = curingView(log);
                cure.progress = { day: Math.max(0, Math.min(v.required_days, v.day_number)), of: v.required_days, watered_today: v.watered_today, missed: v.missed.length, curing_id: String(log._id) };
                if (v.finished) { Object.assign(cure, { status: "done", done_at: new Date(Date.parse(v.last_day + "T12:00:00Z")), auto: "curing_log" }); changed = true; }
            }
        }
    }
    for (const g of steps.filter((s) => s.kind === "gate" && s.status === "pending" && GATE_CHECK[s.key])) {
        if (!cache.checks) cache.checks = await SiteCheck.find({ project_id: project._id, status: "done", is_delete: { $ne: 1 } }).select("template_key completed_at items title").lean();
        const run = cache.checks.find((r) => GATE_CHECK[g.key].includes(r.template_key) && r.completed_at && new Date(r.completed_at).getTime() >= since
            && !(r.items || []).some((it) => it.critical && it.result === "fail"));
        if (run) { Object.assign(g, { status: "done", done_at: run.completed_at, auto: "site_check" }); changed = true; }
    }
    return changed;
}

function stepView(st, i, steps, T, names) {
    const blocker = st.status === "pending" ? blockerOf(steps, i) : null;
    const w = st.why && WHY[st.why] ? WHY[st.why] : null;
    return {
        key: st.key, name: T(st.name), kind: st.kind, status: st.status, days: st.days || 1,
        planned: st.planned || null, done_at: st.done_at || null,
        done_by: st.done_by ? names.get(String(st.done_by)) || "" : "",
        auto: st.auto ? T(st.auto === "curing_log" ? "From the curing log" : st.auto === "site_check" ? "From the site check" : "With the stage") : "",
        note: st.note || "", photos: st.photos || [],
        waits_for: blocker ? T(blocker.name) : null,
        progress: st.progress || null,
        why: w ? { see: T(w.see), so: T(w.so), why: T(w.why), ref: w.ref, art: w.art } : null,
    };
}

async function namesOf(ids) {
    const list = [...new Set(ids.filter(Boolean).map(String))];
    if (!list.length) return new Map();
    const us = await User.find({ _id: { $in: list } }).select("name").lean();
    return new Map(us.map((u) => [String(u._id), u.name || ""]));
}

/* ── Materials for one stage ───────────────────────────────────────────────────────── */

async function materialsOf(project, stage, T, stockCache) {
    const need = needFor(stage, project);
    if (!need) return null;
    const { stockOf } = require("./site_materials");
    const stock = stockCache.map || (stockCache.map = await stockOf(project._id));
    let used = new Map();
    if (stage.started_at) {
        const rows = await MaterialMove.aggregate([
            { $match: { project_id: oid(project._id), is_delete: 0, kind: "used", date: { $gte: new Date(stage.started_at), ...(stage.completed_at ? { $lte: new Date(new Date(stage.completed_at).getTime() + DAY) } : {}) } } },
            { $group: { _id: "$material", qty: { $sum: "$qty" } } },
        ]);
        used = new Map(rows.map((r) => [r._id, r.qty]));
    }
    const lastIn = await MaterialMove.aggregate([
        { $match: { project_id: oid(project._id), is_delete: 0, kind: "received", party: { $ne: "" } } },
        { $sort: { date: -1 } },
        { $group: { _id: "$material", party: { $first: "$party" }, date: { $first: "$date" } } },
    ]);
    const supplier = new Map(lastIn.map((r) => [r._id, r.party]));
    const done = stage.status === "completed";
    const items = need.items.map(({ material, qty }) => {
        const m = MATERIALS[material] || { label: material, unit: "" };
        const have = stock.get(material)?.in_stock ?? 0;
        const u = used.get(material) || 0;
        const left = done ? 0 : Math.max(0, qty - u);
        const gap = done ? 0 : Math.max(0, Math.round((left - have) * 10) / 10);
        return { material, label: T(m.label), unit: m.unit, need: qty, used: Math.round(u * 10) / 10, on_site: Math.round(have * 10) / 10, gap, short: gap > 0, supplier: supplier.get(material) || "" };
    });
    return { label: need.label, basis: T("About how much, from the floor size — record measured work for exact figures."), rule: need.basis, concrete_cum: need.concrete_cum, items };
}

/* ── Money for one stage (builder only) ────────────────────────────────────────────── */

async function moneyOf(project, stage, phases) {
    const totalW = phases.reduce((a, s) => a + (Number(s.weight) || 5), 0) || 1;
    const budget = Number(project.budget) > 0 ? Math.round((Number(project.budget) * (Number(stage.weight) || 5)) / totalW) : null;
    const linked = await ProjectPayment.find({ project_id: project._id, phase_key: stage.key, is_delete: 0, status: { $ne: "cancelled" } }).select("amount status").lean();
    const owner = linked.reduce((a, p) => a + (Number(p.amount) || 0), 0);
    if (!stage.started_at) return { budget, spent: 0, by: [], labour: null, owner_pays: owner || null, shared: false, window: null };
    const from = istMidnight(stage.started_at);
    const to = stage.completed_at ? new Date(istMidnight(stage.completed_at).getTime() + DAY) : new Date();
    const rows = await LedgerEntry.aggregate([
        { $match: { project_id: oid(project._id), direction: "out", status: { $ne: "cancelled" }, is_delete: { $ne: 1 }, occurred_on: { $gte: from, $lt: to } } },
        { $group: { _id: "$category", paise: { $sum: "$amount_paise" } } },
    ]);
    const att = await Attendance.aggregate([
        { $match: { project_id: oid(project._id), is_delete: { $ne: 1 }, status: { $in: ["present", "half_day"] }, date: { $gte: from, $lt: to } } },
        { $group: { _id: null, days: { $sum: { $cond: [{ $eq: ["$status", "half_day"] }, 0.5, 1] } }, paise: { $sum: "$amount_paise" } } },
    ]);
    // another stage running in the same days shares this money: said, not hidden
    const shared = phases.some((s) => s.key !== stage.key && s.started_at && new Date(s.started_at) < to && (!s.completed_at || new Date(s.completed_at) > from));
    const spent = rows.reduce((a, r) => a + rupees(r.paise), 0);
    return {
        budget, spent,
        by: rows.map((r) => ({ category: r._id, amount: rupees(r.paise) })).sort((a, b) => b.amount - a.amount),
        labour: att[0] ? { days: att[0].days, wages: rupees(att[0].paise) } : null,
        owner_pays: owner || null,
        shared,
        window: { from, to: stage.completed_at ? to : null },
    };
}

/* ── Photos of a stage ─────────────────────────────────────────────────────────────── */

async function photosOf(project, stage, steps) {
    const out = [];
    for (const st of steps) for (const u of st.photos || []) out.push({ url: u, at: st.done_at, caption: st.name });
    if (stage.started_at) {
        const from = istMidnight(stage.started_at);
        const to = stage.completed_at ? new Date(istMidnight(stage.completed_at).getTime() + 2 * DAY) : new Date(Date.now() + DAY);
        const [ups, logs] = await Promise.all([
            ProjectUpdate.find({ project_id: project._id, is_delete: 0, createdAt: { $gte: from, $lt: to }, images: { $ne: [] } }).select("images title createdAt").sort({ createdAt: 1 }).lean(),
            DailyLog.find({ project_id: project._id, is_delete: 0, log_date: { $gte: from, $lt: to }, images: { $ne: [] } }).select("images work_done log_date").sort({ log_date: 1 }).lean(),
        ]);
        for (const u of ups) for (const url of u.images) out.push({ url, at: u.createdAt, caption: u.title });
        for (const l of logs) for (const url of l.images) out.push({ url, at: l.log_date, caption: (l.work_done || "").slice(0, 60) });
    }
    const seen = new Set();
    return out.filter((p) => (seen.has(p.url) ? false : seen.add(p.url))).sort((a, b) => new Date(a.at || 0) - new Date(b.at || 0));
}

/* ── Loading a stage, with its steps made and the records' ticks saved ─────────────── */

async function loadStage(project, key) {
    const p = await ensureStages(project);
    const phases = (p.phases || []).map((s) => ({ ...s }));
    const i = phases.findIndex((s) => s.key === key);
    if (i < 0) return { p, phases, i };
    const { steps, made } = stepsOf(phases[i]);
    const ticked = await autoTick(p, phases[i], steps, {});
    if (phases[i].status === "pending" && steps.some((s) => s.status === "done")) Object.assign(phases[i], { status: "in_progress", started_at: phases[i].started_at || steps.find((s) => s.done_at)?.done_at || new Date() });
    phases[i].steps = steps;
    if (made || ticked) await Project.updateOne({ _id: p._id }, { $set: { [`phases.${i}.steps`]: steps.map(({ progress, ...s }) => s), [`phases.${i}.status`]: phases[i].status, [`phases.${i}.started_at`]: phases[i].started_at || null } });
    return { p, phases, i };
}

const ALERTS = { slip: true, eve_pour: true, morning_tasks: true, owner_done: false };
const PREP = ["mixer", "crew", "pooja"];

// GET /:pid/stages/:key/work
exports.work = async (req, res) => {
    try {
        const T = (x, v) => tr(langOf(req), x, v);
        const { p, phases, i } = await loadStage(req.project, req.params.key);
        if (i < 0) return fail(res, 404, "No such stage on this site");
        const stage = phases[i];
        const steps = stage.steps;
        const names = await namesOf(steps.map((s) => s.done_by));
        const builder = isBuilder(req);
        const client = req.projectRole === "client";
        const list = (await stagesCtl.view({ ...p, phases }, req)).stages;
        const row = list[i];
        const [materials, money, photos] = await Promise.all([
            client ? null : materialsOf(p, stage, T, {}),
            builder ? moneyOf(p, stage, phases) : null,
            photosOf(p, stage, steps),
        ]);
        let team = [];
        if (builder) {
            const ms = await ProjectMember.find({ project_id: p._id, status: { $ne: "removed" }, role: { $in: ["field_staff", "vendor"] } }).select("user_id role staff_type trade").lean();
            const nm = await User.find({ _id: { $in: ms.map((m) => m.user_id) } }).select("name phone").lean();
            const by = new Map(nm.map((u) => [String(u._id), u]));
            team = ms.map((m) => ({ user_id: m.user_id, name: by.get(String(m.user_id))?.name || "", phone: by.get(String(m.user_id))?.phone || "", role: m.staff_type === "site_engineer" ? "engineer" : m.staff_type === "contractor" || m.role === "vendor" ? "subcontractor" : "supervisor", trade: m.trade || "" })).filter((x) => x.name);
        }
        const doneSteps = steps.filter(closed).length;
        return ok(res, {
            stage: row,
            steps: steps.map((st, k) => stepView(st, k, steps, T, names)),
            steps_done: doneSteps, steps_total: steps.length,
            stages_total: phases.length,
            ready_to_finish: stage.status !== "completed" && doneSteps === steps.length,
            materials,
            money,
            photos: photos.slice(-40).reverse(),
            people: stage.people || [],
            team,
            alerts: { ...ALERTS, ...(stage.alerts || {}) },
            prep: Object.fromEntries(PREP.map((k) => [k, !!(stage.prep && stage.prep[k])])),
            pour_at: stage.pour_at || null,
            crews: stage.crews || 1,
            can_edit: builder,
            can_tick: builder || req.projectRole === "field_staff",
        });
    } catch (err) {
        console.error("stage work error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /:pid/stages/:key/steps/:step   { status: done|pending|skipped, note?, photos?, date?, confirm? }
exports.tick = async (req, res) => {
    try {
        const T = (x, v) => tr(langOf(req), x, v);
        const { p, phases, i } = await loadStage(req.project, req.params.key);
        if (i < 0) return fail(res, 404, "No such stage on this site");
        const stage = phases[i];
        const steps = stage.steps.map(({ progress, ...s }) => ({ ...s }));
        const k = steps.findIndex((s) => s.key === req.params.step);
        if (k < 0) return fail(res, 404, "No such step in this stage");
        const st = steps[k];
        const b = req.body || {};
        const builder = isBuilder(req);
        const status = b.status || "done";
        if (!["done", "pending", "skipped"].includes(status)) return fail(res, 400, "A step is done, pending or skipped.");
        if (status === "skipped" && !builder) return fail(res, 403, "Only the builder can skip a step.");
        if (st.kind === "gate" && status !== "pending" && !builder) return fail(res, 403, T("The builder or the engineer signs this check — run the site check, or ask the builder."));
        // staff: their own ticks, within a day (Utils/entryEdit's rule)
        if (!builder && status === "pending" && st.done_by && String(st.done_by) !== String(callerId(req))) return fail(res, 403, "Only the builder can undo someone else's tick.");
        let photos = [];
        try { photos = checkFiles(b.photos, { max: 4 }); } catch (e) { if (e instanceof UploadError) return fail(res, 400, e.message); throw e; }
        if (status === "done") {
            const blocker = blockerOf(steps, k);
            if (blocker) {
                if (!builder) return fail(res, 409, T("This waits for: {name}", { name: T(blocker.name) }), { waits_for: blocker.key });
                const c = needsConfirm(req, T("{name} isn't signed yet. Tick this step anyway?", { name: T(blocker.name) }));
                if (c) return refuse(res, c);
            }
        }
        const at = b.date && !isNaN(Date.parse(b.date)) ? new Date(b.date) : new Date();
        const before = { status: st.status, note: st.note };
        if (status === "done") {
            const urls = photos.length ? await storeFiles(photos, `bricksagent/projects/${p._id}/stages`) : [];
            Object.assign(st, { status: "done", done_at: at, done_by: callerId(req), auto: "", photos: [...(st.photos || []), ...urls] });
            if (b.note != null) st.note = String(b.note).slice(0, 500);
            // the tick becomes a feed post, so the owner and the stage film see it
            try {
                const { authorOf } = require("./project_collab");
                const up = await ProjectUpdate.create({
                    project_id: p._id, title: `${T(st.name)} — ${T(stage.name)}`, description: st.note || "",
                    category: st.kind === "gate" ? "inspection" : "progress", images: st.photos || [], ...(await authorOf(req)),
                });
                st.update_id = up._id;
                emitToProject(p._id, "update:new", { update: up });
            } catch (e) { console.error("step post (non-fatal):", e.message); }
        } else if (status === "skipped") {
            Object.assign(st, { status: "skipped", done_at: at, done_by: callerId(req), auto: "" });
        } else {
            if (st.update_id) await ProjectUpdate.updateOne({ _id: st.update_id }, { $set: { is_delete: 1, deleted_at: new Date(), deleted_by: callerId(req) } }).catch(() => {});
            Object.assign(st, { status: "pending", done_at: null, done_by: null, auto: "", update_id: null });
        }
        stage.steps = steps;
        record(stage, { [`step:${st.key}`]: [before.status, st.status] }, req);

        // the stage follows its steps: first tick starts it, the last (by a person) finishes it,
        // an untick on a finished stage opens it again (asking first if its payment was raised)
        let finished = false, unraised = [];
        const allClosed = steps.every(closed);
        let next = stage.status;
        if (status !== "pending" && stage.status === "pending") next = "in_progress";
        if (status !== "pending" && allClosed && stage.status !== "completed") next = "completed";
        if (status === "pending" && stage.status === "completed") next = "in_progress";
        if (next !== stage.status) {
            const r = await stagesCtl.applyStatus(req, p, phases, i, next, { at: next === "completed" ? at : null });
            if (r.refused) return refuse(res, r.refused);
            finished = r.finished; unraised = r.unraised;
        }
        await Project.updateOne({ _id: p._id }, { $set: { phases } });
        const after = await stagesCtl.afterStatus(req, p, phases, i, finished);
        emitToProject(p._id, "project:step", { key: stage.key, step: st.key, status: st.status });
        const names = await namesOf(steps.map((s) => s.done_by));
        return ok(res, {
            step: stepView(st, k, steps, T, names),
            steps: steps.map((s, j) => stepView(s, j, steps, T, names)),
            stage_status: stage.status, progress: after.progress,
            finished, raised: after.raised, unraised,
        });
    } catch (err) {
        console.error("step tick error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /:pid/stages/:key/plan   { prep?: { mixer, crew, pooja }, pour_at?, people?, alerts?, crews? }
exports.plan = async (req, res) => {
    try {
        const p = await ensureStages(req.project);
        const phases = (p.phases || []).map((s) => ({ ...s }));
        const i = phases.findIndex((s) => s.key === req.params.key);
        if (i < 0) return fail(res, 404, "No such stage on this site");
        const s = phases[i];
        const b = req.body || {};
        const builder = isBuilder(req);
        if (!builder && Object.keys(b).some((k) => !["prep", "confirm"].includes(k))) return fail(res, 403, "Only the builder can change this.");
        const changes = {};
        if (b.prep && typeof b.prep === "object") {
            const prep = { ...(s.prep || {}) };
            for (const k of PREP) if (k in b.prep) prep[k] = !!b.prep[k];
            changes.prep = [s.prep || null, prep]; s.prep = prep;
        }
        if (builder) {
            if ("pour_at" in b) {
                const d = b.pour_at ? new Date(b.pour_at) : null;
                if (d && isNaN(d)) return fail(res, 400, "That date isn't a date.");
                changes.pour_at = [s.pour_at || null, d]; s.pour_at = d;
            }
            if (Array.isArray(b.people)) {
                const people = b.people.slice(0, 12).map((x) => ({
                    role: ["supervisor", "subcontractor", "engineer", "other"].includes(x.role) ? x.role : "other",
                    name: String(x.name || "").trim().slice(0, 60), phone: String(x.phone || "").replace(/[^\d+]/g, "").slice(0, 15),
                    user_id: x.user_id && mongoose.isValidObjectId(x.user_id) ? x.user_id : null, note: String(x.note || "").slice(0, 80),
                })).filter((x) => x.name);
                changes.people = [(s.people || []).length, people.length]; s.people = people;
            }
            if (b.alerts && typeof b.alerts === "object") {
                const a = { ...ALERTS, ...(s.alerts || {}) };
                for (const k of Object.keys(ALERTS)) if (k in b.alerts) a[k] = !!b.alerts[k];
                changes.alerts = [s.alerts || null, a]; s.alerts = a;
            }
            if (b.crews != null) {
                const c = Math.max(1, Math.min(4, Math.round(Number(b.crews) || 1)));
                const was = s.crews || 1;
                if (c !== was) {
                    // more mason teams on hand work: this stage's days shrink, everything after moves up
                    if (!HAND_WORK.test(s.key)) return fail(res, 400, "Extra teams only shorten hand work — walls, plaster, tiling, painting.");
                    const w0 = Number(s.weight) || 6;
                    const w1 = Math.max(1, Math.round((w0 * (1 + (was - 1) * 0.5)) / (1 + (c - 1) * 0.5)));
                    const shift = (w0 - w1) * DAY;
                    s.weight = w1; s.crews = c;
                    if (s.planned_end) s.planned_end = new Date(new Date(s.planned_end).getTime() - shift);
                    for (let j = i + 1; j < phases.length; j++) {
                        if (phases[j].status === "completed") continue;
                        if (phases[j].planned_start) phases[j].planned_start = new Date(new Date(phases[j].planned_start).getTime() - shift);
                        if (phases[j].planned_end) phases[j].planned_end = new Date(new Date(phases[j].planned_end).getTime() - shift);
                    }
                    changes.crews = [was, c];
                    changes.weight = [w0, w1];
                }
            }
        }
        if (!Object.keys(changes).length) return ok(res, { saved: false });
        record(s, changes, req);
        await Project.updateOne({ _id: p._id }, { $set: { phases } });
        emitToProject(p._id, "project:stages", { key: s.key });
        return ok(res, { saved: true, prep: s.prep || {}, pour_at: s.pour_at || null, people: s.people || [], alerts: { ...ALERTS, ...(s.alerts || {}) }, crews: s.crews || 1, weight: s.weight, planned_end: s.planned_end || null });
    } catch (err) {
        console.error("stage plan error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ── The builder's morning page ────────────────────────────────────────────────────── */

/** How late the site is, and where the days went: each stage's own slip, added up. */
function slipOf(list, now = Date.now()) {
    let last = 0;
    const from = [];
    for (const s of list) {
        const pe = s.planned_end ? new Date(s.planned_end).getTime() : null;
        if (pe == null) continue;
        let late = null;
        if (s.status === "completed" && s.completed_at) late = Math.round((new Date(s.completed_at).getTime() - pe) / DAY);
        else if (s.status === "in_progress") late = Math.max(Math.round((istMidnight(now).getTime() - pe) / DAY), s.started_at && s.planned_start ? Math.round((new Date(s.started_at).getTime() - new Date(s.planned_start).getTime()) / DAY) : 0);
        if (late == null) continue;
        const add = late - last;
        if (add > 0) from.push({ key: s.key, name: s.name, days: add, now: s.status === "in_progress" });
        if (s.status === "completed" || late > last) last = Math.max(last, late);
    }
    return { days: Math.max(0, last), from };
}

async function weatherFor(project, lang) {
    try {
        const { siteWeather } = require("./weather");
        return await Promise.race([siteWeather(project, { lang }), new Promise((r) => setTimeout(() => r(null), 4000))]);
    } catch (_) {
        return null;
    }
}

/** Today on site so far: posts, logs, deliveries, attendance, watering, checks, steps — oldest first. */
async function todaySoFar(project, phases, T) {
    const from = istMidnight();
    const pid = project._id;
    const [ups, logs, moves, att, cur, runs] = await Promise.all([
        ProjectUpdate.find({ project_id: pid, is_delete: 0, createdAt: { $gte: from } }).select("title author_name createdAt category").lean(),
        DailyLog.find({ project_id: pid, is_delete: 0, createdAt: { $gte: from } }).select("work_done total_workers author_name createdAt").lean(),
        MaterialMove.find({ project_id: pid, is_delete: 0, createdAt: { $gte: from } }).select("material label unit qty kind party createdAt").lean(),
        Attendance.find({ project_id: pid, is_delete: { $ne: 1 }, date: { $gte: from, $lt: new Date(from.getTime() + DAY) } }).select("status createdAt").lean(),
        CuringLog.find({ project_id: pid, is_delete: { $ne: 1 }, watered: istDate() }).select("element updatedAt").lean(),
        SiteCheck.find({ project_id: pid, status: "done", completed_at: { $gte: from }, is_delete: { $ne: 1 } }).select("title items completed_at").lean(),
    ]);
    const ev = [];
    // a step tick is already a post: shown once, as the post
    for (const u of ups) ev.push({ at: u.createdAt, icon: u.category === "inspection" ? "clipboard" : u.category === "material" ? "truck" : "camera", text: u.title, by: u.author_name || "" });
    for (const l of logs) ev.push({ at: l.createdAt, icon: "memo", text: l.work_done ? T("Daily log: {w}", { w: l.work_done.slice(0, 50) }) : T("Daily log · {n} workers", { n: l.total_workers || 0 }), by: l.author_name || "" });
    for (const m of moves) {
        const label = m.label || (MATERIALS[m.material] ? T(MATERIALS[m.material].label) : m.material);
        const qty = `${Math.round(m.qty * 10) / 10} ${m.unit}`;
        if (m.kind === "received") ev.push({ at: m.createdAt, icon: "truck", text: m.party ? T("{qty} {what} from {party}", { qty, what: label, party: m.party }) : T("{qty} {what} came in", { qty, what: label }), by: "" });
        else if (m.kind === "used") ev.push({ at: m.createdAt, icon: "package", text: T("{qty} {what} used", { qty, what: label }), by: "" });
    }
    if (att.length) {
        const n = att.reduce((a, r) => a + (r.status === "present" ? 1 : r.status === "half_day" ? 0.5 : 0), 0);
        const first = att.reduce((a, r) => (!a || r.createdAt < a ? r.createdAt : a), null);
        if (n) ev.push({ at: first, icon: "worker", text: T("{n} marked present", { n }), by: "" });
    }
    for (const c of cur) ev.push({ at: c.updatedAt, icon: "hourglass", text: T("{what} watered", { what: c.element }), by: "" });
    for (const r of runs) {
        const pass = (r.items || []).filter((x) => x.result === "pass").length;
        ev.push({ at: r.completed_at, icon: "shield", text: T("{title} check · {pass} of {total} passed", { title: r.title, pass, total: (r.items || []).length }), by: "" });
    }
    return ev.filter((e) => e.at).sort((a, b) => new Date(a.at) - new Date(b.at)).map((e) => ({ ...e, time: hhmm(e.at) }));
}

/** The next pour, and what stands between the site and it. */
async function nextPour(project, phases, T, weather) {
    const order = [...phases.filter((s) => s.status === "in_progress"), ...phases.filter((s) => s.status === "pending").slice(0, 2)];
    for (const s of order) {
        const { steps } = stepsOf(s);
        await autoTick(project, s, steps, {});
        const k = steps.findIndex((x) => x.kind === "pour" && x.status === "pending");
        if (k < 0) continue;
        const pour = steps[k];
        const date = s.pour_at || pour.planned || null;
        const daysTo = date ? daysBetween(Date.now(), date) : null;
        if (s.status !== "in_progress" && (daysTo == null || daysTo > 10)) continue;
        const items = steps.slice(0, k).filter((x) => x.status !== "skipped").map((x) => ({
            kind: x.kind === "gate" ? "gate" : "step", ok: x.status === "done",
            label: T(x.name), detail: x.status === "done" ? (x.done_at ? T("Done {d}", { d: istDate(x.done_at).slice(5).split("-").reverse().join("/") }) : T("Done")) : x.kind === "gate" ? T("Not signed yet") : T("Not yet"),
            step_key: x.key,
        }));
        const prep = s.prep || {};
        items.push(
            { kind: "prep", key: "mixer", ok: !!prep.mixer, label: T("Mixer and vibrator booked"), detail: prep.mixer ? T("Booked") : T("Tap when booked") },
            { kind: "prep", key: "crew", ok: !!prep.crew, label: T("Crew told the time"), detail: prep.crew ? T("Everyone knows") : T("Send the time on WhatsApp") },
            { kind: "prep", key: "pooja", ok: !!prep.pooja, label: T("Pooja things ready"), detail: T("Coconut, flowers, sweets for the crew") },
        );
        const mats = await materialsOf(project, s, T, {});
        const cement = mats && mats.items.find((x) => x.material === "cement");
        if (cement) items.push({ kind: "material", ok: !cement.short, label: cement.short ? T("Cement {n} bags short", { n: Math.ceil(cement.gap) }) : T("Cement enough"), detail: T("Needs {need} · {have} on site", { need: Math.round(cement.need), have: Math.round(cement.on_site) }), gap: cement.short ? Math.ceil(cement.gap) : 0, supplier: cement.supplier || "" });
        if (weather && weather.located && date) {
            const day = (weather.days || []).find((d) => d.date === istDate(date));
            if (day) items.push({ kind: "weather", ok: day.verdict === "go", warn: day.verdict !== "go", label: day.label, detail: day.why || "" });
        }
        return {
            stage_key: s.key, stage_name: T(s.name), step_key: pour.key, step_name: T(pour.name),
            is_slab: s.key.startsWith("slab_"),
            date, days_to: daysTo,
            concrete_cum: mats ? mats.concrete_cum : null,
            items, open: items.filter((x) => !x.ok).length,
        };
    }
    return null;
}

/** Money in and out over the next seven days, from the books. */
async function weekMoney(project, phases, T) {
    const until = new Date(Date.now() + 7 * DAY);
    const pending = await LedgerEntry.find({ project_id: project._id, status: "pending", is_delete: { $ne: 1 } }).select("direction category amount_paise due_date party_name occurred_on").lean();
    const soon = (e) => !e.due_date || new Date(e.due_date) <= until;
    const ins = pending.filter((e) => e.direction === "in" && e.due_date && new Date(e.due_date) <= until);
    const outs = pending.filter((e) => e.direction === "out" && soon(e));
    const current = phases.filter((s) => s.status === "in_progress").map((s) => s.key);
    const onDone = current.length ? await ProjectPayment.find({ project_id: project._id, phase_key: { $in: current }, status: "scheduled", is_delete: 0 }).select("amount phase_key").lean() : [];
    const byCat = (cats) => outs.filter((e) => cats.includes(e.category)).reduce((a, e) => a + rupees(e.amount_paise), 0);
    const wages = byCat(["labour_wage"]), bills = byCat(["material_bill"]), subs = byCat(["subcontractor"]);
    const other = outs.reduce((a, e) => a + rupees(e.amount_paise), 0) - wages - bills - subs;
    const stageName = (k) => T(phases.find((s) => s.key === k)?.name || "");
    return {
        in: {
            total: ins.reduce((a, e) => a + rupees(e.amount_paise), 0) + onDone.reduce((a, x) => a + (Number(x.amount) || 0), 0),
            lines: [
                ...(ins.length ? [{ label: T("Owner payments due"), amount: ins.reduce((a, e) => a + rupees(e.amount_paise), 0) }] : []),
                ...onDone.map((x) => ({ label: T("When {stage} is done", { stage: stageName(x.phase_key) }), amount: Number(x.amount) || 0 })),
            ],
        },
        out: {
            total: outs.reduce((a, e) => a + rupees(e.amount_paise), 0),
            lines: [
                ...(wages ? [{ label: T("Wages"), amount: wages }] : []),
                ...(bills ? [{ label: T("Supplier bills"), amount: bills }] : []),
                ...(subs ? [{ label: T("Contractors"), amount: subs }] : []),
                ...(other > 0 ? [{ label: T("Other"), amount: other }] : []),
            ],
        },
    };
}

// GET /:pid/stages/board
exports.board = async (req, res) => {
    try {
        const lang = langOf(req);
        const T = (x, v) => tr(lang, x, v);
        const p = await ensureStages(req.project);
        const phases = (p.phases || []).map((s) => ({ ...s }));
        const builder = isBuilder(req);
        const weather = await weatherFor(p, lang);
        const [stagesView, today, pour, money, att] = await Promise.all([
            stagesCtl.view(p, req),
            todaySoFar(p, phases, T),
            nextPour(p, phases, T, weather),
            builder ? weekMoney(p, phases, T) : null,
            Attendance.find({ project_id: p._id, is_delete: { $ne: 1 }, date: { $gte: istMidnight(), $lt: new Date(istMidnight().getTime() + DAY) } }).select("status").lean(),
        ]);
        const slip = slipOf(phases);
        const lastPlanned = [...phases].reverse().find((s) => s.planned_end)?.planned_end || null;
        const handover = p.expected_end_date || lastPlanned;
        const cu = builder ? catchUp(phases, slip.days) : null;
        const onSite = att.reduce((a, r) => a + (r.status === "present" ? 1 : r.status === "half_day" ? 0.5 : 0), 0);
        const cur = phases.find((s) => s.status === "in_progress");
        return ok(res, {
            ...stagesView,
            live: {
                on_site: att.length ? onSite : null,
                weather: weather && weather.located ? { place: weather.place, now: weather.today ? weather.today.headline || weather.today.label : null, temp: weather.days && weather.days[0] ? weather.days[0].max : null, line: weather.headline || null } : null,
            },
            handover: handover ? { planned: handover, likely: new Date(new Date(handover).getTime() + slip.days * DAY), late_days: slip.days, from: slip.from.slice(-4).map((f) => ({ ...f, name: T(f.name) })) } : null,
            today,
            pour,
            catch_up: cu ? {
                key: cu.key, name: T(cu.name), saves: cu.saves, days: cu.days, days_with_two: cu.days_with_two,
                line: T("{name}: {a} days with two teams instead of {b}. Same wages, more hands at once — you need one more set of scaffolding.", { name: T(cu.name), a: cu.days_with_two, b: cu.days }),
                new_handover: handover ? new Date(new Date(handover).getTime() + (slip.days - cu.saves) * DAY) : null,
            } : null,
            money,
            scene: {
                floors: Math.max(1, Number(p.floors) || 1),
                type: p.project_type || "residential",
                stages: phases.map((s) => ({ key: s.key, status: s.status })),
                current: cur ? cur.key : null,
                current_step: cur ? (stepsOf(cur).steps.find((x) => x.status === "pending") || {}).key || null : null,
                on_site: att.length ? onSite : 0,
            },
        });
    } catch (err) {
        console.error("stages board error:", err);
        return fail(res, 500, "Server error");
    }
};

/** "Mason" / "Masons", "Watchman" / "Watchmen", "Bar bender" from bar_bender. */
function tradeLabel(trade, n) {
    const w = String(trade || "other").replace(/_/g, " ");
    const one = w.charAt(0).toUpperCase() + w.slice(1);
    if (n === 1) return one;
    return /man$/.test(one) ? one.replace(/man$/, "men") : /s$/.test(one) ? one : one + "s";
}

/* ── The supervisor's day ──────────────────────────────────────────────────────────── */

// GET /:pid/stages/today
exports.today = async (req, res) => {
    try {
        const lang = langOf(req);
        const T = (x, v) => tr(lang, x, v);
        const p = await ensureStages(req.project);
        const phases = (p.phases || []).map((s) => ({ ...s }));
        const tasks = [];
        const coming = [];
        const cache = {};
        for (const s of phases.filter((x) => x.status === "in_progress").slice(0, 3)) {
            const { steps } = stepsOf(s);
            await autoTick(p, s, steps, cache);
            let n = 0;
            for (let k = 0; k < steps.length && n < 2; k++) {
                const st = steps[k];
                if (closed(st) || st.kind === "curing") continue;
                const blocker = blockerOf(steps, k);
                if (blocker && blocker !== st) break;
                tasks.push({ type: st.kind === "gate" ? "gate" : "step", stage_key: s.key, step_key: st.key, title: T(st.name), detail: T(s.name), kind: st.kind, can_tick: st.kind !== "gate" || isBuilder(req) });
                n++;
                if (st.kind === "gate") break;
            }
            const pour = steps.find((x) => x.kind === "pour" && x.status === "pending");
            const when = s.pour_at || (pour && pour.planned);
            if (pour && when) coming.push({ icon: "truck", at: when, title: T("{step} · {stage}", { step: T(pour.name), stage: T(s.name) }) });
            const gate = steps.find((x) => x.kind === "gate" && x.status === "pending");
            if (gate && gate.planned) coming.push({ icon: "shield", at: gate.planned, title: T(gate.name) });
        }
        const { curingView } = require("./site_checks");
        const logs = cache.curing || await CuringLog.find({ project_id: p._id, is_delete: { $ne: 1 } }).lean();
        for (const l of logs) {
            const v = curingView(l);
            if (v.active) tasks.unshift({ type: "water", curing_id: String(l._id), title: T("Water the {what}", { what: l.element }), detail: T("Curing day {d} of {n}", { d: v.day_number, n: v.required_days }), done: v.watered_today, can_tick: true });
            for (const c of v.cubes) if (!c.done && c.due >= istDate() && daysBetween(Date.now(), Date.parse(c.due + "T06:00:00Z")) <= 10) coming.push({ icon: "calendar", at: c.due + "T06:00:00.000Z", title: T("{age}-day cube test · {what}", { age: c.age, what: l.element }) });
        }
        const runs = await SiteCheck.find({ project_id: p._id, status: "done", completed_at: { $gte: new Date(Date.now() - 14 * DAY) }, is_delete: { $ne: 1 } }).select("title items").lean();
        for (const r of runs) for (const it of (r.items || []).filter((x) => x.result === "fail")) tasks.push({ type: "fix", check_id: String(r._id), title: T("Fix: {what}", { what: it.label }), detail: T("From the {title} check", { title: r.title }), can_tick: false });
        const from = istMidnight();
        const att = await Attendance.find({ project_id: p._id, is_delete: { $ne: 1 }, date: { $gte: from, $lt: new Date(from.getTime() + DAY) } }).select("status worker_id").lean();
        // who's here by trade: "9 masons · 11 helpers" is how a supervisor counts a site
        const here = att.filter((r) => r.status !== "absent");
        const Worker = require("../Model/Worker");
        const ws = here.length ? await Worker.find({ _id: { $in: here.map((r) => r.worker_id) } }).select("trade").lean() : [];
        const tradeOf = new Map(ws.map((w) => [String(w._id), w.trade || "other"]));
        const trades = {};
        for (const r of here) { const t = tradeOf.get(String(r.worker_id)) || "other"; trades[t] = (trades[t] || 0) + (r.status === "half_day" ? 0.5 : 1); }
        return ok(res, {
            date: istDate(),
            tasks,
            done: tasks.filter((t) => t.done).length,
            present: att.reduce((a, r) => a + (r.status === "present" ? 1 : r.status === "half_day" ? 0.5 : 0), 0),
            marked: att.length,
            by_trade: Object.entries(trades).sort((a, b) => b[1] - a[1]).map(([trade, n]) => ({ trade, label: T(tradeLabel(trade, n)), n })),
            coming: coming.filter((c) => c.at).sort((a, b) => new Date(a.at) - new Date(b.at)).slice(0, 5),
        });
    } catch (err) {
        console.error("stages today error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ── What the owner sees, and the stage film ───────────────────────────────────────── */

/** The film: the stage's photos with a few short lines in the order a story is told. */
function filmOf(stage, steps, photos, next, need, T) {
    if (!photos.length) return null;
    const pick = photos.length <= 6 ? photos : [0, 1, 2, 3, 4, 5].map((n) => photos[Math.round((n * (photos.length - 1)) / 5)]);
    const lines = [];
    const done = stage.status === "completed";
    lines.push(done ? T("{stage} is done.", { stage: T(stage.name) }) : T("{stage}: day {n}.", { stage: T(stage.name), n: stage.started_at ? Math.max(1, daysBetween(stage.started_at, Date.now()) + 1) : 1 }));
    const pour = steps.find((s) => s.kind === "pour" && s.status === "done");
    if (pour && need && need.concrete_cum) lines.push(T("{n} cubic metres of concrete went in.", { n: Math.round(need.concrete_cum) }));
    else lines.push(T("{n} of {total} steps done.", { n: steps.filter(closed).length, total: steps.length }));
    const gate = steps.find((s) => s.kind === "gate" && s.status === "done");
    if (gate) lines.push(T("Checked before the next step: {what}.", { what: T(gate.name).toLowerCase() }));
    const cure = steps.find((s) => s.kind === "curing");
    if (cure && cure.why === "curing") {
        lines.push(T("But concrete doesn't just dry. It needs water to get strong."));
        lines.push(T("That's why it stays wet for {n} days.", { n: cure.days || 7 }));
    }
    if (next) lines.push(T("Next: {stage}.", { stage: T(next.name) }));
    return { shots: pick.map((x) => ({ url: x.url, at: x.at })), lines };
}

async function storyOf(project, key, lang = "en") {
    const T = (x, v) => tr(lang, x, v);
    const { p, phases, i } = await loadStage(project, key);
    if (i < 0) return null;
    const stage = phases[i];
    const steps = stage.steps;
    const photos = await photosOf(p, stage, steps);
    const next = phases.slice(i + 1).find((s) => s.status !== "completed") || null;
    const pays = await ProjectPayment.find({ project_id: p._id, phase_key: stage.key, is_delete: 0, status: { $ne: "cancelled" } }).select("amount status due_date stage_name purpose").lean();
    const checks = steps.filter((s) => s.kind === "gate").map((s) => {
        const w = s.why && WHY[s.why];
        return { name: T(s.name), done: s.status === "done", at: s.done_at || null, why: w ? T(w.why) : null };
    });
    const need = needFor(stage, p);
    return {
        project: { name: p.name, client_name: p.client_name || "" },
        stage: { key: stage.key, name: T(stage.name), group: T(stage.group || ""), status: stage.status, started_at: stage.started_at || null, completed_at: stage.completed_at || null, index: i, total: phases.length, done: phases.filter((s) => s.status === "completed").length },
        steps: steps.map((s) => ({ name: T(s.name), kind: s.kind, done: closed(s) })),
        checks,
        photos: photos.slice(-24).reverse(),
        payment: pays.length ? pays.map((x) => ({ amount: x.amount, status: x.status, due_date: x.due_date || null, name: x.stage_name || x.purpose || "" })) : [],
        next: next ? { name: T(next.name), planned_start: next.planned_start || null } : null,
        handover: p.expected_end_date || null,
        chain: phases.map((s) => s.status),
        film: filmOf(stage, steps, photos, next, need, T),
    };
}

// GET /:pid/stages/:key/story
exports.story = async (req, res) => {
    try {
        const s = await storyOf(req.project, req.params.key, langOf(req));
        if (!s) return fail(res, 404, "No such stage on this site");
        // the stage payment is the owner's and the builder's business, not site staff's
        if (!isBuilder(req) && req.projectRole !== "client") s.payment = [];
        return ok(res, s);
    } catch (err) {
        console.error("stage story error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /:pid/stages/:key/film-link   { lang? } — a link the owner opens on WhatsApp
exports.filmLink = async (req, res) => {
    try {
        const crypto = require("crypto");
        const ShareLink = require("../Model/ShareLink");
        const lang = ["en", "te", "kn", "hi"].includes(req.body && req.body.lang) ? req.body.lang : langOf(req);
        const s = await storyOf(req.project, req.params.key, lang);
        if (!s) return fail(res, 404, "No such stage on this site");
        if (!s.film) return fail(res, 400, tr(langOf(req), "Add photos of this stage first — the film is made from them."));
        let link = await ShareLink.findOne({ project_id: req.project._id, kind: "film", stage_key: s.stage.key, revoked: false, lang }).lean();
        if (!link) {
            link = await ShareLink.create({
                token: crypto.randomBytes(16).toString("base64url"), project_id: req.project._id, created_by: callerId(req),
                kind: "film", stage_key: s.stage.key, lang, cover_url: s.film.shots[0].url,
                include: { house3d: false, floorPlans: false, sitePlan: false, price: false, contact: true },
                to_name: req.project.client_name || "", expires_at: new Date(Date.now() + 180 * DAY),
            });
        }
        const base = process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get("host")}`;
        const url = `${base}/f/${link.token}`;
        const text = tr(lang, "{stage} — {project}. Watch it here: {url}", { stage: s.stage.name, project: s.project.name, url });
        return ok(res, { url, token: link.token, whatsapp_text: text }, 201);
    } catch (err) {
        console.error("film link error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.storyOf = storyOf;
exports.stepsOf = stepsOf;
exports.autoTick = autoTick;
exports.slipOf = slipOf;
exports.filmOf = filmOf;
exports.ALERTS = ALERTS;
