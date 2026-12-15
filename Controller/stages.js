/**
 * The site's stages (Utils/stagePlan) — one list the builder, the site staff and
 * the owner all read; the owner's stage payments raise on it.
 *
 *   GET    /api/projects/:pid/stages            the list, plan vs actual, what the site's
 *                                               records suggest, and "before work starts"
 *   PATCH  /api/projects/:pid/stages/:key       start / done / undo, rename, dates, notes
 *   POST   /api/projects/:pid/stages            add one (after a given stage)
 *   DELETE /api/projects/:pid/stages/:key       remove one (asks first if a payment hangs on it)
 *   PUT    /api/projects/:pid/stages/order      { keys: [...] }
 *   POST   /api/projects/:pid/stages/replan     spread the planned dates again
 *
 * The builder changes anything; site staff who can log progress may only start,
 * finish or undo a stage. Marking a stage done raises its stage payment to the
 * owner (Controller/billing); undoing it takes back a raised payment that hasn't
 * been paid.
 */
const Project = require("../Model/Project");
const ProjectPayment = require("../Model/ProjectPayment");
const Milestone = require("../Model/Milestone");
const { ensureStages, syncPayments, refreshProgress, usualDays } = require("../Utils/stageStore");
const { plan, customKey } = require("../Utils/stagePlan");
const { signalsFor } = require("../Utils/stageSignals");
const { record, needsConfirm, refuse } = require("../Utils/entryEdit");
const { t: tr, langOf } = require("../Utils/i18n");
const { callerId } = require("../Middleware/projectAccess");
const { emitToProject } = require("../Utils/realtime");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

const DAY = 864e5;
const today = () => { const t = new Date(Date.now() + 5.5 * 3600e3); t.setUTCHours(0, 0, 0, 0); return new Date(t.getTime() - 5.5 * 3600e3); };
const isBuilder = (req) => req.projectRole === "builder" || req.projectRole === "admin";

/** The stage list as the app shows it. */
async function view(project, req) {
    const lang = langOf(req);
    const T = (p, v) => tr(lang, p, v);
    const phases = project.phases || [];
    const pays = await ProjectPayment.find({ project_id: project._id, phase_key: { $ne: null }, is_delete: 0, status: { $ne: "cancelled" } })
        .select("phase_key amount status stage_name purpose").lean();
    const milestones = await Milestone.find({ project_id: project._id, is_delete: 0 }).select("title due_date completed").lean();
    const usual = isBuilder(req) ? await usualDays(project.builder_id, project._id) : new Map();
    const now = today().getTime();
    const current = phases.find((s) => s.status === "in_progress") || phases.find((s) => s.status === "pending") || null;

    // each old milestone sits inside the stage whose planned window holds its date
    const checkpoints = new Map(), others = [];
    for (const m of milestones) {
        const d = m.due_date ? new Date(m.due_date).getTime() : null;
        const s = d != null ? phases.find((x) => x.planned_start && x.planned_end && d >= new Date(x.planned_start).getTime() && d <= new Date(x.planned_end).getTime() + DAY) : null;
        const item = { id: m._id, title: m.title, due_date: m.due_date || null, completed: !!m.completed };
        if (s) { if (!checkpoints.has(s.key)) checkpoints.set(s.key, []); checkpoints.get(s.key).push(item); } else others.push(item);
    }

    const stages = phases.map((s, i) => {
        const pe = s.planned_end ? new Date(s.planned_end).getTime() : null;
        const doneAt = s.completed_at ? new Date(s.completed_at).getTime() : null;
        const late = pe == null ? 0 : s.status === "completed" ? Math.max(0, Math.round((doneAt - pe) / DAY)) : Math.max(0, Math.round((now - pe) / DAY));
        const linked = pays.filter((p) => p.phase_key === s.key);
        const u = usual.get(s.name);
        return {
            index: i, key: s.key, name: s.name, group: s.group || "", floor: s.floor ?? null, weight: s.weight || 5,
            status: s.status, notes: s.notes || "", custom: !!s.custom, checklist: s.checklist || "",
            planned_start: s.planned_start || null, planned_end: s.planned_end || null,
            started_at: s.started_at || null, completed_at: s.completed_at || null,
            late_days: late,
            days_in: s.status === "in_progress" && s.started_at ? Math.max(1, Math.round((now - new Date(s.started_at).getTime()) / DAY) + 1) : null,
            usual_days: u ? Math.round(u) : null,
            payments: isBuilder(req) || req.projectRole === "client"
                ? linked.map((p) => ({ amount: p.amount, status: p.status, name: p.stage_name || p.purpose }))
                : [],
            checkpoints: checkpoints.get(s.key) || [],
            edited: !!(s.edit_log && s.edit_log.length),
            history: isBuilder(req) ? (s.edit_log || []).slice(-20) : [],
        };
    });

    // "before work starts": the setup steps, read from the site's records, gone once done
    let before = [];
    if (isBuilder(req)) {
        try {
            const wf = await require("./project_workflow").workflowFor(project, req.projectRole, new Date(), lang);
            before = (wf.stages || []).filter((s) => ["planning", "design", "money", "buying"].includes(s.phase_key) && !s.recurring)
                .map((s) => ({ key: s.key, label: s.label, status: s.status, detail: s.detail || "" }));
            if (before.every((s) => s.status === "done" || s.status === "skipped")) before = [];
        } catch (_) { before = []; }
    }

    return {
        stages,
        current_key: current ? current.key : null,
        progress: project.progress || 0,
        done: phases.filter((s) => s.status === "completed").length,
        total: phases.length,
        suggestions: await signalsFor(project, { lang }),
        before,
        other_checkpoints: others,
        can_edit: isBuilder(req),
        can_mark: isBuilder(req) || req.projectRole === "field_staff",
        legend: { behind: T("behind plan"), usual: T("your usual") },
    };
}

async function load(req) {
    const p = await ensureStages(req.project);
    return p;
}

// GET /:pid/stages
exports.list = async (req, res) => {
    try {
        return ok(res, await view(await load(req), req));
    } catch (err) {
        console.error("stages list error:", err);
        return fail(res, 500, "Server error");
    }
};

const toDate = (v) => (v === null || v === "" ? null : v != null && !isNaN(Date.parse(v)) ? new Date(v) : undefined);

/**
 * Move stage i to a new status, the one way every caller does it (this screen's
 * PATCH, and a step tick that finishes or reopens a stage — Controller/stage_work).
 * Undoing a done stage takes back a raised payment the owner hasn't paid (asks first:
 * returns { refused }). Records history. Does NOT save — the caller saves the list
 * and then calls afterStatus().
 */
async function applyStatus(req, p, phases, i, status, { at = null } = {}) {
    const s = phases[i];
    const changes = {};
    const set = (k, v) => { if (String(s[k] ?? "") !== String(v ?? "")) { changes[k] = [s[k] ?? null, v ?? null]; s[k] = v; } };
    const unraised = [];
    if (!["pending", "in_progress", "completed"].includes(status)) return { error: "Status is pending, in_progress or completed." };
    const was = s.status;
    if (was === "completed" && status !== "completed") {
        const back = await ProjectPayment.find({ project_id: p._id, phase_key: s.key, status: "pending", is_delete: 0 });
        const paid = await ProjectPayment.countDocuments({ project_id: p._id, phase_key: s.key, status: "paid", is_delete: 0 });
        if (back.length || paid) {
            const c = needsConfirm(req, paid
                ? tr(langOf(req), "The owner has already paid this stage's payment — it stays paid. Undo the stage anyway?")
                : tr(langOf(req), "This stage's payment was asked of the owner — undoing takes the request back. Undo?"));
            if (c) return { refused: c };
        }
        const ledger = require("./ledger");
        for (const pay of back) {
            pay.status = "scheduled"; pay.raised_at = null;
            await pay.save();
            await ledger.mirrorProjectPayment(pay, p);
            unraised.push(pay._id);
        }
        set("completed_at", null); s.completed_by = null;
    }
    if (status === "in_progress" && !s.started_at) set("started_at", at || new Date());
    if (status === "completed" && was !== "completed") {
        if (!s.started_at) set("started_at", at || new Date());
        set("completed_at", at || new Date());
        s.completed_by = callerId(req);
    }
    set("status", status);
    return { changes, unraised, finished: status === "completed" && was !== "completed" };
}

/** After the list is saved: progress, the stage payment when a stage finished, the push, the live update. */
async function afterStatus(req, p, phases, i, finished) {
    const s = phases[i];
    const progress = await refreshProgress(p._id, phases);
    let raised = [];
    if (finished) {
        // that stage's payment is now owed (Controller/billing) — billing reads phase_index, kept in step
        await syncPayments(p._id, phases);
        const doc = await Project.findById(p._id);
        raised = await require("./billing").onPhaseCompleted(doc, i, callerId(req));
        try {
            await require("../Utils/projectNotify").notifyProject(p._id, { title: "Stage done", body: `${s.name} — ${p.name}`, kind: "milestone", route: `/project/${p._id}?tab=stages`, excludeUserId: callerId(req) });
        } catch (_) { /* the stage is saved either way */ }
    }
    emitToProject(p._id, "project:stages", { key: s.key, status: s.status, progress });
    return { progress, raised: raised.map((x) => ({ id: x._id, amount: x.amount, name: x.stage_name || x.purpose })) };
}

// PATCH /:pid/stages/:key
exports.update = async (req, res) => {
    try {
        const p = await load(req);
        const phases = (p.phases || []).map((s) => ({ ...s }));
        const i = phases.findIndex((s) => s.key === req.params.key);
        if (i < 0) return fail(res, 404, "No such stage on this site");
        const b = req.body || {};
        const s = phases[i];
        const builder = isBuilder(req);
        if (!builder && Object.keys(b).some((k) => k !== "status" && k !== "confirm")) return fail(res, 403, "Only the builder can change a stage's details.");
        const changes = {};
        const set = (k, v) => { if (String(s[k] ?? "") !== String(v ?? "")) { changes[k] = [s[k] ?? null, v ?? null]; s[k] = v; } };

        let unraised = [], finished = false;
        if (b.status != null) {
            const r = await applyStatus(req, p, phases, i, b.status, { at: toDate(b.completed_at) || toDate(b.started_at) || null });
            if (r.error) return fail(res, 400, r.error);
            if (r.refused) return refuse(res, r.refused);
            Object.assign(changes, r.changes);
            unraised = r.unraised; finished = r.finished;
            // a stage marked done by hand: its open steps are done with it
            if (finished && Array.isArray(s.steps)) s.steps = s.steps.map((st) => (st.status === "pending" ? { ...st, status: "done", done_at: new Date(), done_by: callerId(req), auto: "stage" } : st));
        }
        if (builder) {
            if (b.name != null) { const n = String(b.name).trim().slice(0, 80); if (!n) return fail(res, 400, "Give the stage a name."); set("name", n); }
            if (b.notes != null) set("notes", String(b.notes).slice(0, 1000));
            for (const k of ["planned_start", "planned_end", "started_at"]) if (k in b) { const d = toDate(b[k]); if (d !== undefined) set(k, d); }
            if ("completed_at" in b && s.status === "completed") { const d = toDate(b.completed_at); if (d) set("completed_at", d); }
            if (b.weight != null) { const w = Math.round(Number(b.weight)); if (w >= 1 && w <= 365) set("weight", w); }
        }
        if (!Object.keys(changes).length) return ok(res, await view(p, req));
        record(s, changes, req);
        await Project.updateOne({ _id: p._id }, { $set: { phases } });
        const after = await afterStatus(req, p, phases, i, finished);
        return ok(res, { ...(await view({ ...p, phases, progress: after.progress }, req)), raised: after.raised, unraised });
    } catch (err) {
        console.error("stage update error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /:pid/stages   { name, after?, weight? }
exports.add = async (req, res) => {
    try {
        const p = await load(req);
        const b = req.body || {};
        const name = String(b.name || "").trim().slice(0, 80);
        if (!name) return fail(res, 400, "Give the stage a name.");
        const phases = (p.phases || []).map((s) => ({ ...s }));
        const key = customKey(name, new Set(phases.map((s) => s.key)));
        const at = b.after ? phases.findIndex((s) => s.key === b.after) + 1 : phases.length;
        const prev = phases[at - 1];
        const weight = Math.max(1, Math.min(365, Math.round(Number(b.weight) || 5)));
        const start = prev && prev.planned_end ? new Date(new Date(prev.planned_end).getTime() + DAY) : null;
        phases.splice(at < 0 ? phases.length : at, 0, {
            key, name, group: prev ? prev.group : "", floor: null, weight, status: "pending", notes: "", custom: true,
            planned_start: start, planned_end: start ? new Date(start.getTime() + (weight - 1) * DAY) : null, started_at: null,
            edit_log: [{ at: new Date(), by: callerId(req), changes: { added: [null, name] } }],
        });
        await Project.updateOne({ _id: p._id }, { $set: { phases } });
        await syncPayments(p._id, phases);
        const progress = await refreshProgress(p._id, phases);
        return ok(res, await view({ ...p, phases, progress }, req), 201);
    } catch (err) {
        console.error("stage add error:", err);
        return fail(res, 500, "Server error");
    }
};

// DELETE /:pid/stages/:key   (?confirm=1 when a payment hangs on it)
exports.remove = async (req, res) => {
    try {
        const p = await load(req);
        const phases = (p.phases || []).map((s) => ({ ...s }));
        const i = phases.findIndex((s) => s.key === req.params.key);
        if (i < 0) return fail(res, 404, "No such stage on this site");
        if (phases.length <= 1) return fail(res, 400, "A site needs at least one stage.");
        const linked = await ProjectPayment.find({ project_id: p._id, phase_key: phases[i].key, is_delete: 0, status: { $ne: "cancelled" } });
        if (linked.length) {
            const c = needsConfirm(req, tr(langOf(req), "{n} owner payment(s) are linked to this stage. They stay in the payment plan, unlinked — remove the stage?", { n: linked.length }));
            if (c) return refuse(res, c);
            await ProjectPayment.updateMany({ _id: { $in: linked.map((x) => x._id) } }, { $set: { phase_key: null, phase_index: null } });
        }
        const [gone] = phases.splice(i, 1);
        await Project.updateOne({ _id: p._id }, { $set: { phases } });
        await syncPayments(p._id, phases);
        const progress = await refreshProgress(p._id, phases);
        return ok(res, { ...(await view({ ...p, phases, progress }, req)), removed: { ...gone, index: i } });
    } catch (err) {
        console.error("stage remove error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /:pid/stages/restore   { stage, index } — Undo of a remove
exports.restore = async (req, res) => {
    try {
        const p = await load(req);
        const st = req.body && req.body.stage;
        if (!st || !st.key || !st.name) return fail(res, 400, "Nothing to bring back.");
        const phases = (p.phases || []).map((s) => ({ ...s }));
        if (phases.some((s) => s.key === st.key)) return ok(res, await view(p, req));
        const allowed = ["key", "name", "group", "floor", "weight", "look", "checklist", "curing", "status", "notes", "planned_start", "planned_end", "started_at", "completed_at", "custom", "edit_log", "steps", "prep", "pour_at", "people", "alerts", "crews"];
        const back = Object.fromEntries(Object.entries(st).filter(([k]) => allowed.includes(k)));
        const at = Math.max(0, Math.min(phases.length, Number(req.body.index) || 0));
        phases.splice(at, 0, back);
        await Project.updateOne({ _id: p._id }, { $set: { phases } });
        await syncPayments(p._id, phases);
        const progress = await refreshProgress(p._id, phases);
        return ok(res, await view({ ...p, phases, progress }, req));
    } catch (err) {
        console.error("stage restore error:", err);
        return fail(res, 500, "Server error");
    }
};

// PUT /:pid/stages/order   { keys: [...] }
exports.reorder = async (req, res) => {
    try {
        const p = await load(req);
        const keys = Array.isArray(req.body && req.body.keys) ? req.body.keys.map(String) : [];
        const phases = p.phases || [];
        if (keys.length !== phases.length || new Set(keys).size !== keys.length || !phases.every((s) => keys.includes(s.key))) {
            return fail(res, 400, "Send every stage's key once, in the new order.");
        }
        const by = new Map(phases.map((s) => [s.key, s]));
        const next = keys.map((k) => by.get(k));
        await Project.updateOne({ _id: p._id }, { $set: { phases: next } });
        await syncPayments(p._id, next);
        return ok(res, await view({ ...p, phases: next }, req));
    } catch (err) {
        console.error("stage reorder error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /:pid/stages/replan   { start?, handover? }
exports.replan = async (req, res) => {
    try {
        const p = await load(req);
        const b = req.body || {};
        const start = toDate(b.start) || p.start_date || p.createdAt || new Date();
        const handover = toDate(b.handover) || p.expected_end_date || null;
        const usual = await usualDays(p.builder_id, p._id);
        const durations = new Map((p.phases || []).map((s) => [s.key, usual.get(s.name)]).filter(([, d]) => d));
        const phases = plan((p.phases || []).map((s) => ({ ...s })), { start, handover, durations });
        const set = { phases };
        if (toDate(b.start)) set.start_date = start;
        if (toDate(b.handover)) set.expected_end_date = handover;
        await Project.updateOne({ _id: p._id }, { $set: set });
        return ok(res, await view({ ...p, ...set }, req));
    } catch (err) {
        console.error("stage replan error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.view = view;
exports.applyStatus = applyStatus;
exports.afterStatus = afterStatus;
exports.load = load;
