/**
 * The building model → beams, slab panels and columns, with every load on its way to the ground.
 *
 * Main beams run on every grid line. A 9" wall that is off the grid, and the edges of a stair or
 * lift opening, get a secondary beam that spans from beam to beam: each bay is split in two by
 * one such beam, then each half again, so what a beam rests on was always there before it and
 * the path of the load is never in doubt. What is left between beams is a slab panel. Panels
 * share their load to their four edges by 45° lines. Secondary beams are simply supported;
 * their end loads land on the beams that carry them. Main beams and columns are one 3D frame.
 */
const U = require("../model/units");
const { box, overlap, area } = require("../model/geom");
const { Frame } = require("./frame");
const { val } = require("../codes");
const { Refused } = require("../model/errors");

const IN = (v) => U.inch(v), m = U.m;
const BW = IN(9);
const WETS = new Set(["bathroom", "toilet", "utility"]), COMMON = new Set(["passage", "stairs"]), OUT = new Set(["balcony", "sitout"]);
const useOf = (t) => (WETS.has(t) ? "wet" : COMMON.has(t) ? "common" : OUT.has(t) ? "balcony" : "room");

const colSize = (md, id) => (md.columns.byLine[id] ? md.columns.byLine[id] : { b: md.columns.b, d: md.columns.d });
function columnsOf(md) {
    const out = [];
    for (const x of md.grid.x) for (const y of md.grid.y) {
        const id = x.id + y.id, s = colSize(md, x.id);
        if (!md.grid.omit.includes(id)) out.push({ id, gx: x.id, gy: y.id, x: x.at, y: y.at, b: s.b, d: s.d, ...box(x.at - s.b / 2, y.at - s.d / 2, x.at + s.b / 2, y.at + s.d / 2) });
    }
    return out;
}
/** Every level that has beams, from the ground up. z is above the ground. */
function levelsOf(md) {
    const L = md.levels, n = md.floors.length;
    const names = ["Plinth", "First floor", "Second floor", "Third floor"];
    const out = [{ id: "plinth", i: 0, name: "Plinth", z: 0, slab: false, floor: md.floors[0] }];
    for (let i = 1; i <= n; i++) out.push({ id: i === n ? "roof" : `f${i}`, i, name: i === n ? "Terrace" : names[i], z: L.plinth + i * L.storey, slab: true, roof: i === n, floor: i < n ? md.floors[i] : null });
    return out;
}

/** The beams and panels of every level: the layout alone, before any load. */
function layout(md, d) {
    const X = md.grid.x, Y = md.grid.y, beams = [], panels = [], levels = levelsOf(md);
    const stair = md.stair && (md.floors.length > 1 || md.stair.toTerrace) ? md.stair : null;
    for (const lv of levels) {
        const D = lv.slab ? d.main : d.plinth, mk = (o) => { const b = { level: lv.id, roof: !!lv.roof, bw: BW, load: { D: [], L: [] }, ...o }; beams.push(b); return b; };
        const at = {};
        Y.forEach((y, j) => X.slice(1).forEach((x, i) => { at[`h${i},${j}`] = mk({ id: `${lv.id}:${y.id}${X[i].id}${x.id}`, type: "main", o: "h", at: y.at, a: X[i].at, b: x.at, D, n1: X[i].id + y.id, n2: x.id + y.id, line: y.id }); }));
        X.forEach((x, i) => Y.slice(1).forEach((y, j) => { at[`v${i},${j}`] = mk({ id: `${lv.id}:${x.id}${Y[j].id}${y.id}`, type: "main", o: "v", at: x.at, a: Y[j].at, b: y.at, D, n1: x.id + Y[j].id, n2: x.id + y.id, line: x.id }); }));
        // what needs a beam of its own on this level
        const need = [];
        const thick = (w) => Math.min(w.x1 - w.x0, w.y1 - w.y0) >= IN(8);
        for (const w of lv.floor ? lv.floor.walls : []) if (w.kind !== "rail" && thick(w)) {
            const h = w.x1 - w.x0 >= w.y1 - w.y0;
            need.push(h ? { o: "h", at: (w.y0 + w.y1) / 2, a: w.x0, b: w.x1 } : { o: "v", at: (w.x0 + w.x1) / 2, a: w.y0, b: w.y1 });
        }
        const wells = [];
        if (lv.slab && stair && (lv.i < md.floors.length || stair.toTerrace)) wells.push({ ...box(stair.bay.x0, stair.bay.y0, stair.bay.x1, stair.bay.y1), kind: "stair" });
        if (lv.slab && md.lift) wells.push({ x0: md.lift.x0 - IN(4.5), y0: md.lift.y0 - IN(4.5), x1: md.lift.x1 + IN(4.5), y1: md.lift.y1 + IN(4.5), kind: "lift" });
        for (const w of wells) need.push({ o: "h", at: w.y0, a: w.x0, b: w.x1, well: w }, { o: "h", at: w.y1, a: w.x0, b: w.x1, well: w }, { o: "v", at: w.x0, a: w.y0, b: w.y1, well: w }, { o: "v", at: w.x1, a: w.y0, b: w.y1, well: w });
        let ns = 0;
        const split = (r, e, depth) => {
            const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2;
            const inWell = wells.find((w) => cx > w.x0 && cx < w.x1 && cy > w.y0 && cy < w.y1 && overlap(r, w) > 0.7 * area(r));
            let best = null;
            if (!inWell && depth < 8) for (const s of need) {
                const h = s.o === "h", [lo, hi, p0, p1] = h ? [r.y0, r.y1, r.x0, r.x1] : [r.x0, r.x1, r.y0, r.y1];
                if (s.at - lo < IN(15) || hi - s.at < IN(15)) continue;
                const cover = (Math.min(s.b, p1) - Math.max(s.a, p0)) / (p1 - p0);
                if (cover < 0.12 || Math.min(s.b, p1) - Math.max(s.a, p0) < IN(18)) continue;
                const score = Math.min(1, cover) + (s.well ? 0.3 : 0) - 0.02 * U.toFeet(p1 - p0);
                if (!best || score > best.score) best = { ...s, score, p0, p1 };
            }
            // a slab panel too wide for a 5"–6" slab gets a beam across its middle
            const short = Math.min(r.x1 - r.x0, r.y1 - r.y0);
            if (!best && !inWell && lv.slab && short > IN(180)) best = r.x1 - r.x0 >= r.y1 - r.y0 ? { o: "v", at: Math.round((r.x0 + r.x1) / 2), p0: r.y0, p1: r.y1 } : { o: "h", at: Math.round((r.y0 + r.y1) / 2), p0: r.x0, p1: r.x1 };
            if (!best) {
                if (lv.slab) {
                    const p = { id: "", level: lv.id, roof: !!lv.roof, ...r, e, well: inWell ? inWell.kind : null };
                    if (!inWell) p.id = `P${panels.filter((q) => q.level === lv.id && !q.well).length + 1}`;
                    panels.push(p);
                }
                return;
            }
            const h = best.o === "h";
            const b = mk({ id: `${lv.id}:S${++ns}`, type: "sec", o: best.o, at: best.at, a: best.p0, b: best.p1, D: lv.slab ? d.sec : d.plinth, sup: h ? [e.l, e.r] : [e.b, e.t], line: `S${ns}` });
            if (h) { split({ ...r, y1: best.at }, { ...e, t: b }, depth + 1); split({ ...r, y0: best.at }, { ...e, b }, depth + 1); }
            else { split({ ...r, x1: best.at }, { ...e, r: b }, depth + 1); split({ ...r, x0: best.at }, { ...e, l: b }, depth + 1); }
        };
        for (let i = 0; i + 1 < X.length; i++) for (let j = 0; j + 1 < Y.length; j++) split({ x0: X[i].at, y0: Y[j].at, x1: X[i + 1].at, y1: Y[j + 1].at }, { b: at[`h${i},${j}`], t: at[`h${i},${j + 1}`], l: at[`v${i},${j}`], r: at[`v${i + 1},${j}`] }, 0);
    }
    return { beams, panels, levels, stair };
}

/** Everything that weighs, put on the beams; then the frame, solved for each case. */
function analyse(md, d) {
    const { beams, panels, levels, stair } = layout(md, d), cols = columnsOf(md), B = md.basis;
    const byId = new Map(beams.map((b) => [b.id, b])), total = { D: 0, L: 0 }, mass = {};
    const RCC = val("unitRCC"), live = val("live"), fin = val("finish"), slabKN = m(d.slab) * RCC;
    /** Spread load on part of a beam; s0, s1 in building units. */
    const put = (b, c, s0, s1, w1, w2 = w1) => {
        const a = m(s0 - b.a), e = m(s1 - b.a);
        if (e - a < 1e-6 || (!w1 && !w2)) return;
        b.load[c].push({ a, b: e, w1, w2 });
        const F = ((w1 + w2) / 2) * (e - a), x = m(b.a) + (a + e) / 2;
        total[c] += F;
        (mass[b.level] = mass[b.level] || []).push([c === "D" ? F : b.roof ? 0 : F * val("liveInMass"), b.o === "h" ? x : m(b.at), b.o === "h" ? m(b.at) : x]);
    };
    const brick = (t, h) => m(t) * m(h) * val("unitBrick") + val("plaster") * m(h);
    const on = (lv) => beams.filter((b) => b.level === lv.id);

    for (const lv of levels) {
        const list = on(lv), clearH = md.levels.storey - d.main + (lv.i === 0 ? md.levels.plinth : 0);
        for (const b of list) put(b, "D", b.a, b.b, m(b.bw) * m(b.D - (lv.slab ? d.slab : 0)) * RCC);
        /** A wall's weight on the beam under it; what has no beam comes back for the slab. */
        const wall = (w, wkn) => {
            const h = w.x1 - w.x0 >= w.y1 - w.y0, at = h ? (w.y0 + w.y1) / 2 : (w.x0 + w.x1) / 2;
            let left = [h ? [w.x0, w.x1] : [w.y0, w.y1]];
            // the ends that stick out past the outermost beams go on the end of them
            const near = list.filter((b) => (b.o === "h") === h && Math.abs(b.at - at) <= IN(14)).sort((p, q) => Math.abs(p.at - at) - Math.abs(q.at - at));
            for (const b of near) left = left.flatMap(([p, q]) => {
                const s = Math.max(p, b.a), e = Math.min(q, b.b);
                if (e <= s) return [[p, q]];
                put(b, "D", s, e, wkn);
                return [[p, s], [e, q]].filter(([u, v]) => v - u > 2);
            });
            return left.filter(([p, q]) => q - p > IN(12)).map(([p, q]) => (h ? { ...w, x0: p, x1: q } : { ...w, y0: p, y1: q }));
        };
        const loose = [];
        for (const w of lv.floor ? lv.floor.walls : []) {
            const t = Math.min(w.x1 - w.x0, w.y1 - w.y0), wk = brick(t, w.kind === "rail" ? md.levels.parapet : clearH);
            for (const q of wall(w, wk)) loose.push({ ...q, wk });
        }
        if (lv.roof) {
            const W = md.building.width, Dp = md.building.depth, pw = brick(IN(4.5), md.levels.parapet);
            for (const w of [box(0, 0, W, IN(4.5)), box(0, Dp - IN(4.5), W, Dp), box(0, 0, IN(4.5), Dp), box(W - IN(4.5), 0, W, Dp)]) wall(w, pw);
            // the cabin over the stair (and lift): four 9" walls, its roof, and the water tank on it
            const cab = stair && stair.toTerrace ? { ...stair.bay } : null;
            if (cab && md.lift) Object.assign(cab, { x0: Math.min(cab.x0, md.lift.x0 - IN(9)), y0: Math.min(cab.y0, md.lift.y0 - IN(9)), x1: Math.max(cab.x1, md.lift.x1 + IN(9)), y1: Math.max(cab.y1, md.lift.y1 + IN(9)) });
            const tank = (B.tankLitres / 1000) * 9.81 * 1.2;
            if (cab) {
                const per = 2 * (m(cab.x1 - cab.x0) + m(cab.y1 - cab.y0)), A = m(cab.x1 - cab.x0) * m(cab.y1 - cab.y0);
                const w = brick(IN(9), md.levels.headroom) + (A * (slabKN + fin.terrace) + tank + (md.lift ? 40 : 0)) / per, wl = (A * live.roof) / per;
                for (const [o, at, p, q] of [["h", cab.y0, cab.x0, cab.x1], ["h", cab.y1, cab.x0, cab.x1], ["v", cab.x0, cab.y0, cab.y1], ["v", cab.x1, cab.y0, cab.y1]]) {
                    const par = list.filter((b) => b.o === o).map((b) => ({ b, off: Math.abs(b.at - at), s: Math.max(p, b.a), e: Math.min(q, b.b) })).filter((r) => r.e > r.s);
                    // on the nearest beams along that side, end to end
                    const off = Math.min(...par.map((r) => r.off)), use = par.filter((r) => r.off <= off + 1), got = use.reduce((s, r) => s + r.e - r.s, 0);
                    for (const r of use) { put(r.b, "D", r.s, r.e, (w * (q - p)) / got); put(r.b, "L", r.s, r.e, (wl * (q - p)) / got); }
                }
            } else if (tank) { const e = list.filter((b) => b.type === "main").slice(-1)[0]; put(e, "D", e.a, e.b, tank / m(e.b - e.a)); }
        }
        for (const p of panels.filter((q) => q.level === lv.id)) {
            const lx = m(p.x1 - p.x0), ly = m(p.y1 - p.y0);
            let qd = 0, ql = 0;
            if (p.well === "stair") { qd = 0.15 * RCC * 1.2 + 0.5 * 0.167 * 24 + 1; ql = live.stair; }
            else if (p.well === "lift") { qd = 0; ql = 0; }
            else if (lv.roof) { qd = slabKN + fin.terrace; ql = live.terrace; p.use = "terrace"; }
            else {
                let A = 0;
                const parts = lv.floor.rooms.map((r) => ({ u: useOf(r.type), a: overlap(r, p) })).filter((r) => r.a > 0);
                for (const r of parts) { A += r.a; qd += r.a * fin[r.u]; ql += r.a * live[r.u]; }
                qd = slabKN + (A ? qd / A : fin.room); ql = A ? ql / A : live.room;
                p.use = parts.sort((a, b) => b.a - a.a)[0]?.u || "room";
                let wt = 0, heaviest = 0;
                for (const w of loose) { const a = overlap(w, p); if (a > 0) { const t = Math.min(w.x1 - w.x0, w.y1 - w.y0); wt += m(a / t) * w.wk; heaviest = Math.max(heaviest, w.wk); } }
                p.partition = wt ? Math.max(val("partition").least, heaviest * val("partition").share, wt / (lx * ly)) : 0;
                qd += p.partition;
            }
            p.qd = qd; p.ql = ql;
            if (!qd && !ql) continue;
            if (p.well === "stair") {
                // the flights span along the run, from beam to beam
                const [e1, e2, span] = stair.along === "x" ? [p.e.l, p.e.r, lx] : [p.e.b, p.e.t, ly], [s0, s1] = stair.along === "x" ? [p.y0, p.y1] : [p.x0, p.x1];
                for (const e of [e1, e2]) { put(e, "D", s0, s1, (qd * span) / 2); put(e, "L", s0, s1, (ql * span) / 2); }
                continue;
            }
            const sh = Math.min(p.x1 - p.x0, p.y1 - p.y0), hh = m(sh) / 2;
            for (const [e, s0, s1] of [[p.e.b, p.x0, p.x1], [p.e.t, p.x0, p.x1], [p.e.l, p.y0, p.y1], [p.e.r, p.y0, p.y1]]) for (const [c, q] of [["D", qd], ["L", ql]]) {
                const k = sh / 2;
                put(e, c, s0, s0 + k, 0, q * hh); put(e, c, s0 + k, s1 - k, q * hh); put(e, c, s1 - k, s1, q * hh, 0);
            }
        }
        // the slab between the outermost grid lines and the outside face
        if (lv.slab) {
            const W = md.building.width, Dp = md.building.depth, q = lv.roof ? [slabKN + fin.terrace, live.terrace] : [slabKN + fin.room, live.room];
            for (const b of list.filter((r) => r.type === "main")) {
                const out = b.o === "h" ? (b.at === md.grid.y[0].at ? b.at : b.at === md.grid.y[md.grid.y.length - 1].at ? Dp - b.at : 0) : b.at === md.grid.x[0].at ? b.at : b.at === md.grid.x[md.grid.x.length - 1].at ? W - b.at : 0;
                if (out > 0) { put(b, "D", b.a, b.b, q[0] * m(out)); put(b, "L", b.a, b.b, q[1] * m(out)); }
            }
        }
    }
    // secondary beams, last made first: their ends load what carries them
    for (const b of beams.filter((q) => q.type === "sec").reverse()) {
        const L = m(b.b - b.a);
        b.R = {};
        for (const c of ["D", "L"]) {
            let R2 = 0, sum = 0;
            for (const l of b.load[c]) { const [F, x] = l.P != null ? [l.P, l.x] : [((l.w1 + l.w2) / 2) * (l.b - l.a), l.a + (l.w1 + l.w2 ? ((l.b - l.a) * (l.w1 + 2 * l.w2)) / (3 * (l.w1 + l.w2)) : 0)]; R2 += (F * x) / L; sum += F; }
            b.R[c] = [sum - R2, R2];
            b.sup.forEach((s, i) => { if (b.R[c][i]) s.load[c].push({ P: b.R[c][i], x: m(b.at - s.a) }); });
        }
    }

    // ── the frame ──
    const f = new Frame(), E = val("Ec") * Math.sqrt(B.fck) * 1000, kb = val("crackedBeam"), kc = val("crackedColumn"), W = md.building.width, Dp = md.building.depth;
    const zBase = -B.founding + IN(20);
    const cg = {}, wt = {};
    for (const lv of levels) {
        const colsW = cols.map((c) => { const below = lv.i === 0 ? m(-zBase) : m(lv.z - levels[lv.i - 1].z); return [m(c.b) * m(c.d) * RCC * below, m(c.x), m(c.y), c.id]; });
        lv.colW = colsW;
        const all = [...(mass[lv.id] || []), ...colsW], s = all.reduce((q, r) => q + r[0], 0);
        wt[lv.id] = s; cg[lv.id] = [all.reduce((q, r) => q + r[0] * r[1], 0) / s, all.reduce((q, r) => q + r[0] * r[2], 0) / s];
        if (lv.slab) f.level(lv.id, cg[lv.id][0], cg[lv.id][1]);
        for (const x of md.grid.x) for (const y of md.grid.y) f.node(`${lv.id}/${x.id}${y.id}`, m(x.at), m(y.at), m(lv.z), lv.slab ? { level: lv.id } : {});
    }
    for (const c of cols) f.node(`base/${c.id}`, m(c.x), m(c.y), m(zBase), { fixed: true });
    for (const b of beams) if (b.type === "main") {
        const bw = m(b.bw), D = m(b.D);
        f.member(b.id, `${b.level}/${b.n1}`, `${b.level}/${b.n2}`, { E, A: bw * D, I2: (kb * bw * D ** 3) / 12, I3: (kb * D * bw ** 3) / 12, J: (0.1 * D * bw ** 3) / 3 });
        for (const c of ["D", "L"]) for (const l of b.load[c]) f.beamLoad(c, b.id, l);
    }
    const colMembers = [];
    for (const c of cols) levels.forEach((lv, i) => {
        const id = `C:${c.id}:${lv.id}`, b = m(c.b), dd = m(c.d);
        f.member(id, i ? `${levels[i - 1].id}/${c.id}` : `base/${c.id}`, `${lv.id}/${c.id}`, { E, A: b * dd, I3: (kc * dd * b ** 3) / 12, I2: (kc * b * dd ** 3) / 12, J: (0.1 * Math.max(b, dd) * Math.min(b, dd) ** 3) / 3 });
        colMembers.push({ id, col: c.id, level: lv.id, i, H: m(lv.z - (i ? levels[i - 1].z : zBase)) });
        const w = lv.colW.find((q) => q[3] === c.id)[0];
        f.nodeLoad("D", `${lv.id}/${c.id}`, -w); total.D += w;
    });
    // earthquake and wind, pushed at each floor
    const fl = levels.filter((l) => l.slab), Wt = fl.reduce((s, l) => s + wt[l.id], 0), Ah = (val("zone")[B.zone] / 2) * (val("importance") / val("R")) * val("saG"), Vb = Ah * Wt;
    const wh = fl.reduce((s, l) => s + wt[l.id] * m(l.z) ** 2, 0), Q = Object.fromEntries(fl.map((l) => [l.id, (Vb * wt[l.id] * m(l.z) ** 2) / wh]));
    const k = val("windK"), pz = (0.6 * (B.wind * k.k1 * k.k2 * k.k3) ** 2) / 1000, pd = Math.max(pz * k.kd * k.ka * k.kc, 0.7 * pz), wind = {};
    const mid = [m(W) / 2, m(Dp) / 2];
    fl.forEach((l, i) => {
        const h = (m(l.z - (i ? fl[i - 1].z : 0)) + (fl[i + 1] ? m(fl[i + 1].z - l.z) : 2 * m(md.levels.parapet) + (stair ? m(md.levels.headroom) / 2 : 0))) / 2;
        const FX = pd * k.cf * h * m(Dp), FY = pd * k.cf * h * m(W), e = val("accidental");
        wind[l.id] = [FX, FY];
        f.levelLoad("EX+", l.id, Q[l.id], 0, -Q[l.id] * e * m(Dp)); f.levelLoad("EX-", l.id, Q[l.id], 0, Q[l.id] * e * m(Dp));
        f.levelLoad("EY+", l.id, 0, Q[l.id], Q[l.id] * e * m(W)); f.levelLoad("EY-", l.id, 0, Q[l.id], -Q[l.id] * e * m(W));
        f.levelLoad("WX", l.id, FX, 0, -FX * (mid[1] - cg[l.id][1])); f.levelLoad("WY", l.id, 0, FY, FY * (mid[0] - cg[l.id][0]));
    });
    try { f.solve(); } catch (e) { throw new Refused("FRAME", "The frame of beams and columns is not stable as drawn. Check that every column is joined by beams both ways."); }
    const react = cols.reduce((s, c) => s + f.reaction(`base/${c.id}`, "D").Fz + f.reaction(`base/${c.id}`, "L").Fz, 0);
    // how far each storey leans
    let drift = 0;
    for (const c of cols) levels.forEach((l, i) => { if (i) for (const [q, a] of [["EX+", 0], ["EX-", 0], ["EY+", 1], ["EY-", 1]]) drift = Math.max(drift, Math.abs(f.move(`${l.id}/${c.id}`, q)[a] - f.move(`${levels[i - 1].id}/${c.id}`, q)[a]) / m(l.z - levels[i - 1].z)); });
    return { md, d, frame: f, beams, byId, panels, levels, cols, colMembers, stair, zBase, info: { total, react, drift, Ah, Vb, W: Wt, Q, wt, wind, pd, pz } };
}

const LATERAL = ["EX+", "EX-", "EY+", "EY-", "WX", "WY"];
/** Load combinations: at failure, and in use (with the allowed rise in soil pressure). */
function combos() {
    const U_ = [{ D: 1.5, L: 1.5 }], S = [{ f: { D: 1, L: 1 }, up: 1 }];
    for (const c of LATERAL) for (const s of [1, -1]) {
        U_.push({ D: 1.2, L: 1.2, [c]: 1.2 * s }, { D: 1.5, [c]: 1.5 * s }, { D: 0.9, [c]: 1.5 * s });
        S.push({ f: { D: 1, L: 0.8, [c]: 0.8 * s }, up: val("maxSoilUp") }, { f: { D: 1, [c]: s }, up: val("maxSoilUp") });
    }
    return { U: U_, S };
}
module.exports = { analyse, layout, columnsOf, levelsOf, combos, colSize, BW, useOf };
