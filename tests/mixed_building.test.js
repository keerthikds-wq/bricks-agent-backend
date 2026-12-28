/**
 * A building where every floor is used differently (Utils/planMixed): parking below, homes to
 * let, guest rooms, the owner's home on top. Real sizes and facings, each checked for the rules
 * a tenant or an engineer would hold it to.
 */
const assert = require("assert");
const { planBuilding, drawBuilding } = require("../Utils/planBuilding");
const { readUses } = require("../Utils/planMixed");
const { vehicles } = require("../Utils/parkingBays");
const R = require("../Utils/planRules");
const { dollhouse } = require("../Utils/dollhouse");
const { fit } = require("../drawings/fit");

let passed = 0, failed = 0;
const t = (name, fn) => { try { fn(); passed++; console.log("  ✓ " + name); } catch (e) { failed++; console.log("  ✗ " + name + "\n    " + e.message); } };
const SB = { front: 5, rear: 3, left: 3, right: 3, side: 3 };
const plan = (w, d, facing, uses, setbacks = SB, brief = "") => planBuilding({ brief, type: "mixed", uses, facing, fpWidth: w, fpDepth: d, setbacks, plotWidth: w + 6 });
const roomsOf = (r) => r.floors.map((f) => R.roomsOf(f.rows));
const drawn = (r, w, d, facing) => JSON.parse(JSON.stringify(drawBuilding(r, { fpWidth: r.footprint.width, fpDepth: r.footprint.depth, plotWidth: w + 6, plotDepth: d + 8, facing, title: "" }).map((f) => ({ label: f.label, geometry: f.geometry }))));

console.log("What may be asked for:");
t("parking is for the ground floor, one to four floors, known uses only", () => {
    assert.deepStrictEqual(readUses(["parking", "home2"]), ["parking", "home2"]);
    for (const bad of [null, [], "parking", ["home1", "parking"], ["spa"], ["home1", "home1", "home1", "home1", "home1"].map((x, i) => (i ? x : "parking_x"))]) assert.strictEqual(readUses(bad), null);
});

const CASES = [
    [24, 32, "East", ["parking", "home2", "rooms", "home2"]], [24, 32, "North", ["parking_home1", "home1", "home2"]],
    [24, 40, "West", ["parking", "home2", "rooms", "home3"]], [30, 45, "South", ["parking_home1", "home2", "rooms"]],
    [17, 40, "North", ["parking", "home1", "home1"]], [20, 30, "East", ["parking", "rk", "rk"]],
    [34, 52, "North", ["home2", "rooms", "home3"]], [27, 37, "South", ["parking", "rooms", "rooms", "home3"]],
];
for (const [w, d, facing, uses] of CASES) {
    const r = plan(w, d, facing, uses), at = `${w}×${d} ${facing} [${uses.join(", ")}]`;
    console.log(at + ":");
    t("there is a plan, and it breaks no rule", () => { assert.ok(r, "no plan"); assert.deepStrictEqual(r.check.findings.filter((f) => f.severity === "error"), []); });
    if (!r) continue;
    const fl = roomsOf(r);
    t("every floor has the use it was asked for, or the notes say why not", () => r.uses.forEach((u, i) => assert.ok(u === uses[i] || r.notes.some((n) => /(does|do) not fit/.test(n)), `floor ${i}: ${u}`)));
    t("one stair, at the same spot on every floor", () => { const s = fl.map((rs) => rs.find((q) => q.type === "stairs")); s.forEach((q) => assert.deepStrictEqual([q.x, q.y, q.w, q.d], [s[0].x, s[0].y, s[0].w, s[0].d])); });
    t("every guest room has exactly its own bath, off the room itself", () => r.check.floors.forEach((f, i) => {
        if (r.uses[i] !== "rooms") return;
        const beds = f.rooms.filter((q) => q.type === "bedroom");
        assert.ok(beds.length >= 2, "a guest floor of one room");
        for (const b of beds) assert.strictEqual(f.doors.filter((x) => x.from === b.id && f.rooms[x.to].type === "bathroom").length, 1, b.name);
        assert.ok(beds.every((b) => f.doors.some((x) => x.to === b.id && R.isCirc(f.rooms[x.from]))), "a room without its own door off the corridor");
    }));
    t("columns can run from the footing to the roof", () => assert.strictEqual(r.stands, true));
    const floors = drawn(r, w, d, facing);
    const bays = floors[0].geometry.rooms.filter((q) => q.type === "parking"), cars = bays.flatMap((q) => vehicles(q)).filter((v) => v.k === "car");
    t("the notes count the cars the plan draws, and no car stands in a column", () => {
        const said = r.notes.join(" ").match(/about (\d+) small car/);
        if (!bays.length) return assert.ok(!said);
        assert.strictEqual(Number(said ? said[1] : 0), cars.length);
        assert.ok(cars.length >= 1, "a parking floor without room for a car");
        for (const c of bays[0].columns.concat(...bays.slice(1).map((q) => q.columns))) for (const v of cars) assert.ok(Math.abs(c.x - v.x) >= (c.b + v.w) / 2 || Math.abs(c.y - v.y) >= (c.d + v.d) / 2, "car and column overlap");
    });
    t("it stands up in 3D, every stair climbable", () => { const m = dollhouse(floors, { plot: { width: w + 6, depth: d + 8 }, setbacks: SB, name: "" }); assert.strictEqual(m.floors.length, uses.length); });
    t("the working drawings can be made from it", () => { const k = fit({ floors, opts: { plot: { width: w + 6, depth: d + 8 }, setbacks: SB } }, { date: "2026-12-28", facing, name: "" }); assert.ok(k.model.grid.x.length > 1); });
}

console.log("The rest:");
t("a side on the boundary stays a wall: no openings onto the neighbour", () => {
    const r = plan(24, 40, "East", ["parking", "home2"], { ...SB, left: 0 });
    assert.ok(!r.check.floors[0].doors.some((q) => q.o === "v" && q.at === 0 && q.kind === "gap"));
    assert.ok(r.check.floors[0].doors.some((q) => q.o === "v" && q.at === r.footprint.width && q.kind === "gap"), "the open side should be open");
});
t("the pooja goes in the biggest home", () => {
    const r = plan(30, 45, "East", ["parking", "home1", "home3"], SB, "Pooja room"), has = roomsOf(r).map((f) => f.some((q) => q.type === "pooja"));
    assert.ok(!has[0] && !has[1]);
    assert.ok(has[2] || r.notes.some((n) => /pooja/i.test(n)), "neither drawn nor explained");
});
t("the same request gives the same building", () => assert.deepStrictEqual(plan(24, 32, "West", ["parking", "home2"]).floors, plan(24, 32, "West", ["parking", "home2"]).floors));
t("too small a piece of land gives no plan, not a broken one", () => assert.strictEqual(plan(12, 26, "North", ["parking", "home2"]), null));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
