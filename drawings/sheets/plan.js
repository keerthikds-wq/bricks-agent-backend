/** One floor drawn: walls, openings, stair, lift, furniture, labels and dimensions. All in building units. */
const U = require("../model/units");
const { box, hits, grow, outline, cut, area, inside } = require("../model/geom");
const { C, L } = require("../drawing/sheet");
const { columnsOf } = require("../analysis/structure");
const { len } = require("./frame");
const Fit = require("./fittings");
const { parkOf } = require("./faces");
const IN = (v) => U.inch(v);

/** A room between its wall faces. */
function clearOf(room, walls) {
    const r = { ...room };
    for (const w of walls) {
        if (!hits(w, room)) continue;
        const h = w.x1 - w.x0 >= w.y1 - w.y0, o = cut(w, room), along = h ? (o.x1 - o.x0) / (room.x1 - room.x0) : (o.y1 - o.y0) / (room.y1 - room.y0);
        if (along < 0.3) continue;
        if (h) { if (w.y0 <= room.y0 + IN(1)) r.y0 = Math.max(r.y0, w.y1); else if (w.y1 >= room.y1 - IN(1)) r.y1 = Math.min(r.y1, w.y0); }
        else if (w.x0 <= room.x0 + IN(1)) r.x0 = Math.max(r.x0, w.x1); else if (w.x1 >= room.x1 - IN(1)) r.x1 = Math.min(r.x1, w.x0);
    }
    return { x0: r.x0, y0: r.y0, x1: r.x1, y1: r.y1, name: room.name, type: room.type };
}
/** The quarter of floor a door sweeps, as a box, and its hinge. */
function swingOf(d) {
    const x = d.along === "x", w = x ? d.x1 - d.x0 : d.y1 - d.y0, pos = d.swing === "+";
    if (d.swing !== "+" && d.swing !== "-") return null;
    const hx = x ? (d.hinge ? d.x1 : d.x0) : pos ? d.x1 : d.x0, hy = x ? (pos ? d.y1 : d.y0) : d.hinge ? d.y1 : d.y0;
    const b = x ? box(d.x0, hy, d.x1, hy + (pos ? w : -w)) : box(hx, d.y0, hx + (pos ? w : -w), d.y1);
    return { b, hx, hy, w, x, pos };
}
/** The stair's own frame → the building's. u across the flights, v along them. */
function stairMap(s) {
    const A = s.along === "y" ? s.x1 - s.x0 : s.y1 - s.y0, Lr = s.along === "y" ? s.y1 - s.y0 : s.x1 - s.x0;
    const P = (u, v) => { const uu = s.flipU ? A - u : u, vv = s.flipV ? Lr - v : v; return s.along === "y" ? [s.x0 + uu, s.y0 + vv] : [s.x0 + vv, s.y0 + uu]; };
    const land = Lr - s.landing;
    return { A, Lr, P, land, start: land - (s.risers[0] - 1) * s.tread, arrive: land - (s.risers[1] - 1) * s.tread, R: (u0, v0, u1, v1) => box(...P(u0, v0), ...P(u1, v1)) };
}
/** Which floors the stair opens through: up from the ground, down from the terrace. */
function drawStair(v, md, which) {
    const s = md.stair;
    if (!s) return;
    const t = stairMap(s), th = { w: L.thin, layer: "STAIR" }, w = s.flight, up = which === "ground", top = which === "top";
    const [f1, f2] = [[0, w], [t.A - w, t.A]];
    const tread = (f, i) => { const [a, b] = [t.P(f[0], t.land - i * s.tread), t.P(f[1], t.land - i * s.tread)]; v.line(a[0], a[1], b[0], b[1], th); };
    for (let i = 0; i <= s.risers[0] - 1; i++) if (!up || i >= 0) tread(f1, i);
    if (!up || true) for (let i = 0; i <= s.risers[1] - 1; i++) tread(f2, i);
    const ln = (u0, v0, u1, v1, o = {}) => { const a = t.P(u0, v0), b = t.P(u1, v1); v.line(a[0], a[1], b[0], b[1], { ...th, ...o }); };
    ln(f1[1], t.start, f1[1], t.land); ln(f2[0], t.arrive, f2[0], t.land);
    // the way up, from its first step round to its last
    const c1 = w / 2, c2 = t.A - w / 2, lm = t.land + s.landing / 2, arrow = { w: L.mid, c: C.blue, layer: "STAIR" };
    ln(c1, t.start - IN(4), c1, lm, arrow); ln(c1, lm, c2, lm, arrow); ln(c2, lm, c2, t.arrive + IN(4), arrow);
    const e = t.P(c2, t.arrive - IN(2)), a = t.P(c2 - IN(4), t.arrive + IN(9)), b = t.P(c2 + IN(4), t.arrive + IN(9));
    v.poly([e, a, b], { fill: C.blue, c: null, layer: "STAIR" });
    v.s.solid(v.X(s.x0), v.Y(s.y0), v.X(s.x1), v.Y(s.y1));
    const p = t.P(c1, t.start - IN(4)), q = t.P(0, 0);
    v.circle(p[0], p[1], IN(1.5), { fill: C.blue, c: null, layer: "STAIR" });
    const lab = top ? t.P(c2, t.arrive + IN(16)) : t.P(c1, t.start + IN(12));
    v.text(lab[0], lab[1], top ? "DN" : "UP", { h: 2, font: "B", al: "c", c: C.blue, bg: true });
    return q;
}

/** A box on the paper, in building units. */
const units = (v, q) => box((q.x0 - v.ox) / v.k + v.x0, (q.y0 - v.oy) / v.k + v.y0, (q.x1 - v.ox) / v.k + v.x0, (q.y1 - v.oy) / v.k + v.y0);
/** The floor a piece takes up, with its chairs. */
const bodyOf = (p) => (p.kind === "dining" ? (p.side === "b" ? { ...p.b, y0: p.b.y0 - IN(13), y1: p.b.y1 + IN(13) } : { ...p.b, x0: p.b.x0 - IN(13), x1: p.b.x1 + IN(13) }) : p.b);

/** Draws floor i. o: { marks, furniture, labels, dims }. */
function drawFloor(v, md, i, o = {}) {
    const f = md.floors[i], cols = columnsOf(md), fmt = len(md), solid = f.walls.filter((w) => w.kind !== "rail"), opens = [...f.doors, ...f.windows];
    const loops = outline(solid, opens);
    v.poly(loops, { w: L.cut, fill: C.wall, layer: "WALL" });
    for (const w of f.walls.filter((q) => q.kind === "rail")) v.box(w, { w: L.thin, layer: "WALL" });
    for (const w of f.walls) v.solid(w);
    for (const c of cols) { v.box(c, { fill: C.ink, w: L.mid, layer: "COLUMN", tag: ["column", c.id] }); v.solid(c); }
    const op = { w: L.thin, layer: "OPENING" };
    for (const w of f.windows) {
        v.box(w, op);
        const x = w.along === "x", m = x ? (w.y0 + w.y1) / 2 : (w.x0 + w.x1) / 2;
        for (const e of [-IN(1), IN(1)]) if (x) v.line(w.x0, m + e, w.x1, m + e, { ...op, c: C.blue }); else v.line(m + e, w.y0, m + e, w.y1, { ...op, c: C.blue });
    }
    for (const d of f.doors) {
        const s = swingOf(d), x = d.along === "x";
        if (s) {
            const leaf = x ? box(s.hx, s.hy, s.hx + (d.hinge ? -IN(1.5) : IN(1.5)), s.hy + (s.pos ? s.w : -s.w)) : box(s.hx, s.hy, s.hx + (s.pos ? s.w : -s.w), s.hy + (d.hinge ? -IN(1.5) : IN(1.5)));
            v.box(leaf, { ...op, w: L.mid });
            const from = x ? (d.hinge ? 180 : 0) : d.hinge ? 270 : 90, to = x ? (s.pos ? 90 : 270) : s.pos ? 0 : 180;
            let sw = ((to - from + 540) % 360) - 180;
            v.arc(s.hx, s.hy, s.w, sw < 0 ? to : from, Math.abs(sw), { ...op, w: L.hair });
            v.s.solid(v.X(s.b.x0), v.Y(s.b.y0), v.X(s.b.x1), v.Y(s.b.y1));
        } else if (d.swing === "slide") { const m = x ? (d.y0 + d.y1) / 2 : (d.x0 + d.x1) / 2, h = x ? (d.x0 + d.x1) / 2 : (d.y0 + d.y1) / 2; if (x) { v.line(d.x0, m, h + IN(2), m, op); v.line(h - IN(2), m + IN(2), d.x1, m + IN(2), op); } else { v.line(m, d.y0, m, h + IN(2), op); v.line(m + IN(2), h - IN(2), m + IN(2), d.y1, op); } }
        else { const dash = { ...op, dash: [1.5, 1] }; if (x) { v.line(d.x0, d.y0, d.x1, d.y0, dash); v.line(d.x0, d.y1, d.x1, d.y1, dash); } else { v.line(d.x0, d.y0, d.x0, d.y1, dash); v.line(d.x1, d.y0, d.x1, d.y1, dash); } }
    }
    if (md.lift) { v.box(md.lift, { w: L.mid }); v.line(md.lift.x0, md.lift.y0, md.lift.x1, md.lift.y1, { w: L.hair }); v.line(md.lift.x0, md.lift.y1, md.lift.x1, md.lift.y0, { w: L.hair }); const c = grow(md.lift, -IN(14)); v.box(c, { fill: "#FFFFFF", c: null }); v.label(c, [{ s: "Lift", h: 2.2, font: "B" }]); v.solid(md.lift); }
    drawStair(v, md, i === 0 ? "ground" : i === md.floors.length - 1 && !(md.stair && md.stair.toTerrace) ? "top" : "mid");
    const rooms = f.rooms.map((r) => clearOf(r, f.walls)), tags = [];
    if (o.marks !== false) for (const p of opens) {
        const h = p.along === "x", m = [(p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2], win = f.windows.includes(p), t = p.mark, wide = t.length * 1.6 + 1.6, off = (h ? p.y1 - p.y0 : p.x1 - p.x0) / 2 * v.k + 2.6;
        const out = h ? (m[1] < md.building.depth / 2 ? -1 : 1) : m[0] < md.building.width / 2 ? -1 : 1, X = v.X(m[0]), Y = v.Y(m[1]);
        const sw = swingOf(p), inn = sw ? (sw.pos ? -1 : 1) : out;
        const cand = [];
        for (const s of [win ? out : inn, win ? -out : -inn]) for (const k of [0, 3, -3, 6, -6, 9, -9]) cand.push(h ? [X + k, Y + s * off] : [X + s * (off + wide / 2 - 1.4), Y + k]);
        const roomy = (p) => cand.find(([x, y]) => v.s.clear({ x0: x - wide / 2, y0: y - 1.8, x1: x + wide / 2, y1: y + 1.8 }, p)), c = roomy(1.2) || roomy(0.5) || roomy(0.1) || cand.find(([x, y]) => v.s.clear({ x0: x - wide / 2, y0: y - 1.5, x1: x + wide / 2, y1: y + 1.5 }, 0, false)) || cand[0];
        v.s.rect(c[0] - wide / 2, c[1] - 1.8, c[0] + wide / 2, c[1] + 1.8, v.o({ w: L.hair, c: win ? C.blue : C.gold, fill: "#FFFFFF", layer: "TEXT" }));
        v.s.solid(c[0] - wide / 2, c[1] - 1.8, c[0] + wide / 2, c[1] + 1.8);
        tags.push(units(v, { x0: c[0] - wide / 2 - 0.4, y0: c[1] - 2.2, x1: c[0] + wide / 2 + 0.4, y1: c[1] + 2.2 }));
        v.s.text(c[0], c[1] - 1, t, v.o({ h: 2, font: "B", al: "c", c: win ? C.blue : C.gold, tag: ["opening", t] }));
    }
    const named = rooms.filter((r) => r.type !== "stairs" && r.type !== "lift" && !/^(lift|duct)/i.test(r.name)), tight = (r) => area(r) < U.feet(8) * U.feet(6), done = [];
    // the way in from the parking climbs to the floor of the house
    const park = parkOf(md), stairs = i === 0 && park < md.levels.plinth ? stepsIn(md, f, rooms, cols) : [], rises = Math.max(2, Math.round((md.levels.plinth - park) / IN(6.5)));
    for (const q of stairs) { const e = box(q.x0, q.y0, q.x1, q.y1); for (let k = 0; k < rises - 1; k++) { const g = q.at(k); v.box(g, { w: L.thin, fill: "#F1F2F4", layer: "STAIR" }); } const t = q.at(0, rises - 1); v.solid(t); v.label(t, [{ s: "UP", h: 2, font: "B", c: C.blue }], { dry: true }) ? v.label(t, [{ s: "UP", h: 2, font: "B", c: C.blue }]) : null; tags.push(t); void e; }
    const main = named.filter((r) => !/parking|balcony|sitout/.test(r.type)).sort((a, b) => area(b) - area(a))[0], level = (r) => { const z = r.type === "parking" ? park : r === main ? md.levels.plinth : null; return i === 0 && z !== null ? [{ s: `floor +${fmt(z)}`, h: 2, c: C.blue }] : r === main ? [{ s: `floor +${fmt(md.levels.plinth + i * md.levels.storey)}${(o.same || []).map((j) => `, +${fmt(md.levels.plinth + j * md.levels.storey)}`).join("")}`, h: 2, c: C.blue }] : []; };
    const words = (r) => [{ s: r.name, h: Math.min(r.x1 - r.x0, r.y1 - r.y0) < IN(50) ? 2 : 2.5, font: "B" }, { s: `${fmt(r.x1 - r.x0)} x ${fmt(r.y1 - r.y0)}`, h: 2 }];
    const name = (r) => {
        const from = v.s.texts.length;
        const all = [...words(r), ...level(r)];
        v.label(r, v.label(r, all, { dry: true }) ? all : words(r), { out: { x: v.X(md.building.width) + 21, y: v.Y((r.y0 + r.y1) / 2) }, text: { bg: true } });
        for (const q of v.s.texts.slice(from)) done.push(units(v, q));
    };
    // in a small room the name comes first and the fittings go round it; in a larger one the
    // fittings come first, and the lesser of them give way if the name would not fit
    named.filter(tight).forEach(name);
    let pieces = o.furniture === false ? [] : Fit.layout(rooms, cols, f.doors, swingOf, [...done, ...tags]);
    for (const r of named.filter((q) => !tight(q))) {
        const own = pieces.filter((p) => p.room === r), fits = (l) => { const n = v.s.solids.length; for (const p of l) v.solid(bodyOf(p)); const ok = v.label(r, words(r), { dry: true }); v.s.solids.length = n; return ok; };
        let left = own;
        while (!fits(left) && left.some((p) => p.extra)) { const last = Math.max(...left.map((p) => p.extra || 0)); left = left.filter((p) => p.extra !== last); }
        pieces = pieces.filter((p) => p.room !== r || left.includes(p));
    }
    for (const p of pieces) { Fit.draw(v, p); v.solid(bodyOf(p)); }
    named.filter((r) => !tight(r)).forEach(name);
    return { rooms, cols, pieces };
}
/** Where the house opens to the parking with no wall between: the steps stand on the parking side. */
function stepsIn(md, f, rooms, cols) {
    const out = [], T = IN(10), solid = [...f.walls.filter((w) => w.kind !== "rail"), ...cols];
    for (const p of rooms.filter((r) => r.type === "parking")) for (const h of rooms.filter((r) => !/parking|balcony|sitout|lift|duct/.test(r.type))) for (const [ax, face, dir] of [["x", "y1", -1], ["x", "y0", 1], ["y", "x1", -1], ["y", "x0", 1]]) {
        const opp = face === "y1" ? "y0" : face === "y0" ? "y1" : face === "x1" ? "x0" : "x1";
        if (Math.abs(p[face] - h[opp]) > IN(11)) continue;
        const m = (p[face] + h[opp]) / 2, [a, b] = ax === "x" ? [Math.max(p.x0, h.x0), Math.min(p.x1, h.x1)] : [Math.max(p.y0, h.y0), Math.min(p.y1, h.y1)];
        let l = b - a > IN(28) ? [[a, b]] : [];
        for (const w of solid) { const [c, d, e, g] = ax === "x" ? [w.x0, w.x1, w.y0, w.y1] : [w.y0, w.y1, w.x0, w.x1]; if (e - IN(1) <= m && g + IN(1) >= m) l = l.flatMap(([x, y]) => (d <= x || c >= y ? [[x, y]] : [[x, c], [d, y]].filter(([s, t]) => t - s > IN(28)))); }
        for (const [x, y] of l) { const at = (k, n = 1) => { const u = p[face] + dir * k * T, t = u + dir * n * T; return ax === "x" ? box(x, Math.min(u, t), y, Math.max(u, t)) : box(Math.min(u, t), x, Math.max(u, t), y); }; out.push({ ...at(0), at }); }
    }
    return out;
}
/** Chains along the four outside faces: openings, grid lines, overall. */
function outsideDims(v, md, i) {
    const f = md.floors[i], W = md.building.width, D = md.building.depth, all = [...f.doors, ...f.windows], T = IN(10);
    const face = (o, lo) => all.filter((p) => (o === "h" ? p.along === "x" && (lo ? p.y0 < T : p.y1 > D - T) : p.along === "y" && (lo ? p.x0 < T : p.x1 > W - T))).flatMap((p) => (o === "h" ? [p.x0, p.x1] : [p.y0, p.y1]));
    for (const [o, at, size, lo, sg] of [["h", 0, W, true, -1], ["h", D, W, false, 1], ["v", 0, D, true, -1], ["v", W, D, false, 1]]) {
        const pts = face(o, lo), g = (o === "h" ? md.grid.x : md.grid.y).map((q) => q.at);
        // a mark of three letters on a side wall reaches further out than the first chain
        const long = o === "v" && f.windows.some((p) => p.along === "y" && p.mark.length > 2 && (lo ? p.x0 < T : p.x1 > W - T));
        let off = !long ? 7 : lo ? 8.4 : 12;
        if (pts.length) { v.dims(o, at, [0, size, ...pts], sg * off); off += 6.5; }
        if ((o === "h" && !lo) || (o === "v" && lo)) { v.dims(o, at, g, sg * off); off += 6; }
        v.dims(o, at, [0, size], sg * off);
    }
}
module.exports = { drawFloor, outsideDims, clearOf, swingOf, stairMap, drawStair };
