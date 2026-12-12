/**
 * Keeping a site's stage list (Project.phases) right:
 *
 *   ensureStages   once per site: the ten generic phases become the real stage
 *                  list (Utils/stagePlan), what was done carries over, and every
 *                  payment linked to a phase is re-linked to its stage by key
 *   syncPayments   after any add / delete / reorder: each linked payment's
 *                  phase_index follows its stage's key, so everything that still
 *                  reads phase_index (billing, forecast, the photo check) stays right
 *   refreshProgress  the site's progress, weighted by stage
 */
const Project = require("../Model/Project");
const ProjectPayment = require("../Model/ProjectPayment");
const { library, plan, progressOf, legacyKey, isOldDefault, customKey } = require("./stagePlan");

/** The builder's own days per stage (by stage name), from their other sites. */
async function usualDays(builderId, excludeId) {
    try {
        const { stageDurations } = require("./builderBook");
        const sites = await Project.find({ builder_id: builderId, is_delete: 0, _id: { $ne: excludeId } }).select("phases start_date").lean();
        const out = new Map();
        for (const r of stageDurations(sites) || []) if (r.days && r.days.value) out.set(r.phase, r.days.value);
        return out;
    } catch (_) {
        return new Map();
    }
}

const plain = (ph) => (ph && ph.toObject ? ph.toObject() : { ...ph });

/** The stage list for a site that hasn't had one made yet. */
async function buildFor(p) {
    const lib = library(p);
    const old = (p.phases || []).map(plain);
    let phases;
    let keyForOld;
    if (!old.length || isOldDefault(old)) {
        phases = lib.map((s) => ({ ...s, status: "pending", notes: "", started_at: null, completed_at: undefined }));
        // what was done carries over: a finished phase means every stage up to its stage is finished
        old.forEach((op) => {
            const k = legacyKey(op.name, lib);
            const at = phases.findIndex((x) => x.key === k);
            if (at < 0) return;
            if (op.status === "completed") {
                for (let i = 0; i <= at; i++) if (phases[i].status !== "completed") Object.assign(phases[i], { status: "completed", completed_at: op.completed_at || new Date() });
            } else if (op.status === "in_progress" && phases[at].status === "pending") {
                Object.assign(phases[at], { status: "in_progress", started_at: new Date() });
            }
            if (op.notes) phases[at].notes = [phases[at].notes, op.notes].filter(Boolean).join("\n");
        });
        const usual = await usualDays(p.builder_id, p._id);
        const byKey = new Map(phases.map((s) => [s.key, usual.get(s.name)]).filter(([, d]) => d));
        phases = plan(phases, { start: p.start_date || p.createdAt || new Date(), handover: p.expected_end_date, durations: byKey });
        keyForOld = (i) => legacyKey(old[i]?.name, lib);
    } else {
        // the builder's own phases: kept as they are, each given a key
        const taken = new Set();
        phases = old.map((ph) => {
            const key = ph.key || customKey(ph.name, taken);
            taken.add(key);
            return { ...ph, key, weight: ph.weight || 5, custom: !ph.key };
        });
        keyForOld = (i) => phases[i]?.key || null;
    }
    return { phases, keyForOld };
}

/**
 * Make the site's stage list if it hasn't been made. Safe to call on every read:
 * the work happens once (a conditional update; a second caller finds it done).
 * Returns the project (lean) with its stages.
 */
async function ensureStages(projectOrId) {
    const p = projectOrId && projectOrId._id && projectOrId.phases !== undefined
        ? (projectOrId.toObject ? projectOrId.toObject() : projectOrId)
        : await Project.findById(projectOrId).lean();
    if (!p || p.stages_v2) return p;
    const { phases, keyForOld } = await buildFor(p);
    const set = { phases, stages_v2: true };
    // a site that tracked no progress takes the stages'; one that did keeps its figure
    // (no jump on the day the app updates) — from the next stage change, it's the stages'
    if (!(Number(p.progress) > 0) && phases.some((s) => s.status !== "pending")) set.progress = progressOf(phases);
    const r = await Project.updateOne({ _id: p._id, stages_v2: { $ne: true } }, { $set: set });
    if (!r.modifiedCount) return Project.findById(p._id).lean();
    // re-link payments by key
    const linked = await ProjectPayment.find({ project_id: p._id, phase_index: { $ne: null }, is_delete: 0 }).select("phase_index phase_key").lean();
    for (const pay of linked) {
        if (pay.phase_key) continue;
        const key = keyForOld(pay.phase_index);
        await ProjectPayment.updateOne({ _id: pay._id }, { $set: { phase_key: key || null } });
    }
    await syncPayments(p._id, phases);
    return { ...p, ...set };
}

/** Every linked payment's phase_index follows its stage's key. */
async function syncPayments(projectId, phases) {
    const index = new Map((phases || []).map((s, i) => [s.key, i]));
    const linked = await ProjectPayment.find({ project_id: projectId, phase_key: { $ne: null }, is_delete: 0 }).select("phase_key phase_index").lean();
    for (const pay of linked) {
        const i = index.has(pay.phase_key) ? index.get(pay.phase_key) : null;
        if (pay.phase_index !== i) await ProjectPayment.updateOne({ _id: pay._id }, { $set: { phase_index: i } });
    }
}

/** The site's progress from its stages, saved. */
async function refreshProgress(projectId, phases) {
    const list = phases || (await Project.findById(projectId).select("phases").lean())?.phases || [];
    const pct = progressOf(list);
    await Project.updateOne({ _id: projectId }, { $set: { progress: pct } });
    return pct;
}

/**
 * Make the list again for the building as it now is (more floors, another kind
 * of build, new dates) — only while no stage has started. Payments stay linked
 * by key; one whose stage no longer exists (a floor removed) is unlinked.
 */
async function rebuildStages(project) {
    const p = project.toObject ? project.toObject() : project;
    const lib = library(p).map((s) => ({ ...s, status: "pending", notes: "", started_at: null }));
    const usual = await usualDays(p.builder_id, p._id);
    const byKey = new Map(lib.map((s) => [s.key, usual.get(s.name)]).filter(([, d]) => d));
    const phases = plan(lib, { start: p.start_date || p.createdAt || new Date(), handover: p.expected_end_date, durations: byKey });
    await Project.updateOne({ _id: p._id }, { $set: { phases, stages_v2: true } });
    await syncPayments(p._id, phases);
    return phases;
}

module.exports = { ensureStages, rebuildStages, syncPayments, refreshProgress, usualDays, buildFor };
