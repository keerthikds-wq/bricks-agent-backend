/** Beams, columns, slabs, the stair and the tanks, each designed for the worst that reaches it. */
const U = require("../model/units");
const { val } = require("../codes");
const S = require("./section");
const { combos, BW } = require("../analysis/structure");
const m = U.m, mm = U.mm, IN = (v) => U.inch(v);

/** A member that no allowed size can carry: `need` says what to make bigger. */
class TooSmall extends Error { constructor(need, message) { super(message); this.need = need; } }

const cover = (B, k) => val(B.exposure === "severe" ? "coverSevere" : "cover")[k];
/** Site spacings, whole or half inches, never wider than allowed. */
const STEPS = [10, 9, 8, 7, 6, 5, 4.5, 4, 3.5, 3, 2.5];
const spacing = (most, list = STEPS) => { const s = list.find((i) => i * 25.4 <= most + 0.5); return s ? IN(s) : null; };

/** The bars that fit a 9" beam: count, size, layers. */
function barChoices(b, cov, max) {
    const inner = b - 2 * (cov + 8), out = [];
    for (const p of [12, 16, 20, 25]) if (p <= max) for (let n = 2; n <= 8; n++) {
        const gap = Math.max(p, 25), fit = Math.floor((inner + gap) / (p + gap)), layers = Math.ceil(n / fit);
        if (layers <= 2 && fit >= 2) out.push({ n, p, A: n * S.barArea(p), layers, drop: layers === 1 ? 0 : ((n - fit) / n) * (p + 25) });
    }
    return out.sort((a, c) => a.A - c.A || a.layers - c.layers);
}
function pick(M, least, b, h, cov, B, choices) {
    for (const c of choices) {
        if (c.A < least) continue;
        const d = h - cov - 8 - c.p / 2 - c.drop, need = S.steelFor(M, b, d, B.fck, B.fy);
        if (need == null) continue;
        if (c.A >= need && c.A <= val("maxBeam") * b * h) return { ...c, d, need: Math.max(need, least), Mr: S.capacity(c.A, b, d, B.fck, B.fy) };
    }
    return null;
}

function beamForces(a) {
    const { U: CU } = combos(), out = new Map(), N = 40, open = (b) => a.md.grid.omit.includes(b);
    for (const b of a.beams) {
        const L = m(b.b - b.a), r = { b, L, hogA: 0, hogB: 0, sag: 0, V: 0, Vg: 0 };
        if (b.type === "main") {
            const cs = [...a.frame.cases.keys()], f = Object.fromEntries(cs.map((c) => [c, a.frame.beam(b.id, c, N)]));
            const half = (n) => { const c = a.cols.find((q) => q.id === n); return c ? m(b.o === "h" ? c.b : c.d) / 2 : 0; };
            const i0 = Math.min(6, Math.ceil((half(b.n1) / L) * N)), i1 = N - Math.min(6, Math.ceil((half(b.n2) / L) * N));
            for (const u of CU) for (let i = i0; i <= i1; i++) {
                let M = 0, V = 0;
                for (const c in u) { M += u[c] * f[c].M[i]; V += u[c] * f[c].V[i]; }
                if (M < 0) { if (i <= N / 2) r.hogA = Math.max(r.hogA, -M); if (i >= N / 2) r.hogB = Math.max(r.hogB, -M); } else r.sag = Math.max(r.sag, M);
                r.V = Math.max(r.V, Math.abs(V));
            }
            for (const i of [i0, i1]) r.Vg = Math.max(r.Vg, 1.2 * Math.abs(f.D.V[i] + f.L.V[i]));
            r.clear = L - half(b.n1) - half(b.n2);
            // the length between columns, where one was left out
            const line = a.beams.filter((q) => q.type === "main" && q.level === b.level && q.o === b.o && q.at === b.at).sort((p, q) => p.a - q.a), k = line.indexOf(b);
            let s = k, e = k;
            while (s > 0 && open(line[s].n1)) s--;
            while (e < line.length - 1 && open(line[e].n2)) e++;
            r.span = m(line[e].b - line[s].a);
        } else {
            r.span = r.clear = L;
            const load = [...b.load.D, ...b.load.L].map((l) => (l.P != null ? { P: 1.5 * l.P, x: l.x } : { a: l.a, b: l.b, w1: 1.5 * l.w1, w2: 1.5 * l.w2 }));
            const R1 = 1.5 * (b.R.D[0] + b.R.L[0]), R2 = 1.5 * (b.R.D[1] + b.R.L[1]);
            r.V = Math.max(R1, R2);
            for (let i = 1; i < N; i++) {
                const x = (L * i) / N;
                let M = R1 * x;
                for (const l of load) {
                    if (l.P != null) { if (l.x < x) M -= l.P * (x - l.x); continue; }
                    const e = Math.min(x, l.b), n = e - l.a;
                    if (n <= 0) continue;
                    const we = l.w1 + ((l.w2 - l.w1) * n) / (l.b - l.a), W = ((l.w1 + we) / 2) * n;
                    M -= W * (x - l.a - (l.w1 + we ? (n * (l.w1 + 2 * we)) / (3 * (l.w1 + we)) : n / 2));
                }
                r.sag = Math.max(r.sag, M);
            }
        }
        out.set(b.id, r);
    }
    return out;
}

/** Beams in marks: each family gets a heavy mark and, when many need much less, a light one. */
function designBeams(a) {
    const B = a.md.basis, cov = cover(B, "beam"), F = beamForces(a), b = mm(BW), marks = [];
    const fam = (q) => (q.level === "plinth" ? "PB" : q.type === "sec" ? (q.roof ? "RSB" : "FSB") : q.roof ? "RB" : "FB");
    const names = { PB: "Plinth beam", FB: "Floor beam", RB: "Roof beam", FSB: "Floor secondary beam", RSB: "Roof secondary beam" };
    const maxBar = (q) => (q.type === "sec" ? 20 : Math.floor(mm(q.o === "h" ? Math.min(...a.cols.map((c) => c.b)) : Math.min(...a.cols.map((c) => c.d))) / val("columnLeast").beamBars + 0.3));
    for (const f of ["PB", "FB", "RB", "FSB", "RSB"]) {
        const all = [...F.values()].filter((r) => fam(r.b) === f);
        if (!all.length) continue;
        // bars passing through a narrow column face must be thin, so each direction has its own marks
        const dirs = f.endsWith("SB") ? [all] : ["h", "v"].map((o) => all.filter((r) => r.b.o === o)).filter((l) => l.length);
        for (const list of dirs) {
            const demand = (r) => Math.max(r.hogA, r.hogB, 0.8 * r.sag), top = Math.max(...list.map(demand));
            const light = list.filter((r) => demand(r) < 0.55 * top), groups = light.length >= 3 && light.length < list.length ? [list.filter((r) => !light.includes(r)), light] : [list];
            for (const g of groups) {
                const h = mm(g[0].b.D), sec = f.endsWith("SB"), ch = barChoices(b, cov, maxBar(g[0].b));
                const d0 = h - cov - 18, least = Math.max((val("minBeam") * Math.sqrt(B.fck)) / B.fy, 0.85 / B.fy) * b * d0;
                const hog = sec ? 0 : Math.max(...g.map((r) => Math.max(r.hogA, r.hogB))), sag = Math.max(...g.map((r) => r.sag));
                const need = f === "PB" ? "plinth" : sec ? "sec" : "main";
                const topB = pick(hog, least, b, h, cov, B, ch);
                if (!topB) throw new TooSmall(need, `${names[f].toLowerCase()}s ${U.ft(g[0].b.D)} deep can't carry ${Math.round(hog)} kNm at the columns`);
                const botB = pick(sag, sec ? least : Math.max(least, topB.A / 2), b, h, cov, B, ch);
                if (!botB) throw new TooSmall(need, `${names[f].toLowerCase()}s ${U.ft(g[0].b.D)} deep can't carry ${Math.round(sag)} kNm at the middle`);
                // shear: what the loads bring, and what the beam's own strength could bring in an earthquake
                const V = Math.max(...g.map((r) => (sec ? r.V : Math.max(r.V, r.Vg + (val("overstrength") * (topB.Mr + botB.Mr)) / r.clear))));
                const d = Math.min(topB.d, botB.d), tv = (V * 1e3) / (b * d);
                if (tv > val("tauMax")[B.fck]) throw new TooSmall(need, `${names[f].toLowerCase()}s are too small for the shear`);
                let links = null;
                for (const p of [8, 10]) {
                    const Asv = 2 * S.barArea(p), tc = sec ? S.tauC((100 * botB.A) / (b * d), B.fck) : 0, sNeed = (0.87 * B.fy * Asv * d) / Math.max(1, V * 1e3 - tc * b * d), sMin = (0.87 * B.fy * Asv) / (0.4 * b), hp = val("beamHoop");
                    const end = spacing(Math.min(sNeed, sMin, 300, sec ? 0.75 * d : Math.min(d / hp.d, hp.bar * Math.min(topB.p, botB.p), hp.most))), midS = sec ? end : spacing(Math.min(sMin, 300, d / 2));
                    if (end) { links = { p, end, mid: sec ? end : Math.max(end, midS), sNeed }; break; }
                }
                if (!links) throw new TooSmall(need, `${names[f].toLowerCase()}s need links closer than 2½"`);
                const span = Math.max(...g.map((r) => r.span)), base = val("spanDepth")[sec ? "simple" : "continuous"], pt = (100 * botB.A) / (b * d), lim = base * S.slimmer((0.58 * B.fy * Math.min(botB.need, botB.A)) / botB.A, pt);
                if ((span * 1000) / d > lim) throw new TooSmall(need, `a ${span.toFixed(1)} m beam ${U.ft(g[0].b.D)} deep would sag too much`);
                const fam2 = marks.filter((q) => q.family === f).length + 1;
                marks.push({ mark: `${f}${fam2}`, family: f, name: names[f], sec, b: BW, D: g[0].b.D, d, top: topB, bot: botB, through: 2, links, hog, sag, V, tv, span, clear: Math.max(...g.map((r) => r.clear)), spanDepth: (span * 1000) / d, spanDepthMax: lim, least, beams: g.map((r) => r.b.id) });
                for (const r of g) r.b.mark = `${f}${fam2}`;
            }
        }
    }
    return { marks, forces: F };
}

const COL_BARS = [[16, 16], [20, 16], [20, 20], [25, 20], [25, 25]];
/** Eight bars, corners and middles: the levels of steel for bending each way. */
function colSteel([c, md_], b, h, cov) {
    const A = S.barArea, off = cov + 10 + c / 2, lay = (h2) => [[off, 2 * A(c) + A(md_)], [h2 / 2, 2 * A(md_)], [h2 - off, 2 * A(c) + A(md_)]];
    return { x: lay(b), y: lay(h), A: 4 * A(c) + 4 * A(md_) };
}
function designColumns(a, beamMarks) {
    const B = a.md.basis, cov = cover(B, "column"), { U: CU } = combos(), of = new Map(beamMarks.map((q) => [q.mark, q])), curves = new Map(), out = [];
    const cs = [...a.frame.cases.keys()];
    const curve = (bars, b, h) => {
        const k = [bars, b, h].join();
        if (!curves.has(k)) { const s = colSteel(bars, b, h, cov); curves.set(k, { s, x: S.interaction(h, b, s.x, B.fck, B.fy), y: S.interaction(b, h, s.y, B.fck, B.fy) }); }
        return curves.get(k);
    };
    for (const c of a.cols) {
        const b = mm(c.b), h = mm(c.d), segs = a.colMembers.filter((q) => q.col === c.id), force = [];
        for (const q of segs) {
            const f = Object.fromEntries(cs.map((k) => [k, a.frame.column(q.id, k)])), le = Math.max(0, q.H * 1000 - 400);
            for (const u of CU) for (const e of [0, 1]) {
                let N = 0, X = 0, Y = 0;
                for (const k in u) { const amp = k[0] === "E" && B.openGround && q.level === "f1" ? val("openGround") : 1; N += u[k] * f[k][e].N; X += u[k] * amp * f[k][e].Mx; Y += u[k] * amp * f[k][e].My; }
                force.push({ N: Math.max(0, N), X: Math.abs(X), Y: Math.abs(Y), le, level: q.level });
            }
        }
        const use = (bars) => {
            const v = curve(bars, b, h), Puz = (0.45 * B.fck * (b * h - v.s.A) + 0.75 * B.fy * v.s.A) / 1e3;
            let worst = 0, at = null;
            for (const q of force) {
                const more = (M, dep) => {
                    let r = Math.max(M, (q.N * Math.max(q.le / 500 + dep / 30, 20)) / 1e3);
                    if ((1.2 * q.le) / dep > 12) r += ((q.N * dep) / 2000) * ((1.2 * q.le) / dep) ** 2 / 1e3;
                    return r;
                };
                const p = q.N / Puz;
                if (p >= 1) return { r: 9, at: q };
                const n = Math.min(2, Math.max(1, 1 + (p - 0.2) / 0.6)), r = (more(q.X, b) / S.momentAt(v.x, q.N)) ** n + (more(q.Y, h) / S.momentAt(v.y, q.N)) ** n;
                if (r > worst) { worst = r; at = q; }
            }
            return { r: worst, at };
        };
        // each joint below the roof: the columns together stronger than the beams, and the joint itself
        const joint = (bars) => {
            const v = curve(bars, b, h);
            let ratio = 99, jt = 0;
            for (const lv of a.levels.filter((l) => l.slab && !l.roof)) for (const o of ["h", "v"]) {
                const bs = a.beams.filter((q) => q.type === "main" && q.level === lv.id && q.o === o && (q.n1 === c.id || q.n2 === c.id)).map((q) => of.get(q.mark));
                if (!bs.length) continue;
                const Mb = bs.length > 1 ? Math.max(bs[0].top.Mr + bs[1].bot.Mr, bs[0].bot.Mr + bs[1].top.Mr) : Math.max(bs[0].top.Mr, bs[0].bot.Mr);
                let Mc = 0;
                for (const l of [lv.id, a.levels[lv.i + 1].id]) { const Pm = Math.min(...force.filter((q) => q.level === l).map((q) => q.N)); Mc += S.momentAt(o === "h" ? v.x : v.y, Pm); }
                ratio = Math.min(ratio, Mc / Mb);
                const As = bs.length > 1 ? Math.max(bs[0].top.A + bs[1].bot.A, bs[0].bot.A + bs[1].top.A) : Math.max(bs[0].top.A, bs[0].bot.A), dep = o === "h" ? b : h, wid = Math.min(o === "h" ? h : b, mm(BW) + dep / 2);
                const Vj = 1.25 * B.fy * As - (1.4 * Mb * 1e6) / (m(a.md.levels.storey) * 1000);
                const faces = a.beams.filter((q) => q.type === "main" && q.level === lv.id && (q.n1 === c.id || q.n2 === c.id)).length;
                jt = Math.max(jt, Vj / (dep * wid * (faces === 4 ? 1.5 : faces === 3 || bs.length === 2 ? 1.2 : 1) * Math.sqrt(B.fck)));
            }
            return { ratio, jt };
        };
        let got = null, last = null;
        for (const bars of COL_BARS) {
            const s = curve(bars, b, h).s, pct = s.A / (b * h);
            if (pct < val("columnSteel").min || pct > val("columnSteel").max) continue;
            const u = use(bars), j = joint(bars);
            last = { u, j };
            if (u.r <= 1 && j.ratio >= val("overstrength")) { got = { bars, pct, u, j, A: s.A }; break; }
        }
        if (!got || got.j.jt > 1) throw new TooSmall("column", got ? `the joint at column ${c.id} is too small for the bars of its beams` : last && last.u.r > 1 ? `a ${U.ft(c.b)} x ${U.ft(c.d)} column is too small at ${c.id}` : `columns at ${c.id} would be weaker than the beams they hold`);
        const P = Math.max(...force.map((q) => q.N)), svc = a.frame.reaction(`base/${c.id}`, "D").Fz + a.frame.reaction(`base/${c.id}`, "L").Fz;
        out.push({ c, ...got, P, svc, at: got.u.at });
    }
    // at most two marks for a size: the heavier steel and the lighter
    const marks = [], order = (bars) => COL_BARS.findIndex((q) => q === bars || q.join() === bars.join());
    const sizes = [...new Set(out.map((q) => `${q.c.b}x${q.c.d}`))];
    for (const s of sizes) {
        const list = out.filter((q) => `${q.c.b}x${q.c.d}` === s), max = Math.max(...list.map((q) => order(q.bars))), low = list.filter((q) => order(q.bars) < max);
        const lowMax = low.length ? Math.max(...low.map((q) => order(q.bars))) : -1;
        for (const [g, i] of low.length >= 2 ? [[list.filter((q) => !low.includes(q)), max], [low, lowMax]] : [[list, max]]) {
            const bars = COL_BARS[i], b = mm(g[0].c.b), h = mm(g[0].c.d), st = colSteel(bars, b, h, cov), hp = val("columnHoop"), dl = 10;
            const Ak = (b - 2 * cov) * (h - 2 * cov), hh = Math.max(b, h) / 2 - cov, least = Math.max(hp.a * ((b * h) / Ak - 1), hp.b) * hh * (B.fck / B.fy), sConf = S.barArea(dl) / least;
            const end = spacing(Math.min(b / hp.side, h / hp.side, hp.bar * Math.min(...bars), hp.most, sConf)), midS = spacing(Math.min(b / 2, h / 2, 16 * Math.min(...bars), 300));
            if (!end) throw new TooSmall("column", "column links would be closer than 2½\"");
            // sway shear, from the strongest beams it holds
            const Mb = Math.max(...beamMarks.filter((q) => q.family === "FB" || q.family === "RB").map((q) => q.top.Mr + q.bot.Mr), 0), Vc = (val("overstrength") * Mb) / m(a.md.levels.storey), Vcap = ((0.87 * B.fy * 3 * S.barArea(dl) * (Math.min(b, h) - cov - 20)) / mm(midS) + S.tauC((50 * st.A) / (b * h), B.fck) * b * h) / 1e3;
            const mark = `CL${marks.length + 1}`;
            marks.push({ mark, b: g[0].c.b, d: g[0].c.d, bars, A: st.A, pct: (100 * st.A) / (b * h), links: { p: dl, end, mid: Math.min(midS, IN(Math.floor(Math.min(b, h) / 2 / 25.4))), conf: sConf }, endZone: Math.max(U.fromMm(Math.max(b, h)), IN(18), U.fromMm((m(a.md.levels.storey) * 1000) / 6)), use: Math.max(...g.map((q) => q.u.r)), ratio: Math.min(...g.map((q) => q.j.ratio)), joint: Math.max(...g.map((q) => q.j.jt)), P: Math.max(...g.map((q) => q.P)), Vc, Vcap, cols: g.map((q) => q.c.id), lapMid: true });
            for (const q of g) q.c.mark = mark;
        }
    }
    return { marks, cols: out };
}

// span moments of a two-way slab (IS 456 Table 26): four edges held, or two edges free of help
const T26 = { r: [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.75, 2], n4: [0.047, 0.053, 0.06, 0.065, 0.071, 0.075, 0.084, 0.091], p4: [0.035, 0.04, 0.045, 0.049, 0.053, 0.056, 0.063, 0.069], p9: [0.056, 0.064, 0.072, 0.079, 0.085, 0.089, 0.1, 0.107] };
const interp = (x, X, Y) => { if (x <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (x <= X[i]) return Y[i - 1] + ((Y[i] - Y[i - 1]) * (x - X[i - 1])) / (X[i] - X[i - 1]); return Y[Y.length - 1]; };
function designSlabs(a) {
    const B = a.md.basis, cov = cover(B, "slab"), T = mm(a.d.slab), d = T - cov - 5, list = [];
    for (const p of a.panels.filter((q) => !q.well)) {
        const lx = Math.min(m(p.x1 - p.x0), m(p.y1 - p.y0)), ly = Math.max(m(p.x1 - p.x0), m(p.y1 - p.y0)), r = ly / lx, w = 1.5 * (p.qd + p.ql);
        const next = a.panels.filter((q) => q !== p && q.level === p.level && !q.well && ((q.x0 === p.x1 || q.x1 === p.x0) && Math.min(q.y1, p.y1) > Math.max(q.y0, p.y0) || (q.y0 === p.y1 || q.y1 === p.y0) && Math.min(q.x1, p.x1) > Math.max(q.x0, p.x0)));
        const sides = [next.some((q) => q.x1 === p.x0), next.some((q) => q.x0 === p.x1), next.some((q) => q.y1 === p.y0), next.some((q) => q.y0 === p.y1)].filter(Boolean).length;
        const cn = r > 2 ? 0.1 : interp(r, T26.r, T26.n4), cp = r > 2 ? (sides >= 2 ? 0.1 : 0.125) : interp(r, T26.r, sides >= 2 ? T26.p4 : T26.p9);
        const Mn = cn * w * lx * lx, Mp = cp * w * lx * lx, An = S.steelFor(Mn, 1000, d, B.fck, B.fy), Ap = S.steelFor(Mp, 1000, d, B.fck, B.fy);
        if (An == null || Ap == null) throw new TooSmall("slab", "a slab panel is too thin for its span");
        list.push({ p, lx, ly, w, sides, Mn, Mp, need: Math.max(An, Ap, val("slabMin") * 1000 * T), Ap, base: sides >= 2 ? val("spanDepth").continuous : val("spanDepth").simple });
    }
    // the lightest bars that carry each panel and keep it from sagging
    const SPECS = [[8, 8], [8, 7], [8, 6], [8, 5], [10, 6], [8, 4], [10, 5], [10, 4]].map(([bar, sp]) => ({ bar, sp, spacing: IN(sp), given: S.perMetre(bar, sp * 25.4) })).sort((x, y) => x.given - y.given).filter((q) => q.sp * 25.4 <= Math.min(val("slabSpacing").main, 3 * d));
    const holds = (q, z) => { if (z.given < q.need) return false; const fs = (0.58 * B.fy * q.Ap) / z.given; q.ratio = (q.lx * 1000) / d; q.max = q.base * S.slimmer(fs, z.given / 10 / d); return q.ratio <= q.max; };
    for (const q of list) { q.k = SPECS.findIndex((z) => holds(q, z)); if (q.k < 0) throw new TooSmall("slab", "a slab panel would sag too much"); }
    // at most two kinds of slab steel in the house: split where it saves the most
    const ar = (q) => q.lx * q.ly, top = Math.max(...list.map((q) => q.k)), weigh = (cutAt) => list.reduce((t, q) => t + ar(q) * SPECS[q.k <= cutAt ? cutAt : top].given, 0);
    let at = top;
    for (let i = 0; i < top; i++) if (list.some((q) => q.k <= i) && weigh(i) < 0.9 * weigh(top) && weigh(i) < weigh(at)) at = i;
    const types = [...new Set([at, top])].map((k, i) => ({ mark: `SL${i + 1}`, ...SPECS[k], T: a.d.slab, panels: [] }));
    for (const q of list) { const t = types[q.k <= at ? 0 : types.length - 1]; holds(q, t); q.type = q.p.slab = t.mark; q.given = t.given; t.panels.push(q.p.id); }
    for (const t of types) { const l = list.filter((q) => q.type === t.mark); t.worst = [...l].sort((x, y) => y.need - x.need)[0]; t.slimmest = [...l].sort((x, y) => y.ratio / y.max - x.ratio / x.max)[0]; }
    return { T: a.d.slab, d, types, tie: { p: 8, spacing: spacing(Math.min(S.barArea(8) * 1000 / (val("slabMin") * 1000 * T), 300)) }, panels: list };
}

function designStair(a) {
    const s = a.stair;
    if (!s) return null;
    const B = a.md.basis, cov = cover(B, "stair"), p = a.panels.find((q) => q.well === "stair"), L = m(s.along === "x" ? p.x1 - p.x0 : p.y1 - p.y0), w = 1.5 * (p.qd + p.ql), M = (w * L * L) / 8;
    for (const T of [6, 7, 8]) {
        const d = T * 25.4 - cov - 6, need = S.steelFor(M, 1000, d, B.fck, B.fy);
        if (need == null) continue;
        for (const [bar, st] of [[12, [8, 7, 6, 5, 4]], [16, [6, 5, 4]]]) for (const sp of st) {
            const given = S.perMetre(bar, sp * 25.4), least = Math.max(need, val("slabMin") * 1000 * T * 25.4);
            if (given < least) continue;
            const lim = val("spanDepth").simple * S.slimmer((0.58 * B.fy * need) / given, given / 10 / d);
            if ((L * 1000) / d > lim) continue;
            const riser = a.md.levels.storey / (s.risers[0] + s.risers[1]);
            return { waist: IN(T), bar, spacing: IN(sp), dist: { p: 8, spacing: IN(6) }, w, M, L, need: least, given, ratio: (L * 1000) / d, max: lim, riser, risers: s.risers, tread: s.tread, flight: s.flight };
        }
    }
    throw new TooSmall("stair", "the stair's slab is too long for one span");
}

/** Tank walls hold back earth when empty (with 10 kN/m² of traffic beside them), and water when full. */
function designTank(a, t, name) {
    const B = a.md.basis, cov = cover(B, "tank"), T = IN(6), H = m(t.depth - T), d = mm(T) - cov - 5;
    const earth = 0.5 * val("unitSoil") * H, M1 = 1.5 * ((earth * H * H) / 15 + (5 * H * H) / 8), M2 = (1.5 * (9.81 * m(t.liquid)) * m(t.liquid) ** 2) / 15 + 0, M = Math.max(M1, M2);
    const need = Math.max(S.steelFor(M, 1000, d, B.fck, B.fy) ?? 9e9, (0.0035 * 1000 * mm(T)) / 2);
    const s = [8, 7, 6, 5, 4].find((v) => S.perMetre(10, v * 25.4) >= need);
    if (!s) throw new TooSmall("tank", `the ${name}'s walls`);
    const span = m(Math.min(t.x1 - t.x0, t.y1 - t.y0)) + 0.15, Tc = IN(8), dc = mm(Tc) - 25 - 6, Mc = 1.5 * (((mm(Tc) / 1000) * 25 + 1.5 + 5) * span ** 2 / 8 + (15 * span) / 4), Ac = S.steelFor(Mc, 1000, dc, B.fck, B.fy);
    const sc = [8, 7, 6, 5, 4].find((v) => S.perMetre(12, v * 25.4) >= Ac);
    return { ...t, name, wall: T, base: IN(6), roof: Tc, M, need, bar: 10, spacing: IN(s), given: S.perMetre(10, s * 25.4), coverBar: 12, coverSpacing: IN(sc || 4), Mc, Ac, coverGiven: S.perMetre(12, (sc || 4) * 25.4), litres: (m(t.x1 - t.x0) * m(t.y1 - t.y0) * m(t.liquid)) * 1000 };
}
module.exports = { designBeams, designColumns, designSlabs, designStair, designTank, TooSmall, cover, spacing, colSteel };
