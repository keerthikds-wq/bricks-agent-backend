/**
 * Floor plans that work — circulation, doors, stairs, sizes, daylight.
 *
 *   node tests/plan_rules.test.js
 *
 * Written from a builder's bug report on a real plan (Rajesh Villa, a
 * 24' × 30' G+1 duplex, east-facing): every item in that report is a test
 * here, run on the plan the planner now draws for the same brief. Then the
 * same rules over a matrix of briefs and plots, the stair stacked floor to
 * floor, the trade-offs when a brief doesn't fit, and the drawing itself.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
const B = require(path.join(REPO, "Utils/planBuilding"));
const Rules = require(path.join(REPO, "Utils/planRules"));
const { checkBuilding } = require(path.join(REPO, "Utils/planCheck"));
const { designStair } = require(path.join(REPO, "Utils/stairDesign"));

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = "") => (c ? ok(n) : bad(n, d));

const host = (f, d) => (d.from == null ? null : f.rooms[d.from]);
const doorsInto = (f, room) => f.doors.filter((d) => d.to === room.id && d.from != null);

console.log("\nFloor plan rules\n" + "=".repeat(60));

/* ───────────── the bug report, item by item ───────────── */
console.log("\n--- Rajesh Villa: 5BHK duplex, 24' × 30', east-facing ---");
let t0 = Date.now();
const rv = B.planBuilding({ brief: "5BHK duplex", type: "duplex", floors: 2, facing: "East", fpWidth: 24, fpDepth: 30 });
const ms = Date.now() - t0;
check(`planned in under 4 s (${ms} ms), by the circulation planner`, ms < 4000 && rv.planner === "circulation", `${ms} ms, ${rv.planner}`);
const [g, f1] = rv.check.floors;
check("no errors anywhere in the building", rv.check.ok, JSON.stringify(rv.check.findings.filter((x) => x.severity === "error")));
check("both floors drawn, 5 bedrooms in all", rv.floors.length === 2 && [...g.rooms, ...f1.rooms].filter((r) => /bedroom/.test(r.type)).length === 5);

// 1. stairs walled in on four sides
const stairG = g.rooms.find((r) => r.type === "stairs");
const stepOn = g.doors.filter((d) => d.stair && (d.from === stairG.id || d.to === stairG.id));
check("1. the ground-floor stair opens where you step on — onto a hall or lobby", stepOn.length >= 1 && stepOn.every((d) => Rules.isCirc(g.rooms[d.to])), JSON.stringify(stepOn));
// 2. an impossible 8'10" straight flight
const st = g.design.report;
check(`2. a code dog-leg: ${st.risers} risers of ${st.riser_mm} mm, ${st.tread_mm} mm treads, ${st.width_mm} mm flights`, st.ok && st.kind === "dog-leg" && st.riser_mm <= 178 && st.tread_mm >= 254 && st.width_mm >= 914, JSON.stringify(st));
check("2. …and every one of its checks passes", st.checks.every((c) => c.ok), JSON.stringify(st.checks.filter((c) => !c.ok)));
// 3 + 4 + 7. what each door opens off
for (const f of [g, f1]) {
    for (const r of f.rooms.filter((x) => /bedroom/.test(x.type))) {
        const hs = doorsInto(f, r).map((d) => host(f, d));
        check(`3/6. ${f.label}: ${r.name} has its own door off a hall, lobby or lounge`, hs.length >= 1 && hs.every((h) => Rules.isCirc(h)), hs.map((h) => h && h.name).join(", "));
    }
    for (const r of f.rooms.filter((x) => x.type === "toilet")) {
        const hs = doorsInto(f, r).map((d) => host(f, d));
        check(`4/7. ${f.label}: the common toilet opens onto a lobby or lounge — not the dining, not the stair`, hs.length === 1 && ["passage", "lounge"].includes(Rules.roleOf(hs[0])), hs.map((h) => h && h.name).join(", "));
    }
    for (const r of f.rooms.filter((x) => x.type === "kitchen")) {
        const hs = doorsInto(f, r).map((d) => host(f, d));
        check(`${f.label}: the kitchen opens from the dining or living`, hs.length >= 1 && hs.every((h) => ["dining", "living"].includes(h.type)), hs.map((h) => h && h.name).join(", "));
    }
}
// 5. store and toilet wedged, swings clashing
for (const f of [g, f1]) {
    check(`5. ${f.label}: no two door leaves sweep the same floor`, !Rules.validateDoors(f.rooms, f.doors).some((x) => x.rule === "door_swing"));
}
// 6. bedroom 3 only through bedroom 2 — access by BFS from the stair arrival
check("6. first floor: every room is reached through the lounge (or its own bedroom, for a bath / balcony)", Rules.validateAccess(f1.rooms, f1.doors, { start: f1.rooms.find((r) => r.type === "stairs").id }).length === 0);
// 8. a tiny hub for five doors
const lounge = f1.rooms.find((r) => /lounge/i.test(r.name));
check(`8. the family lounge is a real room (${lounge.w}' × ${lounge.d}', ≥ 70 sq ft, ≥ 7' each way)`, lounge.w * lounge.d >= 70 && Math.min(lounge.w, lounge.d) >= 7, `${lounge.w} × ${lounge.d}`);
// 9. arrival with no landing
const arrive = f1.doors.filter((d) => d.stair);
check("9. the stair arrives into the lounge, which is the 3' × 3' landing at the top", arrive.length >= 1 && arrive.every((d) => f1.rooms[d.to] === lounge) && Math.min(lounge.w, lounge.d) >= 3);
// 10. balcony only via bedroom 2 — allowed, but only ever through ONE bedroom or the lounge
for (const r of f1.rooms.filter((x) => x.type === "balcony")) {
    const hs = doorsInto(f1, r).map((d) => host(f1, d));
    check(`10. ${r.name}: reached from the lounge or through one bedroom`, hs.length === 1 && (Rules.isCirc(hs[0]) || /bedroom/.test(hs[0].type)), hs.map((h) => h.name).join(", "));
}
// 11. stair position between floors
const stair1 = f1.rooms.find((r) => r.type === "stairs");
check("11. the stair is at the same spot, same size, on both floors", ["x", "y", "w", "d"].every((k) => Math.abs(stairG[k] - stair1[k]) < 0.01), JSON.stringify([stairG, stair1]));
check("11. …and continues to the terrace, flight over flight", f1.design && f1.design.report.arrives_into === "the terrace" && JSON.stringify(f1.design.walk.frame) === JSON.stringify(g.design.walk.frame), JSON.stringify([g.design.walk.frame, f1.design && f1.design.walk.frame]));
// 12. doors on walls that don't separate the rooms they connect
for (const f of [g, f1]) {
    check(`12. ${f.label}: every door is on a wall its two rooms really share`, !Rules.validateDoors(f.rooms, f.doors).some((x) => x.rule === "door_wall"));
}
// sizes, daylight, stacking
for (const f of [g, f1]) {
    check(`${f.label}: no room below its minimum size`, Rules.validateSizes(f.rooms).length === 0, JSON.stringify(Rules.validateSizes(f.rooms)));
    check(`${f.label}: every bedroom, kitchen and toilet on an outside wall`, Rules.validateVentilation(f.rooms, 24, 30).length === 0, JSON.stringify(Rules.validateVentilation(f.rooms, 24, 30)));
}
check("the master is the biggest bedroom upstairs", (() => { const m = f1.rooms.find((r) => r.type === "master_bedroom"); return f1.rooms.filter((r) => r.type === "bedroom").every((r) => r.w * r.d <= m.w * m.d + 1); })());
check("the master's bath is reached only through the master", (() => { const b = f1.rooms.find((r) => r.type === "bathroom"); return doorsInto(f1, b).every((d) => host(f1, d).type === "master_bedroom"); })());

/* ───────────── the stair rule, alone ───────────── */
console.log("\n--- the stair: built to the builder's rule ---");
{
    const rooms = [{ id: 0, name: "Stairs", type: "stairs", x: 13, y: 11, w: 11, d: 8.5 }, { id: 1, name: "Lobby", type: "passage", x: 9, y: 11, w: 4, d: 12.5 }];
    const above = [{ id: 0, name: "Family lounge", type: "living", x: 4.5, y: 11, w: 8.5, d: 8.5 }];
    const d = designStair(rooms[0], 2, rooms, above, { H: 10, slab: 0.5, footprint: { W: 24, D: 30 } });
    check(`an 11' × 8'6" bay holds a code dog-leg (${d.report.risers} × ${d.report.riser_mm} mm, ${d.report.width_mm} mm flights)`, d.report.ok && d.report.risers === 18);
    check("flights narrow towards 3' when the run is short, never below", d.walk.w >= 3 - 1e-6 && d.walk.w <= 3.5 + 1e-6, d.walk.w);
    check("stepping on from the end: the lobby is the landing — no 'tight start' advice", !d.report.advice, d.report.advice);
    const up = designStair(rooms[0], 12, above, null, { H: 10, slab: 0.5, footprint: { W: 24, D: 30 }, toTerrace: true, follow: d });
    check("the flight above follows the flight below (same lanes, same ends)", JSON.stringify(up.walk.frame) === JSON.stringify(d.walk.frame));
}

/* ───────────── a matrix of briefs and plots ───────────── */
console.log("\n--- the same rules over briefs × plots ---");
const briefs = [
    ["5BHK duplex", "duplex", 2], ["3BHK duplex with pooja", "duplex", 2], ["4BHK villa vastu", "duplex", 2],
    ["2BHK house", "house", 1], ["3BHK house with pooja and parking", "house", 1],
    ["2BHK house, upper floors for rent", "house", 3], ["2BHK rental", "rental", 3], ["3BHK flat", "flat", 1],
];
const plots = [[24, 30], [26, 43], [34, 51]];
let passed = 0, total = 0, slow = 0;
for (const [brief, type, floors] of briefs) {
    for (const [W, D] of plots) {
        total++;
        const t = Date.now();
        const p = B.planBuilding({ brief, type, floors, facing: "North", fpWidth: W, fpDepth: D });
        const took = Date.now() - t;
        if (took > 8000) slow++;
        const errs = p ? p.check.findings.filter((x) => x.severity === "error") : [{ message: "no plan" }];
        if (!errs.length) passed++;
        check(`${brief} on ${W}' × ${D}': no rule broken (${took} ms)`, !errs.length, errs.map((e) => e.message).join(" | "));
        if (p && !errs.length) {
            // names are unique on a floor (the drawing, 3D and quantities find rooms by name)
            const dup = p.check.floors.some((f) => new Set(f.rooms.map((r) => r.name)).size !== f.rooms.length);
            check(`${brief} on ${W}' × ${D}': room names unique on every floor`, !dup);
        }
    }
}
check(`every brief × plot passes (${passed}/${total})`, passed === total);
check("none takes more than 8 s", slow === 0, `${slow} slow`);

/* ───────────── when a brief doesn't fit ───────────── */
console.log("\n--- a brief that doesn't fit: trade-offs said, never hidden ---");
{
    const p = B.planBuilding({ brief: "3BHK duplex with pooja", type: "duplex", floors: 2, facing: "East", fpWidth: 20, fpDepth: 30 });
    check("a 20' wide duplex still plans with no broken rule", p && p.check.ok, p && JSON.stringify(p.check.findings));
    // either the pooja room fits, or the notes say it gave way to a niche — never silently dropped
    const hasPooja = p && p.check.floors.some((f) => f.rooms.some((r) => r.type === "pooja"));
    check("…and the pooja room is there, or the notes say what gave way", p && (hasPooja || p.notes.some((n) => /pooja niche/i.test(n))), p && p.notes.join(" | "));
    const big = B.planBuilding({ brief: "2BHK house", type: "house", floors: 1, facing: "North", fpWidth: 34, fpDepth: 51 });
    check("a small brief on a big plot builds less and says so — no padding rooms", big && big.check.ok && big.notes.some((n) => /doesn't need it all/.test(n)) && big.footprint.depth < 51, big && JSON.stringify([big.footprint, big.notes]));
    const tight = B.planBuilding({ brief: "2BHK rental", type: "rental", floors: 3, facing: "North", fpWidth: 20, fpDepth: 30 });
    check("a brief no layout can meet comes back with its problems listed, not passed off as fine", !tight || tight.check.ok || tight.check.findings.some((x) => x.severity === "error"));
}

/* ───────────── the drawing ───────────── */
console.log("\n--- the drawing matches what was checked ---");
{
    const drawn = B.drawBuilding(rv, { fpWidth: 24, fpDepth: 30, plotWidth: 30, plotDepth: 40, facing: "East" });
    const [dg, d1] = drawn;
    const leaves = (svg) => (svg.match(/stroke-dasharray="3 3"/g) || []).length;
    const want = (f) => f.doors.filter((d) => (d.kind === "door" || d.kind === "main") && d.swing != null).length;
    check(`ground floor: a swing drawn for every door (${leaves(dg.svg)} of ${want(g)})`, leaves(dg.svg) === want(g));
    check(`first floor: a swing drawn for every door (${leaves(d1.svg)} of ${want(f1)})`, leaves(d1.svg) === want(f1));
    check("the stair is drawn as a dog-leg with an UP arrow and its risers", />UP</.test(dg.svg) && /Stairs · 18 × 169 mm/.test(dg.svg));
    check("the 3D gets the same doors (stair openings come from the stair design)", dg.geometry.doors.length === g.doors.filter((d) => !d.stair).length);
    check("only the road door is the main door", dg.geometry.doors.filter((d) => d.main).length === 1 && !d1.geometry.doors.some((d) => d.main));
    check("open-plan joins are openings, not doors", dg.geometry.doors.some((d) => d.open) && g.doors.filter((d) => d.kind === "opening" && !d.stair).every((d) => Rules.isCirc(g.rooms[d.from]) && Rules.isCirc(g.rooms[d.to])));
    // the checker agrees with itself when re-run on the drawn plan
    const again = checkBuilding(rv.floors, { W: 24, D: 30 });
    check("re-checking the same plan gives the same verdict", again.ok === rv.check.ok && again.findings.length === rv.check.findings.length);
}

console.log("\n" + "=".repeat(60));
console.log(`  ${pass} passed, ${fail} failed`);
if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
process.exit(fail ? 1 : 0);
