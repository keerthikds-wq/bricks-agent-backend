/**
 * Footings. Each column gets its own, sized for the soil. Where two would touch, or a column
 * stands too near the plot line to spread both ways, two or three columns of a line share one
 * combined footing whose middle lies under the middle of their loads. Nothing crosses the plot
 * line: beside it the footing and its bed stop flush.
 */
const U = require("../model/units");
const { box, hits, inside } = require("../model/geom");
const { val } = require("../codes");
const { combos } = require("../analysis/structure");
const S = require("./section");
const { cover, spacing } = require("./members");
const { Refused } = require("../model/errors");
const m = U.m, mm = U.mm, IN = (v) => U.inch(v), STEP = IN(6), BED = IN(3);

const DEPTHS = [15, 18, 21, 24, 27, 30, 33, 36];
const BARS = [10, 12, 16];
function mesh(need, most, bars = BARS) {
    for (const p of bars) for (const s of [8, 7, 6, 5, 4]) if (S.perMetre(p, s * 25.4) >= need && s * 25.4 <= most) return { p, spacing: IN(s), given: S.perMetre(p, s * 25.4) };
    return null;
}

function designFootings(a) {
    const md = a.md, B = md.basis, { S: CS } = combos(), cov = cover(B, "footing"), sb = md.plot.setbacks;
    const plot = box(-sb.left, -sb.front, md.building.width + sb.right, md.building.depth + sb.rear), land = plot;
    const load = new Map(a.cols.map((c) => [c.id, CS.map(({ f, up }) => {
        const q = { N: 0, X: 0, Y: 0, up };
        for (const k in f) { const r = a.frame.reaction(`base/${c.id}`, k); q.N += f[k] * r.Fz; q.X += f[k] * r.Mx; q.Y += f[k] * r.My; }
        return { ...q, X: Math.abs(q.X), Y: Math.abs(q.Y) };
    })]));
    /** The greatest corner pressure under a B × L footing (kN/m²), over its allowed rise. */
    const press = (cid, b, l) => { let g = 0, net = 0; for (const q of load.get(cid)) { const A = m(b) * m(l), bend = (6 * q.X) / (m(l) * m(b) ** 2) + (6 * q.Y) / (m(b) * m(l) ** 2); g = Math.max(g, ((1.1 * q.N) / A + bend) / q.up); net = Math.max(net, (q.N / A + bend) / q.up); } return { gross: g, net }; };
    const maxHalf = (c) => ({ x: Math.min(c.x - land.x0, land.x1 - c.x), y: Math.min(c.y - land.y0, land.y1 - c.y) });
    const size = (c, lim) => {
        const h = maxHalf(c), mx = Math.min(2 * h.x, lim.x), my = Math.min(2 * h.y, lim.y);
        let best = null;
        for (let b = IN(36); b <= Math.min(mx, IN(144)); b += STEP) for (let l = IN(36); l <= Math.min(my, IN(168)); l += STEP) {
            // near square is best: a long thin one bends more
            if (b < c.b + IN(12) || l < c.d + IN(12) || press(c.id, b, l).gross > B.sbc) continue;
            const cost = m(b) * m(l) * (1 + 0.15 * Math.max(0, Math.max(b, l) / Math.min(b, l) - 1.25));
            if (!best || cost < best.cost) best = { b, l, cost };
            break;
        }
        return best;
    };
    const rectOf = (c, s) => box(c.x - s.b / 2, c.y - s.l / 2, c.x + s.b / 2, c.y + s.l / 2);
    const cols = a.cols, lims = new Map(cols.map((c) => [c.id, { x: 1e9, y: 1e9 }])), pairs = [], paired = new Set();
    // give way to a neighbour along the line between them; the footing grows the other way
    const got = new Map(cols.map((c) => [c.id, size(c, lims.get(c.id))]));
    for (let round = 0; round < 12; round++) {
        let again = false;
        for (let i = 0; i < cols.length; i++) for (let j = i + 1; j < cols.length; j++) {
            const [p, q] = [cols[i], cols[j]], [sp, sq] = [got.get(p.id), got.get(q.id)];
            if (!sp || !sq || !hits(rectOf(p, sp), rectOf(q, sq), 2 * BED)) continue;
            const ax = Math.abs(p.x - q.x) >= Math.abs(p.y - q.y) ? "x" : "y", room = Math.abs(p[ax] - q[ax]) - 2 * BED - IN(1), k = ax === "x" ? "b" : "l", share = sp[k] / (sp[k] + sq[k]);
            const f = (v) => Math.max(IN(30), Math.floor((2 * v) / STEP) * STEP);
            let A = f(room * share), C = f(room - A / 2);
            lims.get(p.id)[ax] = Math.min(lims.get(p.id)[ax], A); lims.get(q.id)[ax] = Math.min(lims.get(q.id)[ax], C);
            const np = size(p, lims.get(p.id)), nq = size(q, lims.get(q.id));
            got.set(p.id, np); got.set(q.id, nq); again = true;
        }
        if (!again) break;
    }
    const clash = (c) => { const s = got.get(c.id); return !s || cols.some((q) => q !== c && !paired.has(q.id) && got.get(q.id) && hits(rectOf(c, s), rectOf(q, got.get(q.id)), 2 * BED)); };
    // the ones with no place of their own share with the next one or two on their line
    const combined = (list, wide = 0) => {
        const ax = list[0].gy === list[1].gy ? "x" : "y", ox = ax === "x" ? "y" : "x", cs = [...list].sort((p, q) => p[ax] - q[ax]), half = (c) => (ax === "x" ? c.b : c.d) / 2;
        const N = cs.map((c) => load.get(c.id)[0].N), P = N.reduce((s, v) => s + v, 0), cx = Math.round(cs.reduce((s, c, i) => s + c[ax] * N[i], 0) / P);
        const lo = ax === "x" ? land.x0 : land.y0, hi = ax === "x" ? land.x1 : land.y1, first = cs[0], last = cs[cs.length - 1];
        const oh = Math.min(...cs.map((c) => maxHalf(c)[ox]));
        let best = null;
        // its middle under the loads when the plot allows; else pushed to the plot line, and the uneven pressure counted
        const lows = first[ax] - half(first), highs = last[ax] + half(last);
        for (let a0 = lo; a0 <= lows; a0 += IN(3)) for (let W = Math.max(IN(36), wide); W <= Math.min(2 * oh, IN(168)); W += STEP) {
            const b0 = Math.min(hi, Math.max(highs, 2 * cx - a0)), L = b0 - a0, mid = (a0 + b0) / 2, A = m(L) * m(W);
            let g = 0, net = 0, low = 1;
            for (let i = 0; i < CS.length; i++) {
                const r = cs.map((c) => load.get(c.id)[i]), T = r.reduce((s, q) => s + q.N, 0);
                const ML = r.reduce((s, q) => s + (ax === "x" ? q.X : q.Y), 0) + Math.abs(r.reduce((s, q, j) => s + q.N * m(cs[j][ax] - mid), 0)), MW = r.reduce((s, q) => s + (ax === "x" ? q.Y : q.X), 0);
                const bend = (6 * ML) / (m(W) * m(L) ** 2) + (6 * MW) / (m(L) * m(W) ** 2);
                g = Math.max(g, ((1.1 * T) / A + bend) / r[0].up); net = Math.max(net, (T / A + bend) / r[0].up);
                if (!i) low = (T / A - (6 * ML) / (m(W) * m(L) ** 2));
            }
            if (g > B.sbc || low < 0) continue;
            if (!best || A < best.cost) best = { a0, L, W, gross: g, net, cost: A };
            break;
        }
        if (!best) return null;
        const at = first[ox], r = ax === "x" ? box(best.a0, at - best.W / 2, best.a0 + best.L, at + best.W / 2) : box(at - best.W / 2, best.a0, at + best.W / 2, best.a0 + best.L);
        return { ...best, ax, cs, N, r, list, half: Math.min(2 * oh, IN(168)) };
    };
    const made = new Map(), share = (g) => { const k = g.map((c) => c.id).join(); if (!made.has(k)) made.set(k, combined(g)); return made.get(k); };
    for (;;) {
        // whoever has the fewest ways out goes first
        let next = null;
        for (const c of cols) {
            if (paired.has(c.id) || !clash(c)) continue;
            const opts = [];
            for (const k of ["gx", "gy"]) {
                const line = cols.filter((q) => q[k] === c[k]).sort((p, q) => p.x + p.y - q.x - q.y);
                for (const n of [2, 3]) for (let i = 0; i + n <= line.length; i++) { const g = line.slice(i, i + n); if (g.includes(c) && !g.some((q) => paired.has(q.id)) && share(g)) opts.push(g); }
            }
            if (!opts.length) throw new Refused("RAFT", `The soil (${B.sbc} kN/m²) is too weak for the footing under column ${c.id} to fit inside the plot. This house needs a raft under the whole building, or a soil test showing a higher capacity: ask a structural engineer.`);
            if (!next || opts.length < next.opts.length) next = { c, opts };
        }
        if (!next) break;
        let done = null;
        for (const g of next.opts) {
            const k = share(g), others = cols.filter((e) => !g.includes(e) && !paired.has(e.id) && got.get(e.id));
            const n = 10 * pairs.filter((e) => hits(e.r, k.r, 2 * BED)).length + others.filter((e) => hits(rectOf(e, got.get(e.id)), k.r, 2 * BED)).length, cost = k.cost / g.length;
            if (!done || n < done.n || (n === done.n && cost < done.cost)) done = { k, g, n, cost };
        }
        pairs.push(done.k); done.g.forEach((q) => paired.add(q.id));
    }
    const singles = cols.filter((c) => !paired.has(c.id));
    const all = [...pairs.map((p) => p.r), ...singles.map((c) => rectOf(c, got.get(c.id)))];
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) if (hits(all[i], all[j], 2 * BED)) throw new Refused("RAFT", `At ${B.sbc} kN/m² the footings would run into one another. This house needs a raft under the whole building, or a soil test showing a higher capacity: ask a structural engineer.`);

    // like sizes share a mark: a footing may be made bigger to match, when its place allows
    const marks = [];
    for (const c of [...singles].sort((p, q) => got.get(q.id).b * got.get(q.id).l - got.get(p.id).b * got.get(p.id).l)) {
        const s = got.get(c.id), rest = () => [...pairs.map((p) => p.r), ...singles.filter((q) => q !== c).map((q) => rectOf(q, got.get(q.id)))];
        const same = marks.find((k) => { if (k.type !== "single" || k.b < s.b || k.l < s.l || k.b * k.l > 1.4 * s.b * s.l || k.cb !== c.b || k.cd !== c.d) return false; const r = rectOf(c, k); return inside(r, land) && !rest().some((q) => hits(q, r, 2 * BED)); });
        if (same) { got.set(c.id, { b: same.b, l: same.l }); same.cols.push(c.id); } else marks.push({ type: "single", b: s.b, l: s.l, cb: c.b, cd: c.d, cols: [c.id] });
    }
    marks.sort((p, q) => p.b * p.l - q.b * q.l);
    const placed = [];
    for (const k of marks) {
        const pr = k.cols.map((id) => press(id, k.b, k.l));
        k.gross = Math.max(...pr.map((q) => q.gross)); k.net = Math.max(...pr.map((q) => q.net));
        const qu = 1.5 * k.net, bw = mm(k.cb), dw = mm(k.cd), px = (mm(k.b) - bw) / 2, py = (mm(k.l) - dw) / 2;
        for (const D of DEPTHS) {
            const d = D * 25.4 - cov - 15, st = [px, py].map((p) => S.steelFor((qu * (p / 1000) ** 2) / 2, 1000, d, B.fck, B.fy));
            if (st.some((v) => v == null)) continue;
            const least = val("slabMin") * 1000 * D * 25.4, need = Math.max(...st, least), bar = mesh(need, Math.min(300, 3 * d));
            if (!bar) continue;
            const tv = (qu * Math.max(0, Math.max(px, py) - d)) / 1e3 / d, tc = S.tauC((100 * bar.given) / 1000 / d, B.fck);
            const per = 2 * (bw + dw + 2 * d), vp = ((qu / 1e3) * (mm(k.b) * mm(k.l) - (bw + d) * (dw + d))) / (per * d), ks = Math.min(1, 0.5 + Math.min(bw, dw) / Math.max(bw, dw)), tp = ks * val("punch") * Math.sqrt(B.fck);
            const Ld = S.devLength(B.fy, B.fck) * bar.p, room = Math.min(px, py) - cov;
            if (tv > tc || vp > tp) continue;
            Object.assign(k, { D: IN(D), d, bar, need, least, qu, tv, tc, vp, tp, Ld, room, hook: room < Ld });
            break;
        }
        if (!k.D) throw new Refused("RAFT", "A footing would have to be more than 3' deep. This house needs a raft or an engineer's own design.");
        k.mark = `F${marks.indexOf(k) + 1}`;
        for (const id of k.cols) { const c = cols.find((q) => q.id === id); c.footing = k.mark; placed.push({ mark: k.mark, cols: [id], r: rectOf(c, k), D: k.D }); }
    }
    const designShared = (p, i) => {
        // a stiff strip: the soil pushes up evenly or on a slope to balance the columns, all raised for the worst case
        const W = m(p.W), L = m(p.L), xs = p.cs.map((c) => m(c[p.ax] - p.a0)), T = p.N.reduce((s, v) => s + v, 0), e = p.N.reduce((s, v, j) => s + v * xs[j], 0) / T - L / 2, up = (1.5 * p.net * L * W) / T;
        const w0 = (T / L) * (1 - (6 * e) / L), w1 = (T / L) * (1 + (6 * e) / L), half = (c) => (p.ax === "x" ? m(c.b) : m(c.d)) / 2, across = (c) => (p.ax === "x" ? m(c.d) : m(c.b)) / 2, qu = 1.5 * p.net;
        const Q = (x) => up * (w0 * x + ((w1 - w0) * x * x) / (2 * L) - p.N.reduce((s, v, j) => s + (x > xs[j] ? v : 0), 0));
        const M = (x) => up * ((w0 * x * x) / 2 + ((w1 - w0) * x ** 3) / (6 * L) - p.N.reduce((s, v, j) => s + (x > xs[j] ? v * (x - xs[j]) : 0), 0));
        const under = (x, more) => p.cs.some((c, j) => Math.abs(x - xs[j]) < half(c) * 0.99 + more);
        let hog = 0, sag = 0, V = 0;
        for (let k = 0; k <= 300; k++) { const x = (L * k) / 300, v = M(x); if (under(x, 0)) continue; if (v < 0) hog = Math.max(hog, -v); else sag = Math.max(sag, v); }
        const cant = Math.max(...p.cs.map((c) => W / 2 - across(c)));
        const k = { type: "combined", mark: `CF${i + 1}`, cols: p.cs.map((c) => c.id), b: p.ax === "x" ? p.L : p.W, l: p.ax === "x" ? p.W : p.L, ax: p.ax, gross: p.gross, net: p.net, qu, hog, sag };
        for (const D of DEPTHS) {
            const d = D * 25.4 - cov - 20, w = W * 1000, least = val("slabMin") * 1000 * D * 25.4, AT = S.steelFor(hog, w, d, B.fck, B.fy), AB = S.steelFor(sag, w, d, B.fck, B.fy);
            // across the footing: each column's share spreads over a strip its own width and d each side
            const strip = (c, j) => Math.min(half(c) + d / 1000, xs[j]) + Math.min(half(c) + d / 1000, L - xs[j]);
            const tr = Math.max(...p.cs.map((c, j) => (((up * p.N[j]) / W / strip(c, j)) * cant * cant) / 2)), AX = S.steelFor(tr, 1000, d, B.fck, B.fy);
            if (AT == null || AB == null || AX == null) continue;
            const long = [12, 16, 20], top = mesh(Math.max(AT / W, least), 300, long), bot = mesh(Math.max(AB / W, least), 300, long), side = mesh(Math.max(AX, least), 300);
            if (!top || !bot || !side) continue;
            V = 0;
            for (let n = 0; n <= 300; n++) { const x = (L * n) / 300; if (!under(x, d / 1000)) V = Math.max(V, Math.abs(Q(x))); }
            const tv = (V * 1e3) / (w * d), tc = S.tauC((100 * Math.min(top.given, bot.given)) / 1000 / d, B.fck);
            let vp = 0, tp = 9;
            p.cs.forEach((c, j) => {
                const cb = mm(c.b), cd = mm(c.d), [ca, co] = p.ax === "x" ? [cb, cd] : [cd, cb], e1 = 1000 * Math.min(xs[j], L - xs[j]) - ca / 2, edge = e1 < d / 2;
                const per = edge ? 2 * (ca + e1 + d / 2) + co + d : 2 * (cb + cd + 2 * d), A = edge ? (ca + e1 + d / 2) * (co + d) : (cb + d) * (cd + d);
                vp = Math.max(vp, (up * p.N[j] * 1e3 - (qu / 1e3) * A * 0.8) / (per * d)); tp = Math.min(tp, Math.min(1, 0.5 + Math.min(cb, cd) / Math.max(cb, cd)) * val("punch") * Math.sqrt(B.fck));
            });
            if (tv > tc || vp > tp) continue;
            Object.assign(k, { D: IN(D), d, bar: bot, topBar: top, side, need: Math.max(AB / W, least), needTop: Math.max(AT / W, least), least, tv, tc, vp, tp, Ld: S.devLength(B.fy, B.fck) * bot.p, room: 9e9, hook: true });
            break;
        }
        return k.D ? k : null;
    };
    pairs.sort((p, q) => p.cost - q.cost).forEach((first, i) => {
        // too heavy for its depth: made wider, while there is room, until it carries
        let p = first, k = designShared(p, i);
        while (!k || U.toInch(k.D) > 30) {
            const q = combined(first.list, p.W + STEP);
            if (!q || q.W <= p.W || pairs.some((e) => e !== first && hits(e.r, q.r, 2 * BED)) || singles.some((c) => hits(rectOf(c, got.get(c.id)), q.r, 2 * BED))) break;
            p = q; k = designShared(p, i) || k;
            if (k && k.b !== (p.ax === "x" ? p.L : p.W)) break;
        }
        if (!k) throw new Refused("RAFT", "Columns stand so close to the plot line that their shared footing would be more than 3' deep. An engineer has to design this one.");
        const rect = p.r; first.r = rect;
        marks.push(k);
        for (const c of p.cs) c.footing = k.mark;
        placed.push({ mark: k.mark, cols: k.cols, r: rect, D: k.D });
    });
    return { marks, placed, plot, bed: BED, bedT: IN(6) };
}
module.exports = { designFootings };
