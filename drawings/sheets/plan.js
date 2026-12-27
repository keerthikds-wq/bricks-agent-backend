/** One floor drawn: walls, openings, stair, lift, furniture, labels and dimensions. All in building units. */
const U = require("../model/units");
const { box, hits, grow, outline, cut, area, inside } = require("../model/geom");
const { C, L } = require("../drawing/sheet");
const { columnsOf } = require("../analysis/structure");
const { len } = require("./frame");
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

const COUNTER = 24;
function furniture(v, md, f, rooms, cols, more = []) {
    const f0 = { w: L.hair, c: C.furniture, layer: "FURNITURE" }, keep = [...cols.map((c) => grow(c, IN(1))), ...f.doors.map((d) => { const s = swingOf(d); return s ? s.b : null; }).filter(Boolean), ...f.doors.map((d) => grow(d, IN(d.swing === "open" ? 18 : 14))), ...more];
    const put = (room, w, d, sides, o = {}) => {
        // against a wall: w along it, d out from it
        for (const side of sides) {
            const along = side === "b" || side === "t", LL = along ? room.x1 - room.x0 : room.y1 - room.y0, DD = along ? room.y1 - room.y0 : room.x1 - room.x0;
            if (LL < w || DD < d + IN(o.walk ?? 18)) continue;
            const mids = o.corner ? [0, LL - w] : [(LL - w) / 2, 0, LL - w, (LL - w) / 4, (3 * (LL - w)) / 4];
            for (const at of mids) {
                const a = Math.round(at), b = side === "b" ? box(room.x0 + a, room.y0, room.x0 + a + w, room.y0 + d) : side === "t" ? box(room.x0 + a, room.y1 - d, room.x0 + a + w, room.y1) : side === "l" ? box(room.x0, room.y0 + a, room.x0 + d, room.y0 + a + w) : box(room.x1 - d, room.y0 + a, room.x1, room.y0 + a + w);
                if (keep.some((k) => hits(k, b))) continue;
                keep.push(o.pad ? grow(b, IN(o.pad)) : b);
                return { ...b, side };
            }
        }
        return null;
    };
    const solid = (b) => v.solid(b);
    for (const r of rooms) {
        const t = r.type, w = r.x1 - r.x0, d = r.y1 - r.y0;
        if (/bedroom/.test(t)) {
            const b = put(r, IN(w * d > IN(120) * IN(120) ? 66 : 48), IN(78), ["l", "r", "t", "b"]);
            if (b) {
                v.box(b, f0); solid(b);
                const hz = b.side === "l" || b.side === "r", e = IN(16), [p0, p1] = hz ? [b.side === "l" ? b.x0 : b.x1 - e, b.side === "l" ? b.x0 + e : b.x1] : [b.side === "b" ? b.y0 : b.y1 - e, b.side === "b" ? b.y0 + e : b.y1];
                const m = hz ? (b.y0 + b.y1) / 2 : (b.x0 + b.x1) / 2;
                for (const [a, c] of [[hz ? b.y0 : b.x0, m], [m, hz ? b.y1 : b.x1]]) v.box(hz ? box(p0 + IN(2), a + IN(2), p1, c - IN(2)) : box(a + IN(2), p0 + IN(2), c - IN(2), p1), f0);
            }
            const k = put(r, IN(60), IN(22), ["t", "b", "r", "l"], { corner: true, walk: 24 });
            if (k) { v.box(k, f0); v.line(k.x0, k.y0, k.x1, k.y1, f0); solid(k); }
        } else if (t === "living" || t === "lounge") {
            const b = put(r, IN(78), IN(32), ["l", "r", "t", "b"], { pad: 2 });
            if (b) { v.box(b, f0); v.box(grow(b, -IN(6)), f0); solid(b); }
        } else if (t === "dining") {
            const c = { x: (r.x0 + r.x1) / 2, y: (r.y0 + r.y1) / 2 }, hz = w >= d, b = hz ? box(c.x - IN(27), c.y - IN(18), c.x + IN(27), c.y + IN(18)) : box(c.x - IN(18), c.y - IN(27), c.x + IN(18), c.y + IN(27));
            if (inside(grow(b, IN(20)), r) && !keep.some((k) => hits(k, grow(b, IN(16))))) {
                v.box(b, f0); solid(grow(b, IN(14)));
                for (const s of [-1, 1]) for (const q of [-13, 13]) v.box(hz ? box(c.x + IN(q - 8), c.y + s * IN(18), c.x + IN(q + 8), c.y + s * IN(32)) : box(c.x + s * IN(18), c.y + IN(q - 8), c.x + s * IN(32), c.y + IN(q + 8)), f0);
            }
        } else if (t === "kitchen") {
            for (const side of w >= d ? ["t", "b", "r"] : ["l", "r", "t"]) {
                const LL = side === "t" || side === "b" ? w : d, b = put(r, Math.round(LL * 0.9), IN(COUNTER), [side], { corner: true, walk: 30 }) || put(r, Math.round(LL * 0.6), IN(COUNTER), [side], { corner: true, walk: 30 });
                if (!b) continue;
                v.box(b, f0); solid(b);
                const [cx, cy] = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2];
                v.box(box(cx - IN(9), cy - IN(8), cx + IN(9), cy + IN(8)), f0);
                break;
            }
        } else if (t === "bathroom" || t === "toilet") {
            const b = put(r, IN(15), IN(27), ["t", "b", "r", "l"], { corner: true, walk: 12 });
            if (b) { const hz = b.side === "l" || b.side === "r"; v.box(hz ? box(b.side === "l" ? b.x0 : b.x1 - IN(8), b.y0, b.side === "l" ? b.x0 + IN(8) : b.x1, b.y1) : box(b.x0, b.side === "b" ? b.y0 : b.y1 - IN(8), b.x1, b.side === "b" ? b.y0 + IN(8) : b.y1), f0); const c = b.side === "l" ? [b.x0 + IN(17), (b.y0 + b.y1) / 2] : b.side === "r" ? [b.x1 - IN(17), (b.y0 + b.y1) / 2] : b.side === "b" ? [(b.x0 + b.x1) / 2, b.y0 + IN(17)] : [(b.x0 + b.x1) / 2, b.y1 - IN(17)]; v.circle(c[0], c[1], IN(7.5), f0); solid(b); }
            const k = put(r, IN(18), IN(15), ["r", "l", "t", "b"], { walk: 12 });
            if (k) { v.box(k, f0); v.circle((k.x0 + k.x1) / 2, (k.y0 + k.y1) / 2, IN(5), f0); solid(k); }
        } else if (t === "parking") {
            const along = d >= IN(180) ? "y" : "x", [cw, cl] = [IN(70), IN(168)], n = Math.min(2, Math.floor((along === "y" ? w : d) / IN(100)));
            for (let i = 0; i < n; i++) {
                const c = ((along === "y" ? w : d) * (i + 0.5)) / n, m = along === "y" ? box(r.x0 + c - cw / 2, (r.y0 + r.y1 - cl) / 2, r.x0 + c + cw / 2, (r.y0 + r.y1 + cl) / 2) : box((r.x0 + r.x1 - cl) / 2, r.y0 + c - cw / 2, (r.x0 + r.x1 + cl) / 2, r.y0 + c + cw / 2);
                if (!inside(m, r) || cols.some((q) => hits(q, m))) continue;
                v.box(m, { ...f0, dash: [2, 1] });
                const g = grow(m, -IN(8)); v.box(along === "y" ? box(g.x0, g.y0 + IN(36), g.x1, g.y1 - IN(24)) : box(g.x0 + IN(36), g.y0, g.x1 - IN(24), g.y1), f0);
            }
        }
    }
}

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
    const rooms = f.rooms.map((r) => clearOf(r, f.walls));
    if (o.marks !== false) for (const p of opens) {
        const h = p.along === "x", m = [(p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2], win = f.windows.includes(p), t = p.mark, wide = t.length * 1.6 + 1.6, off = (h ? p.y1 - p.y0 : p.x1 - p.x0) / 2 * v.k + 2.6;
        const out = h ? (m[1] < md.building.depth / 2 ? -1 : 1) : m[0] < md.building.width / 2 ? -1 : 1, X = v.X(m[0]), Y = v.Y(m[1]);
        const sw = swingOf(p), inn = sw ? (sw.pos ? -1 : 1) : out;
        const cand = [];
        for (const s of [win ? out : inn, win ? -out : -inn]) for (const k of [0, 3, -3, 6, -6]) cand.push(h ? [X + k, Y + s * off] : [X + s * (off + wide / 2 - 1.4), Y + k]);
        const c = cand.find(([x, y]) => v.s.clear({ x0: x - wide / 2, y0: y - 1.8, x1: x + wide / 2, y1: y + 1.8 }, 0.1)) || cand.find(([x, y]) => v.s.clear({ x0: x - wide / 2, y0: y - 1.5, x1: x + wide / 2, y1: y + 1.5 }, 0, false)) || cand[0];
        v.s.rect(c[0] - wide / 2, c[1] - 1.8, c[0] + wide / 2, c[1] + 1.8, v.o({ w: L.hair, c: win ? C.blue : C.gold, fill: "#FFFFFF", layer: "TEXT" }));
        v.s.solid(c[0] - wide / 2, c[1] - 1.8, c[0] + wide / 2, c[1] + 1.8);
        v.s.text(c[0], c[1] - 1, t, v.o({ h: 2, font: "B", al: "c", c: win ? C.blue : C.gold, tag: ["opening", t] }));
    }
    const named = rooms.filter((r) => r.type !== "stairs" && r.type !== "lift" && !/^(lift|duct)/i.test(r.name)), tight = (r) => area(r) < U.feet(8) * U.feet(6), done = [];
    const name = (r) => {
        const small = Math.min(r.x1 - r.x0, r.y1 - r.y0) < IN(50), from = v.s.texts.length;
        v.label(clearOf(r, md.floors[i].walls), [{ s: r.name, h: small ? 2 : 2.5, font: "B" }, { s: `${fmt(r.x1 - r.x0)} x ${fmt(r.y1 - r.y0)}`, h: 2 }], { out: { x: v.X(md.building.width) + 21, y: v.Y((r.y0 + r.y1) / 2) } });
        for (const q of v.s.texts.slice(from)) done.push(box((q.x0 - v.ox) / v.k, (q.y0 - v.oy) / v.k, (q.x1 - v.ox) / v.k, (q.y1 - v.oy) / v.k));
    };
    // in a small room the name comes first and the fittings go round it
    named.filter(tight).forEach(name);
    if (o.furniture !== false) furniture(v, md, f, rooms, cols, done);
    named.filter((r) => !tight(r)).forEach(name);
    return { rooms, cols };
}
/** Chains along the four outside faces: openings, grid lines, overall. */
function outsideDims(v, md, i) {
    const f = md.floors[i], W = md.building.width, D = md.building.depth, all = [...f.doors, ...f.windows], T = IN(10);
    const face = (o, lo) => all.filter((p) => (o === "h" ? p.along === "x" && (lo ? p.y0 < T : p.y1 > D - T) : p.along === "y" && (lo ? p.x0 < T : p.x1 > W - T))).flatMap((p) => (o === "h" ? [p.x0, p.x1] : [p.y0, p.y1]));
    for (const [o, at, size, lo, sg] of [["h", 0, W, true, -1], ["h", D, W, false, 1], ["v", 0, D, true, -1], ["v", W, D, false, 1]]) {
        const pts = face(o, lo), g = (o === "h" ? md.grid.x : md.grid.y).map((q) => q.at);
        let off = 7;
        if (pts.length) { v.dims(o, at, [0, size, ...pts], sg * off); off += 6.5; }
        if ((o === "h" && !lo) || (o === "v" && lo)) { v.dims(o, at, g, sg * off); off += 6; }
        v.dims(o, at, [0, size], sg * off);
    }
}
module.exports = { drawFloor, outsideDims, clearOf, swingOf, stairMap, drawStair };
