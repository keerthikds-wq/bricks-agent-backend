/** The outside of the house, seen square on: from the road and from one side. Every opening is where the plans put it. */
const U = require("../model/units");
const { hits } = require("../model/geom");
const { C, L } = require("../drawing/sheet");
const { columnsOf } = require("../analysis/structure");
const IN = (v) => U.inch(v);
const K = { wall: "#FBF8F1", shade: "#E6DFD1", band: "#E7DBC5", panel: "#E0C4A0", groove: "#B98F62", plinth: "#D3CBBB", joint: "#A79E8C", back: "#EDEAE2", dark: "#C3C6C8", glass: "#BDD2E0", glassDark: "#8FAABC", frame: "#FFFFFF", wood: "#B98A5B", woodDark: "#8C6238", rail: "#4A525D" };
const RAIL = IN(42), KERB = IN(6);
/** Cars stand near the ground: the parking floor is 6" up and the house floor steps up from it. */
const parkOf = (md) => (md.levels.plinth >= IN(15) && md.floors[0].rooms.some((r) => r.type === "parking") ? IN(6) : md.levels.plinth);

function faceOf(md, side) {
    const { width: W, depth: D } = md.building;
    const q = side === "front" ? (b) => ({ ...b, u0: b.x0, u1: b.x1, d0: b.y0, d1: b.y1 }) : side === "right" ? (b) => ({ ...b, u0: b.y0, u1: b.y1, d0: W - b.x1, d1: W - b.x0 }) : (b) => ({ ...b, u0: D - b.y1, u1: D - b.y0, d0: b.x0, d1: b.x1 });
    return { size: side === "front" ? W : D, along: side === "front" ? "x" : "y", q };
}
/** The side with more windows is the one worth drawing. */
function bestSide(md) { const n = (side) => { const F = faceOf(md, side); return md.floors.flatMap((f) => f.windows.map(F.q)).filter((p) => p.along === F.along && p.d0 < IN(10)).length; }; return n("right") >= n("left") ? "right" : "left"; }
const less = (list, a, b) => list.flatMap(([p, q]) => (b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]].filter(([x, y]) => y - x > IN(2))));

function face(v, md, side, cab) {
    const F = faceOf(md, side), S = F.size, LV = md.levels, n = md.floors.length, top = LV.plinth + n * LV.storey, park = parkOf(md), op = { layer: "OPENING" }, w = { layer: "WALL" };
    const R = (a, b, c, d, o) => v.rect(a, b, c, d, { w: L.hair, c: null, ...o });
    const room = cab && F.q(cab), flush = room && room.d0 < IN(12);
    const cabin = () => { if (!room) return; const z = top + LV.headroom; R(room.u0, top, room.u1, z, { ...w, w: L.mid, c: C.ink, fill: flush ? K.wall : K.back }); R(room.u0, z - IN(5), room.u1, z, { fill: K.shade }); R(room.u0 - IN(9), z, room.u1 + IN(9), z + IN(5), { ...w, w: L.mid, c: C.ink, fill: K.band }); };
    if (!flush) cabin();
    // the plinth in coursed stone
    R(0, 0, S, LV.plinth, { ...w, w: L.edge, c: C.ink, fill: K.plinth });
    const rows = Math.max(2, Math.round(LV.plinth / IN(8)));
    for (let i = 0; i < rows; i++) { const z = (LV.plinth * i) / rows, z1 = (LV.plinth * (i + 1)) / rows; if (i) v.line(0, z, S, z, { w: L.hair, c: K.joint, ...w }); for (let x = IN(i % 2 ? 9 : 18); x < S; x += IN(18)) v.line(x, z, x, z1, { w: L.hair, c: K.joint, ...w }); }
    const face0 = [];
    for (let i = 0; i < n; i++) {
        const z0 = LV.plinth + i * LV.storey, z1 = z0 + LV.storey, fl = md.floors[i], walls = fl.walls.map(F.q), ops = [...fl.doors, ...fl.windows].map(F.q).filter((p) => p.along === F.along);
        R(0, z0, S, z1, { ...w, fill: K.wall });
        const solid = walls.filter((q) => q.kind !== "rail" && q.d0 < IN(6)).filter((q) => q.u1 - q.u0 > IN(12)), under = z1 - IN(12), gaps = [];
        for (const r of fl.rooms.map(F.q).filter((q) => ["parking", "balcony", "sitout"].includes(q.type) && q.d0 < IN(12))) {
            let l = [[Math.max(r.u0, 0), Math.min(r.u1, S)]];
            for (const q of solid) l = less(l, q.u0, q.u1);
            for (const [a, b] of l) gaps.push({ a, b, r, z: r.type === "parking" ? park : z0 });
        }
        for (const { a, b, r, z } of gaps) {
            const dep = r.d1 - r.d0, h = under - z, drop = Math.min(dep * 0.55, h * 0.36), side0 = Math.min(dep * 0.35, (b - a) * 0.16), behind = walls.some((q) => q.kind !== "rail" && Math.abs(q.d0 - r.d1) < IN(12) && q.u0 < b - IN(20) && q.u1 > a + IN(20));
            if (r.type === "parking") R(a, 0, b, z, { ...w, w: L.thin, c: C.grey, fill: "#CFCFCB" });
            R(a, z, b, under, { ...w, w: L.mid, c: C.ink, fill: behind ? K.back : "#EAF0F4" });
            for (const p of ops) if (p.d0 >= r.d1 - IN(12) && p.d1 <= r.d1 + IN(12) && p.u0 >= a - 1 && p.u1 <= b + 1) opening(v, md, p, z0, true);
            // the slab above and the wall at the left throw their shade on what stands back
            v.poly([[a, z], [a, under], [b, under], [b, under - drop * 0.55], [a + side0, under - drop], [a + side0, z]], { c: null, fill: behind ? "#D3D4D3" : "#D9E1E7", ...w });
            for (const p of ops) if (p.d0 >= r.d1 - IN(12) && p.d1 <= r.d1 + IN(12) && p.u0 >= a - 1 && p.u1 <= b + 1) opening(v, md, p, z0, true);
        }
        for (const c of columnsOf(md).map(F.q).filter((q) => q.d0 < IN(12))) for (const g of gaps) if (c.u1 > g.a - IN(1) && c.u0 < g.b + IN(1)) { R(c.u0, i ? z0 : 0, c.u1, under, { w: L.mid, c: C.ink, fill: K.wall, layer: "COLUMN" }); R(c.u1 - (c.u1 - c.u0) * 0.28, i ? z0 : 0, c.u1, under, { fill: K.shade, layer: "COLUMN" }); break; }
        // railings
        for (const q of walls.filter((k) => k.kind === "rail" && k.d0 < IN(6) && k.u1 - k.u0 > IN(12))) for (const g of gaps.filter((k) => k.r.type !== "parking")) {
            let l = [[Math.max(q.u0, g.a), Math.min(q.u1, g.b)]].filter(([a, b]) => b > a);
            for (const c of columnsOf(md).map(F.q).filter((k) => k.d0 < IN(12))) l = less(l, c.u0, c.u1);
            for (const [a, b] of l) {
                R(a, z0, b, z0 + KERB, { ...w, w: L.thin, c: C.ink, fill: K.band });
                const m = Math.max(1, Math.round((b - a) / IN(4)));
                for (let k = 0; k <= m; k++) { const x = a + ((b - a) * k) / m; v.line(x, z0 + KERB, x, z0 + RAIL, { w: k % 9 ? L.thin : L.edge, c: K.rail, layer: "DETAIL" }); }
                v.line(a, z0 + RAIL - IN(4), b, z0 + RAIL - IN(4), { w: L.thin, c: K.rail, layer: "DETAIL" }); R(a, z0 + RAIL - IN(1.5), b, z0 + RAIL, { fill: K.rail, layer: "DETAIL" });
            }
        }
        const own = ops.filter((p) => p.d0 < IN(10) && !gaps.some((g) => p.u0 >= g.a - 1 && p.u1 <= g.b + 1));
        face0.push(own);
        // a grooved panel joins windows that stand one above the other
        if (i) for (const p of own.filter((k) => md.openings[k.mark].sill)) { const q = face0[i - 1].find((k) => Math.abs(k.u0 - p.u0) < IN(2) && Math.abs(k.u1 - p.u1) < IN(2) && md.openings[k.mark].sill); if (!q || md.openings[p.mark].w < IN(30)) continue; const o = md.openings[q.mark], a = z0 - LV.storey + o.sill + o.h, b = z0 + md.openings[p.mark].sill; p.panel = [a, b]; R(p.u0, a, p.u1, b, { ...w, w: L.thin, c: C.ink, fill: K.panel }); for (let z = a + IN(5); z < b - IN(1); z += IN(5)) v.line(p.u0, z, p.u1, z, { w: L.hair, c: K.groove, ...w }); }
        for (const p of own) {
            const o = md.openings[p.mark], head = z0 + o.sill + o.h, sh = o.sill > 0 && o.w >= IN(30);
            if (sh) v.poly([[p.u0 - IN(6), head + IN(1)], [p.u1 + IN(6), head + IN(1)], [p.u1 + IN(15), head - IN(16)], [p.u0 + IN(3), head - IN(16)]], { c: null, fill: K.shade, ...w });
            opening(v, md, p, z0, false, sh);
            if (sh) { R(p.u0 - IN(6), head + IN(1), p.u1 + IN(6), head + IN(4.5), { ...w, w: L.mid, c: C.ink, fill: K.band }); }
            if (o.sill) R(p.u0 - IN(2), z0 + o.sill - IN(2), p.u1 + IN(2), z0 + o.sill, { ...w, w: L.thin, c: C.ink, fill: K.band });
        }
        R(0, z1 - IN(9), S, z1 - IN(5), { ...w, fill: K.shade });
        R(-IN(1.5), z1 - IN(5), S + IN(1.5), z1, { ...w, w: L.mid, c: C.ink, fill: K.band });
    }
    R(0, top, S, top + LV.parapet - IN(3), { ...w, w: L.edge, c: C.ink, fill: K.wall });
    R(0, top + LV.parapet - IN(6), S, top + LV.parapet - IN(3), { ...w, fill: K.shade });
    if (flush) cabin();
    R(-IN(2), top + LV.parapet - IN(3), S + IN(2), top + LV.parapet, { ...w, w: L.edge, c: C.ink, fill: K.band });
    if (flush) R(room.u0 + IN(1), top - 0, room.u1 - IN(1), top + LV.parapet + IN(3), { fill: K.wall });
    for (const x of [0, S]) v.line(x, 0, x, top + LV.parapet - IN(3), { w: L.cut, ...w });
}
function opening(v, md, p, z0, back, shaded) {
    const m = md.openings[p.mark], a = z0 + m.sill, b = a + m.h, o = { layer: "OPENING" }, dark = back ? K.glassDark : K.glass, G = (x0, y0, x1, y1, q) => v.rect(x0, y0, x1, y1, { w: L.hair, ...o, ...q });
    const pane = (x0, y0, x1, y1) => { G(x0, y0, x1, y1, { w: L.thin, fill: dark, c: C.ink }); const W = x1 - x0, H = y1 - y0, g = Math.min(W, H) * 0.55; if (g > IN(6)) for (const k of [0.12, 0.26]) v.line(x0 + W * k, y0 + H * 0.12, x0 + W * k + g * 0.45, y0 + H * 0.12 + g, { w: L.hair, c: "#FFFFFF", ...o }); };
    if (!m.sill) {
        if (p.swing === "open") { G(p.u0, a, p.u1, b, { fill: K.dark, w: L.mid }); return; }
        if (p.swing === "slide" || /glazed|sliding/i.test(m.name)) { G(p.u0, a, p.u1, b, { fill: K.frame, w: L.mid }); const n = 2, f = IN(2.5), w = (p.u1 - p.u0) / n; for (let k = 0; k < n; k++) pane(p.u0 + k * w + f, a + f, p.u0 + (k + 1) * w - f / 2, b - f); return; }
        G(p.u0, a, p.u1, b, { fill: K.woodDark, w: L.mid }); const f = IN(3); G(p.u0 + f, a, p.u1 - f, b - f, { fill: K.wood, w: L.thin });
        const x0 = p.u0 + f + IN(4), x1 = p.u1 - f - IN(4), H = b - f - a; if (x1 - x0 > IN(8)) for (const [q, r] of [[0.07, 0.42], [0.5, 0.94]]) G(x0, a + H * q, x1, a + H * r, { c: K.woodDark });
        v.circle(x1 + IN(2), a + H * 0.46, IN(1.2), { fill: C.ink, c: null, ...o }); return;
    }
    G(p.u0, a, p.u1, b, { fill: K.frame, w: L.mid });
    const f = IN(2), n = Math.max(1, Math.round((p.u1 - p.u0) / IN(26))), w = (p.u1 - p.u0 - f) / n;
    if (m.h <= IN(30)) { G(p.u0 + f, a + f, p.u1 - f, b - f, { fill: dark, w: L.thin }); for (let z = a + IN(5); z < b - f; z += IN(4)) v.line(p.u0 + f, z, p.u1 - f, z, { w: L.thin, c: "#5D7280", ...o }); return; }
    for (let k = 0; k < n; k++) pane(p.u0 + f + k * w, a + f, p.u0 + (k + 1) * w, b - f);
    if (shaded) v.rect(p.u0 + f, b - f - IN(9), p.u1 - f, b - f, { c: null, fill: K.glassDark, ...o });
    for (let z = a + IN(8); z < b - IN(6); z += IN(6)) v.line(p.u0 + f, z, p.u1 - f, z, { w: L.hair, c: "#6F8492", ...o });
}
module.exports = { face, faceOf, bestSide, parkOf, RAIL, KERB, K };
