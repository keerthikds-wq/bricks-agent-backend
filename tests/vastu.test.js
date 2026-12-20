/**
 * Vastu (Utils/vastu) — every plan is drawn to it, and every sheet reports it.
 *
 *   node tests/vastu.test.js
 *
 * What must hold: the nine zones turn with the plot's facing; each room type has its
 * ideal / acceptable / avoid zones; the main door is read by its half of the front wall;
 * a brief gets Vastu without asking (and loses it only when it says so); the planner
 * puts the main door at the auspicious end of the living; plans come out mostly to Vastu
 * (kitchen never north-east, no toilet in the north-east or the centre); the sheet
 * carries the Vastu check and, on request, the nine-zone grid.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = "") => (c ? ok(n) : bad(n, d));
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

const V = require(path.join(REPO, "Utils/vastu"));
const P = require(path.join(REPO, "Utils/planDrawing"));
const R = require(path.join(REPO, "Utils/planRules"));
const { planBuilding, drawBuilding } = require(path.join(REPO, "Utils/planBuilding"));
const Render = require(path.join(REPO, "Utils/planRender"));

console.log("\nVastu tests\n" + "=".repeat(60));

console.log("\n--- the nine zones, on the real compass ---");
// the road is at y = 0 (the front); x runs across from the drawing's left
// a north-facing plot: the front is north, the drawing's left is east
eq("north-facing: front-left corner", V.zoneOf(1, 1, 30, 30, "North"), "NE");
eq("north-facing: back-right corner", V.zoneOf(29, 29, 30, 30, "North"), "SW");
eq("north-facing: the middle", V.zoneOf(15, 15, 30, 30, "North"), "C");
// an east-facing plot: the front is east, the drawing's right is north
eq("east-facing: front-right corner", V.zoneOf(29, 1, 30, 30, "East"), "NE");
eq("east-facing: front-left corner", V.zoneOf(1, 1, 30, 30, "East"), "SE");
eq("east-facing: back-left corner", V.zoneOf(1, 29, 30, 30, "East"), "SW");
// south: the front is south, the drawing's left is west
eq("south-facing: front-left corner", V.zoneOf(1, 1, 30, 30, "South"), "SW");
eq("south-facing: back-right corner", V.zoneOf(29, 29, 30, 30, "South"), "NE");
// west: the front is west, the drawing's left is north
eq("west-facing: front-left corner", V.zoneOf(1, 1, 30, 30, "West"), "NW");
eq("west-facing: back-right corner", V.zoneOf(29, 29, 30, 30, "West"), "SE");
eq("a long plot is read in thirds of its own depth", V.zoneOf(10, 59, 20, 60, "North"), "S");

console.log("\n--- the rulebook ---");
eq("kitchen in the south-east", V.verdict("kitchen", "SE"), "ideal");
eq("kitchen in the north-west", V.verdict("kitchen", "NW"), "ok");
eq("kitchen in the north-east", V.verdict("kitchen", "NE"), "avoid");
eq("master in the south-west", V.verdict("master_bedroom", "SW"), "ideal");
eq("pooja in the north-east", V.verdict("pooja", "NE"), "ideal");
eq("pooja in the south", V.verdict("pooja", "S"), "avoid");
eq("toilet in the north-east", V.verdict("toilet", "NE"), "avoid");
eq("toilet in the centre", V.verdict("toilet", "C"), "avoid");
eq("stairs in the south-west", V.verdict("stairs", "SW"), "ideal");
eq("stairs in the centre", V.verdict("stairs", "C"), "avoid");
eq("a room with no rule", V.verdict("passage", "NE"), null);

console.log("\n--- the main door ---");
// north-facing: the north-east half is the drawing's left half
eq("north-facing: door at the left", V.entranceOf(5, 30, "North").verdict, "ideal");
eq("north-facing: door at the right is still fine", V.entranceOf(25, 30, "North").verdict, "ok");
// south-facing: the south-east half is the drawing's right; the south-west half is to avoid
eq("south-facing: door at the right (south-east)", V.entranceOf(25, 30, "South").verdict, "ideal");
eq("south-facing: door at the left (south-west)", V.entranceOf(5, 30, "South").verdict, "avoid");
eq("west-facing: door towards the north-west", V.entranceOf(5, 30, "West").verdict, "ideal");
eq("west-facing: door towards the south-west", V.entranceOf(25, 30, "West").verdict, "avoid");
eq("east-facing: door towards the north-east (the right)", V.entranceOf(25, 30, "East").verdict, "ideal");
eq("a door at the middle", V.entranceOf(15, 30, "South").verdict, "ok");
eq("door side: north-facing → left", V.doorSide("North"), -1);
eq("door side: south-facing → right", V.doorSide("South"), 1);
eq("door side: corner-facing → no rule", V.doorSide("North-East"), 0);

console.log("\n--- the report ---");
{
    const rooms = [
        { name: "Kitchen", type: "kitchen", x: 21, y: 1, w: 8, d: 8 },          // north-facing: front-right = NW
        { name: "Master bedroom", type: "master_bedroom", x: 20, y: 20, w: 10, d: 10 },   // back-right = SW
        { name: "Pooja", type: "pooja", x: 0, y: 0, w: 5, d: 5 },              // front-left = NE
        { name: "Common toilet", type: "toilet", x: 12, y: 12, w: 5, d: 5 },   // centre
    ];
    const r = V.report(rooms, { W: 30, D: 30, facing: "North", door: { a: 6, b: 9.5 } });
    eq("each room's zone", r.rooms.map((x) => x.zone), ["NW", "SW", "NE", "C"]);
    eq("each room's verdict", r.rooms.map((x) => x.verdict), ["ok", "ideal", "ideal", "avoid"]);
    eq("the main door", r.entrance.verdict, "ideal");
    check("a score out of 100", r.score > 50 && r.score < 100, r.score);
    check("the centre is called out", r.tips.some((t) => /Brahmasthan/.test(t) && /Common toilet/.test(t)), r.tips.join(" / "));
    check("water and septic tips on the ground floor", r.tips.some((t) => /Sump/.test(t)) && r.tips.some((t) => /Septic/.test(t)));
    check("no tank tips upstairs", !V.report(rooms, { W: 30, D: 30, facing: "North", upper: true }).tips.some((t) => /Sump/.test(t)));
    check("a perfect plan scores 100", V.report([rooms[1], rooms[2]], { W: 30, D: 30, facing: "North" }).score === 100);
    check("the planner's cost is 0 for a perfect plan, more for a worse one",
        V.penalty([rooms[1], rooms[2]], { W: 30, D: 30, facing: "North" }) === 0 && V.penalty(rooms, { W: 30, D: 30, facing: "North" }) > 0);
}

console.log("\n--- every brief gets Vastu ---");
eq("a plain brief", P.readBrief("3BHK with pooja", 1).vastu, true);
eq("a brief that asks", P.readBrief("3BHK as per vaastu", 1).vastu, true);
eq("a brief that declines", P.readBrief("3BHK, no vastu please", 1).vastu, false);
eq("a brief that says vastu not needed", P.readBrief("2BHK, vastu not needed", 1).vastu, false);

console.log("\n--- the main door at the auspicious end ---");
{
    const rooms = R.roomsOf([{ depth: 12, cells: [{ width: 16, rooms: [{ name: "Living", type: "living", depth: 12 }] }, { width: 14, rooms: [{ name: "Bedroom", type: "bedroom", depth: 12 }] }] }, { depth: 18, cells: [{ width: 30, rooms: [{ name: "Dining", type: "dining", depth: 18 }] }] }]);
    const doorOf = (facing) => R.planDoors(rooms, { W: 30, D: 30, entry: true, facing }).doors.find((d) => d.kind === "main");
    const plain = R.planDoors(rooms, { W: 30, D: 30, entry: true }).doors.find((d) => d.kind === "main");
    check("north-facing: at the living's left end (towards the north-east)", doorOf("North").a < 8, JSON.stringify(doorOf("North")));
    check("south-facing: at the living's right end (towards the south-east)", doorOf("South").b > 8, JSON.stringify(doorOf("South")));
    check("without a facing it stays where it always was", Math.abs(plain.a - doorOf("North").a) < 1e-9);
}

console.log("\n--- plans come out to Vastu ---");
const BRIEFS = [
    ["2BHK, open kitchen", "house", 1, "North", 20, 28],
    ["3BHK with pooja room and parking", "house", 2, "East", 24, 34],
    ["4BHK duplex with study, pooja, two car parking", "duplex", 2, "South", 34, 52],
    ["1BHK flat", "flat", 1, "West", 22, 26],
    ["2BHK flat with balcony", "flat", 1, "East", 28, 32],
    ["3BHK with pooja", "house", 1, "South", 30, 40],
    ["2BHK with pooja", "house", 1, "East", 25, 40],
];
let total = 0, kitchenNE = 0, toiletBad = 0, doorBad = 0, breached = [];
for (const [brief, type, floors, facing, w, d] of BRIEFS) {
    const p = planBuilding({ brief, type, floors, facing, fpWidth: w, fpDepth: d });
    const dr = drawBuilding(p, { fpWidth: w, fpDepth: d, plotWidth: w, plotDepth: d, facing });
    dr.forEach((fl, i) => {
        const g = fl.geometry, door = i === 0 && type !== "flat" ? g.doors.find((x) => x.main) : null;
        const r = V.report(g.rooms, { W: g.width, D: g.depth, facing, door, upper: i > 0 });
        if (i === 0) total += r.score;
        kitchenNE += r.rooms.filter((x) => x.type === "kitchen" && x.zone === "NE").length;
        toiletBad += r.rooms.filter((x) => (x.type === "toilet" || x.type === "bathroom") && (x.zone === "NE" || x.zone === "C")).length;
        if (r.entrance && r.entrance.verdict === "avoid") doorBad++;
        breached.push(...V.breaches(g.rooms, { W: g.width, D: g.depth, facing, door, upper: i > 0 }).map((x) => `${facing} ${brief} · ${fl.label}: ${x.name}`));
    });
    check(`${brief} (${facing}): the notes give the Vastu score`, p.notes.some((n) => /^Vastu: .*\/100\.$/.test(n)), p.notes.filter((n) => /Vastu/.test(n)).join(" / "));
}
const avg = Math.round(total / BRIEFS.length);
check(`ground floors average 82/100 or better (got ${avg})`, avg >= 82, avg);
check("every plan is Vastu compliant: no key room, door or pooja wall broken", breached.length === 0, breached.join(" / "));
eq("no kitchen in the north-east", kitchenNE, 0);
eq("no toilet or bath in the north-east or the centre", toiletBad, 0);
eq("no main door in the south-west half", doorBad, 0);

console.log("\n--- the Vastu-first planner ---");
{
    // an east-facing 2BHK with a pooja: every key room in its ideal zone
    const p = planBuilding({ brief: "2BHK with pooja", type: "house", floors: 1, facing: "East", fpWidth: 25, fpDepth: 40 });
    const g = drawBuilding(p, { fpWidth: 25, fpDepth: 40, plotWidth: 25, plotDepth: 40, facing: "East" })[0].geometry;
    const z = (t) => { const r = g.rooms.find((x) => x.type === t); return r && V.zoneOf(r.x + r.w / 2, r.y + r.d / 2, g.width, g.depth, "East"); };
    eq("kitchen south-east", z("kitchen"), "SE");
    eq("master south-west", z("master_bedroom"), "SW");
    eq("pooja north-east", z("pooja"), "NE");
    // every facing of a wide plot: compliant, and the key rooms never worse than "fine"
    for (const facing of ["North", "East", "South", "West"]) {
        const q = planBuilding({ brief: "3BHK with pooja and parking", type: "house", floors: 1, facing, fpWidth: 30, fpDepth: 45 });
        const gg = drawBuilding(q, { fpWidth: 30, fpDepth: 45, plotWidth: 30, plotDepth: 45, facing })[0].geometry;
        const rep = V.report(gg.rooms, { W: gg.width, D: gg.depth, facing, door: gg.doors.find((d) => d.main) });
        const key = rep.rooms.filter((x) => ["kitchen", "pooja"].includes(x.type));
        const master = rep.rooms.find((x) => x.type === "master_bedroom");
        check(`3BHK ${facing}-facing: compliant, kitchen / pooja ideal or fine, master never in an avoid zone (${[...key, master].map((x) => x.name + " " + x.zone).join(", ")})`,
            rep.compliant && key.every((x) => x.verdict === "ideal" || x.verdict === "ok") && master.verdict !== "avoid", JSON.stringify(rep.breaches));
        check(`3BHK ${facing}-facing: no errors`, q.check.findings.every((x) => x.severity !== "error"));
    }
    // a pooja beside a toilet is called out
    const pt = V.breaches([{ name: "Pooja", type: "pooja", x: 0, y: 0, w: 5, d: 5 }, { name: "Toilet", type: "toilet", x: 5, y: 0, w: 5, d: 6 }], { W: 30, D: 30, facing: "North" });
    check("a pooja sharing a wall with a toilet breaks Vastu", pt.some((x) => x.type === "pooja_wall"));
}

console.log("\n--- the sheet ---");
{
    const p = planBuilding({ brief: "3BHK with pooja room and parking", type: "house", floors: 2, facing: "East", fpWidth: 24, fpDepth: 34 });
    const dr = drawBuilding(p, { fpWidth: 24, fpDepth: 34, plotWidth: 30, plotDepth: 40, facing: "East" });
    const g = { ...dr[0].geometry, facing: "East" };
    const sheet = Render.renderPlan(g, { style: "furnished" });
    check("the sheet carries the Vastu check", /id="vastu"/.test(sheet.svg) && /VASTU CHECK · \d+\/100/.test(sheet.svg));
    check("and returns the report", sheet.vastu && sheet.vastu.rooms.length > 3 && sheet.vastu.entrance);
    check("the sheet says whether the plan is compliant", sheet.vastu.compliant ? />COMPLIANT</.test(sheet.svg) : />NOT COMPLIANT</.test(sheet.svg));
    check("no grid unless asked", !/id="vastu-grid"/.test(sheet.svg));
    const grid = Render.renderPlan(g, { style: "furnished", vastuGrid: true });
    check("the nine-zone grid on request, every zone named", /id="vastu-grid"/.test(grid.svg) && ["NE", "SE", "SW", "NW", "BRAHMA"].every((z) => grid.svg.includes(`>${z}<`)));
    const up = Render.renderPlan({ ...dr[1].geometry, facing: "East" }, { style: "furnished", upper: true });
    check("an upper floor has no main door line", up.vastu && !up.vastu.entrance);
    check("no facing, no Vastu check (it can't be read)", !Render.renderPlan({ ...g, facing: undefined }, {}).vastu);
    check("the sheet stays phone-safe", !/<pattern|<marker|<filter|<style|<clipPath/i.test(grid.svg));
}

console.log("\n" + "=".repeat(60));
console.log(`  ${pass} passed, ${fail} failed`);
if (failures.length) { console.log("\nFailures:"); failures.forEach(([nm, d]) => console.log(`  - ${nm}: ${d}`)); }
process.exit(fail ? 1 : 0);
