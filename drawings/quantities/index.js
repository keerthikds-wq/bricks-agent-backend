/**
 * Every bar in the building, one line for each kind of bar in each member, and from them the
 * steel; and the concrete, bricks, plaster and digging, measured from the same model that is
 * drawn. Net amounts: waste is shown apart, never mixed in.
 */
const U = require("../model/units");
const { box, area, unionArea, hits, cut } = require("../model/geom");
const { devLength } = require("../codes");
const m = U.m, mm = U.mm, IN = (v) => U.inch(v);

const kg = (dia, len) => ((dia * dia) / 162.2) * len;          // len in metres
const lay = (over, s) => Math.max(2, Math.floor(over / s + 1e-9) + 1);

function bars(md, r) {
    const B = md.basis, cov = r.covers, Ld = devLength(B.fy, B.fck), list = [];
    const add = (part, mark, what, dia, len, each, members) => { if (each > 0 && members > 0) list.push({ part, mark, what, dia, len: Math.round(len / 5) * 5, each, members, n: each * members, kg: kg(dia, (Math.round(len / 5) * 5) / 1000) * each * members }); };
    const count = (mark) => r.foot.placed.filter((p) => p.mark === mark).length;
    for (const f of r.foot.marks) {
        const c = 2 * cov.footing, b = mm(f.b), l = mm(f.l), up = f.hook ? 2 * (mm(f.D) - c - 20) : 0, n = count(f.mark);
        if (f.type === "single") {
            add("Footings", f.mark, "Bottom, across", f.bar.p, b - c + up, lay(l - c, mm(f.bar.spacing)), n);
            add("Footings", f.mark, "Bottom, along", f.bar.p, l - c + up, lay(b - c, mm(f.bar.spacing)), n);
        } else {
            const [L, W] = f.ax === "x" ? [b, l] : [l, b];
            add("Footings", f.mark, "Bottom, long way", f.bar.p, L - c + up, lay(W - c, mm(f.bar.spacing)), n);
            add("Footings", f.mark, "Top, long way", f.topBar.p, L - c + up, lay(W - c, mm(f.topBar.spacing)), n);
            add("Footings", f.mark, "Bottom, short way", f.side.p, W - c + up, lay(L - c, mm(f.side.spacing)), n);
            add("Footings", f.mark, "Top, short way", 10, W - c + up, lay(L - c, 200), n);
        }
    }
    const lv = r.a.levels, roofZ = lv[lv.length - 1].z, H = mm(roofZ + B.founding), storeys = lv.length - 1;
    for (const c of r.columns.marks) {
        const n = c.cols.length, [p1, p2] = c.bars, lap = Math.ceil((Ld * Math.max(p1, p2)) / 10) * 10, len = (p) => H - cov.footing - cov.beam + 300 + storeys * Math.ceil(Ld * p);
        if (p1 === p2) add("Columns", c.mark, "Upright", p1, len(p1), 8, n); else { add("Columns", c.mark, "Upright, corners", p1, len(p1), 4, n); add("Columns", c.mark, "Upright, middles", p2, len(p2), 4, n); }
        // links: close near each floor and over the lap, wider between
        let ties = 0;
        lv.forEach((q, i) => { const h = mm(i ? q.z - lv[i - 1].z : q.z + B.founding), close = Math.min(h, 2 * mm(c.endZone) + (i ? lap : 0)); ties += Math.ceil(close / mm(c.links.end)) + Math.ceil((h - close) / mm(c.links.mid)); });
        const b = mm(c.b) - 2 * cov.column, d = mm(c.d) - 2 * cov.column, hook = 2 * 10 * c.links.p + 30;
        add("Columns", c.mark, "Link, round", c.links.p, 2 * (b + d) + hook, ties, n);
        add("Columns", c.mark, "Cross tie, short", c.links.p, b + hook, ties, n);
        add("Columns", c.mark, "Cross tie, long", c.links.p, d + hook, ties, n);
    }
    const by = r.a.byId;
    for (const q of r.beams.marks) {
        const group = {};
        for (const id of q.beams) { const b = by.get(id), k = b.b - b.a; (group[k] = group[k] || []).push(b); }
        const part = q.family === "PB" ? "Plinth beams" : q.sec ? "Secondary beams" : q.family === "RB" ? "Roof beams" : "Floor beams";
        for (const [k, bs] of Object.entries(group)) {
            const L = mm(+k), n = bs.length, clear = q.sec ? L - 230 : L - 350, tag = q.mark, at = ` (${U.ft(+k)} long)`;
            const loop = 2 * (mm(q.b) - 2 * cov.beam + mm(q.D) - 2 * cov.beam) + 24 * q.links.p;
            add(part, tag, `Bottom${at}`, q.bot.p, L + (q.sec ? (2 * Ld * q.bot.p) / 3 : Ld * q.bot.p), q.bot.n, n);
            add(part, tag, `Top, full length${at}`, q.top.p, L + (q.sec ? 2 * 8 * q.top.p : Ld * q.top.p), q.sec ? q.top.n : 2, n);
            if (!q.sec && q.top.n > 2) add(part, tag, `Top, over each column${at}`, q.top.p, 0.3 * clear + 0.5 * Ld * q.top.p, (q.top.n - 2) * 2, n);
            const zone = q.sec ? clear : Math.min(clear, 4 * q.d);
            add(part, tag, `Link${at}`, q.links.p, loop, Math.ceil(zone / mm(q.links.end)) + (clear > zone ? Math.ceil((clear - zone) / mm(q.links.mid)) : 0) + 1, n);
        }
    }
    const TY = r.slabs.types, heavy = TY[TY.length - 1], sp = mm(heavy.spacing), group = {};
    for (const p of r.a.panels.filter((q) => !q.well)) { const k = [p.x1 - p.x0, p.y1 - p.y0, p.roof ? 1 : 0, p.slab].join(); (group[k] = group[k] || []).push(p); }
    for (const [k, ps] of Object.entries(group)) {
        const [w, d] = k.split(",").map(Number), S = TY.find((t) => t.mark === ps[0].slab), sp = mm(S.spacing), W = mm(w), D = mm(d), part = ps[0].roof ? "Roof slab" : "Floor slabs", tag = S.mark, at = ` (${U.ft(w)} x ${U.ft(d)})`, n = ps.length, e = 0.3 * Math.min(W, D) + 9 * S.bar + 115;
        add(part, tag, `Bottom, across${at}`, S.bar, W + 200, lay(D - 150, sp), n);
        add(part, tag, `Bottom, along${at}`, S.bar, D + 200, lay(W - 150, sp), n);
        add(part, tag, `Top, over the beams${at}`, S.bar, e, 2 * (lay(D - 150, sp) + lay(W - 150, sp)), n);
        add(part, tag, `Tie for top bars${at}`, r.slabs.tie.p, Math.max(W, D), 4 * Math.max(1, Math.round((0.3 * Math.min(W, D)) / 250)), n);
    }
    const ups = md.stair ? md.floors.length - (md.stair.toTerrace ? 0 : 1) : 0;
    if (r.stair && ups) {
        const s = md.stair, t = r.stair, rise = mm(t.riser), sl = Math.hypot(rise, mm(s.tread)) / mm(s.tread), L = t.L * 1000, run = Math.max(...s.risers.map((n) => (n - 1) * mm(s.tread)));
        const len = L - run + run * sl + 2 * 40 * t.bar;
        add("Stair", "ST1", "Main, along the flight", t.bar, len, 2 * lay(mm(s.flight) - 40, mm(t.spacing)), ups);
        add("Stair", "ST1", "Top, at each bend", 10, 0.3 * L, 4 * lay(mm(s.flight) - 40, 150), ups);
        add("Stair", "ST1", "Across", t.dist.p, mm(s.flight) - 40, 2 * lay(len, mm(t.dist.spacing)), ups);
    }
    for (const [k, t] of Object.entries(r.tanks)) {
        const w = mm(t.x1 - t.x0), l = mm(t.y1 - t.y0), h = mm(t.depth), T = mm(t.wall), mk = k === "sump" ? "SP1" : "SE1", s = mm(t.spacing), per = 2 * (w + l + 2 * T);
        add(t.name, mk, "Wall, upright, both faces", t.bar, h + 400, 2 * lay(per, s), 1);
        add(t.name, mk, "Wall, round, both faces", t.bar, per + 600, 2 * lay(h, s), 1);
        add(t.name, mk, "Base, both ways, both faces", t.bar, Math.max(w, l) + 2 * T + 200, 2 * (lay(l + 2 * T, s) + lay(w + 2 * T, s)), 1);
        add(t.name, mk, "Cover, both ways", t.coverBar, Math.max(w, l) + 2 * T - 50, lay(l + 2 * T, mm(t.coverSpacing)) + lay(w + 2 * T, mm(t.coverSpacing)), 1);
    }
    const lint = {};
    for (const f of md.floors) for (const p of [...f.doors, ...f.windows]) { const wide = md.openings[p.mark].w; lint[wide] = (lint[wide] || 0) + 1; }
    for (const [w, n] of Object.entries(lint)) { const L = mm(+w) + 400; add("Lintels", "LN", `Long bars (${U.ft(+w)} opening)`, 10, L - 50, 4, n); add("Lintels", "LN", `Link (${U.ft(+w)} opening)`, 8, 700, lay(L, 200), n); }
    const cab = r.cabin;
    if (cab) { const W = mm(cab.x1 - cab.x0) + 250, D = mm(cab.y1 - cab.y0) + 250; add("Stair room roof", "CR1", "Both ways", heavy.bar, Math.max(W, D), lay(W, sp) + lay(D, sp), 1); add("Stair room roof", "CR1", "Top, at the walls", heavy.bar, 0.3 * Math.min(W, D), 2 * (lay(W, sp) + lay(D, sp)), 1); }
    return list;
}

function quantities(md, r) {
    const list = bars(md, r), B = md.basis, D = r.sizes, LV = md.levels, n = md.floors.length, conc = {}, put = (k, v) => { conc[k] = (conc[k] || 0) + v; };
    const vol = (a, h) => U.sqm(a) * m(h);
    let bed = 0, dig = 0;
    for (const f of r.foot.placed) {
        const a = area(f.r), out = { x0: f.r.x0 - r.foot.bed, y0: f.r.y0 - r.foot.bed, x1: f.r.x1 + r.foot.bed, y1: f.r.y1 + r.foot.bed }, clip = cut(out, r.foot.plot);
        put("Footings", vol(a, f.D)); bed += vol(area(clip), r.foot.bedT); dig += vol(area(cut({ x0: f.r.x0 - U.feet(1), y0: f.r.y0 - U.feet(1), x1: f.r.x1 + U.feet(1), y1: f.r.y1 + U.feet(1) }, r.foot.plot)), B.founding + r.foot.bedT);
    }
    for (const c of r.a.cols) { const foot = r.foot.placed.find((f) => f.cols.includes(c.id)); put("Columns", vol(c.b * c.d, LV.plinth + n * LV.storey + B.founding - foot.D - n * D.slab)); }
    const half = (o, id) => { const c = r.a.cols.find((q) => q.id === id); return c ? (o === "h" ? c.b : c.d) / 2 : 0; };
    for (const b of r.a.beams) {
        const slab = b.level === "plinth" ? 0 : D.slab, L = b.b - b.a - (b.type === "main" ? half(b.o, b.n1) + half(b.o, b.n2) : b.bw);
        put(b.level === "plinth" ? "Plinth beams" : "Floor and roof beams", vol(L * b.bw, b.D - slab));
    }
    const plate = md.building.width * md.building.depth, per = {};
    for (const lv of r.a.levels.filter((q) => q.slab)) { const wells = r.a.panels.filter((p) => p.level === lv.id && p.well).reduce((s, p) => s + area(p), 0); per[lv.id] = plate - wells; put("Slabs", vol(plate - wells, D.slab)); }
    const ups = md.stair ? n - (md.stair.toTerrace ? 0 : 1) : 0;
    if (r.stair && ups) {
        const s = md.stair, rise = r.stair.riser, sl = Math.hypot(rise, s.tread) / s.tread, runs = s.risers.reduce((t, q) => t + (q - 1) * s.tread, 0), width = s.along === "y" ? s.x1 - s.x0 : s.y1 - s.y0, Lr = s.along === "y" ? s.y1 - s.y0 : s.x1 - s.x0;
        const flat = Math.max(0, Lr - (Math.max(...s.risers) - 1) * s.tread);
        put("Stair", ups * (vol(runs * s.flight, r.stair.waist * sl) + vol(runs * s.flight, rise / 2) + vol(flat * width, r.stair.waist)));
    }
    for (const t of Object.values(r.tanks)) {
        const w = t.x1 - t.x0, l = t.y1 - t.y0, T = t.wall, all = (w + 2 * T) * (l + 2 * T);
        put("Tanks", vol(all - w * l, t.depth - t.base) + vol(all, t.base) + vol(all, t.roof)); bed += vol((w + 2 * T + IN(6)) * (l + 2 * T + IN(6)), IN(4)); dig += vol((w + 2 * T + U.feet(2)) * (l + 2 * T + U.feet(2)), t.depth + IN(4));
    }
    const cab = r.cabin;
    if (cab) put("Stair room roof", vol((cab.x1 - cab.x0 + IN(12)) * (cab.y1 - cab.y0 + IN(12)), D.slab));
    // walls between the beams, less their openings; both faces plastered
    let brick9 = 0, brick4 = 0, face = 0, outside = 0, lintel = 0, below = 0;
    const cols = r.a.cols;
    md.floors.forEach((f) => {
        const h = LV.storey - D.main;
        for (const w of f.walls) {
            const t = Math.min(w.x1 - w.x0, w.y1 - w.y0), rail = w.kind === "rail", H = rail ? LV.parapet : h, thick = t >= IN(8);
            let len = Math.max(w.x1 - w.x0, w.y1 - w.y0), gaps = 0;
            for (const c of cols) if (hits(c, w)) { const q = cut(c, w); len -= Math.max(0, w.x1 - w.x0 >= w.y1 - w.y0 ? q.x1 - q.x0 : q.y1 - q.y0); }
            for (const p of [...f.doors, ...f.windows]) if (hits(p, w)) { const o = md.openings[p.mark], q = cut(p, w), along = Math.max(q.x1 - q.x0, q.y1 - q.y0) === Math.min(q.x1 - q.x0, q.y1 - q.y0) ? o.w : w.x1 - w.x0 >= w.y1 - w.y0 ? q.x1 - q.x0 : q.y1 - q.y0; gaps += along * o.h; lintel += vol((along + IN(16)) * t, IN(6)); }
            const sq = U.sqm(Math.max(0, len * H - gaps)), v = Math.max(0, sq * m(t) - 0);
            if (thick) brick9 += v; else brick4 += v;
            face += 2 * sq;
            if (w.kind === "ext") outside += sq;
            if (f === md.floors[0] && thick) below += vol(len * t, LV.plinth);
        }
    });
    brick9 = Math.max(0, brick9 - lintel);
    const round = 2 * (md.building.width + md.building.depth), par = vol(round * IN(4.5), LV.parapet);
    brick4 += par; face += 2 * U.sqm(round * LV.parapet); outside += U.sqm(round * LV.parapet);
    if (cab) { const p = 2 * (cab.x1 - cab.x0 + cab.y1 - cab.y0) - 4 * IN(9), s = U.sqm(p * LV.headroom) - U.sqm(IN(36) * U.feet(7)); brick9 += s * 0.2286; face += 2 * s; outside += s; }
    put("Lintels", lintel);
    const ceiling = Object.values(per).reduce((s, a) => s + U.sqm(a), 0), floor9 = md.floors.reduce((s, f) => s + U.sqm(unionArea(f.rooms.filter((q) => !["stairs", "lift"].includes(q.type)).concat([{ x0: 0, y0: 0, x1: 0, y1: 0 }]))), 0);
    const steel = {}, parts = {};
    for (const b of list) { steel[b.dia] = (steel[b.dia] || 0) + b.kg; parts[b.part] = (parts[b.part] || 0) + b.kg; }
    const sum = (o) => Object.values(o).reduce((s, v) => s + v, 0), cft = (v) => v * 35.3147, concrete = sum(conc), kgs = sum(steel), flooring = vol(plate, IN(4)), pcc = bed + flooring, brick = brick9 + brick4 + below, nb = brick * 500, inner = face - outside;
    // mortar 1:6 (9" and plinth) and 1:4 (4½"), plaster ½" inside and ¾" outside in 1:4, all dry volume × 1.33
    const c6 = (0.25 * 1.33) / 7, c4 = (0.25 * 1.33) / 5, pl = ((inner + ceiling) * 0.012 + outside * 0.018) * 1.33, bag = 28.8;
    const cement = ((brick9 + below) * c6 + brick4 * c4 + pl / 5) * bag + pcc * 4.4, sand = (brick9 + below) * c6 * 6 + brick4 * c4 * 4 + (pl * 4) / 5 + pcc * 0.46, gravel = pcc * 0.92;
    const q = (item, unit, net, extra, note = "") => ({ item, unit, net, extra, order: net * (1 + extra / 100), note });
    const items = [
        ...Object.keys(steel).map(Number).sort((a, b) => a - b).map((d) => ({ ...q(`Steel, ${d} mm`, "kg", steel[d], 3), key: `steel_${d}` })),
        { ...q(`Concrete M${B.fck}`, "cu m", concrete, 3, "structure, ready mixed"), key: "concrete" },
        { ...q("Bricks, 9 x 4½ x 3 in", "nos", nb, 5, "500 for each cu m of wall"), key: "bricks" },
        { ...q("Cement", "bags", cement, 3, "brickwork, plaster, bed and ground floor only"), key: "cement" },
        { ...q("Sand", "cu m", sand, 5, "the same work"), key: "sand" },
        { ...q("20 mm stone", "cu m", gravel, 5, "bed and ground floor"), key: "stone" },
    ];
    return { bars: list, steel, steelBy: parts, steelKg: kgs, concrete: conc, concreteTotal: concrete, bed, flooring, dig, brick9, brick4, below, bricks: nb, plaster: { inside: inner + ceiling, outside }, floor: floor9, items, perSqft: { steel: kgs / U.sqft(plate * n), concrete: cft(concrete) / U.sqft(plate * n) }, cft };
}
/** The steel that goes with a line of concrete: some lines hold several kinds of member. */
const HOLDS = { "Floor and roof beams": ["Floor beams", "Roof beams", "Secondary beams"], Slabs: ["Floor slabs", "Roof slab"], Tanks: ["Water sump", "Septic tank"] };
const steelIn = (q, member) => (HOLDS[member] || [member]).reduce((t, p) => t + (q.steelBy[p] || 0), 0);
module.exports = { quantities, bars, kg, steelIn };
