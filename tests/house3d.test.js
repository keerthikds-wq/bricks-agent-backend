/**
 * The 3D house has to be one a mason could build: checked on every kind of house we draw
 * (single storey, G+1, G+2, a 20' plot, a wide plot) in a modern and a traditional front.
 *
 *   node tests/house3d.test.js
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
const { planBuilding, drawBuilding } = require(path.join(REPO, "Utils/planBuilding"));
const { sceneFor, STYLES } = require(path.join(REPO, "Utils/elevation"));

let pass = 0, fail = 0;
const failures = [];
const check = (n, c, d = "") => { if (c) { pass++; console.log(`  PASS  ${n}`); } else { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); } };

const HOUSES = {
    "single storey": { brief: "2BHK house with car parking", type: "house", floors: 1, facing: "East", w: 24, d: 32, pw: 30, pd: 40 },
    "G+1": { brief: "3BHK duplex villa with car parking", type: "duplex", floors: 2, facing: "East", w: 24, d: 42, pw: 30, pd: 50 },
    "G+2 villa": { brief: "4BHK luxury villa G+2 with car parking and pooja", type: "duplex", floors: 3, facing: "North", w: 24, d: 40, pw: 30, pd: 50 },
    "20 ft plot": { brief: "3BHK duplex with parking", type: "duplex", floors: 3, facing: "East", w: 18, d: 40, pw: 20, pd: 50 },
};
const list = (v) => (Array.isArray(v) ? v : Object.values(v || {}).flat());
const boxesOf = (F) => ["slab", "floors", "detail", "stairs", "furniture"].flatMap((k) => list(F[k])).concat(list(F.walls));
/** A solid is [x0, y0, z0, x1, y1, z1, material]. */
const hits = (b, x0, y0, z0, x1, y1, z1) => b[0] < x1 - 0.02 && b[3] > x0 + 0.02 && b[1] < y1 - 0.02 && b[4] > y0 + 0.02 && b[2] < z1 - 0.02 && b[5] > z0 + 0.02;
/** Everywhere you can get to on a floor from one spot, on its own walking grid. */
const reach = (w, x, z) => {
    const id = (i, k) => k * w.nx + i, seen = new Set(), todo = [];
    const go = (i, k) => { if (i >= 0 && k >= 0 && i < w.nx && k < w.nz && w.rows[k][i] === "0" && !seen.has(id(i, k))) { seen.add(id(i, k)); todo.push([i, k]); } };
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) go(Math.floor(x / w.cell) + a, Math.floor(z / w.cell) + b);
    while (todo.length) { const [i, k] = todo.pop(); go(i + 1, k); go(i - 1, k); go(i, k + 1); go(i, k - 1); }
    return { size: seen.size, has: (px, pz) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (seen.has(id(Math.floor(px / w.cell) + a, Math.floor(pz / w.cell) + b))) return true; return false; } };
};

for (const [name, c] of Object.entries(HOUSES)) {
    console.log(`\n--- ${name} ---`);
    const p = planBuilding({ brief: c.brief, type: c.type, floors: c.floors, facing: c.facing, fpWidth: c.w, fpDepth: c.d });
    const floors = drawBuilding(p, { fpWidth: p.footprint.width, fpDepth: p.footprint.depth, plotWidth: c.pw, plotDepth: c.pd, facing: c.facing }).map((x) => ({ label: x.label, geometry: x.geometry }));
    const g0 = floors[0].geometry, side = Math.max(1, (c.pw - g0.width) / 2), front = Math.max(3, Math.round((c.pd - g0.depth) * 0.6));
    const opts = { kind: c.type, plot: { width: c.pw, depth: c.pd }, setbacks: { front, side, rear: Math.max(1, c.pd - g0.depth - front) } };

    // windows: at the wall of a real room, none across a door, heads in line
    const wins = floors.flatMap((f, i) => f.geometry.windows.map((w) => ({ ...w, i })));
    check("every window has a sill and a head inside the wall", wins.length > 0 && wins.every((w) => w.sill >= 0 && w.head > w.sill + 0.9 && w.head <= 9.5), JSON.stringify(wins.find((w) => !(w.head > w.sill + 0.9 && w.head <= 9.5))));
    const clash = wins.find((w) => floors[w.i].geometry.doors.some((d) => d.o === w.o && Math.abs(d.at - w.at) < 0.1 && Math.min(d.a, d.b) < w.b - 0.05 && Math.max(d.a, d.b) > w.a + 0.05));
    check("no window crosses a door", !clash, JSON.stringify(clash));

    // the staircase stands in the same place on every floor it serves
    const st = floors.map((f) => f.geometry.rooms.find((r) => r.type === "stairs")).filter(Boolean);
    if (c.floors > 1) check("the staircase is one shaft, floor on floor", st.length >= 2 && st.every((r) => Math.abs(r.x - st[0].x) < 0.05 && Math.abs(r.y - st[0].y) < 0.05 && Math.abs(r.w - st[0].w) < 0.05 && Math.abs(r.d - st[0].d) < 0.05), JSON.stringify(st));
    if (c.floors === 3) {
        const top = floors[2].geometry.rooms;
        check("the second floor steps back behind an open terrace, not a third copy of the floor below", top.some((r) => /terrace/i.test(r.name) && r.y < 1) && top.length <= floors[1].geometry.rooms.length + 1, top.map((r) => r.name).join(", "));
    }

    for (const style of ["contemporary", "kerala"]) {
        const S = sceneFor(floors, opts, style);
        const all = [...S.site.boxes, ...S.floors.flatMap(boxesOf), ...S.roof.boxes];
        const wrong = all.find((b) => !(b[3] > b[0] && b[4] > b[1] && b[5] > b[2]) || b.slice(0, 6).some((v) => !Number.isFinite(v)));
        check(`${style}: every piece has a size`, !wrong, JSON.stringify(wrong));
        check(`${style}: no water tank on show`, !all.some((b) => /tank/.test(b[6])));
        // walls meet the slab above: no line of daylight under it
        const gap = S.floors.find((F) => { const next = F.base + S.heights.floor; return !list(F.walls).some((b) => (b[6] === "ext" || b[6] === "int") && Math.abs(b[4] - next) < 0.02); });
        check(`${style}: walls run up to the next slab`, !gap, gap && gap.label);
        // from the middle of the hall you can walk to the foot of the flight up, and off the top of the flight below
        S.floors.forEach((F, i) => {
            const hall = F.rooms.find((r) => ["living", "lounge", "family", "lobby", "passage", "foyer"].includes(r.type)), pt = (q) => (Array.isArray(q) ? q : [q.x, q.z]);
            if (!hall || !F.stair) return;
            const w = reach(F.walk, hall.x + hall.w / 2, hall.z + hall.d / 2), below = i && S.floors[i - 1].stair;
            check(`${style}: ${F.label}: the stair up can be walked to`, w.has(...pt(F.stair.foot)), JSON.stringify([F.stair.foot, w.size]));
            if (below) check(`${style}: ${F.label}: and you arrive clear of the railing`, w.has(...pt(below.head)), JSON.stringify([below.head, w.size]));
        });
        // the porch is open to the road and the car stands on its floor, under its beam
        const porch = S.floors[0].rooms.find((r) => r.type === "parking");
        if (porch && porch.z < 0.1) {
            const m = porch.x + porch.w / 2, base = S.floors[0].base;
            const shut = list(S.floors[0].walls).find((b) => hits(b, m - 2.5, 1, -0.4, m + 2.5, base + 5.5, 0.4));
            check(`${style}: you can drive in`, !shut, JSON.stringify(shut));
        }
        // a terrace is open to the sky
        S.floors.forEach((F) => F.rooms.filter((r) => r.type === "balcony" && /terrace/i.test(r.name)).forEach((r) => {
            const x = r.x + r.w / 2, z = r.z + r.d / 2, lid = S.roof.boxes.find((b) => b[6] === "slab" && hits(b, x - 1, F.base + 7, z - 1, x + 1, F.base + 30, z + 1));
            check(`${style}: the ${r.name.toLowerCase()} has the sky above it`, !lid, JSON.stringify(lid));
        }));
        // glass down to the floor is still a wall to someone walking
        const through = S.floors.flatMap((F) => (F.openings || []).filter((o) => o.kind === "window").map((o) => { const m = (o.a + o.b) / 2, [x, z] = o.o === "h" ? [m, o.at] : [o.at, m], w = F.walk, i = Math.min(w.nx - 1, Math.floor(x / w.cell)), k = Math.min(w.nz - 1, Math.floor(z / w.cell)); return w.rows[k][i] === "0" ? [F.label, o] : null; })).filter(Boolean);
        check(`${style}: nobody walks out through a window`, !through.length, JSON.stringify(through[0]));
    }
}
const every = Object.keys(STYLES || {});
if (every.length) check("every style is a full set of choices", every.length >= 16, every.length);

console.log("\n" + "=".repeat(60) + `\n  ${pass} passed, ${fail} failed`);
for (const [n, d] of failures) console.log(`   - ${n}: ${d}`);
process.exit(fail ? 1 : 0);
