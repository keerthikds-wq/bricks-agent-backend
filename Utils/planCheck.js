/**
 * Check a whole building's plan before it is drawn: every floor's access,
 * doors, sizes, daylight; the stair on every floor (size from the floor
 * height, where you step on and off, the same spot floor to floor, up to the
 * terrace); wet areas stacked. Utils/planRules holds the rules; this runs
 * them over a building and is what the planner uses to choose a layout.
 *
 * Returns { ok, findings, floors: [{ label, rooms, doors, stair }] } —
 * `ok` means no errors (warnings are shown, not blocking).
 */
const R = require("./planRules");
const { designStair } = require("./stairDesign");

const FLOOR_H = 10, SLAB = 0.5, PLINTH = 2;

/**
 * @param floors  [{ label, rows }]  ground first — the planner's rows
 * @param opts    { W, D, flat, party: ["left"|"right"] sides built against a neighbour }
 */
function checkBuilding(floors, { W, D, flat = false, facing = null, party = [] } = {}) {
    const findings = [];
    const out = [];
    const roomsByFloor = floors.map((f) => R.roomsOf(f.rows));
    const stairs = roomsByFloor.map((rooms) => rooms.find((r) => r.type === "stairs") || null);

    // the stairs, designed per floor: where you step on (this floor) and off (the floor above)
    const designs = [];
    roomsByFloor.forEach((rooms, i) => {
        const sr = stairs[i];
        if (!sr || (flat && i === floors.length - 1)) { designs.push(null); return; }
        const above = roomsByFloor[i + 1] || null;
        // each flight sits over the one below (same lanes, same ends)
        const follow = designs[i - 1] && stairs[i - 1] && Math.abs(stairs[i - 1].x - sr.x) < 0.2 && Math.abs(stairs[i - 1].y - sr.y) < 0.2 ? designs[i - 1] : null;
        designs.push(designStair(sr, PLINTH + i * FLOOR_H, rooms, above, { H: FLOOR_H, slab: SLAB, footprint: { W, D }, toTerrace: !above, common: rooms.some(R.isCommon), follow }));
    });

    roomsByFloor.forEach((rooms, i) => {
        const label = floors[i].label || `Floor ${i}`;
        const stairOpenings = [...(designs[i]?.cuts?.below || []), ...(designs[i - 1]?.cuts?.above || [])];
        const { doors, unplaced, entry } = R.planDoors(rooms, { W, D, entry: i === 0, stairOpenings, facing, party });
        const here = [];
        const tag = (f) => ({ ...f, floor: label });
        // where you start on this floor: the main door below, the stair arrival above
        const start = i === 0 ? entry : (stairs[i] ? stairs[i].id : null);
        here.push(...R.validateAccess(rooms, doors, { start }).map(tag));
        here.push(...R.validateDoors(rooms, doors).map(tag));
        here.push(...R.validateSizes(rooms).map(tag));
        here.push(...R.validateVentilation(rooms, W, D, party).map(tag));
        for (const n of unplaced) if (!here.some((f) => f.rooms.includes(n))) here.push(tag({ rule: "access", severity: "error", message: `${n} could not get a door off a hall, lobby or lounge.`, rooms: [n] }));
        findings.push(...here);
        out.push({ label, rooms, doors, stair: designs[i] ? designs[i].report : null, design: designs[i] || null, findings: here });
    });

    // ── the stair, floor to floor ──
    const multi = floors.length > 1;
    if (multi) {
        stairs.forEach((sr, i) => {
            const label = floors[i].label || `Floor ${i}`;
            if (!sr && (i < floors.length - 1 || !flat)) {
                findings.push({ rule: "stairs", severity: "error", floor: label, message: `There is no stair on the ${label.toLowerCase()} — it must continue ${i < floors.length - 1 ? "to the floor above" : "up to the terrace"}.`, rooms: [] });
            }
            if (sr && i > 0 && stairs[0] && (Math.abs(sr.x - stairs[0].x) > 0.2 || Math.abs(sr.y - stairs[0].y) > 0.2 || Math.abs(sr.w - stairs[0].w) > 0.2 || Math.abs(sr.d - stairs[0].d) > 0.2)) {
                findings.push({ rule: "stairs", severity: "error", floor: label, message: `The stair on the ${label.toLowerCase()} isn't over the one below — stairs must sit at the same spot on every floor.`, rooms: ["Stairs"] });
            }
        });
        designs.forEach((d, i) => {
            if (!d) return;
            const label = floors[i].label || `Floor ${i}`;
            const rep = d.report;
            if (!rep.ok) {
                findings.push({ rule: "stairs", severity: "error", floor: label, message: rep.issue || `The stair fails: ${rep.checks.filter((c) => !c.ok && !c.advice).map((c) => `${c.rule} ${c.value}${c.unit ? " " + c.unit : ""} (needs ${c.limit})`).join("; ")}.`, rooms: ["Stairs"] });
            }
            if (rep.advice) findings.push({ rule: "stairs", severity: "warning", floor: label, message: rep.advice, rooms: ["Stairs"] });
            // flight over flight: a flight laid over the other lane below cuts the headroom to nothing
            const prev = designs[i - 1];
            if (prev && prev.walk && d.walk) {
                const p = prev.walk.frame, q = d.walk.frame;
                if (p.alongZ !== q.alongZ || p.flipU !== q.flipU || p.flipV !== q.flipV) {
                    findings.push({ rule: "stairs", severity: "error", floor: label, message: "The flight up from here isn't over the flight below — someone climbing the lower flight would hit their head on it. Keep each flight over the one below.", rooms: ["Stairs"] });
                }
            }
            // where you step on and step off must open onto circulation, with a 3' × 3' landing
            const onto = (cuts, rooms) => cuts.map((c) => {
                const mid = (c.a + c.b) / 2, px = c.o === "h" ? mid : c.at, py = c.o === "h" ? c.at : mid;
                return rooms.find((r) => r.type !== "stairs" && [[0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4]].some(([dx, dy]) => px + dx > r.x && px + dx < r.x + r.w && py + dy > r.y && py + dy < r.y + r.d)) || null;
            });
            const below = onto(d.cuts.below, roomsByFloor[i]);
            if (!below.length || !below.some((r) => r && R.isCirc(r))) {
                findings.push({ rule: "stairs", severity: "error", floor: label, message: "You can't get onto the stair: its starting step doesn't open onto a hall, lobby or lounge.", rooms: ["Stairs"] });
            }
            if (roomsByFloor[i + 1]) {
                const above = onto(d.cuts.above, roomsByFloor[i + 1]);
                if (!above.length || !above.some((r) => r && R.isCirc(r))) {
                    findings.push({ rule: "stairs", severity: "error", floor: floors[i + 1].label, message: "The stair arrives with nowhere to go: its top doesn't open onto a hall, lobby or lounge.", rooms: ["Stairs"] });
                }
            }
        });
        findings.push(...R.validateStacking(roomsByFloor));
        for (const w of R.wetOver(roomsByFloor)) findings.push({ rule: "wet_over", severity: "warning", floor: floors[w.floor].label, message: `${w.room} is above the ${w.over.toLowerCase()} — give it a sunken slab with full waterproofing and test it with standing water before tiling.`, rooms: [w.room] });
    }
    return { ok: !findings.some((f) => f.severity === "error"), findings, floors: out, stairs: designs.map((d) => d && d.report) };
}

module.exports = { checkBuilding };
