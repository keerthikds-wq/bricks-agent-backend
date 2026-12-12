/**
 * The site's stages — one list, the way an Indian house is actually built.
 *
 * Before this, a site carried three overlapping progress lists: the setup
 * journey, ten generic "phases" (the owner's bar and the stage payments read
 * them, but the builder's app never moved them) and hand-made milestones. Now
 * `Project.phases` IS the stage list, made from the site's floors and type:
 *
 *   marking & excavation → PCC & footings → plinth beam & filling
 *   → for each floor: columns, then the slab over it
 *   → brickwork & lintels, floor by floor → terrace parapet & tank
 *   → electrical & plumbing (concealed) → plaster in, plaster out
 *   → waterproofing → flooring & tiling → doors & windows → painting → handover
 *
 * Each stage has a `key` (stable: payments link to it), a `group`, the floor it
 * belongs to, a `weight` (typical days — progress is weighted by it), the site
 * checklist that proves it (data/siteChecks) and `look` — the name of the photo
 * yardstick in Utils/stageCriteria.
 *
 * Planned dates are spread from the start date, using the builder's own days
 * per stage where their past sites say (Utils/builderBook.stageDurations), else
 * typical days; with a handover date the plan is fitted between the two.
 */
const { L } = require("./i18n");

const FLOOR = [L("ground floor"), L("first floor"), L("second floor"), L("third floor"), L("fourth floor")];
// whole names, so each one is translated as a sentence (Telugu orders it differently)
const COLUMNS = [L("Columns — ground floor"), L("Columns — first floor"), L("Columns — second floor"), L("Columns — third floor"), L("Columns — fourth floor")];
const SLAB = [L("Slab over the ground floor"), L("Slab over the first floor"), L("Slab over the second floor"), L("Slab over the third floor"), L("Slab over the fourth floor")];
const BRICK = [L("Brickwork & lintels — ground floor"), L("Brickwork & lintels — first floor"), L("Brickwork & lintels — second floor"), L("Brickwork & lintels — third floor"), L("Brickwork & lintels — fourth floor")];

const MAX_FLOORS = 5;

/** The stages a site of this kind and height goes through, in order. */
function library(project) {
    const type = String(project.project_type || "residential");
    const n = Math.min(MAX_FLOORS, Math.max(1, Number(project.floors) || 1));
    if (type === "renovation") {
        return [
            { key: "prep", name: L("Demolition & preparation"), group: "Preparation", weight: 5, look: null },
            { key: "civil", name: L("Civil changes — walls, openings, repairs"), group: "Structure", weight: 12, look: "Brickwork & Walls", checklist: "brickwork" },
            { key: "services", name: L("Electrical & plumbing"), group: "Services", weight: 8, look: "Electrical & Plumbing", checklist: "services" },
            { key: "plaster_int", name: L("Plastering & wall repairs"), group: "Finishes", weight: 8, look: "Plastering", checklist: "plastering" },
            { key: "waterproof", name: L("Waterproofing (terrace & bathrooms)"), group: "Finishes", weight: 4, look: null },
            { key: "flooring", name: L("Flooring & tiling"), group: "Finishes", weight: 10, look: "Flooring & Tiling", checklist: "flooring" },
            { key: "painting", name: L("Painting"), group: "Finishes", weight: 8, look: "Painting & Finishing", checklist: "finishing" },
            { key: "handover", name: L("Handover"), group: "Handover", weight: 2, look: "Handover", checklist: "handover" },
        ];
    }
    const out = [
        { key: "marking", name: L("Site marking & excavation"), group: "Foundation", weight: 4, look: null, checklist: "planning" },
        { key: "footings", name: L("PCC & footings"), group: "Foundation", weight: 10, look: "Foundation", curing: "footing" },
        { key: "plinth", name: L("Plinth beam & filling"), group: "Foundation", weight: 7, look: "Foundation", checklist: "foundation" },
    ];
    for (let f = 0; f < n; f++) {
        out.push({ key: `columns_${f}`, name: COLUMNS[f], group: "Structure", floor: f, weight: 6, look: "Structure", checklist: "structure", curing: "column" });
        out.push({ key: `slab_${f}`, name: SLAB[f], group: "Structure", floor: f, weight: 10, look: f === n - 1 ? "Roofing" : "Structure", checklist: f === n - 1 ? "roofing" : "pour_day", curing: "slab" });
    }
    for (let f = 0; f < n; f++) {
        out.push({ key: `brickwork_${f}`, name: BRICK[f], group: "Walls", floor: f, weight: 12, look: "Brickwork & Walls", checklist: "brickwork" });
    }
    out.push(
        { key: "parapet", name: L("Terrace parapet & water tank"), group: "Walls", weight: 5, look: "Roofing" },
        { key: "services", name: L("Electrical & plumbing (concealed)"), group: "Services", weight: 10, look: "Electrical & Plumbing", checklist: "services" },
        { key: "plaster_int", name: L("Internal plastering"), group: "Finishes", weight: 15, look: "Plastering", checklist: "plastering" },
        { key: "plaster_ext", name: L("External plastering"), group: "Finishes", weight: 10, look: "Plastering" },
        { key: "waterproof", name: L("Waterproofing (terrace & bathrooms)"), group: "Finishes", weight: 4, look: null },
        { key: "flooring", name: L("Flooring & tiling"), group: "Finishes", weight: 14, look: "Flooring & Tiling", checklist: "flooring" },
        { key: "doors", name: L("Doors & windows"), group: "Finishes", weight: 7, look: "Painting & Finishing" },
        { key: "painting", name: L("Painting"), group: "Finishes", weight: 12, look: "Painting & Finishing", checklist: "finishing" },
        { key: "handover", name: L("Handover"), group: "Handover", weight: 3, look: "Handover", checklist: "handover" },
    );
    return out;
}
// group names, for the app (marked so they get translated)
const GROUPS = [L("Preparation"), L("Foundation"), L("Structure"), L("Walls"), L("Services"), L("Finishes"), L("Handover")];
void GROUPS;

/**
 * Where each of the old ten phases lands in the new list: a payment linked to
 * "Structure" is now linked to the first slab, "Roofing" to the top slab, and so on.
 */
function legacyKey(oldName, stages) {
    const has = (k) => stages.some((s) => s.key === k);
    const last = (prefix) => [...stages].reverse().find((s) => s.key.startsWith(prefix))?.key || null;
    const first = (prefix) => stages.find((s) => s.key.startsWith(prefix))?.key || null;
    switch (String(oldName || "").trim()) {
        case "Planning & Design": return has("marking") ? "marking" : stages[0]?.key || null;
        case "Foundation": return has("plinth") ? "plinth" : first("civil");
        // one storey: the frame is the structure, the one slab is the roof — never both on one stage
        case "Structure": return stages.filter((x) => x.key.startsWith("slab_")).length > 1 ? first("slab_") : first("columns_") || first("civil");
        case "Brickwork & Walls": return last("brickwork_") || first("civil");
        case "Roofing": return last("slab_") || first("civil");
        case "Electrical & Plumbing": return has("services") ? "services" : null;
        case "Plastering": return has("plaster_ext") ? "plaster_ext" : has("plaster_int") ? "plaster_int" : null;
        case "Flooring & Tiling": return has("flooring") ? "flooring" : null;
        case "Painting & Finishing": return has("painting") ? "painting" : null;
        case "Handover": return has("handover") ? "handover" : null;
        default: return null;
    }
}

const OLD_DEFAULT = ["Planning & Design", "Foundation", "Structure", "Brickwork & Walls", "Roofing", "Electrical & Plumbing", "Plastering", "Flooring & Tiling", "Painting & Finishing", "Handover"];
const isOldDefault = (phases) => Array.isArray(phases) && phases.length === OLD_DEFAULT.length && phases.every((p, i) => p && p.name === OLD_DEFAULT[i]);

const DAY = 864e5;
const dayStart = (d) => { const t = new Date(d); t.setUTCHours(0, 0, 0, 0); return t; };

/**
 * Spread planned dates over the stages, in order. `durations` is a Map of
 * key → days (the builder's own, where their sites say). With a handover date
 * the whole plan is scaled to end on it.
 */
function plan(stages, { start, handover, durations } = {}) {
    const s0 = start ? dayStart(start) : null;
    if (!s0) return stages;
    const days = stages.map((s) => Math.max(1, Math.round((durations && durations.get(s.key)) || s.weight || 5)));
    let total = days.reduce((a, b) => a + b, 0);
    let k = 1;
    if (handover) {
        const span = Math.round((dayStart(handover) - s0) / DAY);
        if (span > stages.length) k = span / total;
    }
    let at = s0.getTime();
    return stages.map((s, i) => {
        const len = Math.max(1, Math.round(days[i] * k));
        const ps = new Date(at), pe = new Date(at + (len - 1) * DAY);
        at += len * DAY;
        return { ...s, planned_start: ps, planned_end: pe };
    });
}

/** Weighted progress, 0–100: done stages count whole, ones under way count half. */
function progressOf(phases) {
    const list = (phases || []).filter((p) => p && p.status !== "skipped");
    const total = list.reduce((a, p) => a + (Number(p.weight) || 5), 0);
    if (!total) return 0;
    const got = list.reduce((a, p) => a + (p.status === "completed" ? 1 : p.status === "in_progress" ? 0.5 : 0) * (Number(p.weight) || 5), 0);
    return Math.round((got / total) * 100);
}

/** A key for a stage the builder adds by hand. */
function customKey(name, taken) {
    const base = "custom_" + String(name || "stage").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 24);
    let k = base, i = 2;
    while (taken.has(k)) k = `${base}_${i++}`;
    return k;
}

module.exports = { library, plan, progressOf, legacyKey, isOldDefault, customKey, FLOOR, OLD_DEFAULT };
