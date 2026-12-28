/** Sheets 9 to 18: columns, footings, beams, slab steel, stair, tanks. */
const U = require("../model/units");
const { box, grow, hits, area } = require("../model/geom");
const { View, C, L, fitScale } = require("../drawing/sheet");
const { A, sheet, place, gridOn, gridDims, len, nth } = require("./frame");
const { stairMap } = require("./plan");
const { columnsOf } = require("../analysis/structure");
const M = require("./patterns");
const IN = (v) => U.inch(v), PAD = { l: 26, r: 14, t: 26, b: 14 };
const bar = (n, p) => `${n}-T${p}`;
const and = (l) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}`);

function grid(md, r) {
    const s = sheet(md, "Column grid layout", { north: true }), B = md.building, f = len(md);
    const v = place(s, B.width, B.depth, { x0: A.x0, y0: A.y0, x1: 235, y1: A.y1 }, PAD, 75, s.title);
    gridOn(v, md); v.rect(0, 0, B.width, B.depth, { w: L.thin, c: C.grey, dash: [3, 1.5], layer: "WALL" });
    for (const c of r.a.cols) { v.box(c, { fill: C.ink, w: L.mid, layer: "COLUMN", tag: ["column", c.mark, c.id] }); v.solid(c); }
    for (const c of r.a.cols) {
        const x = v.X(c.x1) + 1.2, right = x + 13 < v.X(B.width) + 12;
        s.text(right ? x : v.X(c.x0) - 1.2, v.Y(c.y) + (c.y > B.depth / 2 ? -5.4 : 2.8), c.mark, v.o({ h: 2.2, font: "B", al: right ? "l" : "r", tag: ["label", c.mark, c.id] }));
    }
    gridDims(v, md);
    v.dims("h", 0, [0, ...r.a.cols.filter((c) => c.gy === md.grid.y[0].id).flatMap((c) => [c.x0, c.x1]), B.width], -7);
    v.dims("v", B.width, [0, ...r.a.cols.filter((c) => c.gx === md.grid.x[md.grid.x.length - 1].id).flatMap((c) => [c.y0, c.y1]), B.depth], 7);
    s.text(246, 272, "Columns", { h: 3.2, font: "B", c: C.navy });
    let y = s.table(246, 268, [14, 30, 12, 44], [["Mark", "Size", "No.", "At grid points"], ...r.columns.marks.map((c) => [c.mark, `${f(c.b)} x ${f(c.d)}`, String(c.cols.length), c.cols.join(", ")])], { al: "llr" });
    s.schedule = r.columns.marks.map((c) => ({ kind: "column", mark: c.mark, qty: c.cols.length, w: c.b, h: c.d }));
    const X = md.grid.x, Y = md.grid.y, dg = Math.hypot(U.mm(X[X.length - 1].at - X[0].at), U.mm(Y[Y.length - 1].at - Y[0].at));
    s.notes(246, y - 10, 98, "Setting out", [
        "Grid lines run through the middle of each column. The first size is measured across the sheet, the second up the sheet.",
        `Check for square: the diagonal ${X[0].id}${Y[0].id} to ${X[X.length - 1].id}${Y[Y.length - 1].id} is ${f(U.fromMm(dg))} (${(dg / 1000).toFixed(3)} m), and the other diagonal must be the same.`,
        "The dashed outline is the outside face of the walls.",
        ...(md.grid.omit.length ? [`No column at ${and(md.grid.omit)}: a room or door is there, and the beams reach across.`] : []),
        "A name like CL1 is a kind of column. A name like B2 is a place on the grid.",
        ...(s.smaller ? [`Drawn at 1:${s.smaller} because 1:75 does not fit the sheet.`] : []),
    ]);
    return s;
}

const SOIL = (md) => (md.basis.soil === "tested" ? [] : [`The soil value of ${md.basis.sbc} kN/m² is ASSUMED. Do not dig to these sizes before a soil test.`]);
function soilBox(s, md, x, y, w) {
    if (md.basis.soil === "tested") return y;
    s.rect(x, y - 15, x + w, y, { w: 0.5, c: C.red, fill: "#FDF1F0" });
    s.text(x + 3, y - 5.2, "The soil value is assumed.", { h: 2.4, font: "B", c: C.red });
    s.para(x + 3, y - 9.6, "Get a soil test first: these sizes depend on it.", w - 6, { h: 2.1, c: C.red });
    return y - 15;
}
function footingPlan(md, r) {
    const s = sheet(md, "Footing layout", { north: true }), B = md.building, f = len(md), P = r.foot.plot;
    const v = place(s, P.x1 - P.x0, P.y1 - P.y0, { x0: A.x0, y0: A.y0, x1: 235, y1: A.y1 }, { ...PAD, l: 27, t: 27 }, 75, s.title, { x: P.x0, y: P.y0 });
    const m2 = { top: 22 + (P.y1 - B.depth) * v.k - 5, left: 22 - P.x0 * v.k - 5, low: -P.y0 * v.k, right: (P.x1 - B.width) * v.k };
    gridOn(v, md, m2);
    v.box(P, { w: 0.6, dash: [8, 1.5], layer: "PLOT" }); v.rect(0, 0, B.width, B.depth, { w: L.hair, c: C.grey, dash: [3, 1.5], layer: "WALL" });
    const inPlot = (q) => box(Math.max(q.x0, P.x0), Math.max(q.y0, P.y0), Math.min(q.x1, P.x1), Math.min(q.y1, P.y1));
    for (const q of r.foot.placed) { v.box(inPlot(grow(q.r, r.foot.bed)), { w: L.thin, c: C.grey, dash: [1.5, 1], layer: "FOOTING" }); v.box(q.r, { w: L.cut, fill: "#EEF1F4", layer: "FOOTING", tag: ["footing", q.mark, q.cols.join("+")] }); }
    for (const t of Object.values(r.tanks)) { const o = grow(t, t.wall); v.box(o, { w: L.edge, c: C.blue, dash: [3, 1], layer: "TANK" }); v.label(t, [{ s: t.name, h: 2, c: C.blue }], { out: { x: v.X(P.x1) + 3, y: v.Y((t.y0 + t.y1) / 2) } }); v.solid(o); }
    for (const c of r.a.cols) { v.box(c, { fill: C.ink, w: L.mid, layer: "COLUMN" }); v.solid(c); }
    for (const q of r.foot.placed) {
        // the mark sits in the footing, clear of the column and the grid lines
        const c = q.cols.length > 1 ? null : r.a.cols.find((k) => k.id === q.cols[0]), g = grow(q.r, -IN(2));
        const at = c ? box(c.x1 + IN(2), c.y1 + IN(1), g.x1, g.y1) : g;
        v.label(at.x1 - at.x0 > IN(12) ? at : g, [{ s: q.mark, h: 2.3, font: "B", c: C.navy }], { text: { tag: ["label", q.mark, q.cols.join("+")] } });
    }
    v.dims("h", P.y1, md.grid.x.map((g) => g.at), 7); v.dims("h", P.y1, [P.x0, 0, B.width, P.x1], 12.5);
    v.dims("v", P.x0, md.grid.y.map((g) => g.at), -7); v.dims("v", P.x0, [P.y0, 0, B.depth, P.y1], -12.5);
    const n = (k) => r.foot.placed.filter((q) => q.mark === k.mark).length;
    s.text(246, 272, "Footings", { h: 3.2, font: "B", c: C.navy });
    let y = s.table(246, 268, [14, 34, 16, 10, 26], [["Mark", "Size", "Depth", "No.", "Columns"], ...r.foot.marks.map((k) => [k.mark, `${f(k.b)} x ${f(k.l)}`, f(k.D), String(n(k)), k.cols.join(", ")])], { al: "lllr" });
    s.schedule = r.foot.marks.map((k) => ({ kind: "footing", mark: k.mark, qty: n(k), w: k.b, h: k.l }));
    y = soilBox(s, md, 246, y - 5, 100);
    s.notes(246, y - 9, 100, "Notes", [
        `Dig ${f(md.basis.founding)} below the ground to firm, undisturbed soil. If water or filled soil is met, stop and call the engineer.`,
        `Bed of plain concrete M10, ${f(r.foot.bedT)} thick, ${f(r.foot.bed)} beyond the footing on each side (dashed)${r.foot.marks.some((k) => k.type !== "single") ? "; flush where the footing meets the plot line" : ""}.`,
        "Every footing stands centred under its column, or under the middle of the loads where columns share one.",
        "Nothing crosses the plot line. Tanks are kept clear of every footing and are no deeper than them.",
        ...(s.smaller ? [`Drawn at 1:${s.smaller} because 1:75 does not fit the sheet.`] : []),
    ]);
    return s;
}

/** A row of bars seen end on. */
const dots = (v, x0, x1, y, n, p, o = {}) => { for (let i = 0; i < n; i++) v.circle(n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1), y, Math.max(U.fromMm(p) / 2, 0.42 / v.k), { fill: C.steel, c: null, layer: "SLAB_STEEL", ...o }); };
const STEEL = { w: 0.5, c: C.steel, layer: "SLAB_STEEL" };

function footingDetails(md, r) {
    const s = sheet(md, "Footing details and schedule"), f = len(md), cov = U.fromMm(r.covers.footing), singles = r.foot.marks.filter((k) => k.type === "single"), shared = r.foot.marks.filter((k) => k.type !== "single");
    const PB = r.beams.marks.find((q) => q.family === "PB"), picks = [singles[singles.length - 1], shared[shared.length - 1]].filter(Boolean).slice(0, 2);
    const w = 330 / picks.length;
    picks.forEach((k, i) => {
        const x0 = A.x0 + 2 + i * w, at = { x0, x1: x0 + w - 4 }, half = (at.x1 - at.x0) / 2, side = picks.length === 1;
        // plan on the left, section on the right (or one above the other when two share the sheet)
        const pa = side ? { x0: at.x0, x1: at.x0 + half, y0: 148, y1: 280 } : { ...at, y0: 205, y1: 280 }, se = side ? { x0: at.x0 + half, x1: at.x1, y0: 148, y1: 280 } : { ...at, y0: 128, y1: 200 };
        const sc = Math.max(fitScale(k.b, k.l, pa.x1 - pa.x0 - 34, pa.y1 - pa.y0 - 26, 20), fitScale(k.b, md.basis.founding * 0.62, se.x1 - se.x0 - 60, se.y1 - se.y0 - 24, 20)), full = U.mm(md.basis.founding + r.foot.bedT + IN(26)) / sc <= se.y1 - se.y0 - 26;
        const v = new View(s, { ox: (pa.x0 + pa.x1) / 2 - (k.b * 25.4) / 16 / sc / 2 + 6, oy: pa.y0 + 13, scale: sc, name: `${k.mark} plan` }), foot = r.foot.placed.find((q) => q.mark === k.mark), cs = foot.cols.map((id) => r.a.cols.find((c) => c.id === id)), X = (x) => x - foot.r.x0, Y = (y) => y - foot.r.y0;
        s.scaleText = "As shown";
        v.rect(-r.foot.bed, -r.foot.bed, k.b + r.foot.bed, k.l + r.foot.bed, { w: L.thin, c: C.grey, dash: [2, 1], layer: "FOOTING" }); v.rect(0, 0, k.b, k.l, { w: L.cut, layer: "FOOTING" });
        const step = k.type === "single" ? [k.bar.spacing, k.bar.spacing] : k.ax === "x" ? [k.side.spacing, k.bar.spacing] : [k.bar.spacing, k.side.spacing];
        for (let x = cov; x <= k.b - cov + 1; x += step[0]) v.line(x, cov, x, k.l - cov, { ...STEEL, w: 0.25 });
        for (let y = cov; y <= k.l - cov + 1; y += step[1]) v.line(cov, y, k.b - cov, y, { ...STEEL, w: 0.25 });
        for (const c of cs) v.rect(X(c.x0), Y(c.y0), X(c.x1), Y(c.y1), { w: L.cut, fill: C.concrete, layer: "COLUMN" });
        for (const c of cs) M.concrete(v, box(X(c.x0), Y(c.y0), X(c.x1), Y(c.y1)));
        // where the section beside it is cut
        { const y = v.Y(Y((cs[0].y0 + cs[0].y1) / 2)); for (const [x, sg] of [[v.X(0) - 3, 1], [v.X(k.b) + 3, -1]]) { s.line(x - 3, y, x + 2, y, v.o({ w: 0.6, c: C.red, layer: "TEXT" })); void sg; } s.text(v.X(k.b) + 6.5, y - 1, "B", { h: 2.6, font: "B", c: C.red }); s.text(v.X(0) - 9.4, y + 1.4, "B", { h: 2.6, font: "B", c: C.red, bg: true }); }
        v.dims("h", 0, [0, k.b], -7); v.dims("v", 0, [0, k.l], -13); v.dims("v", 0, [0, ...cs.flatMap((c) => [Y(c.y0), Y(c.y1)]).filter((q, i, l) => cs.length === 1 || k.ax === "y" || i < 2), k.l], -7);
        s.heading(v.X(k.b / 2), pa.y1 - 4, `${k.mark}, plan, 1:${sc}`);
        const deep = md.basis.founding, up = full ? deep - k.D + IN(14) : IN(30), v2 = new View(s, { ox: (se.x0 + se.x1) / 2 - (k.b * 25.4) / 16 / sc / 2 - 8, oy: se.y0 + 13 + U.mm(r.foot.bedT) / sc, scale: sc, name: `${k.mark} section` }), c0 = cs[0];
        // the ground it stands in: undisturbed at the sides, filled back over the footing
        const e0 = -r.foot.bed - 7 / v2.k, e1 = k.b + r.foot.bed + 7 / v2.k, zt = full ? deep : k.D + up * 0.72;
        v2.rect(e0, -r.foot.bedT, e1, zt, { fill: "#F9F5EB", c: null }); M.earth(v2, box(e0, -r.foot.bedT, -r.foot.bed, zt), { gap: 4 }); M.earth(v2, box(k.b + r.foot.bed, -r.foot.bedT, e1, zt), { gap: 4 }); M.sand(v2, box(0, k.D, k.b, zt), { per: 7 });
        for (const x of [-r.foot.bed, k.b + r.foot.bed]) v2.line(x, 0, x, zt, { w: L.hair, c: C.grey, dash: [1.5, 1] });
        v2.line(e0, zt, e1, zt, { w: full ? 0.6 : L.hair, c: full ? C.ink : C.grey });
        v2.rect(-r.foot.bed, -r.foot.bedT, k.b + r.foot.bed, 0, { w: L.edge, fill: "#EFEAE0", layer: "FOOTING" }); M.sand(v2, box(-r.foot.bed, -r.foot.bedT, k.b + r.foot.bed, 0), { per: 3 }); v2.rect(0, 0, k.b, k.D, { w: L.cut, fill: "#EEF1F4", layer: "FOOTING" }); M.concrete(v2, box(0, 0, k.b, k.D), { per: 9 });
        if (full) { const w0 = Math.max(e0, -r.foot.bed), w1 = Math.min(e1, k.b + r.foot.bed); v2.rect(w0, deep - PB.D, w1, deep, { w: L.edge, fill: "#E3E6E9", layer: "BEAM" }); M.concrete(v2, box(w0, deep - PB.D, w1, deep), { per: 7 }); s.text(v2.X(w0) + 1.5, v2.Y(deep) + 1.2, "Ground level", { h: 2, c: C.grey }); }
        const hook = k.hook ? k.D - 2 * cov : 0, up1 = cov + IN(0.6);
        if (hook) { v2.line(cov, up1, cov, cov + hook, STEEL); v2.line(k.b - cov, up1, k.b - cov, cov + hook, STEEL); }
        v2.line(cov, up1, k.b - cov, up1, STEEL);
        dots(v2, cov + IN(1), k.b - cov - IN(1), cov + IN(1.3), Math.floor((k.b - 2 * cov) / step[0]) + 1, 10);
        if (k.type !== "single") { v2.line(cov, k.D - up1, k.b - cov, k.D - up1, STEEL); dots(v2, cov + IN(1), k.b - cov - IN(1), k.D - cov - IN(1.3), Math.floor((k.b - 2 * cov) / IN(8)) + 1, 10); }
        const rows = k.type === "single" || k.ax === "x" ? cs : [c0];
        for (const c of rows) {
            const [a, b] = [X(c.x0), X(c.x1)], cc = U.fromMm(r.covers.column);
            v2.rect(a, k.D, b, k.D + up, { w: L.cut, fill: C.concrete, layer: "COLUMN" }); M.snap(v2, a, k.D + up, b, k.D + up);
            for (const [q, d] of [[a + cc, -1], [(a + b) / 2, 0], [b - cc, 1]]) { v2.line(q, cov + IN(1.6), q, k.D + up + IN(3), STEEL); if (d) v2.line(q, cov + IN(1.6), q + d * IN(10), cov + IN(1.6), STEEL); }
            for (let z = cov + IN(5); z < k.D + up - IN(1); z += IN(4)) v2.line(a + cc, z, b - cc, z, { ...STEEL, w: 0.22 });
        }
        v2.dims("v", 0, [-r.foot.bedT, 0, k.D], -14); if (full) v2.dims("v", 0, [0, deep], -20); v2.dims("h", -r.foot.bedT, [-r.foot.bed, 0, k.b, k.b + r.foot.bed], -6);
        s.heading(v2.X(k.b / 2), se.y1 - 4, `${k.mark}, section B-B, 1:${sc}`);
        const lx = v2.X(k.b) + 12, cm = r.columns.marks.find((q) => q.mark === c0.mark);
        s.leader(v2.X(k.b * 0.86), v2.Y(up1), lx, v2.Y(k.D * 0.55), k.type === "single" ? `T${k.bar.p} @ ${f(k.bar.spacing)} both ways` : `T${k.bar.p} @ ${f(k.bar.spacing)}`, { al: "l" });
        if (k.type !== "single") s.leader(v2.X(k.b * 0.8), v2.Y(k.D - up1), lx, v2.Y(k.D) + 6, `T${k.topBar.p} @ ${f(k.topBar.spacing)} on top`, { al: "l" });
        const q = rows[rows.length - 1]; s.leader(v2.X(k.b) + 0, v2.Y(-r.foot.bedT / 2), lx, v2.Y(-r.foot.bedT / 2), `${f(r.foot.bedT)} plain concrete`, { al: "l" }); s.leader(v2.X(X(q.x1)) - 0.8, v2.Y(k.D + up * (full ? 0.42 : 0.7)), lx, v2.Y(k.D + up * (full ? 0.42 : 0.7)) + 3, `${c0.mark} bars, ${cm.bars[0] === cm.bars[1] ? bar(8, cm.bars[0]) : `${bar(4, cm.bars[0])} + ${bar(4, cm.bars[1])}`}`, { al: "l" });
    });
    const shares = shared.length > 0, trim = (l) => (shares ? l : l.filter((_, i) => i !== 5));
    const rows = r.foot.marks.map((k) => trim([k.mark, String(r.foot.placed.filter((q) => q.mark === k.mark).length), `${f(k.b)} x ${f(k.l)}`, f(k.D), k.type === "single" ? `T${k.bar.p} @ ${f(k.bar.spacing)} both ways${k.hook ? ", ends turned up" : ""}` : `T${k.bar.p} @ ${f(k.bar.spacing)} long way, T${k.side.p} @ ${f(k.side.spacing)} short way`, k.type === "single" ? "-" : `T${k.topBar.p} @ ${f(k.topBar.spacing)} long way, T10 @ 8" short way`, `${Math.round(k.need)} / ${Math.round(k.bar.given)}`, `${Math.round(k.gross)} / ${md.basis.sbc}`, `${k.tv.toFixed(2)} / ${k.tc.toFixed(2)}`, `${k.vp.toFixed(2)} / ${k.tp.toFixed(2)}`]));
    const h = 14 + rows.length * 9, ty = Math.min(122, 122);
    let y = s.table(A.x0 + 2, ty, shares ? [13, 10, 32, 16, 64, 58, 36, 34, 34, 36] : [15, 12, 38, 22, 78, 42, 42, 42, 42], [trim(["Mark", "No.", "Size", "Depth", "Bottom bars", "Top bars", "Steel needed / given, mm²/m", "Soil pressure / allowed, kN/m²", "Shear / allowed, N/mm²", "Punching / allowed, N/mm²"]), ...rows], { al: shares ? "lrllllrrrr" : "lrlllrrrr" });
    s.schedule = r.foot.marks.map((k) => ({ kind: "footing", mark: k.mark, qty: r.foot.placed.filter((q) => q.mark === k.mark).length, w: k.b, h: k.l }));
    s.notes(A.x0 + 2, y - 8, 326, "Notes", [
        `Clear cover ${r.covers.footing} mm at the bottom and sides, on cover blocks. ${r.foot.marks.some((k) => k.hook) ? `Turn the bars of ${and(r.foot.marks.filter((k) => k.hook).map((k) => k.mark))} up at both ends to within ${r.covers.footing} mm of the top: straight bars there would be too short to grip.` : ""}`.trim(),
        "Column bars stand on the bottom mesh with a 10\" foot. Carry the column links down into the footing.",
        "Soil pressure includes the footing's own weight and is the worst corner under any load case.",
        ...SOIL(md),
    ]);
    return s;
}

/** A closed link: round at its corners, its two ends hooked 135° into the concrete. */
function linkOf(v, x0, y0, x1, y1, p, o, hooks = true) {
    const { round } = require("./fittings"), q = U.fromMm(p) * 2.2;
    v.poly(round(x0, y0, x1, y1, q), o);
    if (hooks) { const t = U.fromMm(Math.max(75, 10 * p)) * 0.72, a = U.fromMm(p) * 1.4; v.line(x0 + a * 0.4, y1 - q * 1.6, x0 + a * 0.4 + t, y1 - q * 1.6 - t, o); v.line(x0 + q * 1.6, y1 - a * 0.4, x0 + q * 1.6 + t, y1 - a * 0.4 - t, o); }
}
/** The shape a link and a tie are bent to, with their sizes. */
function linkShapes(s, md, c, r, x, y) {
    const cov = U.fromMm(r.covers.column), sc = 10, f = len(md), w = c.b - 2 * cov, d = c.d - 2 * cov, o = { w: 0.7, c: C.steel, layer: "COLUMN" }, hk = U.fromMm(Math.max(75, 10 * c.links.p)), f8 = (u) => f(Math.round(u / 8) * 8);
    s.text(x, y, `Links of ${c.mark}, bent like this, 1:${sc}`, { h: 2.6, font: "B", c: C.navy });
    const v = new View(s, { ox: x + 12, oy: y - 10 - U.mm(d) / sc, scale: sc, name: "Link shapes" });
    linkOf(v, 0, 0, w, d, c.links.p, o); s.text(v.X(w / 2), v.Y(0) - 4, f8(w), { h: 2, al: "c" }); s.text(v.X(0) - 1.6, v.Y(d / 2), f8(d), { h: 2, al: "c", rot: 90 });
    const tie = (x0, y0, l, upright, t) => { const k = hk * 0.72; if (upright) { v.line(x0, y0, x0, y0 + l, o); v.line(x0, y0 + l, x0 + k, y0 + l - k, o); v.line(x0, y0, x0 + k, y0 + k, o); } else { v.line(x0, y0, x0 + l, y0, o); v.line(x0, y0, x0 + k, y0 - k, o); v.line(x0 + l, y0, x0 + l - k, y0 - k, o); } };
    const x1 = w + IN(9); tie(x1, 0, d, true); s.text(v.X(x1) - 1.6, v.Y(d / 2), f8(d), { h: 2, al: "c", rot: 90 }); const x2 = x1 + IN(9); tie(x2, d * 0.7, w, false); s.text(v.X(x2 + w / 2), v.Y(d * 0.7) + 1.5, f8(w), { h: 2, al: "c" });
    s.para(v.X(x2 + w) + 9, y - 12, `Bend every end 135°, with a straight tail of ${f8(hk)} (10 times the bar) into the middle of the column. A hook bent only 90° opens in an earthquake.`, 70, { h: 2.1 });
    s.para(v.X(x2 + w) + 9, y - 30, "Turn the hooks to a different corner at each link up the column. Sizes are to the outside of the bar.", 70, { h: 2.1 });
}

function columnDetails(md, r) {
    const s = sheet(md, "Column details and schedule"), f = len(md), cov = U.fromMm(r.covers.column), sc = r.columns.marks.length > 4 ? 15 : 10;
    s.scaleText = "As shown";
    const ms = r.columns.marks, cw = Math.min(55, 222 / Math.min(4, ms.length));
    ms.slice(0, 8).forEach((c, i) => {
        const w = U.mm(c.b) / sc, v = new View(s, { ox: A.x0 + 6 + (i % 4) * cw + (cw - w) / 2, oy: (sc === 10 ? 214 : 222) - Math.floor(i / 4) * 68, scale: sc, name: `${c.mark} section` });
        v.rect(0, 0, c.b, c.d, { w: L.cut, fill: "#F0F2F4", layer: "COLUMN" }); M.concrete(v, box(0, 0, c.b, c.d), { per: 9, layer: "COLUMN" });
        const link = { w: 0.6, c: C.steel, layer: "COLUMN" };
        linkOf(v, cov, cov, c.b - cov, c.d - cov, c.links.p, link);
        v.line(cov, c.d / 2, c.b - cov, c.d / 2, link); v.line(c.b / 2, cov, c.b / 2, c.d - cov, link);
        const [p1, p2] = c.bars, g = cov + IN(0.4) + U.fromMm(p1) / 2, D = (x, y, p) => v.circle(x, y, U.fromMm(p) / 2, { fill: C.ink, c: null, layer: "COLUMN", tag: ["colbar", c.mark] });
        for (const x of [g, c.b - g]) for (const y of [g, c.d - g]) D(x, y, p1);
        D(c.b / 2, g, p2); D(c.b / 2, c.d - g, p2); D(g, c.d / 2, p2); D(c.b - g, c.d / 2, p2);
        v.dims("h", 0, [0, c.b], -6); v.dims("v", 0, [0, c.d], -6);
        s.heading(v.X(c.b / 2), v.Y(c.d) + 10, c.mark);
        s.text(v.X(c.b / 2), v.Y(c.d) + 3, p1 === p2 ? bar(8, p1) : `${bar(4, p1)} corners, ${bar(4, p2)} middles`, { h: 2.1, al: "c" });
        s.text(v.X(c.b / 2), v.Y(0) - 13, `T${c.links.p} links`, { h: 2, al: "c", c: C.steel });
    });
    // one storey, showing where the links close up
    const c = ms[0], sv = 30, S = md.levels.storey, v = new View(s, { ox: 297, oy: 92 + U.mm(r.sizes.main + IN(18)) / 30, scale: sv, name: "Column, one storey" }), wide = c.b, dep = r.sizes.main, clear = S - dep, gap = IN(18), z = c.endZone, lap = Math.ceil(U.fromMm(r.ld * Math.max(...c.bars)) / IN(1)) * IN(1);
    v.rect(-IN(28), -dep, wide + IN(28), 0, { w: L.edge, fill: "#E3E6E9", layer: "BEAM" }); v.rect(-IN(28), clear, wide + IN(28), S, { w: L.edge, fill: "#E3E6E9", layer: "BEAM" }); for (const z0 of [-dep, clear]) M.concrete(v, box(-IN(28), z0, wide + IN(28), z0 + dep), { per: 7, layer: "BEAM" });
    v.rect(0, -dep - gap, wide, S + gap, { fill: "#F0F2F4", c: null, layer: "COLUMN" });
    v.line(0, -dep - gap, 0, S + gap, { w: L.cut, layer: "COLUMN" }); v.line(wide, -dep - gap, wide, S + gap, { w: L.cut, layer: "COLUMN" });
    for (const x of [IN(2), wide / 2, wide - IN(2)]) v.line(x, -dep - gap, x, S + gap, STEEL);
    const m0 = clear / 2 - lap / 2, m1 = clear / 2 + lap / 2;
    for (let q = -dep - gap + IN(2); q < S + gap;) { v.line(IN(1), q, wide - IN(1), q, { ...STEEL, w: 0.25 }); const close = q < z || q > clear - z || (q >= m0 && q <= m1); q += close ? c.links.end : c.links.mid; }
    for (const x of [IN(3), wide - IN(3)]) v.line(x, m0, x, m1, { ...STEEL, w: 0.5 });
    v.dims("v", wide + IN(28), [0, z, m0, m1, clear - z, clear, S].filter((q, i, l) => i === 0 || q > l[i - 1]), 6);
    s.heading(v.X(wide / 2), 284, `One storey, 1:${sv}`, c.mark);
    const lx = v.X(-IN(28)) - 5, say = (q, t) => s.leader(v.X(0) + 0.5, v.Y(q), lx, v.Y(q), t, { al: "r" });
    say(z / 2, `close links, ${f(c.links.end)}`); say(clear / 2, `lap ${f(lap)}, close links`); say(clear - z / 2, `close links, ${f(c.links.end)}`); if (m0 - z > IN(8)) say((z + m0) / 2, `wider, ${f(c.links.mid)}`); say(clear + dep / 2, "links through the joint");
    if (ms.length <= 4) linkShapes(s, md, [...ms].sort((a, b) => b.b * b.d - a.b * a.d)[0], r, A.x0 + 6, 178);
    const rows = ms.map((q) => [q.mark, String(q.cols.length), `${f(q.b)} x ${f(q.d)}`, q.bars[0] === q.bars[1] ? bar(8, q.bars[0]) : `${bar(4, q.bars[0])} corners + ${bar(4, q.bars[1])} middles`, q.pct.toFixed(2), `T${q.links.p} @ ${f(q.links.end)}`, `T${q.links.p} @ ${f(q.links.mid)}`, f(q.endZone), `${Math.round(q.P)}`, q.use.toFixed(2), q.ratio.toFixed(1), q.cols.join(", ")]);
    const y = s.table(A.x0 + 2, 82, [13, 9, 27, 49, 14, 24, 24, 20, 22, 18, 24, 88], [["Mark", "No.", "Size", "Main bars", "Steel, %", "Links, ends", "Links, middle", "End zone", "Greatest load, kN", "Used, of 1.00", "Column / beam strength", "At grid points"], ...rows], { al: "lrllrlllrrr" });
    s.schedule = ms.map((q) => ({ kind: "column", mark: q.mark, qty: q.cols.length, w: q.b, h: q.d }));
    s.notes(A.x0 + 2, y - 7, 326, "Notes", [
        "Each set of links is one closed link round the bars and one cross tie each way, all with 135° hooks 10 bar diameters long.",
        "The same bars run from the footing to the roof. Lap them in the middle half of a storey only, not more than half of them at one level.",
    ]);
    return s;
}

/** Beams of one level on a plan. */
function beamPlan(v, md, r, lv, o = {}) {
    const s = v.s, list = r.a.beams.filter((b) => b.level === lv);
    for (const p of r.a.panels.filter((q) => q.level === lv && q.well)) { v.line(p.x0, p.y0, p.x1, p.y1, { w: L.hair, c: C.light }); v.line(p.x0, p.y1, p.x1, p.y0, { w: L.hair, c: C.light }); }
    const rect = (b) => (b.o === "h" ? box(b.a, b.at - b.bw / 2, b.b, b.at + b.bw / 2) : box(b.at - b.bw / 2, b.a, b.at + b.bw / 2, b.b));
    for (const b of [...list].sort((p, q) => (p.type === "sec" ? 0 : 1) - (q.type === "sec" ? 0 : 1))) { v.box(rect(b), { w: b.type === "sec" ? L.mid : L.edge, fill: b.type === "sec" ? "#FBF3E2" : "#E6ECF3", layer: "BEAM", tag: ["beam", b.mark, b.id] }); v.solid(rect(b)); }
    for (const c of r.a.cols) { v.box(c, { fill: C.ink, w: L.mid, layer: "COLUMN" }); v.solid(c); }
    for (const b of list) {
        const m = (b.a + b.b) / 2, h = b.o === "h", x = h ? v.X(m) : v.X(b.at), y = h ? v.Y(b.at) : v.Y(m), g = (b.bw / 2) * v.k;
        const tries = [];
        for (const k of [0, 5, -5, 9, -9, 13, -13]) for (const sd of [1, -1]) tries.push(h ? [x + k, sd > 0 ? y + g + 0.8 : y - g - 2.8, 0] : [sd > 0 ? x + g + 2.8 : x - g - 0.8, y + k, 90]);
        const W = b.mark.length * 1.7, bx = ([a, c, t]) => (t ? { x0: a - 2, x1: a + 0.4, y0: c - W / 2, y1: c + W / 2 } : { x0: a - W / 2, x1: a + W / 2, y0: c - 0.4, y1: c + 2 });
        const t = tries.find((q) => s.clear(bx(q), 0.2)) || (s.problems = [...(s.problems || []), `no clear place for the beam mark ${b.mark}`], tries[0]);
        s.text(t[0], t[1], b.mark, v.o({ h: 2, font: "B", al: "c", rot: t[2], c: b.type === "sec" ? C.gold : C.navy, tag: ["label", b.mark, b.id] }));
    }
}
const beamRow = (f) => (q) => [q.mark, String(q.beams.length), `${f(q.b)} x ${f(q.D)}`, q.sec ? "-" : bar(q.top.n, q.top.p), q.sec ? bar(q.top.n, q.top.p) : bar(2, q.top.p), bar(q.bot.n, q.bot.p) + (q.bot.layers > 1 ? " in 2 rows" : ""), `T${q.links.p} @ ${f(q.links.end)}`, `T${q.links.p} @ ${f(q.links.mid)}`];
const BEAM_HEAD = ["Mark", "No.", "Size", "Top bars at columns", "Top bars, all along", "Bottom bars", "Links near ends", "Links in middle"], BEAM_W = [14, 10, 26, 25, 25, 30, 24, 24];
function beamTable(s, md, marks, x, y) { return s.table(x, y, BEAM_W, [BEAM_HEAD, ...marks.map(beamRow(len(md)))], { al: "lr" }); }

function plinth(md, r) {
    const s = sheet(md, "Plinth beam layout and schedule", { north: true }), B = md.building, f = len(md), marks = r.beams.marks.filter((q) => q.family === "PB");
    const wide = 178, v = place(s, B.width, B.depth, { x0: A.x0, y0: A.y0, x1: A.x1 - wide - 4, y1: A.y1 }, PAD, 75, s.title);
    gridOn(v, md); beamPlan(v, md, r, "plinth"); gridDims(v, md);
    const x = A.x1 - wide, y = beamTable(s, md, marks, x, 268);
    s.text(x, 272, "Plinth beams", { h: 3.2, font: "B", c: C.navy });
    s.schedule = marks.map((q) => ({ kind: "beam", mark: q.mark, qty: q.beams.length }));
    s.notes(x, y - 10, 150, "Notes", [
        `The top of every plinth beam is at ground level, ${f(md.levels.plinth)} below the finished floor. Ground floor walls stand on them.`,
        `Cast them on 3" of plain concrete, not on loose soil. Clear cover ${r.covers.beam} mm.`,
        "They tie the columns together both ways. Do not leave any out where there is no wall.",
        `Close links run ${f(Math.ceil((2 * marks[0].d) / 25.4) * 16)} from each column face.`,
        ...(s.smaller ? [`Drawn at 1:${s.smaller} because 1:75 does not fit the sheet.`] : []),
    ]);
    return s;
}
/** Levels whose beams and slabs are alike, together. */
function levelGroups(r, kind) {
    const out = [];
    for (const l of r.a.levels.filter((q) => q.slab)) {
        const key = JSON.stringify([l.roof ? 1 : 0, r.a.beams.filter((b) => b.level === l.id).map((b) => [b.o, b.at, b.a, b.b, b.mark]), kind === "slab" ? r.a.panels.filter((p) => p.level === l.id).map((p) => [p.x0, p.y0, p.x1, p.y1, p.slab]) : 0]);
        const g = out.find((q) => q.key === key);
        if (g) g.ls.push(l); else out.push({ key, ls: [l] });
    }
    return out.map((g) => ({ ls: g.ls, id: g.ls[0].id, name: g.ls[0].roof ? "Roof" : `${and(g.ls.map((l) => nth[l.i].replace(" floor", "").toLowerCase()))} floor`.replace(/^./, (c) => c.toUpperCase()) }));
}
function multi(md, r, groups, at, title, draw, s) {
    const B = md.building, w = (at.x1 - at.x0) / groups.length, sc = fitScale(B.width, B.depth, w - 30, at.y1 - at.y0 - 40, 75);
    return groups.map((g, i) => {
        const v = place(s, B.width, B.depth, { x0: at.x0 + i * w, x1: at.x0 + (i + 1) * w, y0: at.y0, y1: at.y1 }, { l: i ? 14 : 22, r: 8, t: 32, b: 8 }, sc, g.name);
        (s.mult = s.mult || {})[v.id] = g.ls.length;
        gridOn(v, md, { left: i ? 6 : 14, top: 14 }); draw(v, g);
        v.dims("h", B.depth, md.grid.x.map((q) => q.at), 6); if (!i) v.dims("v", 0, md.grid.y.map((q) => q.at), -6);
        s.heading(v.X(B.width / 2), at.y1 - 5, `${g.name}, 1:${v.scale}`);
        return v;
    });
}
function beams(md, r) {
    const s = sheet(md, "Floor and roof beam layout and schedule", { north: true }), marks = r.beams.marks.filter((q) => q.family !== "PB"), h = (marks.length + 1) * 5.6 + 6, groups = levelGroups(r);
    multi(md, r, groups, { x0: A.x0, x1: A.x1, y0: A.y0 + h, y1: A.y1 }, "", (v, g) => beamPlan(v, md, r, g.id), s);
    const y = A.y0 + h - 3;
    beamTable(s, md, marks, A.x0 + 2, y);
    s.schedule = marks.map((q) => ({ kind: "beam", mark: q.mark, qty: q.beams.length }));
    s.notes(196, y - 3, 148, "Notes", ["Blue beams run from column to column. Yellow beams rest on other beams: add 3 extra T8 links each side where one lands.", "Crosses mark openings for the stair and lift.", "Bar lengths and shapes are on the beam sections sheet."]);
    return s;
}

function beamSections(md, r) {
    const s = sheet(md, "Beam long section and cross sections"), f = len(md), cov = U.fromMm(r.covers.beam);
    s.scaleText = "As shown";
    const q = [...r.beams.marks].filter((k) => k.family === "FB" || k.family === "RB").sort((p, k) => (k.family === "FB") - (p.family === "FB") || k.hog - p.hog)[0];
    const b = q.beams.map((id) => r.a.byId.get(id)).sort((p, k) => k.b - k.a - (p.b - p.a))[0], Ls = b.b - b.a, cw = b.o === "h" ? r.a.cols[0].b : r.a.cols[0].d, sc = fitScale(Ls + cw * 2 + IN(40), q.D + IN(40), 318, 58, 20);
    const over = IN(26), v = new View(s, { ox: A.x0 + 6 + (318 - ((Ls + cw + 2 * over) * 25.4) / 16 / sc) / 2, oy: 228, scale: sc, x0: -cw / 2 - over, name: `${q.mark} long section` }), D = q.D;
    v.rect(-cw / 2 - over, 0, Ls + cw / 2 + over, D, { w: L.edge, fill: "#F4F6F8", layer: "BEAM" }); M.concrete(v, box(-cw / 2 - over, 0, Ls + cw / 2 + over, D), { per: 14, layer: "BEAM" });
    for (const x of [0, Ls]) { v.rect(x - cw / 2, -IN(14), x + cw / 2, D + IN(8), { w: L.edge, fill: C.concrete, layer: "COLUMN" }); v.line(x, -IN(16), x, D + IN(10), { w: L.hair, c: C.grey, dash: [4, 1], layer: "GRID" }); }
    v.line(-cw / 2 - over, cov, Ls + cw / 2 + over, cov, STEEL); v.line(-cw / 2 - over, D - cov, Ls + cw / 2 + over, D - cov, STEEL);
    const clear = Ls - cw, ext = Math.ceil((0.3 * clear) / IN(3)) * IN(3), zone = Math.min(clear / 2, Math.ceil((2 * q.d) / 25.4) * 16);
    if (q.top.n > 2) for (const x of [0, Ls]) v.line(Math.max(-cw / 2 - over, x - cw / 2 - ext), D - cov - IN(1.2), Math.min(Ls + cw / 2 + over, x + cw / 2 + ext), D - cov - IN(1.2), { ...STEEL, c: C.blue });
    for (let x = cw / 2 + IN(2); x < Ls - cw / 2;) { v.line(x, cov, x, D - cov, { ...STEEL, w: 0.28 }); const near = Math.min(x - cw / 2, Ls - cw / 2 - x); x += near < zone ? q.links.end : q.links.mid; }
    v.dims("h", 0, [cw / 2, cw / 2 + zone, Ls - cw / 2 - zone, Ls - cw / 2], -15); v.dims("h", 0, [0, Ls], -21);
    if (q.top.n > 2) v.dims("h", D, [cw / 2, cw / 2 + ext, Ls - cw / 2 - ext, Ls - cw / 2], 11);
    v.dims("v", Ls + cw / 2 + over, [0, D], 6);
    for (const x of [-cw / 2 - over, Ls + cw / 2 + over]) M.snap(v, x, 0, x, D);
    for (const x of [0, Ls]) { M.concrete(v, box(x - cw / 2, -IN(14), x + cw / 2, 0), { per: 7, layer: "COLUMN" }); s.text(v.X(x), v.Y(-IN(14)) - 3.6, "Column", { h: 2, al: "c", c: C.grey }); }
    { const z = cw / 2 + zone / 2; s.text(v.X(z), v.Y(D / 2) - 1, "close links", { h: 2, al: "c", c: C.steel, bg: true }); s.text(v.X(Ls - z), v.Y(D / 2) - 1, "close links", { h: 2, al: "c", c: C.steel, bg: true }); s.text(v.X(Ls / 2), v.Y(D / 2) - 1, "wider links", { h: 2, al: "c", c: C.steel, bg: true }); }
    s.heading(A.x0 + 167, 279, `${q.mark}, along the beam, 1:${sc}`, `${q.top.n > 2 ? `${bar(2, q.top.p)} on top all along and ${bar(q.top.n - 2, q.top.p)} extra over each column (blue)` : `${bar(2, q.top.p)} on top all along`}; ${bar(q.bot.n, q.bot.p)} at the bottom all along; T${q.links.p} links at ${f(q.links.end)} near the columns and ${f(q.links.mid)} between`);
    // a cross section of every mark, at the column (left) and in the middle (right)
    const all = r.beams.marks, per = 6, cell = 55, sx = 15;
    all.slice(0, 12).forEach((k, i) => {
        const x0 = A.x0 + 3 + (i % per) * cell, y0 = 143 - Math.floor(i / per) * 68, w = U.mm(k.b) / sx;
        s.text(x0 + cell / 2 - 2, y0 + 42, k.mark, { h: 2.8, font: "B", al: "c" });
        for (const [j, t] of (k.sec ? [[0.5, "all along"]] : [[0, "at column"], [1, "in the middle"]])) {
            const v2 = new View(s, { ox: x0 + 5 + j * 25 + (k.sec ? 0 : 0), oy: y0 + 40 - U.mm(k.D) / sx - 2, scale: sx, name: `${k.mark} ${t}` });
            v2.rect(0, 0, k.b, k.D, { w: L.cut, fill: "#F0F2F4", layer: "BEAM" }); M.concrete(v2, box(0, 0, k.b, k.D), { per: 8, layer: "BEAM" }); linkOf(v2, cov, cov, k.b - cov, k.D - cov, k.links.p, { w: 0.45, c: C.steel, layer: "BEAM" });
            const e = cov + IN(0.7), rows = (n, p, y, dir) => { const fit = Math.max(2, Math.floor((U.mm(k.b) - 2 * (r.covers.beam + 8) + Math.max(p, 25)) / (p + Math.max(p, 25)))), a = Math.min(n, fit); dots(v2, e, k.b - e, y, a, p, { layer: "BEAM", fill: C.ink }); if (n > a) dots(v2, e, k.b - e, y + dir * U.fromMm(p + 25), Math.max(2, n - a), p, { layer: "BEAM", fill: C.ink }); };
            const nt = k.sec ? k.top.n : j ? 2 : k.top.n;
            rows(nt, k.top.p, k.D - e, -1); rows(k.bot.n, k.bot.p, e, 1);
            const mx = v2.X(k.b / 2), by = v2.Y(0);
            s.text(mx, by - 3.6, `top ${bar(nt, k.top.p)}`, { h: 2, al: "c" }); s.text(mx, by - 6.8, `bottom ${bar(k.bot.n, k.bot.p)}`, { h: 2, al: "c" }); s.text(mx, by - 10, `T${k.links.p} @ ${f(j ? k.links.mid : k.links.end)}`, { h: 2, al: "c", c: C.steel });
        }
    });
    s.text(A.x0 + 4, 194, `Cross sections, 1:${sx}. All are ${f(BWof(r))} wide; depths are on the layout sheets.`, { h: 2.4, font: "B", c: C.navy });
    const used = Math.min(12, all.length), lastRow = Math.floor((used - 1) / per), free = per - (used - lastRow * per);
    if (free >= 3) anchor(s, md, r, q, cw, A.x0 + 3 + (per - free) * cell + 6, 143 - lastRow * 68);
    s.notes(A.x0 + 4, 143 - lastRow * 68 - 14, 322, "Notes", [
        `At the outer columns, turn the top and bottom bars into the column: ${Math.round(r.ld)} bar diameters from the column face, including the bend.`,
        "Lap top bars only in the middle third of a span and bottom bars only near the supports, never in a joint, with links no wider than 4\" over the lap.",
        `Clear cover to links ${r.covers.beam} mm. The first link is 2" from the column face.`,
    ]);
    return s;
}
/** How the bars of a beam end in an outer column. */
function anchor(s, md, r, q, cw, x, y) {
    const sc = 20, f = len(md), D = q.D, cov = U.fromMm(r.covers.beam), cc = U.fromMm(r.covers.column) + IN(1), run = IN(44), ld = U.fromMm(r.ld * q.top.p), v = new View(s, { ox: x + 14, oy: y + 8, scale: sc, name: "Bars at an outer column" }), o = IN(13);
    s.text(x, v.Y(D + o) + 4, `Bars of ${q.mark} at an outer column, 1:${sc}`, { h: 2.6, font: "B", c: C.navy });
    v.rect(0, -o, cw, D + o, { w: L.cut, fill: C.concrete, layer: "COLUMN" }); v.rect(cw, 0, cw + run, D, { w: L.cut, fill: "#F4F6F8", layer: "BEAM" });
    M.concrete(v, box(0, -o, cw, D + o), { per: 9, layer: "COLUMN" }); M.concrete(v, box(cw, 0, cw + run, D), { per: 12, layer: "BEAM" });
    for (const z of [-o, D + o]) M.snap(v, 0, z, cw, z); M.snap(v, cw + run, 0, cw + run, D);
    const bend = Math.max(IN(6), ld - (cw - cc)), leg = Math.min(bend, D - cov - IN(2)), leg2 = Math.min(Math.max(IN(6), U.fromMm(r.ld * q.bot.p) - (cw - cc)), D - cov - IN(4)), st = { ...STEEL, w: 0.7, layer: "BEAM" };
    v.poly([[cw + run, D - cov], [cc, D - cov], [cc, D - cov - leg]], { ...st, close: false }); v.poly([[cw + run, cov], [cc + IN(1.6), cov], [cc + IN(1.6), cov + leg2]], { ...st, c: C.blue, close: false });
    for (let z = cw + IN(2); z < cw + run - IN(1); z += q.links.end) v.line(z, cov, z, D - cov, { ...STEEL, w: 0.28, layer: "BEAM" });
    const X = v.X(cw + run) + 6;
    s.leader(v.X(cw + run * 0.8), v.Y(D - cov), X, v.Y(D) + 4, `top bars, bent down`, { al: "l" }); s.leader(v.X(cw + run * 0.8), v.Y(cov), X, v.Y(0) - 3, `bottom bars, bent up`, { al: "l", c: C.blue });
    s.para(X + 1, v.Y(D * 0.62), `Along the bar from the column's inner face to its end: ${f(Math.ceil(ld / IN(1)) * IN(1))} for T${q.top.p}.`, 48, { h: 2 });
}
const BWof = (r) => r.beams.marks[0].b;

function slabs(md, r) {
    const s = sheet(md, "Slab reinforcement plan and schedule", { north: true }), f = len(md), groups = levelGroups(r, "slab"), T = r.slabs.types, low = 76;
    multi(md, r, groups, { x0: A.x0, x1: A.x1, y0: A.y0 + low, y1: A.y1 }, "", (v, g) => {
        const lv = g.id;
        for (const b of r.a.beams.filter((q) => q.level === lv)) { const q = b.o === "h" ? box(b.a, b.at - b.bw / 2, b.b, b.at + b.bw / 2) : box(b.at - b.bw / 2, b.a, b.at + b.bw / 2, b.b); v.box(q, { w: L.thin, c: C.grey, layer: "BEAM" }); v.solid(q); }
        for (const c of r.a.cols) { v.box(c, { fill: C.ink, w: L.thin, layer: "COLUMN" }); v.solid(c); }
        for (const p of r.a.panels.filter((q) => q.level === lv)) {
            if (p.well) { v.line(p.x0, p.y0, p.x1, p.y1, { w: L.hair, c: C.light }); v.line(p.x0, p.y1, p.x1, p.y0, { w: L.hair, c: C.light }); v.label(p, [{ s: p.well === "stair" ? "Stair" : "Lift", h: 2, c: C.grey }]); continue; }
            const heavy = T.length > 1 && p.slab === T[1].mark, w = p.x1 - p.x0, d = p.y1 - p.y0, c = heavy ? C.red : C.blue, a = { w: 0.3, c, layer: "SLAB_STEEL" }, px = p.x0 + w * 0.22, py = p.y0 + d * 0.2, e = IN(7), big = Math.min(w, d) > IN(50);
            if (big) { v.line(p.x0 + e, py, p.x1 - e, py, a); v.line(px, p.y0 + e, px, p.y1 - e, a); for (const [x, y] of [[p.x0 + e, py], [p.x1 - e, py]]) v.line(x, y, x, y + IN(4), a); for (const [x, y] of [[px, p.y0 + e], [px, p.y1 - e]]) v.line(x, y, x + IN(4), y, a); }
            // the bars written along themselves, and the short top bars over each beam
            const ty = T.find((q) => q.mark === p.slab), say = ty && `T${ty.bar} @ ${f(ty.spacing)}`;
            if (big && say) { const t = { h: 2, c, al: "c", layer: "SLAB_STEEL" }, tx = v.X((px + p.x1) / 2), tyy = v.Y(py) + 0.9, b1 = { x0: tx - 8, x1: tx + 8, y0: tyy, y1: tyy + 2.2 }; if (v.k * (p.x1 - px) > 17 && v.s.clear(b1, 0.2)) v.s.text(tx, tyy, say, v.o(t)); const ux = v.X(px) - 0.9, uy = v.Y((py + p.y1) / 2), b2 = { x0: ux - 2.2, x1: ux, y0: uy - 8, y1: uy + 8 }; if (v.k * (p.y1 - py) > 17 && v.s.clear(b2, 0.2)) v.s.text(ux, uy, say, v.o({ ...t, rot: 90 })); }
            if (big) { const g = Math.min(w, d) * 0.3, ds = { w: 0.3, c: C.green, dash: [1.6, 0.8], layer: "SLAB_STEEL" }, tx = p.x0 + w * 0.86, ty2 = p.y0 + d * 0.88; for (const [x0, y0, x1, y1] of [[tx, p.y0, tx, p.y0 + g], [tx, p.y1 - g, tx, p.y1], [p.x0, ty2, p.x0 + g, ty2], [p.x1 - g, ty2, p.x1, ty2]]) v.line(x0, y0, x1, y1, ds); }
            const k = big ? box(px + IN(4), py + IN(4), p.x1 - e, p.y1 - e) : grow(p, -IN(4));
            v.label(k, [{ s: p.id, h: 2.2, font: "B", c }, { s: p.slab, h: 2, c }], { text: { tag: ["panel", p.slab, `${lv}/${p.id}`] } });
        }
    }, s);
    const n = (t) => r.a.panels.filter((p) => p.slab === t.mark).length, y0 = A.y0 + low - 4;
    let y = s.table(A.x0 + 2, y0, [16, 20, 46, 58, 16], [["Slab", "Thick", "Bottom bars, both ways", "Top bars over every beam", "Panels"], ...T.map((t) => [t.mark, f(t.T), `T${t.bar} @ ${f(t.spacing)}`, `T${t.bar} @ ${f(t.spacing)}, 0.3 of the short side each way`, String(n(t))])], { al: "llllr" });
    s.schedule = T.map((t) => ({ kind: "panel", mark: t.mark, qty: n(t) }));
    s.notes(A.x0 + 2, y - 7, 160, "Notes", [
        `Full lines are bottom bars; dashed green lines are top bars over the beams. Bars along the shorter side go in first, at the bottom. Clear cover ${r.covers.slab} mm.`,
        `Tie the top bars with T${r.slabs.tie.p} @ ${f(r.slabs.tie.spacing)}. Keep them up on chairs and off-limits to walking until the pour.`,
        "At the four corners of the building add a mesh of the same bars, top and bottom, one fifth of the short side long.",
        "Sunk slabs for baths and any pipe holes over 6\" need the engineer's detail.",
    ]);
    // where the bars lie, over a beam between two panels
    const v = new View(s, { ox: 196, oy: 34, scale: 25, name: "Slab over a beam" }), t = T[T.length - 1], bw = IN(9), side = IN(62), c = U.fromMm(r.covers.slab), D = U.fromMm(U.mm(t.T));
    v.poly([[-side, 0], [-bw / 2, 0], [-bw / 2, -IN(10)], [bw / 2, -IN(10)], [bw / 2, 0], [side, 0], [side, D], [-side, D]].map(([x, y1]) => [x + side, y1]), { w: L.cut, fill: "#F0F2F4", layer: "BEAM" }); M.concrete(v, box(0, 0, 2 * side, D), { per: 7 }); M.concrete(v, box(side - bw / 2, -IN(10), side + bw / 2, 0), { per: 7 });
    v.line(0, c, 2 * side, c, STEEL); dots(v, IN(3), 2 * side - IN(3), c + IN(0.6), Math.floor((2 * side) / t.spacing), t.bar);
    v.line(side - IN(42), D - c, side + IN(42), D - c, { ...STEEL, c: C.green }); for (const q of [-42, 42]) v.line(side + IN(q), D - c, side + IN(q), c + IN(1), { ...STEEL, c: C.green });
    dots(v, side - IN(38), side + IN(38), D - c - IN(0.6), 9, r.slabs.tie.p, { fill: C.green });
    v.dims("h", D, [side - IN(42), side - bw / 2, side + bw / 2, side + IN(42)], 6, {});
    s.heading(v.X(side), 68, "Slab over a beam, 1:25", "green: top bars and the ties under them");
    s.texts.pop();
    return s;
}

/** The stair from above, beside its section, when there is room for it. */
function stairPlan(s, md, x0) {
    const st = md.stair, w = st.x1 - st.x0, d = st.y1 - st.y0, room = A.x1 - x0 - 24, sc = fitScale(w, d, room, 105, 50);
    if (room < 40 || sc > 75) return;
    const { drawStair } = require("./plan"), v = new View(s, { ox: x0 + 12 + (room - U.mm(w) / sc) / 2, oy: 150 + (105 - U.mm(d) / sc) / 2, scale: sc, x0: st.x0, y0: st.y0, name: "Stair plan" }), t = stairMap(st);
    v.box(grow(st, 0), { w: L.edge, layer: "WALL" }); drawStair(v, md, "mid");
    const P = (a, b) => t.P(a, b), along = st.along === "x", ax = [0, t.start, t.land, t.Lr].map((q) => (along ? P(0, q)[0] : P(0, q)[1])), cr = [0, st.flight, t.A - st.flight, t.A].map((q) => (along ? P(q, 0)[1] : P(q, 0)[0]));
    v.dims(along ? "h" : "v", along ? st.y0 : st.x0, ax, -7); v.dims(along ? "v" : "h", along ? st.x0 : st.y1, cr, along ? -7 : 7);
    s.heading(v.X((st.x0 + st.x1) / 2), v.Y(st.y1) + (along ? 9 : 16), `Stair plan, 1:${sc}`);
}

function stairSheet(md, r) {
    const s = sheet(md, "Stair reinforcement"), f = len(md), st = md.stair, t = stairMap(st), W = r.stair, rise = W.riser, H = (st.risers[0]) * rise, Lr = t.Lr;
    const sc = fitScale(Lr + IN(20), H + IN(40), 300, 150, 20), v = new View(s, { ox: A.x0 + 40, oy: 144, scale: sc, name: "First flight" });
    s.scaleText = `1:${sc}`;
    const run = (st.risers[0] - 1) * st.tread, sl = Math.hypot(run, H - rise) / (run || 1), dropv = W.waist * sl, slope = rise / st.tread, x0 = t.start, x1 = t.land, pts = [[x0, 0]];
    for (let k = 0; k < st.risers[0]; k++) { pts.push([x0 + k * st.tread, (k + 1) * rise]); if (k < st.risers[0] - 1) pts.push([x0 + (k + 1) * st.tread, (k + 1) * rise]); }
    const under = (x) => (x - x0) * slope - dropv, bx = x1 + (H - W.waist - (under(x1))) / slope, ax = x0 + (-W.waist - under(x0)) / slope;
    const land = Math.min(Lr, Math.max(x1, bx));
    v.poly([...pts, [Lr, H], [Lr, H - W.waist], [land, H - W.waist], [Math.max(ax, 0), -W.waist], [0, -W.waist], [0, 0]], { w: L.cut, fill: "#F0F2F4", layer: "STAIR" }); M.concrete(v, box(land, H - W.waist, Lr, H), { per: 7, layer: "STAIR" }); for (let k = 1; k < st.risers[0] - 1; k++) M.concrete(v, box(x0 + k * st.tread + IN(1), (k + 1) * rise - IN(5), x0 + (k + 1) * st.tread - IN(1), (k + 1) * rise - IN(1)), { per: 7, layer: "STAIR" });
    v.rect(-IN(9), -IN(15), 0, 0, { w: L.edge, fill: C.concrete, layer: "BEAM" }); v.rect(Lr, H - IN(15), Lr + IN(9), H, { w: L.edge, fill: C.concrete, layer: "BEAM" });
    const c = U.fromMm(r.covers.stair), Q = { ...STEEL, w: 0.6 }, bot = [[-IN(7), -W.waist + c], [Math.max(ax, 0), -W.waist + c], [land, H - W.waist + c], [Lr + IN(7), H - W.waist + c]];
    v.poly(bot, { ...Q, close: false });
    const topAt = (x) => (x - x0) * slope - c * sl;
    v.poly([[Lr + IN(7), H - c], [x1 - IN(2), H - c], [x1 - IN(6), topAt(x1 - IN(6))], [x1 - IN(36), topAt(x1 - IN(36))]], { ...Q, c: C.blue, close: false });
    if (x0 > IN(20)) v.poly([[-IN(7), -c], [x0 + IN(2), -c], [x0 + IN(36), topAt(x0 + IN(36))]], { ...Q, c: C.blue, close: false });
    for (let k = 1; k < 4; k++) { const [a, b] = [bot[k - 1], bot[k]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / W.dist.spacing)); for (let i = 0; i < n; i++) v.circle(a[0] + ((b[0] - a[0]) * (i + 0.5)) / n, a[1] + ((b[1] - a[1]) * (i + 0.5)) / n + IN(0.7), Math.max(IN(0.35), 0.45 / v.k), { fill: C.steel, c: null, layer: "STAIR" }); }
    v.dims("h", -IN(15), [0, x0, x1, Lr], -8); v.dims("v", Lr + IN(9), [0, H], 10);
    v.dims("h", 0, [x0 + st.tread, x0 + 2 * st.tread], -3.4);
    s.heading(v.X(Lr / 2), 279, `First flight and landing, 1:${sc}`, `${st.risers[0]} risers of ${(U.toInch(rise)).toFixed(2)}", ${st.risers[0] - 1} treads of ${f(st.tread)}`);
    const mx = (x0 + x1) / 2;
    s.leader(v.X(mx), v.Y(under(mx) + c * sl), v.X(mx) + 24, v.Y(under(mx)) - 14, `T${W.bar} @ ${f(W.spacing)} at the bottom, along the flight`, { al: "l" });
    s.leader(v.X(x1 - IN(20)), v.Y(topAt(x1 - IN(20))), v.X(x1) - 30, v.Y(H) + 14, "T10 @ 6\" on top at each bend", { al: "r", c: C.blue });
    stairPlan(s, md, v.X(Lr) + 38);
    const y = s.table(A.x0 + 4, 104, [56, 82], [["Item", "Value"], ["Waist and landing", f(W.waist)], ["Main bars, bottom", `T${W.bar} @ ${f(W.spacing)}`], ["Cross bars", `T${W.dist.p} @ ${f(W.dist.spacing)}`], ["Top bars at the bends", "T10 @ 6\", 0.3 of the span long"], ["Width of a flight", f(st.flight)], ["Span between supports", `${W.L.toFixed(2)} m`], ["Load at failure", `${W.w.toFixed(1)} kN/m²`], ["Bending moment", `${W.M.toFixed(1)} kNm for each metre`], ["Steel needed / given", `${Math.round(W.need)} / ${Math.round(W.given)} mm²/m`], ["Span / depth, allowed", `${W.ratio.toFixed(1)}, ${W.max.toFixed(1)}`]]);
    s.notes(168, 104, 174, "Notes", [
        "Both flights and their landings span as one slab between the beams at the two ends of the stair.",
        "The beam or wall at the far side of the middle landing stands at half height. Hang it from the floor beam above or build it off the beam below, as the engineer decides.",
        "Where a bottom bar meets the inside of a bend, stop it past the bend and lap a second bar across, so it cannot pull out of the concrete.",
        `Clear cover ${r.covers.stair} mm. Cast the flight in one pour.`,
        `Every riser is the same height: ${st.risers[0] + st.risers[1]} risers make ${f(md.levels.storey)}. Allow for the floor finish at the first and last step.`,
    ]);
    return s;
}

function tanks(md, r) {
    const list = Object.entries(r.tanks), s = sheet(md, list.length > 1 ? "Water sump and septic tank" : list[0][0] === "sump" ? "Water sump" : "Septic tank"), f = len(md), w = 330 / list.length;
    s.scaleText = "As shown";
    const sc = Math.max(...list.map(([, t]) => { const a = Math.max(t.x1 - t.x0, t.y1 - t.y0), b = Math.min(t.x1 - t.x0, t.y1 - t.y0); return fitScale(a + 2 * t.wall, b + 2 * t.wall + t.depth + t.roof + IN(20), w - 50, 128, 30); }));
    list.sort((p) => (p[0] === "sump" ? -1 : 1)).forEach(([k, t], i) => {
        const x0 = A.x0 + 2 + i * w, W = t.x1 - t.x0, H = t.y1 - t.y0, turn = H > W, [a, b] = turn ? [H, W] : [W, H], T = t.wall;
        const v = new View(s, { ox: x0 + (w - (U.mm(a + 2 * T)) / sc) / 2, oy: 278 - 22 - U.mm(b + 2 * T) / sc, scale: sc, name: `${t.name} plan` });
        v.poly([[[0, 0], [a + 2 * T, 0], [a + 2 * T, b + 2 * T], [0, b + 2 * T]], [[T, T], [a + T, T], [a + T, b + T], [T, b + T]]], { w: L.cut, fill: C.concrete, layer: "TANK" });
        const septic = k === "septic", wall = septic ? T + Math.round((a * 2) / 3) : null, mh = IN(24);
        if (septic) v.rect(wall - IN(2), T, wall + IN(2), T + b, { w: L.edge, fill: C.concrete, layer: "TANK" });
        const hole = (cx) => v.rect(cx - mh / 2, T + b / 2 - Math.min(mh, b - IN(4)) / 2, cx + mh / 2, T + b / 2 + Math.min(mh, b - IN(4)) / 2, { w: L.thin, dash: [2, 1], layer: "TANK" });
        if (septic) { hole(T + a / 3); hole((wall + T + a) / 2); } else hole(T + mh / 2 + IN(4));
        v.dims("h", b + 2 * T, [0, T, a + T, a + 2 * T], 6); v.dims("v", 0, [0, T, b + T, b + 2 * T], -6);
        s.heading(x0 + w / 2, 283 - 5, `${t.name}, plan, 1:${sc}`);
        const v2 = new View(s, { ox: v.ox, oy: v.oy - 22 - U.mm(t.depth + t.roof) / sc, scale: sc, name: `${t.name} section` }), g = t.depth;
        for (const [p, q] of [[-IN(24), 0], [a + 2 * T, a + 2 * T + IN(24)]]) { v2.rect(p, -IN(4), q, g, { fill: "#F9F5EB", c: null }); M.earth(v2, box(p, -IN(4), q, g - IN(1)), { gap: 4 }); }
        v2.line(-IN(24), g, a + 2 * T + IN(24), g, { w: 0.6 });
        v2.rect(-IN(3), -IN(4), a + 2 * T + IN(3), 0, { w: L.thin, fill: "#EFEAE0", layer: "TANK" }); v2.rect(0, 0, a + 2 * T, t.base, { w: L.cut, fill: C.concrete, layer: "TANK" });
        v2.rect(0, t.base, T, g, { w: L.cut, fill: C.concrete, layer: "TANK" }); v2.rect(a + T, t.base, a + 2 * T, g, { w: L.cut, fill: C.concrete, layer: "TANK" }); v2.rect(0, g, a + 2 * T, g + t.roof, { w: L.cut, fill: C.concrete, layer: "TANK" });
        for (const b0 of [box(0, 0, a + 2 * T, t.base), box(0, t.base, T, g), box(a + T, t.base, a + 2 * T, g), box(0, g, a + 2 * T, g + t.roof)]) M.concrete(v2, b0, { per: 8, layer: "TANK" });
        // steel: a mesh near both faces of the walls and base, one at the bottom of the cover
        { const cv = IN(1.6), o = { ...STEEL, w: 0.4, layer: "TANK" }, X = a + 2 * T, dot = (x, y) => v2.circle(x, y, 0.4 / v2.k, { fill: C.steel, c: null, layer: "TANK" });
            v2.poly([[cv, g - cv], [cv, cv], [X - cv, cv], [X - cv, g - cv]], { ...o, close: false }); v2.poly([[T - cv, g - cv], [T - cv, t.base - cv], [cv, t.base - cv]], { ...o, close: false }); v2.poly([[X - T + cv, g - cv], [X - T + cv, t.base - cv], [X - cv, t.base - cv]], { ...o, close: false }); v2.line(T, t.base - cv, X - T, t.base - cv, o); v2.line(cv, g + cv, X - cv, g + cv, o);
            for (let z = t.base + IN(3); z < g - IN(2); z += t.spacing) for (const x of [cv + IN(0.8), T - cv - IN(0.8), X - T + cv + IN(0.8), X - cv - IN(0.8)]) dot(x, z); for (let x = IN(4); x < X - IN(3); x += t.spacing) { dot(x, cv + IN(0.8)); dot(x, g + cv + IN(0.8)); } }
        // the way in, with its cover
        { const at = septic ? T + a / 3 : T + mh / 2 + IN(4); v2.rect(at - mh / 2, g - 0, at + mh / 2, g + t.roof, { w: L.edge, fill: "#FFFFFF", layer: "TANK" }); v2.rect(at - mh / 2 - IN(2), g + t.roof, at + mh / 2 + IN(2), g + t.roof + IN(1.5), { w: L.edge, fill: C.grey, layer: "TANK" }); s.leader(v2.X(at + mh / 2) - 1, v2.Y(g + t.roof + IN(0.8)), v2.X(a + 2 * T) + 4, v2.Y(g + t.roof) + 4, `2'-0" lockable cover`, { al: "l" }); }
        v2.rect(T, t.base, a + T, t.base + t.liquid, { fill: "#E3EEF8", c: null }); v2.line(T, t.base + t.liquid, a + T, t.base + t.liquid, { w: L.thin, c: C.blue });
        if (septic) { v2.rect(wall - IN(2), t.base, wall + IN(2), t.base + t.liquid + IN(6), { w: L.edge, fill: C.concrete, layer: "TANK" }); for (const [x, d] of [[T, 1], [a + T, -1]]) { const p = t.base + t.liquid - (d < 0 ? IN(2) : 0); v2.line(x - d * IN(14), p + IN(3), x + d * IN(6), p + IN(3), { w: 0.8, c: C.grey }); v2.line(x + d * IN(6), p + IN(8), x + d * IN(6), p - IN(12), { w: 0.8, c: C.grey }); s.text(v2.X(x - d * IN(15)), v2.Y(p + IN(3)) + 1.8, d > 0 ? "in" : "out", { h: 2, al: d > 0 ? "r" : "l", c: C.grey, bg: true }); } }
        v2.label(box(T, t.base, septic ? wall : a + T, t.base + t.liquid), [{ s: `${f(t.liquid)} of ${septic ? "liquid" : "water"}`, h: 2.1, c: C.blue }]);
        v2.dims("v", 0, [0, t.base, g, g + t.roof], -IN(24) * v2.k - 4); v2.dims("h", 0, [0, a + 2 * T], -8);
        s.heading(x0 + w / 2, v2.Y(g + t.roof) + 6, "section");
        const ty = v2.Y(0) - 18;
        s.table(x0 + (w - 152) / 2, ty, [42, 110], [["Item", "Value"], ["Holds", `${Math.round(t.litres / 10) * 10} litres${septic ? ` of liquid, for ${md.basis.people} people, emptied every 2 years` : ""}`], ["Walls and base", `${f(T)} concrete, T${t.bar} @ ${f(t.spacing)} both ways, on both faces`], ["Cover slab", `${f(t.roof)} concrete, T${t.coverBar} @ ${f(t.coverSpacing)} both ways at the bottom, for a car`], ["Steel needed / given", `walls ${Math.round(t.need)} / ${Math.round(t.given)}, cover ${Math.round(t.Ac)} / ${Math.round(t.coverGiven)} mm²/m`]], {});
    });
    s.notes(A.x0 + 4, 46, 330, "Notes", [
        "Walls are designed for the earth outside when the tank is empty and a car stands beside it, and for the water inside when it is full. If ground water is high, an empty tank can float: ask the engineer.",
        "Use waterproofing compound in the concrete, water stops at joints, and test each tank full of water for 7 days before filling round it.",
        ...(r.tanks.septic ? ["The septic tank needs a 4\" vent pipe up to roof height, tee pipes at both ends as drawn, and a soak pit or sewer after it. Never lead its water into the sump side."] : []),
        "Keep covers locked. Nobody enters a closed tank without airing it and a second person above.",
    ]);
    return s;
}
module.exports = { grid, footingPlan, footingDetails, columnDetails, plinth, beams, beamSections, slabs, stairSheet, tanks, levelGroups };
