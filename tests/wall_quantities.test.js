/**
 * Wall quantities (Utils/wallQuantities) — checked against hand counts.
 *
 *   node tests/wall_quantities.test.js
 *
 * Each case is small enough to measure on paper; the numbers in the comments
 * are that paper working. Against Wadi's own estimator on our sample
 * buildings (eval/wadi/README.md): within 1% wherever there is no stair well;
 * where we differ, these hand counts show ours is the right one.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
const { wallQuantities } = require(path.join(REPO, "Utils/wallQuantities"));
const { planToWadi } = require(path.join(REPO, "Utils/planToWadi"));
const { all } = require(path.join(REPO, "eval/wadi/sampleBuildings"));

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = "") => (c ? ok(n) : bad(n, d));
const near = (n, got, want, tol) => check(`${n} ≈ ${want} (±${tol})`, Math.abs(got - want) <= tol, `got ${got}`);

const design = (rooms, extra = []) => ({
    wadi_version: 2, coord_convention: "center",
    defaults: { floor_height: 100, wall_height: 95, slab_thickness: 5, wall_thickness: 8 },
    units: { system: "feet_inches", per_unit: 10 },
    site: { reference_x: -20, reference_y: -20, plot_width: 300, plot_length: 300 },
    floors: [{ floor_number: 0, name: "Plinth", height: 20, objects: [] }, { floor_number: 1, name: "Ground", objects: [...rooms, ...extra] }],
});
const room = (name, x, y, w, l, walls = {}) => ({ type: "room", name, x, y, width: w, length: l, walls: { north: {}, south: {}, east: {}, west: {}, ...walls } });

console.log("\nWall quantities tests\n" + "=".repeat(60));

console.log("\n--- one 10' × 10' room, 9'6\" walls, 9.6\" thick ---");
// outside: 4 faces of 10'10" × 9'6" = 4 × 108 × 95 su = 41,040 su = 410.4 sq ft
// inside : 4 faces of 9'2" × 9'6"   = 4 × 92 × 95  = 34,960 su = 349.6 sq ft
// volume : (108² − 92²) × 95 su³ = 3,200 × 95 = 304,000 × 0.001 cft = 304 cft = 8.61 m³
let q = wallQuantities(design([room("Box", 0, 0, 100, 100)])).floors[0];
near("outside face", q.external_sqft, 410, 1);
near("inside face", q.internal_sqft, 350, 1);
near("brickwork m³", q.brickwork_cum, 8.61, 0.02);

console.log("\n--- the same room with a 3' × 7' door and a 4' × 4' window ---");
// each opening comes off BOTH faces: 21 + 16 = 37 sq ft per face; volume 37 × 0.8 ft = 29.6 cft = 0.84 m³
q = wallQuantities(design([room("Box", 0, 0, 100, 100, {
    south: { openings: [{ kind: "door", name: "D", anchor: "center", offset: 0, width: 30, height: 70 }] },
    east: { openings: [{ kind: "window", name: "W", anchor: "center", offset: 0, width: 40, height: 40, sill_height: 30 }] },
})])).floors[0];
near("outside, net of both openings", q.external_sqft, 410 - 37, 1);
near("inside, net of both openings", q.internal_sqft, 350 - 37, 1);
near("brickwork, net of both openings", q.brickwork_cum, 8.61 - 0.84, 0.03);
check("openings counted by kind", q.openings.door === 1 && q.openings.window === 1, JSON.stringify(q.openings));

console.log("\n--- a balcony: the north side a 3'6\" railing ---");
// outside: 3 × 108 × 95 + railing 108 × 35 + two pier ends above it 8 × 60 + half the pier sides 2 × 8 × 60 / 2
//        = 30,780 + 3,780 + 960 + 480 = 36,000 su = 360.0 sq ft
// inside : 3 × 92 × 95 + 92 × 35 + the other half of the pier sides 480 = 26,220 + 3,220 + 480 = 29,920 su = 299.2 sq ft
// (Wadi's estimator gives 369 / 315 here: its walls are inflated by 0.25 u a face — see its plans/wall-composition notes)
q = wallQuantities(design([room("Balcony", 0, 0, 100, 100, { north: { height: 35 } })])).floors[0];
near("outside, railing at its own height", q.external_sqft, 360, 2);
near("inside, railing at its own height", q.internal_sqft, 299, 2);

console.log("\n--- two rooms sharing a wall: it is one wall, not two ---");
// a 20' × 10' box split by a partition: outside 2 × (208 + 108) × 95 = 60,040 su = 600.4;
// inside: each room 2 × (92 + 92) × 95 = 34,960 → 699.2 sq ft (both faces of the partition are inside)
q = wallQuantities(design([room("A", 0, 0, 100, 100), room("B", 100, 0, 100, 100)])).floors[0];
near("outside: the shared wall adds nothing outside", q.external_sqft, 600, 1);
near("inside: both faces of the partition", q.internal_sqft, 699, 2);
// volume: outer ring (208 × 108 − 192 × 92) × 95 + partition 92 × 8 × 95 = (22,464 − 17,664 + 736) × 95 = 525,920 su³ = 14.89 m³
near("brickwork: the partition once", q.brickwork_cum, 14.89, 0.03);

console.log("\n--- a terrace parapet faces the weather on both sides ---");
// 4 parapets 3'6" around a 20' × 10' terrace with no room on it: every face is outside
// outer 2 × (208 + 108) × 35 = 22,120; inner 2 × (192 + 92) × 35 = 19,880; ends: none (they close) → 420 sq ft, 0 inside
q = wallQuantities({ ...design([]), floors: [{ floor_number: 0, name: "Plinth", height: 20, objects: [] }, { floor_number: 1, name: "Terrace", objects: [
    { type: "wall", name: "a", start_x: 0, start_y: 0, end_x: 200, end_y: 0, height: 35 },
    { type: "wall", name: "b", start_x: 0, start_y: 100, end_x: 200, end_y: 100, height: 35 },
    { type: "wall", name: "c", start_x: 0, start_y: 0, end_x: 0, end_y: 100, height: 35 },
    { type: "wall", name: "d", start_x: 200, start_y: 0, end_x: 200, end_y: 100, height: 35 },
] }] }).floors[0];
near("parapet: both faces outside", q.external_sqft, 420, 1);
near("…and nothing inside", q.internal_sqft, 0, 0);

console.log("\n--- a room above shelters the wall below it (Wadi's rule) ---");
const porch = design([room("Porch", 0, 0, 100, 100, { north: { height: 1 } })]);
porch.floors.push({ floor_number: 2, name: "First", objects: [room("Above", 0, -100, 100, 200)] });
const withRoof = wallQuantities(porch).floors[0];
const open = wallQuantities(design([room("Porch", 0, 0, 100, 100, { north: { height: 1 } })])).floors[0];
check("the porch's south wall faces inside once a room is built over the ground beyond it", withRoof.internal_sqft > open.internal_sqft, `${withRoof.internal_sqft} vs ${open.internal_sqft}`);

console.log("\n--- our real plans: sensible, and the materials follow the norms ---");
for (const b of all()) {
    const d = planToWadi(b.floors, { kind: b.kind, plot: b.plot, setbacks: b.setbacks }).config;
    const r = wallQuantities(d);
    const storeys = r.floors.filter((f) => !/Terrace|Headroom|Plinth|Base/.test(f.floor));
    // a 9" wall ring on an Indian plan: inside faces ≈ 2–3.5 × outside (partitions are inside on both faces)
    check(`${b.name}: inside/outside ratio is house-like`, storeys.every((f) => f.internal_sqft / f.external_sqft > 1.8 && f.internal_sqft / f.external_sqft < 4.2), JSON.stringify(storeys));
    const bw = r.materials.find((m) => /Brickwork/.test(m.work));
    check(`${b.name}: bricks = 500 per m³ of brickwork`, bw && Math.abs(bw.expected.bricks - Math.round(r.totals.brickwork_cum * 500)) <= 1, JSON.stringify(bw));
    const outside = r.materials.find((m) => m.work === "Outside plaster");
    check(`${b.name}: outside plaster is 20 mm CM 1:6`, outside && /20 mm in CM 1:6/.test(outside.basis), outside && outside.basis);
}

console.log("\n" + "=".repeat(60));
console.log(`  ${pass} passed, ${fail} failed`);
if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
process.exit(fail ? 1 : 0);
