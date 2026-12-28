/** Two places where houses leak or crack, drawn large: where the wall meets the ground, and the edge of the roof. */
const U = require("../model/units");
const { box } = require("../model/geom");
const { View, C, L } = require("../drawing/sheet");
const M = require("./patterns");
const IN = (v) => U.inch(v);
const CONC = { w: L.cut, fill: "#E3E6E9", layer: "SLAB" }, BRICK = { w: L.cut, fill: "#F3E3DA", layer: "WALL" };

/** Both return the height they need; with a box they draw in it, headed at its top. */
function plinthDetail(s, md, r, at) {
    const pb = r.beams.marks.find((q) => q.family === "PB"), P = md.levels.plinth, sc = 25, up = IN(16), x0 = -IN(26), x1 = IN(35), low = -pb.D - IN(7), T = IN(9);
    const w = (U.mm(x1 - x0)) / sc, h = U.mm(P + up - low) / sc;
    if (!at) return h + 9 + 34;
    s.text(at.x0, at.y1, `Wall and floor at the ground, 1:${sc}`, { h: 2.6, font: "B", c: C.navy });
    const v = new View(s, { ox: at.x0 + (at.x1 - at.x0 - w) / 2, oy: at.y1 - 7 - h, scale: sc, x0, y0: low, name: "Plinth detail" }), R = (a, b, c, d, o) => v.rect(a, b, c, d, o), z = P + up;
    const g0 = (T - pb.b) / 2, g1 = g0 + pb.b;
    M.earth(v, box(x0, low + IN(1), g0 - IN(1), 0)); M.earth(v, box(g1 + IN(1), low + IN(1), x1, -IN(1))); v.line(x0, 0, 0, 0, { w: 0.6, layer: "DETAIL" });
    R(g0 - IN(3), -pb.D - IN(3), g1 + IN(3), -pb.D, { ...CONC, fill: "#EFEAE0" }); R(g0, -pb.D, g1, 0, CONC); M.concrete(v, box(g0, -pb.D, g1, 0));
    // no bars here: this is a house sheet, open to people who may not see the structural ones
    R(0, 0, T, P - IN(1.5), BRICK); M.brick(v, box(0, 0, T, P - IN(1.5)), 1.4); R(0, P, T, z, BRICK); M.brick(v, box(0, P, T, z), 1.4);
    R(0, P - IN(1.5), T, P, { w: L.edge, fill: C.navy, layer: "SLAB" });
    const slab = P - IN(4); R(T, slab, x1, P - IN(1), { ...CONC, w: L.edge }); M.concrete(v, box(T, slab, x1, P - IN(1))); R(T, P - IN(1), x1, P, { w: L.thin, fill: "#CDBFA7", layer: "DETAIL" });
    const sand = Math.max(IN(2), slab - IN(4)); R(T, sand, x1, slab, { w: L.hair, c: C.grey, fill: "#FAF5E8", layer: "DETAIL" }); M.sand(v, box(T, sand, x1, slab)); M.earth(v, box(T + IN(1), 0, x1, sand));
    v.poly([[-IN(24), IN(1)], [0, IN(3)], [0, 0], [-IN(24), -IN(2)]], { ...CONC, w: L.edge });
    M.snap(v, 0, z, T, z); M.snap(v, x1, low + IN(2), x1, P);
    v.dims("v", x0, [0, P], 5);
    const X = (x) => v.X(x), Y = (y) => v.Y(y), rx = X(x1) - 6, lx = X(x0) + 10;
    M.ring(s, X(T * 0.5), Y(P + up * 0.55), lx, Y(P + up * 0.7), 1); M.ring(s, X(T * 0.3), Y(P - IN(0.75)), lx + 1, Y(P - IN(0.75)) - 1, 2);
    M.ring(s, X(-IN(12)), Y(IN(0.6)), X(-IN(12)) - 1, Y(IN(8)), 3); M.ring(s, X(IN(22)), Y(P - IN(0.5)), rx - 3, Y(P + IN(8)), 4); M.ring(s, X(IN(16)), Y(P - IN(2.5)), X(IN(16)), Y(P + IN(8)), 5); M.ring(s, X(IN(24)), Y((slab + sand) / 2), rx, Y(-IN(5)), 6); M.ring(s, X((g0 + g1) / 2), Y(-pb.D * 0.5), X(g1) + 9, Y(-pb.D * 0.7), 7);
    let y = v.Y(low) - 5;
    [`9" brick wall`, `1½" damp-proof course in 1:2:4 with waterproofing compound, across the full wall`, `3" plain concrete apron, 2'-0" wide, falling away from the wall`, "Tile on mortar", `3" plain concrete`, `4" sand on earth filled in 6" layers, watered and rammed`, `Plinth beam ${pb.mark}, top at ground level`].forEach((t, i) => { s.text(at.x0, y, `${i + 1}`, { h: 2, font: "B", c: C.navy }); y = s.para(at.x0 + 4, y, t, at.x1 - at.x0 - 4, { h: 2, lead: 3 }) - 0.7; });
    return y;
}
function parapetDetail(s, md, r, at) {
    const b = r.beams.marks.find((q) => q.family === "RB") || r.beams.marks.find((q) => q.family !== "PB"), S = r.slabs.T || r.sizes.slab, H = md.levels.parapet, sc = 25, D = b.D, x0 = -IN(12), x1 = IN(46), low = -D - IN(14), hi = H + IN(4), T = IN(4.5);
    const w = U.mm(x1 - x0) / sc, h = U.mm(hi - low) / sc;
    if (!at) return h + 9 + 30;
    s.text(at.x0, at.y1, `Edge of the roof, 1:${sc}`, { h: 2.6, font: "B", c: C.navy });
    const v = new View(s, { ox: at.x0 + (at.x1 - at.x0 - w) / 2, oy: at.y1 - 7 - h, scale: sc, x0, y0: low, name: "Roof edge detail" }), R = (a, c, d, e, o) => v.rect(a, c, d, e, o);
    // z = 0 is the top of the roof slab
    v.poly([[0, 0], [x1, 0], [x1, -S], [b.b, -S], [b.b, -D], [0, -D]], CONC); M.concrete(v, box(0, -D, b.b, 0)); M.concrete(v, box(b.b, -S, x1, 0));
    R(0, low, IN(9), -D, BRICK); M.brick(v, box(0, low, IN(9), -D), 1.4);
    R(0, 0, T, H - IN(3), BRICK); M.brick(v, box(0, 0, T, H - IN(3)), 1.4);
    v.poly([[-IN(2), H - IN(3)], [T + IN(2), H - IN(3)], [T + IN(2), H - IN(0.6)], [-IN(2), H]], CONC); M.concrete(v, box(-IN(1.5), H - IN(2.8), T + IN(1.5), H - IN(0.8)));
    // the screed falls to the outlet; the membrane turns up the parapet behind a rounded corner
    v.poly([[T, 0], [x1, 0], [x1, IN(3.6)], [T, IN(2.4)]], { w: L.edge, fill: "#EFEAE0", layer: "SLAB" }); M.sand(v, box(T + IN(1), IN(0.2), x1, IN(2.2)));
    const mem = [[T, IN(13)], [T + IN(0.9), IN(13)], [T + IN(0.9), IN(6.5)], [T + IN(4.5), IN(3.2)], [x1, IN(4.5)], [x1, IN(3.6)], [T + IN(4), IN(2.5)], [T, IN(6)]];
    v.poly(mem, { fill: C.blue, c: null, layer: "DETAIL" });
    R(-IN(1), low, 0, H - IN(3), { w: L.hair, c: C.grey, fill: "#F1EFEA", layer: "DETAIL" }); R(T, IN(13), T + IN(0.8), H - IN(3), { w: L.hair, c: C.grey, fill: "#F1EFEA", layer: "DETAIL" });
    M.snap(v, x1, -S, x1, IN(4.5)); M.snap(v, 0, low, IN(9), low);
    v.dims("v", x1, [0, H], -8);
    const X = (x) => v.X(x), Y = (y) => v.Y(y);
    M.ring(s, X(T), Y(H - IN(1.6)), X(IN(20)), Y(H - IN(2)), 1); M.ring(s, X(T * 0.6), Y(H * 0.62), X(IN(20)), Y(H * 0.68), 2); M.ring(s, X(T + IN(0.5)), Y(IN(10)), X(IN(20)), Y(IN(17)), 3); M.ring(s, X(IN(27)), Y(IN(1.4)), X(IN(27)), Y(-S - IN(9)), 4); M.ring(s, X(IN(17)), Y(-S / 2), X(IN(17)), Y(-S - IN(9)), 5);
    let y = v.Y(low) - 5;
    [`3" concrete coping, sloping inwards, with a drip on both sides`, `4½" brick in 1:4 mortar, plastered on both faces`, `Waterproof coat, turned up 1'-0" behind the plaster`, "Screed falling 1 in 100 to the outlets", `Roof slab ${U.len(S, md.units)} and beam, as the structural sheets`].forEach((t, i) => { s.text(at.x0, y, `${i + 1}`, { h: 2, font: "B", c: C.navy }); y = s.para(at.x0 + 4, y, t, at.x1 - at.x0 - 4, { h: 2, lead: 3 }) - 0.7; });
    return y;
}
module.exports = { plinthDetail, parapetDetail };
