/**
 * One floor seen from the front right corner and above, its walls cut at 4 feet: the same walls,
 * openings, stair and fittings as the plan, drawn with lines like every other sheet.
 *
 * Only two kinds of upright face can be seen (those towards the road and those to the right), so
 * each is drawn from back to front, and the cut tops go over them all.
 */
const U = require("../model/units");
const { box, outline, hits, grow } = require("../model/geom");
const { C, L } = require("../drawing/sheet");
const { columnsOf } = require("../analysis/structure");
const { parkOf, RAIL, KERB } = require("./faces");
const IN = (v) => U.inch(v);
const TURN = (33 * Math.PI) / 180, UP = 0.62, RISE = 0.78, CUT = 48;

const shade = (hex, k) => `#${[1, 3, 5].map((i) => Math.round(Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, "0")).join("")}`;
const FLOOR = { parking: "#E3E5E7", bathroom: "#DCE8EF", toilet: "#DCE8EF", utility: "#DCE8EF", kitchen: "#EFEDE8", balcony: "#E6E1D6", sitout: "#E6E1D6" };
const R0 = (x, y) => x * Math.cos(TURN) + y * Math.sin(TURN), S0 = (x, y) => -x * Math.sin(TURN) + y * Math.cos(TURN);

/** Paper size of a floor w × d at 1 mm per unit. */
function extent(w, d) { return { w: R0(w, d), h: (S0(0, d) - S0(w, 0)) * UP + IN(CUT) * RISE + IN(8) * RISE, low: S0(w, 0) * UP - IN(8) * RISE }; }

/** Draws upright faces and boxes from back to front. Each: { g: its box on the plan, z, go }. */
function paint(items) {
    // back to front: two things that overlap across the view are told apart by which is nearer there
    const span = (g) => [Math.min(R0(g.x0, g.y0), R0(g.x0, g.y1), R0(g.x1, g.y0)), Math.max(R0(g.x1, g.y1), R0(g.x0, g.y1), R0(g.x1, g.y0))];
    const near = (g, r) => { // the nearest depth of the box g on the sight line at r
        let best = Infinity;
        const c = Math.cos(TURN), sn = Math.sin(TURN);
        for (const x of [g.x0, g.x1]) { const y = (r - x * c) / sn; if (y >= g.y0 - 1e-6 && y <= g.y1 + 1e-6) best = Math.min(best, S0(x, y)); }
        for (const y of [g.y0, g.y1]) { const x = (r - y * sn) / c; if (x >= g.x0 - 1e-6 && x <= g.x1 + 1e-6) best = Math.min(best, S0(x, y)); }
        return best;
    };
    for (const q of items) q.s = span(q.g);
    const N = items.length, after = items.map(() => []), wait = new Array(N).fill(0);
    for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) {
        const A = items[a], Q = items[b], lo = Math.max(A.s[0], Q.s[0]), hi = Math.min(A.s[1], Q.s[1]);
        if (hi - lo < 1) continue;
        const r = (lo + hi) / 2, d = near(A.g, r) - near(Q.g, r);
        let first = d > 0.5 ? a : d < -0.5 ? b : -1;
        if (first < 0) first = (A.z || 0) <= (Q.z || 0) ? a : b;
        // things stacked on one another go by height
        if (A.z !== undefined && Q.z !== undefined && hits(A.g, Q.g)) first = A.z <= Q.z ? a : b;
        const then = first === a ? b : a; after[first].push(then); wait[then]++;
    }
    const ready = [], done = new Array(N).fill(false);
    for (let a = 0; a < N; a++) if (!wait[a]) ready.push(a);
    let n = 0;
    while (n < N) {
        let a = ready.shift();
        if (a === undefined) a = done.findIndex((q) => !q);      // a knot: take the first left and go on
        if (done[a]) continue;
        done[a] = true; n++; items[a].go();
        for (const b of after[a]) if (--wait[b] === 0 && !done[b]) ready.push(b);
    }
}

/** Draws floor i with its lowest left corner in the box { x0, y0, x1, y1 } of the sheet, in the middle. */
function axo(s, md, i, at, pieces, stairMap) {
    const B = md.building, f = md.floors[i], e = extent(B.width, B.depth), k = Math.min((at.x1 - at.x0) / e.w, (at.y1 - at.y0) / e.h), ox = (at.x0 + at.x1) / 2 - (e.w * k) / 2, oy = (at.y0 + at.y1) / 2 - (e.h * k) / 2 - e.low * k;
    const P = (x, y, z) => [ox + R0(x, y) * k, oy + (S0(x, y) * UP + z * RISE) * k], face = (pts, fill, o = {}) => s.poly(pts.map((q) => P(...q)), { fill, w: L.hair, c: "#7D8792", ...o });
    const items = [], top = IN(CUT), WALL = "#F5F2EB";
    const front = (x0, x1, y, z0, z1, c) => items.push({ g: { x0, x1, y0: y, y1: y }, go: () => face([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], c) });
    const right = (x, y0, y1, z0, z1, c) => items.push({ g: { x0: x, x1: x, y0, y1 }, go: () => face([[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]], shade(c, 0.86)) });
    const flat = (b, z, c, o) => items.push({ g: b, go: () => face([[b.x0, b.y0, z], [b.x1, b.y0, z], [b.x1, b.y1, z], [b.x0, b.y1, z]], c, o) });
    // t: how far the top draws in from the foot, as { x0, y0, x1, y1, c }, for the cabin of a car
    const solid = (b, z0, z1, c, t = { x0: b.x0, y0: b.y0, x1: b.x1, y1: b.y1 }) => items.push({ g: b, z: z0, go: () => { face([[b.x0, b.y0, z0], [b.x1, b.y0, z0], [t.x1, t.y0, z1], [t.x0, t.y0, z1]], shade(c, 0.95)); face([[b.x1, b.y0, z0], [b.x1, b.y1, z0], [t.x1, t.y1, z1], [t.x1, t.y0, z1]], shade(c, 0.8)); face([[t.x0, t.y0, z1], [t.x1, t.y0, z1], [t.x1, t.y1, z1], [t.x0, t.y1, z1]], t.c || c); } });
    const walls = (loops, z0, z1, c) => { for (const l of loops) l.forEach((a, j) => { const b = l[(j + 1) % l.length]; if (a[1] === b[1] && b[0] > a[0]) front(a[0], b[0], a[1], z0, z1, c); if (a[0] === b[0] && b[1] > a[1]) right(a[0], a[1], b[1], z0, z1, c); }); };

    // the floor itself, then each room's own colour
    face([[0, 0, -IN(8)], [B.width, 0, -IN(8)], [B.width, 0, 0], [0, 0, 0]], "#C9CED4"); face([[B.width, 0, -IN(8)], [B.width, B.depth, -IN(8)], [B.width, B.depth, 0], [B.width, 0, 0]], "#AEB6BE");
    face([[0, 0, 0], [B.width, 0, 0], [B.width, B.depth, 0], [0, B.depth, 0]], "#ECE8DF", { w: L.thin });
    for (const r of f.rooms) face([[r.x0, r.y0, 0], [r.x1, r.y0, 0], [r.x1, r.y1, 0], [r.x0, r.y1, 0]], FLOOR[r.type] || "#F0E8DA", { c: null });
    if (md.lift) { const q = md.lift; face([[q.x0, q.y0, 0], [q.x1, q.y0, 0], [q.x1, q.y1, 0], [q.x0, q.y1, 0]], "#4C5560", { c: null }); }

    const cols = columnsOf(md), solidW = [...f.walls.filter((w) => w.kind !== "rail"), ...cols], wins = f.windows.filter((w) => md.openings[w.mark].sill < top), high = wins.map((w) => ({ w, sill: md.openings[w.mark].sill }));
    // walls below the sills, walls beside the windows, and the sills between
    const low = high.length ? Math.min(...high.map((h) => h.sill)) : top;
    walls(outline(solidW, f.doors), 0, low, WALL);
    const cuts = outline(solidW, [...f.doors, ...wins]);
    if (low < top) walls(cuts, low, top, WALL);
    for (const { w } of high) { flat(w, low, "#E4DFD4"); const x = w.along === "x", m = x ? (w.y0 + w.y1) / 2 : (w.x0 + w.x1) / 2; items.push({ g: x ? { x0: w.x0, x1: w.x1, y0: m, y1: m } : { x0: m, x1: m, y0: w.y0, y1: w.y1 }, go: () => face(x ? [[w.x0, m, low], [w.x1, m, low], [w.x1, m, top], [w.x0, m, top]] : [[m, w.y0, low], [m, w.y1, low], [m, w.y1, top], [m, w.y0, top]], "#BCD3E3", { c: "#5E86A8" }) }); }
    for (const w of f.walls.filter((q) => q.kind === "rail")) { solid(w, 0, IN(6), "#EDE7DA"); solid(grow(w, -IN(1.6)), IN(6), IN(42), "#D5DDE3"); }
    for (const p of pieces) for (const b of require("./fittings").solids(p)) solid(b, b.z0, Math.min(b.z1, top - IN(1)), b.c, b.t);
    // the first flight climbs until the cut; on upper floors the flight from below comes up through the floor
    if (md.stair) {
        const st = md.stair, t = stairMap(st), rise = md.levels.storey / (st.risers[0] + st.risers[1]);
        if (i > 0) { const q = t.R(0, t.arrive, t.A, t.Lr); face([[q.x0, q.y0, 0], [q.x1, q.y0, 0], [q.x1, q.y1, 0], [q.x0, q.y1, 0]], "#59626D", { c: null }); }
        if (i < md.floors.length - 1 || st.toTerrace) for (let n = 0; n < st.risers[0] - 1 && (n + 1) * rise < top - IN(1); n++) solid(t.R(0, t.start + n * st.tread, st.flight, t.start + (n + 1) * st.tread), 0, Math.round((n + 1) * rise), "#E8E4DB");
    }

    paint(items);
    s.poly(cuts.map((l) => l.map(([x, y]) => P(x, y, top))), { fill: "#4A5462", c: "#2C343F", w: L.hair });
    for (const c of cols) face([[c.x0, c.y0, top], [c.x1, c.y0, top], [c.x1, c.y1, top], [c.x0, c.y1, top]], C.ink, { c: null });
    return { P, k, box: { x0: ox, y0: oy + e.low * k, x1: ox + e.w * k, y1: oy + e.low * k + e.h * k } };
}
/** The whole house from outside, standing on its plot: only what can be seen from the front and the right. */
function whole(s, md, at, cab) {
    const B = md.building, LV = md.levels, sb = md.plot.setbacks, n = md.floors.length, top = LV.plinth + n * LV.storey, hi = top + (cab ? LV.headroom + IN(5) : LV.parapet), G = { x0: -sb.left, y0: -sb.front, x1: B.width + sb.right, y1: B.depth + sb.rear }, park = parkOf(md);
    const xs = [R0(G.x0, G.y0), R0(G.x1, G.y1)], lowS = Math.min(S0(G.x1, G.y0) * UP, S0(G.x1, G.y0) * UP), topS = Math.max(S0(G.x0, G.y1) * UP, S0(cab ? cab.x0 : 0, cab ? cab.y1 : B.depth) * UP + hi * RISE, S0(0, B.depth) * UP + (top + LV.parapet) * RISE), k = Math.min((at.x1 - at.x0) / (xs[1] - xs[0]), (at.y1 - at.y0) / (topS - lowS)), ox = (at.x0 + at.x1) / 2 - ((xs[0] + xs[1]) / 2) * k, oy = (at.y0 + at.y1) / 2 - ((lowS + topS) / 2) * k;
    const P = (x, y, z) => [ox + R0(x, y) * k, oy + (S0(x, y) * UP + z * RISE) * k], face = (pts, fill, o = {}) => s.poly(pts.map((q) => P(...q)), { fill, w: L.hair, c: "#6C757F", ...o }), edge = (a, b, o = {}) => { const p = P(...a), q = P(...b); s.line(p[0], p[1], q[0], q[1], { w: L.hair, c: "#6C757F", ...o }); };
    const solid = (items, b, z0, z1, c, o = {}) => items.push({ g: b, z: z0, go: () => { face([[b.x0, b.y0, z0], [b.x1, b.y0, z0], [b.x1, b.y0, z1], [b.x0, b.y0, z1]], shade(c, 0.97), o); face([[b.x1, b.y0, z0], [b.x1, b.y1, z0], [b.x1, b.y1, z1], [b.x1, b.y0, z1]], shade(c, 0.84), o); face([[b.x0, b.y0, z1], [b.x1, b.y0, z1], [b.x1, b.y1, z1], [b.x0, b.y1, z1]], c, o); } });
    // the plot, the paving to the road, and the shade the house throws on the ground
    face([[G.x0, G.y0, 0], [G.x1, G.y0, 0], [G.x1, G.y1, 0], [G.x0, G.y1, 0]], "#EEF1E9", { w: L.mid }); face([[0, G.y0, 0], [B.width, G.y0, 0], [B.width, 0, 0], [0, 0, 0]], "#E3E3DF", { c: null });
    const WALL = "#FAF6ED", BAND = "#E3D5BC", GLASS = "#A9C3D4";
    const base = []; solid(base, { x0: 0, y0: 0, x1: B.width, y1: B.depth }, 0, park, "#CFC7B7"); paint(base);
    for (let i = 0; i < n; i++) {
        const f = md.floors[i], z0 = LV.plinth + i * LV.storey, z1 = z0 + LV.storey, items = [], solidW = [...f.walls.filter((w) => w.kind !== "rail"), ...columnsOf(md)], all = [...f.doors, ...f.windows], from = i ? z0 : park, under = z1 - IN(5);
        if (i === 0 && park < LV.plinth) for (const r of f.rooms.filter((q) => q.type !== "parking")) solid(items, r, park, LV.plinth, "#E9E2D3", { c: null });
        for (const r of f.rooms.filter((q) => /balcony|sitout/.test(q.type))) face([[r.x0, r.y0, z0], [r.x1, r.y0, z0], [r.x1, r.y1, z0], [r.x0, r.y1, z0]], "#DAD3C4", { c: null });
        // walls in bands between the sills and heads, so an opening is a real hole filled with its glass or door
        const cutsZ = [...new Set([from, under, ...all.flatMap((p) => { const o = md.openings[p.mark]; return [z0 + o.sill, z0 + o.sill + o.h]; })])].filter((z) => z >= from && z <= under).sort((a, b) => a - b);
        for (let b = 1; b < cutsZ.length; b++) {
            const a0 = cutsZ[b - 1], a1 = cutsZ[b], holes = all.filter((p) => { const o = md.openings[p.mark]; return z0 + o.sill <= a0 && z0 + o.sill + o.h >= a1; });
            for (const l of outline(solidW, holes)) l.forEach((p, j) => {
                const q = l[(j + 1) % l.length], pl = { c: null };
                if (p[1] === q[1] && q[0] > p[0]) items.push({ g: { x0: p[0], x1: q[0], y0: p[1], y1: p[1] }, z: a0, go: () => { face([[p[0], p[1], a0], [q[0], p[1], a0], [q[0], p[1], a1], [p[0], p[1], a1]], WALL, { c: WALL }); void pl; edge([p[0], p[1], a0], [p[0], p[1], a1]); edge([q[0], p[1], a0], [q[0], p[1], a1]); } });
                if (p[0] === q[0] && q[1] > p[1]) items.push({ g: { x0: p[0], x1: p[0], y0: p[1], y1: q[1] }, z: a0, go: () => { face([[p[0], p[1], a0], [p[0], q[1], a0], [p[0], q[1], a1], [p[0], p[1], a1]], shade(WALL, 0.87), { c: shade(WALL, 0.87) }); edge([p[0], p[1], a0], [p[0], p[1], a1]); edge([p[0], q[1], a0], [p[0], q[1], a1]); } });
            });
        }
        for (const p of all.filter((q) => q.swing !== "open")) {
            const o = md.openings[p.mark], x = p.along === "x", m = x ? (p.y0 + p.y1) / 2 : (p.x0 + p.x1) / 2, a = z0 + o.sill, b = a + o.h, door = !o.sill && p.swing !== "slide" && !/glazed|sliding/i.test(o.name), n2 = door ? 1 : Math.max(1, Math.round((x ? p.x1 - p.x0 : p.y1 - p.y0) / IN(28))), Q = (u, z) => (x ? [u, m, z] : [m, u, z]), [u0, u1] = x ? [p.x0, p.x1] : [p.y0, p.y1], fill = door ? "#B98A5B" : GLASS;
            items.push({ g: x ? { x0: u0, x1: u1, y0: m, y1: m } : { x0: m, x1: m, y0: u0, y1: u1 }, z: a, go: () => { face([Q(u0, a), Q(u1, a), Q(u1, b), Q(u0, b)], x ? fill : shade(fill, 0.86), { w: L.thin, c: "#4F6272" }); for (let j = 1; j < n2; j++) edge(Q(u0 + ((u1 - u0) * j) / n2, a), Q(u0 + ((u1 - u0) * j) / n2, b), { c: "#FFFFFF", w: L.thin }); } });
            if (o.sill && o.w >= IN(30)) { if (x && p.y0 < IN(10)) solid(items, { x0: u0 - IN(6), x1: u1 + IN(6), y0: -IN(18), y1: -1 }, b + IN(1), b + IN(4), BAND); if (!x && p.x1 > B.width - IN(10)) solid(items, { x0: B.width + 1, x1: B.width + IN(18), y0: u0 - IN(6), y1: u1 + IN(6) }, b + IN(1), b + IN(4), BAND); }
        }
        for (const w of f.walls.filter((q) => q.kind === "rail")) {
            solid(items, w, z0, z0 + KERB, BAND);
            const x = w.x1 - w.x0 > w.y1 - w.y0, m = x ? (w.y0 + w.y1) / 2 : (w.x0 + w.x1) / 2, [u0, u1] = x ? [w.x0, w.x1] : [w.y0, w.y1], Q = (u, z) => (x ? [u, m, z] : [m, u, z]);
            items.push({ g: x ? { x0: u0, x1: u1, y0: m, y1: m } : { x0: m, x1: m, y0: u0, y1: u1 }, z: z0 + KERB, go: () => { const c = { c: "#4A525D" }; for (let u = u0; u <= u1; u += IN(6)) edge(Q(u, z0 + KERB), Q(u, z0 + RAIL), c); edge(Q(u0, z0 + RAIL), Q(u1, z0 + RAIL), { ...c, w: L.mid }); } });
        }
        paint(items);
        const sl = []; solid(sl, { x0: -IN(1.5), y0: -IN(1.5), x1: B.width + IN(1.5), y1: B.depth + IN(1.5) }, z1 - IN(12), z1, i === n - 1 ? "#E9E5DB" : BAND); paint(sl);
    }
    const roof = [], T = IN(5), W = B.width, D = B.depth, z = top + LV.parapet;
    for (const b of [{ x0: 0, y0: 0, x1: W, y1: T }, { x0: W - T, y0: T, x1: W, y1: D - T }, { x0: 0, y0: D - T, x1: W, y1: D }, { x0: 0, y0: T, x1: T, y1: D - T }]) solid(roof, b, top, z, WALL);
    if (cab) { solid(roof, { x0: cab.x0 + T, y0: cab.y0 + T, x1: cab.x1 - T, y1: cab.y1 - T }, top, top + LV.headroom, WALL); }
    paint(roof);
    if (cab) { const c = []; solid(c, { x0: cab.x0 - IN(6), y0: cab.y0 - IN(6), x1: cab.x1 + IN(6), y1: cab.y1 + IN(6) }, top + LV.headroom, top + LV.headroom + IN(5), BAND); paint(c); }
}
module.exports = { axo, whole, extent };
