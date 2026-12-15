/**
 * What happens inside a stage — the work steps, the checks that hold the next
 * step back, why each check matters, and what the stage needs.
 *
 *   stepsFor(stage)          the steps of one stage, from its key (slab_1 → the slab steps)
 *   WHY                      the "Why this check?" lines. Each ends on a true fact; where a
 *                            code says it, the clause is named (IS 456:2000)
 *   needFor(stage, project)  materials the stage should take, worked from the floor size
 *                            with Utils/materialNorms — rough, and labelled so
 *   catchUp(stages, lateDays)  one honest way to win days back, or null
 *
 * A step is { key, name, kind, days }:
 *   kind "work"   ordinary work
 *   "gate"        a check: the steps after it wait until it is signed
 *   "pour"        a concrete pour — the site's slab day / pour day
 *   "curing"      days of watering after a pour
 * The stage is done when its last step is ticked (Controller/stage_work).
 */
const { L } = require("./i18n");
const { expectedFor } = require("./materialNorms");

const S = (key, name, kind = "work", days = 1, why = null) => ({ key, name, kind, days, why });

/* ── Why this check? — "You see, … So … That's why …". Every "that's why" is true. ── */
const WHY = {
    cover_slab: {
        see: L("Steel rusts when air and water reach it."),
        so: L("A blanket of concrete must wrap every bar."),
        why: L("That's why IS 456 asks for 20 mm of cover under a slab's steel (30 mm where it faces the weather), held up by cover blocks."),
        ref: "IS 456 cl 26.4",
        art: "cover",
    },
    cover_column: {
        see: L("A column carries every floor above it."),
        so: L("Its bars must stand straight, with concrete all round them."),
        why: L("That's why IS 456 asks for at least 40 mm of cover on a column's main bars, and the engineer checks the column is plumb."),
        ref: "IS 456 cl 26.4.2.1",
        art: "column",
    },
    cover_footing: {
        see: L("A footing sits in damp soil for the life of the house."),
        so: L("Its steel needs the thickest blanket of concrete."),
        why: L("That's why IS 456 asks for at least 50 mm of cover in a footing, on a bed of PCC."),
        ref: "IS 456 cl 26.4.2.2",
        art: "footing",
    },
    curing: {
        see: L("Concrete doesn't just dry. It hardens by drinking water."),
        so: L("It is kept wet, day after day."),
        why: L("That's why IS 456 asks for at least 7 days of wet curing with OPC cement, and 10 days with PPC or other blended cement."),
        ref: "IS 456 cl 13.5.1",
        art: "curing",
    },
    props: {
        see: L("A new slab looks hard long before it is strong."),
        so: L("The props stay under it while it gains strength."),
        why: L("That's why IS 456 keeps the props under a slab for 7 days on spans up to 4.5 m, and 14 days on longer spans (OPC cement)."),
        ref: "IS 456 cl 11.3.1",
        art: "props",
    },
    excavation: {
        see: L("A house stands on the soil at the bottom of the pit."),
        so: L("That soil must be firm, level and free of loose earth before any concrete goes in."),
        why: L("That's why the engineer sees the bottom of the pit before the PCC is poured."),
        ref: null,
        art: "pit",
    },
    pressure: {
        see: L("Pipes hidden in a wall are hard to reach once plastered."),
        so: L("They are filled and held under pressure first."),
        why: L("That's why plumbing is pressure-tested before the chases are closed."),
        ref: null,
        art: "pipe",
    },
    ponding: {
        see: L("A terrace leak shows up only when it rains."),
        so: L("The terrace is flooded on purpose before the tiles go on."),
        why: L("That's why a waterproofed terrace is kept under water for 48 hours and checked from below."),
        ref: null,
        art: "ponding",
    },
    snag: {
        see: L("Small faults are cheap to fix before the family moves in."),
        so: L("Every room is walked with a list."),
        why: L("That's why a snag walk with the owner comes before the keys."),
        ref: null,
        art: "keys",
    },
};

/** The steps of one stage, by its key. */
function stepsFor(stage) {
    const k = String(stage && stage.key || "");
    if (k === "marking") return [
        S("clear", L("Clearing and levelling the plot")),
        S("lineout", L("Line-out marking from the drawing")),
        S("dig", L("Excavation to the footing depth"), "work", 3),
        S("pit_check", L("Engineer sees the pit bottom"), "gate", 1, "excavation"),
    ];
    if (k === "footings") return [
        S("pcc", L("PCC bed under each footing"), "pour", 1),
        S("ftg_steel", L("Footing steel and column starters")),
        S("ftg_check", L("Engineer checks footing steel and cover"), "gate", 1, "cover_footing"),
        S("ftg_pour", L("Footing pour"), "pour", 1),
        S("ftg_cure", L("Curing · 7 days"), "curing", 7, "curing"),
    ];
    if (k === "plinth") return [
        S("stubs", L("Column stubs up to plinth")),
        S("pb_steel", L("Plinth beam steel and shuttering"), "work", 2),
        S("pb_pour", L("Plinth beam pour"), "pour", 1),
        S("pb_cure", L("Curing · 7 days"), "curing", 7, "curing"),
        S("filling", L("Anti-termite treatment and earth filling"), "work", 2),
    ];
    if (k.startsWith("columns_")) return [
        S("col_mark", L("Column marking from the grid")),
        S("col_steel", L("Column steel cages"), "work", 2),
        S("col_check", L("Engineer checks steel, cover and plumb"), "gate", 1, "cover_column"),
        S("col_pour", L("Column pour"), "pour", 1),
        S("col_cure", L("Curing · 7 days"), "curing", 7, "curing"),
    ];
    if (k.startsWith("slab_")) return [
        S("shutter", L("Shuttering and centering"), "work", 3),
        S("steel", L("Steel — beams and slab mesh"), "work", 3),
        S("conduits", L("Conduits and fan boxes")),
        S("prepour", L("Engineer's pre-pour check"), "gate", 1, "cover_slab"),
        S("pour", L("Concrete pour"), "pour", 1),
        S("cure", L("Curing · 14 days"), "curing", 14, "curing"),
        S("deshutter", L("De-shuttering"), "work", 1, "props"),
    ];
    if (k.startsWith("brickwork_")) return [
        S("course", L("First course and line")),
        S("lintel_level", L("Walls up to lintel level"), "work", 4),
        S("lintels", L("Lintels and sunshades"), "pour", 1),
        S("beam_level", L("Walls up to the beam"), "work", 4),
        S("wall_cure", L("Curing the walls · 7 days"), "curing", 7),
    ];
    if (k === "parapet") return [
        S("parapet", L("Parapet walls"), "work", 2),
        S("tank_base", L("Water tank platform"), "pour", 1),
        S("tank", L("Tank placed and connected")),
    ];
    if (k === "services") return [
        S("chase", L("Chasing the walls"), "work", 2),
        S("conduit", L("Conduits and switch boxes"), "work", 3),
        S("pipes", L("Plumbing lines"), "work", 3),
        S("ptest", L("Pressure test of the pipes"), "gate", 1, "pressure"),
        S("fill", L("Chases filled")),
    ];
    if (k === "plaster_int") return [
        S("ceil", L("Ceiling plaster"), "work", 4),
        S("walls", L("Wall plaster"), "work", 8),
        S("p_cure", L("Curing · 7 days"), "curing", 7),
    ];
    if (k === "plaster_ext") return [
        S("scaff", L("Scaffolding round the house"), "work", 2),
        S("coat1", L("First coat"), "work", 4),
        S("coat2", L("Finish coat"), "work", 4),
        S("pe_cure", L("Curing · 7 days"), "curing", 7),
    ];
    if (k === "waterproof") return [
        S("prep", L("Surface cleaned and corners rounded")),
        S("coat", L("Waterproof coating"), "work", 2),
        S("pond", L("48-hour ponding test"), "gate", 2, "ponding"),
    ];
    if (k === "flooring") return [
        S("bed", L("Levelling bed"), "work", 3),
        S("lay", L("Tiles laid"), "work", 7),
        S("grout", L("Grouting"), "work", 2),
        S("clean", L("Cleaning and polish")),
    ];
    if (k === "doors") return [
        S("frames", L("Door and window frames")),
        S("shutters", L("Shutters hung"), "work", 2),
        S("grills", L("Windows and grills"), "work", 2),
        S("hardware", L("Locks and hardware")),
    ];
    if (k === "painting") return [
        S("putty", L("Putty · 2 coats"), "work", 4),
        S("primer", L("Primer"), "work", 2),
        S("finish", L("Two finish coats"), "work", 5),
    ];
    if (k === "handover") return [
        S("snag", L("Snag walk with the owner"), "gate", 1, "snag"),
        S("clean", L("Deep cleaning")),
        S("docs", L("Keys and documents")),
        S("griha", L("Gruhapravesam")),
    ];
    // a stage the builder added, or a renovation stage: plain start, work, check, finish
    return [
        S("start", L("Work started")),
        S("main", L("Main work"), "work", Math.max(1, (Number(stage && stage.weight) || 5) - 2)),
        S("check", L("Checked by the builder"), "gate"),
        S("finish", L("Finished and cleaned")),
    ];
}

/* ── What a stage needs, from the floor size ─────────────────────────────────────────
 * These are thumb rules, not a take-off: one storey's floor area, a 5-inch slab with
 * beams (+15%), a column for about every 100 sq ft, 230 mm walls at about 0.022 m³ of
 * brickwork per sq ft of floor. When the site has measured work recorded, that wins
 * (Controller/site_materials); these only say "about how much". */
const SQFT = 0.09290304;

function floorArea(project) {
    const total = Number(project.built_up_sqft) || 0;
    const floors = Math.max(1, Number(project.floors) || 1);
    if (total > 0) return total / floors;
    const plot = Number(project.area_sqft) || 0;
    return plot > 0 ? plot * 0.75 : 0;
}

function work(stage, project) {
    const k = String(stage && stage.key || "");
    const a = floorArea(project);
    if (!(a > 0)) return null;
    const cols = Math.max(6, Math.round(a / 100));
    if (k.startsWith("slab_")) return { type: "concrete", grade: "M20", element: "slab", volume_cum: a * SQFT * 0.127 * 1.15 };
    if (k.startsWith("columns_")) return { type: "concrete", grade: "M20", element: "column", volume_cum: cols * 0.23 * 0.45 * 3.0 };
    if (k === "footings") return { type: "concrete", grade: "M20", element: "footing", volume_cum: cols * 1.5 * 1.5 * 0.45 };
    if (k === "plinth") return { type: "concrete", grade: "M20", element: "beam", volume_cum: Math.sqrt(a * SQFT) * 4 * 1.6 * 0.23 * 0.45 };
    if (k.startsWith("brickwork_")) return { type: "brickwork", volume_cum: a * 0.022 };
    if (k === "plaster_int") return { type: "plaster", area_sqft: a * 3 * Math.max(1, Number(project.floors) || 1) };
    if (k === "plaster_ext") return { type: "plaster", area_sqft: Math.sqrt(a) * 4 * 10.5 * Math.max(1, Number(project.floors) || 1), thickness_mm: 20, mix: "1:6" };
    if (k === "flooring") return { type: "tiling", area_sqft: a * 0.9 * Math.max(1, Number(project.floors) || 1) };
    if (k === "painting") return { type: "paint", area_sqft: a * 3.5 * Math.max(1, Number(project.floors) || 1) };
    return null;
}

/** { label, basis, items: [{ material, qty }] } or null when the stage has no rule or the site no size. */
function needFor(stage, project) {
    const w = work(stage, project);
    if (!w) return null;
    try {
        const e = expectedFor(w);
        return {
            label: e.label,
            basis: e.basis,
            concrete_cum: w.type === "concrete" ? Math.round(w.volume_cum * 10) / 10 : null,
            items: Object.entries(e.expected).map(([material, qty]) => ({ material, qty })),
        };
    } catch (_) {
        return null;
    }
}

/* ── Win back days ───────────────────────────────────────────────────────────────────
 * The one lever a builder really has: put a second team on work that is done by hand
 * and spread over a floor (brickwork, plaster, tiling, painting). Two teams don't halve
 * the days — they share the scaffolding, the mixer and the supervisor — so a second
 * team saves about a third. Concrete and curing can't be hurried, so they're never
 * suggested. */
const HAND_WORK = /^(brickwork_|plaster_int|plaster_ext|flooring|painting)/;

function catchUp(stages, lateDays) {
    if (!(lateDays > 0)) return null;
    const next = (stages || []).find((s) => s.status !== "completed" && HAND_WORK.test(s.key) && (Number(s.weight) || 0) >= 6 && !(Number(s.crews) > 1));
    if (!next) return null;
    const days = Number(next.weight) || 6;
    const saves = Math.min(lateDays, Math.max(1, Math.round(days / 3)));
    return { key: next.key, name: next.name, days, days_with_two: days - saves, saves };
}

module.exports = { stepsFor, needFor, catchUp, WHY, floorArea, HAND_WORK };
