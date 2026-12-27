/**
 * The drawing engine — known answers, the frame, every check, every model house.
 *
 *   node tests/drawings.test.js
 *
 * Known answers are worked by hand in the comments and must agree within 1%. The twelve
 * mistakes found on real drawing sets each get one test: the mistake is made on purpose, and
 * its own check must fail. Then all the model houses are drawn from end to end.
 */
const path = require("path");
const zlib = require("zlib");
const D = path.join(__dirname, "..", "drawings");
const U = require(`${D}/model/units`), S = require(`${D}/design/section`), { devLength, CODES } = require(`${D}/codes`), { Frame } = require(`${D}/analysis/frame`);
const E = require(D), checks = require(`${D}/checks`), sample = require(`${D}/model/sample`), { STATUS } = require(`${D}/sheets/frame`);
let pass = 0, fail = 0;
const ok = (t, c, more) => { if (c) pass++; else { fail++; console.log(`  ✗ ${t}${more === undefined ? "" : ` — ${JSON.stringify(more)}`}`); } };
const near = (t, got, want, pc = 1) => ok(`${t}: ${want}`, Math.abs(got - want) <= (Math.abs(want) * pc) / 100, got);
const refuses = (t, fn, code) => { try { fn(); ok(t, false, "was accepted"); } catch (e) { ok(t, e.code === code && e.message.length > 20, [e.code, e.message]); } };

(async () => {
    console.log("known answers");
    // Ld = 0.87 fy / (4 × 1.6 × τbd): 0.87×500/(4×1.6×1.2) = 56.6; /(4×1.6×1.4) = 48.5; 0.87×415/(4×1.6×1.2) = 47.0
    near("grip length, Fe 500 in M20", devLength(500, 20), 56.6); near("grip length, Fe 500 in M25", devLength(500, 25), 48.5); near("grip length, Fe 415 in M20", devLength(415, 20), 47.0);
    // one 10 mm bar is 78.54 mm²; 78.54 × 1000 / 127 = 618
    near("10 mm bars every 127 mm", S.perMetre(10, 127), 618);
    // 0.12% of a footing 21" (533.4 mm) deep: 0.0012 × 1000 × 533.4 = 640
    near("least steel of a 21 inch footing", 0.0012 * 1000 * U.mm(U.inch(21)), 640);
    // 1.524 × 2.1336 × 2.7432 m = 8.92 cu m
    near("a 5 x 7 x 9 ft tank", U.m(U.feet(5)) * U.m(U.feet(7)) * U.m(U.feet(9)) * 1000, 8920);
    // xu = 0.46 × 400 = 184; 0.36×25×230×184×(400 − 0.42×184) = 122.9 kNm
    near("most a 230 x 400 beam carries with balanced steel", S.momentLimit(230, 400, 25, 500), 122);
    // 120 / 18 = 6.667 inches
    near("18 risers in 10 ft", U.toInch(U.feet(10)) / 18, 6.6667);
    // 4-T16 = 804 mm² in 230 × 450, d 410, M25: xu = 0.87×500×804/(0.36×25×230) = 169; M = 0.87×500×804×(410 − 0.42×169) = 118.6 kNm
    near("a beam with 4-T16", S.capacity(4 * S.barArea(16), 230, 410, 25, 500), 118.6);
    ok("lengths are exact: twelve 1/16 inches add up", U.feet(1) === 192 && U.ft(U.inch(10.5)) === "10½\"", U.ft(U.inch(10.5)));

    console.log("the frame, against textbook answers");
    const sec = { E: 25e6, A: 0.1, I2: 1e-3, I3: 1e-3, J: 1e-4 };
    // both ends fixed, 10 kN/m over 6 m: wL²/12 = 30 at the ends, wL²/24 = 15 in the middle
    let f = new Frame(); f.node("a", 0, 0, 0, { fixed: true }); f.node("b", 6, 0, 0, { fixed: true }); f.node("c", 0, 9, 0, { fixed: true }); f.node("m", 6, 9, 3); f.member("x", "c", "m", sec); f.member("ab", "a", "b", sec); f.beamLoad("D", "ab", { a: 0, b: 6, w1: 10, w2: 10 }); f.solve();
    let b = f.beam("ab", "D"); near("fixed beam, end", b.M[0], -30); near("fixed beam, middle", b.M[10], 15); near("fixed beam, shear", b.V[0], 30);
    // a post fixed at its foot, 10 kN on top across, 3 m high: 30 kNm at the foot, sway PL³/3EI = 270/75000 = 3.6 mm
    f = new Frame(); f.level("L", 0, 0); f.node("a", 0, 0, 0, { fixed: true }); f.node("b", 0, 0, 3, { level: "L" }); f.member("p", "a", "b", sec); f.levelLoad("E", "L", 10, 0); f.solve();
    near("a post pushed at its top", Math.abs(f.reaction("a", "E").Mx), 30); near("and how far it leans, mm", 1000 * f.move("b", "E")[0], 3.6);
    // a portal 6 m wide, 4 m high, fixed feet, all members alike, 10 kN/m on the beam. k = (I/h)/(I/L)… = 1.5:
    // head moment = wL²/(6(k'+2)), k' = (I/L)⁻¹-form ratio Ib·h/(Ic·L) = 4/6: 360/(6 × 2.6667) = 22.5; foot = half = 11.25
    f = new Frame(); f.level("L", 3, 0); f.node("a", 0, 0, 0, { fixed: true }); f.node("b", 0, 0, 4, { level: "L" }); f.node("c", 6, 0, 4, { level: "L" }); f.node("d", 6, 0, 0, { fixed: true }); f.member("ab", "a", "b", { ...sec, A: 100 }); f.member("dc", "d", "c", { ...sec, A: 100 }); f.member("bc", "b", "c", sec); f.beamLoad("D", "bc", { a: 0, b: 6, w1: 10, w2: 10 }); f.solve();
    b = f.beam("bc", "D"); near("portal, beam end", b.M[0], -22.5); near("portal, beam middle", b.M[10], 22.5); near("portal, foot", Math.abs(f.reaction("a", "D").Mx), 11.25); near("portal, each foot carries half", f.reaction("a", "D").Fz, 30);

    console.log("the sample house");
    const g = await E.generate(sample(), { preview: true }), bad = g.checks.filter((c) => c.result === "fail");
    ok("no check fails", !bad.length && !g.blocked, bad.map((c) => c.message)); ok("21 sheets, S-01 to S-21", g.sheets.length === 21 && g.sheets.every((s, i) => s.no === `S-${String(i + 1).padStart(2, "0")}`));
    const I = g.calculations.loads; near("all the load reaches the footings", I.react, I.total.D + I.total.L, 0.1);
    ok("the pages: A3 across, one for each sheet", (g.pdf.toString("latin1").match(/\/MediaBox \[0 0 1190\.5\d* 841\.\d+\]/g) || []).length === 21, g.pdf.toString("latin1").match(/\/MediaBox[^\]]*\]/)?.[0]);
    ok("fonts are inside the file", /FontFile2/.test(g.pdf.toString("latin1"))); ok("the drawings are lines, not pictures", !/\/Subtype \/Image/.test(g.pdf.toString("latin1")));
    const again = await E.generate(sample()); ok("drawn twice, the same file to the last byte", g.pdf.equals(again.pdf) && g.dxf === again.dxf);
    ok("nothing says safe or verified", !g.previews.some((p) => /safe to build|structurally safe|verified by/i.test(p.svg)));
    // the cover, whose notes give the design basis, and sheets 9 to 21
    ok("every structural sheet says it waits for the engineer", g.previews.filter((p) => p.kind === "struct").length === 14 && g.previews.filter((p) => p.kind === "struct").every((p) => /FOR ENGINEER/.test(p.svg.replace(/&#39;|&apos;/g, "'"))), g.previews.filter((p) => p.kind === "struct").length);
    const small = E.prepare(sample()).sheets.flatMap((s) => s.items.filter((i) => i.t === "text" && i.h < 2).map((i) => `${s.no} ${i.s}`)); ok("no letter is smaller than 2 mm", !small.length, small.slice(0, 5));
    ok("no code value claims to be verified", Object.values(CODES).every((c) => c.verifiedBy === null && c.code && c.value !== undefined));
    ok("quantities are in step with the calculations", Math.abs(Object.values(g.quantities.steel).reduce((a, c) => a + c, 0) - g.quantities.steelKg) < 1 && g.quantities.perSqft.steel > 3 && g.quantities.perSqft.steel < 6, g.quantities.perSqft);
    { const P = require("dxf-parser"), d = new (P.default || P)().parseSync(g.dxf), kinds = {}; for (const e of d.entities) kinds[e.type] = (kinds[e.type] || 0) + 1; ok("the DXF opens, with real dimensions on named layers", kinds.DIMENSION > 100 && kinds.LINE > 500 && ["WALL", "COLUMN", "FOOTING", "BEAM", "DIMENSION"].every((l) => d.tables.layer.layers[l] || Object.keys(d.tables.layer.layers).some((k) => k.startsWith(l.slice(0, 3)))), [kinds, Object.keys(d.tables.layer.layers)]); }

    console.log("twelve mistakes found on real sets, each made on purpose");
    const spoil = (t, id, fn) => { const p = E.prepare(sample()), was = checks.run(p.model, p.r, p.sheets).filter((c) => c.id === id); fn(p); const now = checks.run(p.model, p.r, p.sheets).filter((c) => c.id === id); ok(`${t} (${id})`, was.length && was.every((c) => c.result === "pass") && now.some((c) => c.result === "fail" && c.message.length > 15), [was.map((c) => c.result), now.map((c) => c.message)]); };
    const sheet = (p, t) => p.sheets.find((s) => s.title.toLowerCase().includes(t));
    spoil("1  a tank over a footing", "tank-footing", (p) => { const r = p.r.foot.placed[0].r; p.r.tanks.sump = { ...p.r.tanks.sump, x0: r.x0, y0: r.y0, x1: r.x1, y1: r.y1 }; });
    spoil("2  a tank dug deeper than the footing beside it", "tank-depth", (p) => { p.r.tanks.sump.depth = U.feet(10); });
    spoil("3  the grip length of another steel", "bar-grip", (p) => { p.r.ld = 40; });
    spoil("4  footing steel under the least", "footing-steel", (p) => { p.r.foot.marks[0].bar.given = 300; });
    spoil("5  a line of dimensions that does not add up", "dimensions-add", (p) => { const s = sheet(p, "ground floor"), d = s.items.filter((i) => i.t === "dim"); d[1].value += 16; });
    spoil("5b a dimension that says another length", "dimensions-add", (p) => { sheet(p, "column grid").items.find((i) => i.t === "dim").s = "9'-9\""; });
    spoil("6  one mark for two sizes", "one-mark-one-size", (p) => { sheet(p, "column details").schedule[0].w += U.inch(3); });
    spoil("7  a beam left out of the schedule", "all-listed", (p) => { sheet(p, "floor and roof beam").schedule.shift(); });
    spoil("7b a column with no mark beside it", "all-listed", (p) => { const s = sheet(p, "column grid"), i = s.items.findIndex((q) => q.tag && q.tag[0] === "label"); s.items.splice(i, 1); });
    spoil("8  a sheet number used twice", "sheet-numbers", (p) => { p.sheets[5].no = "S-05"; });
    spoil("8b a sheet missing", "sheet-numbers", (p) => { p.sheets.splice(7, 1); });
    spoil("9  a schedule that counts one too many", "counts-match", (p) => { sheet(p, "footing layout").schedule[1].qty++; });
    spoil("9b a door count that is wrong", "counts-match", (p) => { sheet(p, "door and window").schedule[0].qty++; });
    spoil("10 notes for more floors than are drawn", "floors-agree", (p) => { p.model.basis.floorsDesigned = 4; });
    spoil("11 a second steel grade in the notes", "one-grade", (p) => { const t = sheet(p, "column details").items.find((i) => i.t === "text"); t.s = "All bars Fe 415"; });
    spoil("12 a column mark that reads like a grid point", "mark-like-grid", (p) => { p.r.columns.marks[0].mark = "C-1"; });

    console.log("the other checks");
    spoil("two rooms over each other", "rooms-overlap", (p) => { p.model.floors[0].rooms[1] = { ...p.model.floors[0].rooms[0], name: "Copy" }; });
    spoil("a door that hits a column", "door-swing", (p) => { const c = p.r.a.cols.find((q) => q.id === "B2"); p.model.floors[1].doors.push({ mark: "D9", x0: c.x1 + 4, x1: c.x1 + U.feet(3), y0: c.y0 - U.inch(8), y1: c.y0 - U.inch(3), along: "x", hinge: 0, swing: "+" }); p.model.floors[1].doors[p.model.floors[1].doors.length - 1].x0 = c.x0; });
    spoil("a room with no way in", "room-door", (p) => { const fl = p.model.floors[1]; fl.doors = fl.doors.filter((d) => d.mark !== "D2"); });
    spoil("two footings that run into each other", "footings-overlap", (p) => { const [a, b2] = p.r.foot.placed; b2.r = { ...a.r }; });
    spoil("a footing over the plot line", "footings-plot", (p) => { p.r.foot.placed[0].r.x1 += U.feet(5); });
    spoil("a column with no footing", "columns-aligned", (p) => { p.r.foot.placed.pop(); });
    spoil("a beam that rests on nothing", "beam-ends", (p) => { p.r.a.beams.find((q) => q.type === "sec").sup[0] = null; });
    spoil("a step too high", "stair-size", (p) => { p.model.stair.risers = [7, 7]; });
    spoil("a load that goes missing", "loads-ground", (p) => { p.r.a.info.react *= 0.9; });
    spoil("a structural sheet without the review line", "status-line", (p) => { const s = sheet(p, "plinth"); s.items = s.items.filter((i) => i.t !== "text" || !/ENGINEER|CONSTRUCTION|SIGNED/.test(i.s)); });
    { const m = sample(); m.floors[1].doors = m.floors[1].doors.filter((d) => d.mark !== "D2" && d.mark !== "D1"); const r = await E.generate(m); ok("a set that fails a check gets no PDF and no DXF", r.blocked && r.pdf === null && r.dxf === null && r.checks.some((c) => c.result === "fail")); }

    console.log("what it will not design");
    const but = (fn) => { const m = sample(); fn(m); return () => E.prepare(m); };
    refuses("five floors", but((m) => { m.floors.push(m.floors[2], m.floors[2]); m.basis.floorsDesigned = 5; }), "FLOORS"); refuses("a basement", but((m) => { m.basement = true; }), "BASEMENT"); refuses("a sloping site", but((m) => { m.sloping = true; }), "SLOPE"); refuses("soil that needs piles", but((m) => { m.basis.sbc = 50; }), "SOIL");
    refuses("a span over 6 m", but((m) => { m.grid.x.splice(1, 1); }), "SPAN"); refuses("nothing at all", () => E.prepare(null), "MODEL"); refuses("a version from the future", but((m) => { m.schema = 99; }), "MODEL"); refuses("a wall outside the house", but((m) => { m.floors[0].walls[0].x1 = 1e6; }), "MODEL"); refuses("ten thousand rooms", but((m) => { m.floors[0].rooms = Array(1e4).fill(m.floors[0].rooms[0]); }), "MODEL");
    { const m = sample(); m.project.client = "<script>alert(1)</script> \u202Eevil\u0000 & Sons"; m.floors[0].rooms[0].name = "Car <b>bay</b>"; const r = await E.generate(m, { preview: true }); ok("text from outside can't become code in a preview", !r.previews.some((p) => /<script|<b>bay/i.test(p.svg)) && r.pdf); }

    console.log("every model house");
    const L = require("../data/model_houses.json"), sums = { drawn: 0 }; let most = 0;
    for (const h of L) {
        const t = Date.now();
        try {
            const k = E.fit({ floors: h.geometry, opts: { plot: h.plot, setbacks: h.setbacks } }, { date: "2026-12-27", facing: h.facing, name: h.name }), p = E.prepare(k.model, k.design), wrong = p.checks.filter((c) => c.result === "fail"), rough = p.sheets.flatMap((s) => s.problems || []);
            ok(`${h.id}: every check passes`, !wrong.length, wrong.map((c) => c.message)); ok(`${h.id}: every label has a place`, !rough.length, rough); ok(`${h.id}: steel is what such houses use`, p.q.perSqft.steel > 2.5 && p.q.perSqft.steel < 7.5, p.q.perSqft); sums.drawn++;
        } catch (e) { sums[h.id] = e.code; ok(`${h.id}: refused with a plain reason`, !!e.code && e.message.length > 40, e.stack); }
        most = Math.max(most, Date.now() - t);
    }
    ok("at least 36 of 38 are drawn", sums.drawn >= 36, sums); ok("none takes over 20 seconds", most < 20000, most);
    console.log(`\n${pass} passed, ${fail} failed`);
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
