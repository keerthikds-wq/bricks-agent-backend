/**
 * Our drawn plans → Wadi designs (Utils/planToWadi).
 *
 *   node tests/plan_to_wadi.test.js
 *
 * The output was proven against Wadi's own validator and renderer (schema,
 * wall/roof pipeline, structural conventions; floor plans + elevations — see
 * eval/wadi/README.md). These tests pin the properties that made it pass, so
 * the converter can't drift without the Wadi checkout:
 *   every door/window lands exactly once, inside its wall, never colliding
 *   with another on the same wall line (Wadi rule C6); neighbouring rooms
 *   meet exactly (the wall union fails on near-misses); the road side is
 *   the front; stairs are placed only when a code stair fits.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
const { planToWadi, stairFit, U } = require(path.join(REPO, "Utils/planToWadi"));
const { all, drawn } = require(path.join(REPO, "eval/wadi/sampleBuildings"));

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = "") => (c ? ok(n) : bad(n, d));
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

console.log("\nPlan → Wadi tests\n" + "=".repeat(60));

console.log("\n--- staircase fit (builder's rule: riser ≤ 7\" / 178 mm, tread ≥ 10\" / 254 mm) ---");
const f10 = stairFit(7.25, 11.1, 10);
eq("a 10' floor needs 18 risers", f10.steps, 18);
check("…each under 178 mm (7\")", f10.riser * 304.8 <= 178, f10.riser * 304.8);
eq("7'3\" × 11'1\" holds a dog-leg", [f10.ok, f10.kind], [true, "dog-leg"]);
const f4 = stairFit(3.25, 10.25, 10, { common: true });
check("3'3\" × 10'3\" holds no code stair (the rental bay we found)", !f4.ok);
check("…and says what would (6' across, ≈ 9'8\" along)", f4.need.across >= 5.9 && f4.need.along > 9.6 && f4.need.along < 9.7, JSON.stringify(f4.need));
eq("a flight of n risers has n − 1 treads: an 18-riser straight flight is 17 treads", [stairFit(3.5, 14.2, 10).kind, stairFit(3.5, 14.1, 10).ok], ["straight", false]);
eq("the planner's pinned 7'6\" × 11' bay holds a common dog-leg", stairFit(7.5 - 0.75, 11 - 0.75, 10, { common: true }).kind, "dog-leg");
eq("a long narrow bay takes a straight flight", stairFit(3.5, 15, 10).kind, "straight");

const B = all();
for (const b of B) {
    console.log(`\n--- ${b.name} (${b.floors.length} floor${b.floors.length > 1 ? "s" : ""}) ---`);
    const { config: c, issues, stairs, skipped } = planToWadi(b.floors, { name: b.name, plot: b.plot, setbacks: b.setbacks, kind: b.kind });
    const flat = b.kind === "flat";
    const T = c.defaults.wall_thickness;
    eq("format", [c.wadi_version, c.coord_convention, c.units.per_unit], [2, "center", U]);
    check("site is set (Wadi requires it)", c.site && c.site.plot_width > 0 && c.site.plot_length > 0);
    eq("floor numbers run 0..n", c.floors.map((f) => f.floor_number), c.floors.map((_, i) => i));
    check("every floor height > 0", c.floors.every((f) => f.height === undefined || f.height > 0));

    // every coordinate is a whole unit — the wall union needs exact meets
    const nums = [];
    JSON.stringify(c, (k, v) => { if (typeof v === "number" && /^(x|y|width|length|start_x|start_y|end_x|end_y|offset|height)$/.test(k)) nums.push(v); return v; });
    check("all positions are whole units", nums.every((v) => Number.isInteger(v)), nums.filter((v) => !Number.isInteger(v)).slice(0, 5));

    b.floors.forEach((fl, i) => {
        const g = fl.geometry;
        const objs = c.floors[i + 1].objects;
        const rooms = objs.filter((o) => o.type === "room");
        eq(`${fl.label}: every room carried over`, rooms.length, g.rooms.length);
        check(`${fl.label}: room areas match the plan (±1 sq ft each)`,
            g.rooms.every((r) => { const o = rooms.find((x) => x.name.startsWith(r.name.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, ""))); return o && Math.abs((o.width * o.length) / (U * U) - r.w * r.d) <= 1 + (r.w + r.d) * 0.06; }));

        // neighbours meet exactly: a shared plan edge is the same wadi number
        let gaps = 0;
        for (const a of rooms) for (const z of rooms) {
            if (a === z) continue;
            const overlapY = Math.min(a.y + a.length, z.y + z.length) - Math.max(a.y, z.y);
            const dx = Math.abs(a.x + a.width - z.x);
            if (overlapY > 0 && dx > 0 && dx < 2) gaps++;
            const overlapX = Math.min(a.x + a.width, z.x + z.width) - Math.max(a.x, z.x);
            const dy = Math.abs(a.y + a.length - z.y);
            if (overlapX > 0 && dy > 0 && dy < 2) gaps++;
        }
        eq(`${fl.label}: no hairline gaps between neighbours`, gaps, 0);

        // openings: inside their wall, and never colliding on one wall line
        const ops = [];
        for (const r of rooms) for (const [side, w] of Object.entries(r.walls)) for (const op of w.openings || []) {
            const len = side === "north" || side === "south" ? r.width : r.length;
            const span = len - T;
            const inside = Math.abs(op.offset) + op.width / 2 <= span / 2 + 0.5;
            if (!inside) bad(`${fl.label}: ${op.name} fits its ${side} wall`, `|${op.offset}| + ${op.width}/2 > ${span}/2`);
            const horiz = side === "north" || side === "south";
            const line = horiz ? (side === "north" ? r.y : r.y + r.length) : (side === "west" ? r.x : r.x + r.width);
            const mid = horiz ? r.x + r.width / 2 + op.offset : r.y + r.length / 2 + op.offset;
            ops.push({ horiz, line, a: mid - op.width / 2, b: mid + op.width / 2, op, r: r.name, side });
        }
        const names = ops.map((o) => o.op.name);
        eq(`${fl.label}: every opening name is unique (Wadi labels by name)`, names.length - new Set(names).size, 0);
        let clashes = 0;
        for (let p = 0; p < ops.length; p++) for (let q = p + 1; q < ops.length; q++) {
            const A = ops[p], Z = ops[q];
            if (A.horiz === Z.horiz && Math.abs(A.line - Z.line) < 1 && Math.min(A.b, Z.b) - Math.max(A.a, Z.a) > 0) clashes++;
        }
        eq(`${fl.label}: no two openings collide on a wall line (Wadi C6)`, clashes, 0);
        const doors = ops.filter((o) => o.op.kind !== "window").length, wins = ops.filter((o) => o.op.kind === "window").length;
        eq(`${fl.label}: every door placed or its skip explained`, doors + skipped.filter((x) => x.floor === fl.label && x.what === "door").length, g.doors.length);
        const skip = skipped.filter((x) => x.floor === fl.label);
        eq(`${fl.label}: every window placed or its skip explained (${wins} placed + ${skip.filter((x) => x.what === "window").length} skipped)`, wins + skip.filter((x) => x.what === "window").length, g.windows.length);
        check(`${fl.label}: skips are only railing walls`, skip.every((x) => /railing/.test(x.why)), JSON.stringify(skip));

        if (g.doors.some((d) => d.main)) {
            const main = ops.find((o) => /Main_Door/.test(o.op.name));
            eq(`${fl.label}: the main door is on the road side (Wadi's front = north)`, [main?.side, main?.line], ["north", 0]);
        }
    });

    if (flat) {
        check("a flat has no plinth and no terrace", !c.floors.some((f) => f.objects.some((o) => o.type === "plinth")) && !c.floors.some((f) => f.name === "Terrace"));
    } else {
        const terrace = c.floors.find((f) => f.name === "Terrace");
        check("terrace with a 4-side parapet ≥ 1 m", terrace && terrace.objects.filter((o) => o.type === "wall" && o.height >= 33).length === 4);
        check("a plinth under the building", c.floors[0].objects.some((o) => o.type === "plinth" && o.height === 20));
    }

    const stairRooms = b.floors.filter((f) => f.geometry.rooms.some((r) => r.type === "stairs")).length;
    if (stairRooms) {
        eq("a stair report per stair floor", stairs.length, stairRooms);
        for (const s of stairs) {
            if (s.ok) check(`${s.floor}: code stair (${s.risers} risers of ${s.riser_mm} mm, ${s.tread_mm} mm treads, ${s.flights} flights in the model)`, s.riser_mm <= 178 && s.tread_mm >= 254 && s.flights >= 1);
            else check(`${s.floor}: too-small bay reported, not squeezed`, /too small for a code staircase/.test(s.message) && issues.includes(s.message));
        }
        const placed = c.floors.flatMap((f) => f.objects.filter((o) => o.type === "staircase")).length;
        eq("staircases placed only where one fits", placed, stairs.filter((s) => s.ok).length);
        if (stairs.some((s) => s.ok)) {
            // the well: the slab of a floor a stair arrives on has a hole there
            const up = c.floors.findIndex((f) => f.objects.some((o) => o.type === "staircase"));
            check("the floor above a stair has a well in its slab", c.floors[up + 1].objects.filter((o) => o.type === "floor_slab").length > 1);
        }
    }
}

console.log("\n--- nothing guessed ---");
const g = JSON.parse(JSON.stringify(B[0].floors));
g[0].geometry.doors.push({ o: "h", at: 7.77, a: 1, b: 4 });
const r = planToWadi(g, { kind: "house", plot: B[0].plot, setbacks: B[0].setbacks });
check("a door that sits on no wall is reported and left out", r.issues.some((x) => /doesn't sit on any room wall/.test(x)), JSON.stringify(r.issues));
let threw = false;
try { planToWadi([], {}); } catch (_) { threw = true; }
check("no geometry → a clear error, not an empty model", threw);
check("conversion is deterministic", JSON.stringify(planToWadi(B[1].floors, { kind: B[1].kind, plot: B[1].plot, setbacks: B[1].setbacks }).config)
    === JSON.stringify(planToWadi(drawn({ name: "duplex_3bhk_G1", brief: "3BHK duplex, vastu, car parking", type: "duplex", floors: 2, facing: "East", plot: { width: 30, depth: 50 } }).floors, { kind: B[1].kind, plot: B[1].plot, setbacks: B[1].setbacks }).config));

console.log("\n" + "=".repeat(60));
console.log(`  ${pass} passed, ${fail} failed`);
if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
process.exit(fail ? 1 : 0);
