/**
 * What a senior site engineer would send back: checked on homes of every size we draw.
 *
 *   node tests/plan_engineer.test.js
 */
const fs = require("fs"), path = require("path");
const REPO = path.join(__dirname, "..");
const { planBuilding, drawBuilding } = require(path.join(REPO, "Utils/planBuilding"));
const { wetOver } = require(path.join(REPO, "Utils/planRules"));

let pass = 0, fail = 0;
const failures = [];
const check = (n, c, d = "") => { if (c) { pass++; console.log(`  PASS  ${n}`); } else { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); } };

const HOMES = [
    ["30x40 G+1", "3BHK duplex with parking and pooja", "duplex", 2, "South", 24, 36, 3],
    ["30x50 G+1", "3BHK duplex villa with car parking", "duplex", 2, "East", 24, 42, 3],
    ["34x54 villa", "4BHK duplex villa, car parking, balcony", "duplex", 2, "West", 28, 44, 4],
    ["30x50 G+2", "4BHK luxury villa G+2 with car parking and pooja", "duplex", 3, "North", 24, 40, 4],
    ["45x62 G+2", "5BHK G+2 villa pooja", "duplex", 3, "West", 36, 50, 5],
    ["single storey", "3BHK house", "house", 1, "South", 30, 40, 3],
];
const BED = /bedroom/, near = (a, b) => Math.abs(a - b) < 0.1;
const touch = (a, b) => {
    const across = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), along = Math.min(a.y + a.d, b.y + b.d) - Math.max(a.y, b.y);
    return ((near(a.x + a.w, b.x) || near(b.x + b.w, a.x)) && along > 2) || ((near(a.y + a.d, b.y) || near(b.y + b.d, a.y)) && across > 2);
};
for (const [name, brief, type, floors, facing, w, d, beds] of HOMES) {
    const plan = planBuilding({ brief, type, floors, facing, fpWidth: w, fpDepth: d });
    const sets = drawBuilding(plan, { fpWidth: plan.footprint.width, fpDepth: plan.footprint.depth, facing }).map((f) => f.geometry.rooms);
    const all = sets.flat(), bedrooms = all.filter((r) => BED.test(r.type));
    check(`${name}: the bedrooms asked for, no more and no fewer`, bedrooms.length === beds, `${bedrooms.length} for ${beds}`);
    const over = wetOver(sets).filter((o) => /kitchen|pooja/.test(o.type));
    check(`${name}: no bath or toilet above the kitchen or the pooja`, !over.length, JSON.stringify(over));
    const lone = sets.flatMap((rooms) => rooms.filter((r) => r.type === "dress" && !rooms.some((b) => /bath|toilet/.test(b.type) && (touch(b, r) || rooms.some((q) => BED.test(q.type) && touch(q, r) && touch(q, b))))));
    check(`${name}: a dressing room has a bath with it`, !lone.length, lone.map((r) => `${r.name} ${r.w}x${r.d}`).join(", "));
    const front = sets.flatMap((rooms) => rooms.filter((r) => r.type === "bathroom" && near(r.y, 0)));
    check(`${name}: no bathroom on the road front`, !front.length, front.map((r) => r.name).join(", "));
    const slit = all.filter((r) => /living|bedroom|kitchen|dining/.test(r.type) && !/lounge/i.test(r.name) && Math.min(r.w, r.d) < 8);
    check(`${name}: no living, dining, kitchen or bedroom under 8 feet across`, !slit.length, slit.map((r) => `${r.name} ${r.w}x${r.d}`).join(", "));
}

const html = fs.readFileSync(path.join(REPO, "viewer3d/dist/index.html"), "utf8");
const modes = [...html.matchAll(/data-mode="([a-z]+)"/g)].map((m) => m[1]);
check("the 3D has three ways to look, no more", ["outside", "dollhouse", "walk"].every((m) => modes.includes(m)) && new Set(modes).size === 3, modes.join(" "));

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) { for (const [n, d] of failures) console.log(`  ✗ ${n}: ${d}`); process.exit(1); }
