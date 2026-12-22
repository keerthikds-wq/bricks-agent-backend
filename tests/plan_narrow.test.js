/**
 * Floor plans for the plots people really have.
 *
 *   node tests/plan_narrow.test.js            (or SHARD=0/3 … to split the sweep)
 *
 * The older matrix tried three building sizes, all facing north, and passed — while a
 * 20 × 40 plot, the commonest site in many towns, came back with a kitchen 2 feet wide.
 * So: 20 × 30 to 50 × 80 plots with the open space round them, homes and rentals, every
 * facing over the sweep. What must hold:
 *   no rule broken (doors, access, stairs, light) and no room too small to use
 *   nothing the brief asked for is dropped without a word
 *   a wall shared with the neighbour has no window, and the plan says it assumed one
 *   the builder's own setbacks win; a car is never promised a 5' strip
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
const B = require(path.join(REPO, "Utils/planBuilding"));
const P = require(path.join(REPO, "Utils/planDrawing"));
const Rules = require(path.join(REPO, "Utils/planRules"));
const { refine } = require(path.join(REPO, "Utils/planRefine"));

let pass = 0, fail = 0;
const failures = [];
const check = (n, c, d = "") => { if (c) { pass++; console.log(`  PASS  ${n}`); } else { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); } };
const plan = (pw, pd, brief, type, floors, facing, given = {}) => {
    const sb = P.setbacksFor(given, { width: pw, depth: pd }), fp = P.footprint(pw, pd, sb);
    const p = B.planBuilding({ brief, type, floors, facing, fpWidth: fp.width, fpDepth: fp.depth, setbacks: sb, plotWidth: pw });
    return { p, sb, fp };
};

console.log("\nPlans for real plots\n" + "=".repeat(60));
const [shard, of] = (process.env.SHARD || "0/1").split("/").map(Number);

/* ───────────── the open space round the house ───────────── */
if (shard === 0) {
    console.log("\n--- setbacks ---");
    const a = P.setbacksFor({}, { width: 20, depth: 40 });
    check("a 20 × 40 site: one side on the boundary, 3' on the other — and marked as assumed", a.oneSide && a.left === 0 && a.right === 3 && a.assumed, JSON.stringify(a));
    check("…a building 17' wide", P.footprint(20, 40, a).width === 17);
    const g = P.setbacksFor({ front_setback: 4, rear_setback: 2, side_setback: 2 }, { width: 20, depth: 40 });
    check("the builder's own setbacks win", !g.oneSide && !g.assumed && g.left === 2 && g.right === 2 && P.footprint(20, 40, g).width === 16, JSON.stringify(g));
    const b = P.setbacksFor({}, { width: 30, depth: 40 });
    check("a 30 × 40 site keeps 3' on both sides", b.left === 3 && b.right === 3 && P.footprint(30, 40, b).width === 24, JSON.stringify(b));
    check("a setback of 0 is a value, not a blank", P.setbacksFor({ side_setback: 0 }, { width: 30, depth: 40 }).left === 0);
}

/* ───────────── the sweep ───────────── */
console.log("\n--- plots × briefs ---");
const F = ["North", "East", "South", "West"];
const cases = [];
const plots = [[20, 30], [20, 40], [25, 40], [30, 40], [50, 80]];
const briefs = [["2BHK house with pooja", "house", 1], ["3BHK duplex with pooja and parking", "duplex", 2], ["2BHK rental", "rental", 3], ["4BHK duplex with pooja, study and car parking", "duplex", 2]];
plots.forEach((pl, i) => briefs.forEach((br, j) => cases.push([...pl, ...br, F[(i + j) % 4]])));
cases.forEach(([pw, pd, brief, type, floors, facing], n) => {
    if (n % of !== shard) return;
    const name = `${pw} × ${pd}, ${facing}: ${brief}`;
    const { p, sb } = plan(pw, pd, brief, type, floors, facing);
    const errs = p ? p.check.findings.filter((x) => x.severity === "error").map((x) => x.message) : ["no plan"];
    check(`${name} — no rule broken`, !errs.length, errs.join(" | "));
    if (!p) return;
    const rooms = p.check.floors.flatMap((f) => f.rooms);
    const tiny = rooms.filter((r) => !/lounge/i.test(r.name) && ({ kitchen: 6.9, bedroom: 8.9, master_bedroom: 9.9, living: 7.4, toilet: 3.9, bathroom: 3.9 }[r.type] || 0) > Math.min(r.w, r.d));
    check(`${name} — every room usable`, !tiny.length, tiny.map((r) => `${r.name} ${r.w} × ${r.d}`).join(", "));
    const said = p.notes.join(" ").toLowerCase();
    const lost = [["pooja", "pooja"], ["parking", "parking"], ["study", "study"]].filter(([w, t]) => brief.includes(w) && !rooms.some((r) => r.type === t) && !said.includes(w)).map(([w]) => w);
    const want = Number(brief[0]), beds = rooms.filter((r) => /bedroom/.test(r.type)).length;
    if (type !== "rental" && beds < want && !/only \d bedroom/.test(said)) lost.push(`${want - beds} bedroom(s)`);
    check(`${name} — nothing dropped without a word`, !lost.length, `${lost.join(", ")} · ${p.notes.join(" | ")}`);
    if (sb.oneSide) {
        const fp = p.footprint;
        const drawn = B.drawBuilding(p, { fpWidth: fp.width, fpDepth: fp.depth, plotWidth: pw, plotDepth: pd, facing });
        const at = p.party.includes("left") ? 0 : fp.width;
        const wins = drawn.flatMap((f) => f.geometry.windows).filter((w) => w.o === "v" && Math.abs(w.at - at) < 0.1);
        check(`${name} — one wall on the boundary, no window in it`, p.party.length === 1 && wins.length === 0, JSON.stringify([p.party, wins]));
        const other = drawn[0].geometry.windows.filter((w) => w.o === "v" && Math.abs(w.at - (fp.width - at)) < 0.1);
        check(`${name} — windows on the open side`, other.length > 0);
    }
});

/* ───────────── the particulars ───────────── */
if (shard === of - 1) {
    console.log("\n--- the particulars ---");
    const { p } = plan(20, 40, "2BHK house with car parking", "house", 1, "East");
    check("a car is not promised a 5' front strip", p.notes.some((n) => /no room for a car/i.test(n)) && !p.notes.some((n) => /^Car parking: in the/.test(n)), p.notes.join(" | "));
    const { p: q } = plan(20, 50, "1BHK house with car parking", "house", 1, "East", { front_setback: 16, rear_setback: 3, side_setback: 1.5 });
    check("…but a 16' front does take one, and says so", q.notes.some((n) => /16' open space in front/.test(n)), q.notes.join(" | "));

    const { p: bay } = plan(30, 40, "4BHK duplex with car parking", "duplex", 2, "North");
    const b = bay.check.floors[0].rooms.find((r) => r.type === "parking");
    check("a covered bay holds a car with the open space in front, and says so", !!b && b.d + 5 >= 14.5 && bay.notes.some((n) => /^Car bay: /.test(n)), JSON.stringify([b, bay.notes]));
    const { p: tight } = plan(30, 40, "3BHK duplex with car parking", "duplex", 2, "North", { front_setback: 1, rear_setback: 3, side_setback: 3 });
    const tb = tight.check.floors[0].rooms.find((r) => r.type === "parking");
    check("…never a bay too short for one", tb ? tb.d + 1 >= 14.5 : tight.notes.some((n) => /Car parking/i.test(n)), JSON.stringify([tb, tight.notes]));

    // two rooms side by side in one band
    const rows = [{ depth: 10, cells: [{ width: 4, rooms: [{ name: "Passage", type: "passage", depth: 10 }] }, { width: 14, rooms: [{ depth: 10, split: [{ name: "Bedroom", type: "bedroom", width: 9.5 }, { name: "Bath", type: "bathroom", width: 4.5 }] }] }] }];
    const rs = Rules.roomsOf(rows);
    check("a split band gives two rooms at their own places", rs.length === 3 && rs[1].x === 4 && rs[1].w === 9.5 && rs[2].x === 13.5 && rs[2].w === 4.5, JSON.stringify(rs));

    // the finishing pass keeps a change only when the check agrees
    const wide = [{ label: "Ground floor", rows: [{ depth: 20, cells: [{ width: 16, rooms: [{ name: "Master bedroom", type: "master_bedroom", depth: 13 }, { name: "Bath", type: "bathroom", depth: 7 }] }] }] }];
    const yes = refine(wide, () => ({ errors: 0, warnings: 0, breaches: 0 }));
    const parts = yes.floors[0].rows[0].cells[0].rooms[1].split;
    check("a 16' wide bath becomes a bath and a dressing room", parts && parts.length === 2 && Math.abs(parts[0].width + parts[1].width - 16) < 0.01 && parts.some((x) => x.type === "dress"), JSON.stringify(parts));
    let k = 0;
    const no = refine(wide, () => ({ errors: k++ ? 1 : 0, warnings: 0, breaches: 0 }));
    check("…but not if the plan would break a rule", no.changed === 0 && !no.floors[0].rows[0].cells[0].rooms[1].split);
}

(async () => {
    if (shard === of - 1) {
        // planned in a worker: the same plan, and the server keeps answering meanwhile
        const { planInWorker } = require(path.join(REPO, "Utils/planWorker"));
        const args = { brief: "2BHK rental", type: "rental", floors: 2, facing: "North", fpWidth: 17, fpDepth: 32, setbacks: P.setbacksFor({}, { width: 20, depth: 40 }), plotWidth: 20 };
        let ticks = 0;
        const iv = setInterval(() => ticks++, 10);
        const w = await planInWorker(args);
        clearInterval(iv);
        check("a worker plans the same building", w && w.check.ok && w.floors.length === 2 && JSON.stringify(w.floors) === JSON.stringify(B.planBuilding(args).floors));
        check("…without stopping the server", ticks > 3, `${ticks} ticks`);
    }
    console.log(`\n  ${pass} passed, ${fail} failed`);
    if (fail) for (const [n, d] of failures) console.log(`   - ${n}\n     ${d}`);
    process.exit(fail ? 1 : 0);
})();
