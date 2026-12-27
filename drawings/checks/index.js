/**
 * Every check, run on the finished sheets and the design behind them. Each answers
 * { id, name, result: pass | warning | fail, message, sheet, where, values }.
 * One fail and no PDF is made. Where it can, a check measures the drawing itself instead of
 * trusting the numbers it was drawn from.
 */
const U = require("../model/units");
const { box, hits, cut, overlap, area, grow, gap, inside, uniq } = require("../model/geom");
const { CODES, val, devLength } = require("../codes");
const { swingOf, clearOf } = require("../sheets/plan");
const { STATUS } = require("../sheets/frame");
const IN = (v) => U.inch(v), HAB = new Set(["bedroom", "master_bedroom", "living", "kitchen", "study", "lounge"]), OPEN = new Set(["parking", "balcony", "sitout"]);

/**
 * The open spaces of a floor: everything you can walk to without passing a wall or a door.
 * Measured from the walls, so an L-shaped room or a hall open to its dining is one space.
 */
function spaces(fl, md) {
    const W = md.building, e = U.feet(2), solid = [...fl.walls, ...(md.lift ? [md.lift] : [])], cutU = (k) => uniq([-e, 0, (k === "x" ? W.width : W.depth), (k === "x" ? W.width : W.depth) + e, ...[...solid, ...fl.doors, ...fl.windows, ...fl.rooms].flatMap((q) => [q[`${k}0`], q[`${k}1`]])]);
    const xs = cutU("x"), ys = cutU("y"), nx = xs.length - 1, ny = ys.length - 1, id = new Int32Array(nx * ny).fill(-1), list = [];
    const at = (i, j) => box(xs[i], ys[j], xs[i + 1], ys[j + 1]), shut = [...solid, ...fl.doors, ...fl.windows];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (shut.some((q) => hits(q, at(i, j)))) id[j * nx + i] = -2;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        if (id[j * nx + i] !== -1) continue;
        const sp = { cells: [], outside: false }, todo = [[i, j]]; id[j * nx + i] = list.length;
        while (todo.length) { const [a, b] = todo.pop(); sp.cells.push(at(a, b)); if (!a || !b || a === nx - 1 || b === ny - 1) sp.outside = true; for (const [c, d] of [[a - 1, b], [a + 1, b], [a, b - 1], [a, b + 1]]) if (c >= 0 && d >= 0 && c < nx && d < ny && id[d * nx + c] === -1) { id[d * nx + c] = list.length; todo.push([c, d]); } }
        sp.touches = (q) => { const g = grow(q, 2); return sp.cells.some((c) => hits(c, g)); };
        list.push(sp);
    }
    return { list, of: (q) => list.filter((sp) => sp.cells.some((c) => hits(c, q))).sort((a, b) => b.cells.reduce((t, c) => t + overlap(c, q), 0) - a.cells.reduce((t, c) => t + overlap(c, q), 0))[0] };
}

function run(md, r, sheets) {
    const maps = md.floors.map((fl) => spaces(fl, md));
    const out = [], f = (u) => U.len(u, md.units), no = (t) => { const s = sheets.find((q) => q.title.toLowerCase().includes(t)); return s ? s.no : ""; };
    const S = { plan: no("ground floor plan"), site: no("site plan"), grid: no("column grid"), foot: no("footing layout"), footD: no("footing details"), col: no("column details"), beams: no("floor and roof beam"), plinth: no("plinth beam"), slab: no("slab reinf"), stair: no("stair reinf"), section: no("section"), tank: no("tank") || no("sump"), cover: "S-01" };
    /** list = what is wrong, as { message, sheet, where, values }; none means a pass. */
    const put = (id, name, list, ok, o = {}) => {
        if (!list.length) out.push({ id, name, result: "pass", message: ok, sheet: o.sheet || "", where: "", values: o.values || null });
        else list.slice(0, 6).forEach((e) => out.push({ id, name, result: o.warn ? "warning" : "fail", sheet: o.sheet || "", where: "", values: null, ...e }));
    };
    const floorSheet = (i) => { const l = sheets.filter((q) => q.kind === "arch" && / plan/.test(q.title) && q !== sheets[1] && !/terrace|site/i.test(q.title)); return i === 0 ? S.plan : (l.find((q) => new RegExp(["ground", "first", "second", "third"][i], "i").test(q.title)) || l[l.length - 1] || {}).no || S.plan; };

    // ── the plan ──
    let bad = [];
    md.floors.forEach((fl, i) => fl.rooms.forEach((a, k) => fl.rooms.slice(k + 1).forEach((b) => { if (overlap(a, b) > IN(6) * IN(6)) bad.push({ message: `${fl.label}: ${a.name} and ${b.name} lie over each other.`, sheet: floorSheet(i), where: a.name }); })));
    put("rooms-overlap", "Rooms do not overlap", bad, "No two rooms lie over each other.", { sheet: S.plan });
    bad = [];
    md.floors.forEach((fl, i) => { for (const sp of maps[i].list) { const a = sp.cells.reduce((t, c) => t + area(c), 0); if (!sp.outside && U.sqft(a) > 9 && fl.doors.filter((d) => sp.touches(d)).length < 2 && !fl.rooms.some((q) => sp.cells.some((c) => hits(c, q))) && !(md.stair && sp.touches(md.stair))) bad.push({ message: `${fl.label}: ${Math.round(U.sqft(a))} sq ft is walled off and belongs to no room.`, sheet: floorSheet(i), values: { sqft: Math.round(U.sqft(a)) } }); } });
    put("rooms-gaps", "No part of a floor is left without a use", bad, "Rooms and walls fill every floor.", { sheet: S.plan, warn: true });
    bad = [];
    const cols = r.a.cols;
    md.floors.forEach((fl, i) => {
        const sw = fl.doors.map((d) => ({ d, s: swingOf(d) })).filter((q) => q.s);
        sw.forEach((q, k) => {
            const in1 = grow(q.s.b, -IN(1));
            for (const c of cols) if (hits(c, in1) && overlap(c, in1) > IN(3) * IN(3)) bad.push({ message: `${fl.label}: door ${q.d.mark} hits the column at ${c.id} as it opens.`, sheet: floorSheet(i), where: c.id });
            for (const p of sw.slice(k + 1)) if (overlap(q.s.b, p.s.b) > IN(12) * IN(12)) { const [cx, cy] = [Math.min(...[q, p].map((z) => Math.hypot(z.s.hx - p.s.hx, z.s.hy - p.s.hy))), 0]; bad.push({ message: `${fl.label}: doors ${q.d.mark} and ${p.d.mark} can touch when both are open.`, sheet: floorSheet(i), where: `${q.d.mark}, ${p.d.mark}`, soft: true }); }
        });
    });
    put("door-swing", "Doors open clear of columns", bad.filter((b) => !b.soft), "Every door opens without hitting a column.", { sheet: S.plan });
    put("door-door", "Doors open clear of each other", bad.filter((b) => b.soft), "No two doors touch.", { sheet: S.plan, warn: true });
    bad = [];
    md.floors.forEach((fl, i) => { for (const c of cols) for (const p of [...fl.doors, ...fl.windows]) if (overlap(c, p) > 1) bad.push({ message: `${fl.label}: opening ${p.mark} runs into the column at ${c.id}.`, sheet: floorSheet(i), where: c.id }); });
    put("opening-column", "Openings are clear of columns", bad, "No door or window runs into a column.", { sheet: S.plan });
    bad = [];
    const nowin = [];
    md.floors.forEach((fl, i) => fl.rooms.forEach((q) => {
        if (OPEN.has(q.type) || q.type === "stairs" || /lift|duct/i.test(q.name)) return;
        const sp = maps[i].of(q); if (!sp) return;
        if (!sp.outside && !fl.doors.some((d) => sp.touches(d))) bad.push({ message: `${fl.label}: there is no way into ${q.name}.`, sheet: floorSheet(i), where: q.name });
        // light may come through a door on to a balcony or sit-out as well
        const airy = fl.doors.some((d) => sp.touches(d) && fl.rooms.some((o) => OPEN.has(o.type) && hits(grow(d, IN(6)), o)));
        if (HAB.has(q.type) && !sp.outside && !airy && !fl.windows.some((w) => sp.touches(w))) nowin.push({ message: `${fl.label}: ${q.name} has no window of its own.`, sheet: floorSheet(i), where: q.name });
    }));
    put("room-door", "Every room has a way in", bad, "Every room has a door or an opening.", { sheet: S.plan });
    put("room-window", "Living rooms, bedrooms and kitchens have windows", nowin, "Every living room, bedroom and kitchen has a window.", { sheet: S.plan, warn: true });
    const sb = md.plot.setbacks, low = [["front", 3], ["rear", 3], ["left", 3], ["right", 3]].filter(([k, v]) => sb[k] < U.feet(v));
    put("setbacks", "Open space round the building", low.map(([k]) => ({ message: `Only ${f(sb[k])} is open on the ${k} side. Most towns ask for 3 feet or more: check the local rule${sb[k] === 0 ? " and the neighbour's wall" : ""}.`, where: k, values: { open: U.toFeet(sb[k]) } })), "At least 3 feet is open on every side. The town's own rule still has to be checked.", { sheet: S.site, warn: true });
    const H = md.levels.plinth + md.floors.length * md.levels.storey;
    put("height", "Height of the building", U.m(H) > 15 ? [{ message: `The roof is ${U.m(H).toFixed(1)} m up; over 15 m needs fire department approval.` }] : [], `The roof is ${U.m(H).toFixed(1)} m above the ground, under 15 m.`, { sheet: S.section, warn: true, values: { m: +U.m(H).toFixed(2) } });
    const park = md.floors[0].rooms.filter((q) => q.type === "parking").map((q) => clearOf(q, md.floors[0].walls)), open = md.plot.setbacks.front;
    // a bay at the front may share its length with the open space before it
    const fits = park.some((q) => { const w = q.x1 - q.x0, d = q.y1 - q.y0, more = q.y0 <= IN(12) ? open : 0; return (w >= U.feet(7.5) && d + more >= U.feet(14)) || (d >= U.feet(7.5) && w >= U.feet(14)); }), out14 = !park.some((q) => Math.max(q.x1 - q.x0, q.y1 - q.y0) >= U.feet(14));
    put("parking", "Car parking", !park.length ? [{ message: "No car parking is drawn. Many towns ask for it with a new house." }] : !fits ? [{ message: "The parking bay is smaller than 7'-6\" x 14'-0\"." }] : [], out14 ? "A car fits, standing partly in the open front." : "A car fits in the parking.", { sheet: S.plan, warn: true });
    const st = md.stair;
    if (st) {
        const rise = U.mm(md.levels.storey) / (st.risers[0] + st.risers[1]), tr = U.mm(st.tread), w = U.mm(st.flight), head = U.mm(md.levels.storey) - U.mm(r.stair ? r.stair.waist : IN(6)) * Math.hypot(rise, tr) / tr;
        put("stair-size", "Stair is safe to climb", [[rise > val("riser") + 0.5, `Risers are ${rise.toFixed(0)} mm; the most is ${val("riser")} mm.`], [tr < val("tread"), `Treads are ${tr.toFixed(0)} mm; the least is ${val("tread")} mm.`], [w < 750, `Flights are ${w.toFixed(0)} mm wide; under 750 mm is not usable.`], [head < val("headroom"), `Headroom is ${head.toFixed(0)} mm; the least is ${val("headroom")} mm.`]].filter((q) => q[0]).map((q) => ({ message: q[1] })), `Risers ${rise.toFixed(0)} mm, treads ${tr.toFixed(0)} mm, headroom ${(head / 1000).toFixed(2)} m.`, { sheet: S.section, values: { riser: Math.round(rise), tread: Math.round(tr), width: Math.round(w), headroom: Math.round(head) } });
        if (w >= 750) put("stair-width", "Stair is wide enough", w < val("flight") ? [{ message: `Flights are ${f(st.flight)} wide. The national code asks for ${val("flight")} mm in a home.`, values: { width: Math.round(w) } }] : [], `Flights are ${f(st.flight)} wide.`, { sheet: S.section, warn: true });
    }

    // ── the structure ──
    const F = r.foot.placed, plot = r.foot.plot, tk = Object.entries(r.tanks);
    bad = []; F.forEach((a, i) => F.slice(i + 1).forEach((b) => { if (hits(a.r, b.r)) bad.push({ message: `The footings at ${a.cols.join(" and ")} and ${b.cols.join(" and ")} run into each other.`, where: a.cols[0] }); }));
    put("footings-overlap", "Footings are apart", bad, "No two footings touch.", { sheet: S.foot });
    put("footings-plot", "Footings stay inside the plot", F.filter((a) => !inside(a.r, plot)).map((a) => ({ message: `The footing at ${a.cols.join(" and ")} crosses the plot line.`, where: a.cols[0] })), "Every footing is inside the plot line.", { sheet: S.foot });
    const outer = (t) => grow(t, t.wall || IN(6));
    bad = []; for (const [k, t] of tk) for (const a of F) if (hits(outer(t), a.r)) bad.push({ message: `The ${t.name.toLowerCase()} and the footing at ${a.cols.join(" and ")} overlap.`, where: a.cols[0] });
    if (tk.length === 2 && hits(outer(tk[0][1]), outer(tk[1][1]))) bad.push({ message: "The sump and the septic tank overlap." });
    put("tank-footing", "Tanks are clear of footings", bad, tk.length ? "No tank touches a footing." : "No tank is drawn.", { sheet: S.foot });
    bad = []; for (const [k, t] of tk) { const deep = (t.depth || 0) + IN(4) - (md.basis.founding + r.foot.bedT); if (deep > 0) for (const a of F) if (gap(outer(t), a.r) < 2 * deep) bad.push({ message: `The ${t.name.toLowerCase()} goes ${f(deep)} deeper than the footing at ${a.cols.join(" and ")} beside it: digging it would loosen the soil under that column.`, where: a.cols[0], values: { deeper: U.toFeet(deep) } }); }
    put("tank-depth", "Tanks are no deeper than the footings near them", bad, tk.length ? "No tank is dug below a footing near it." : "No tank is drawn.", { sheet: S.foot });
    const Ld = devLength(md.basis.fy, md.basis.fck);
    put("bar-grip", "Bars are long enough to grip", Math.abs(r.ld - Ld) > 0.05 * Ld / 5 ? [{ message: `The notes give a length of ${r.ld.toFixed(1)} bar diameters; Fe ${md.basis.fy} in M${md.basis.fck} needs ${Ld.toFixed(1)}.`, values: { used: r.ld, needed: Ld } }] : r.foot.marks.filter((k) => !k.hook && k.room < k.Ld).map((k) => ({ message: `Bars of ${k.mark} are too short to grip and are not turned up.`, sheet: S.footD, where: k.mark })), `${Ld.toFixed(1)} bar diameters for Fe ${md.basis.fy} in M${md.basis.fck}, used everywhere.`, { sheet: S.cover, values: { needed: +Ld.toFixed(1) } });
    put("footing-steel", "Footings have at least the least steel", r.foot.marks.filter((k) => k.bar.given < 0.0012 * 1000 * U.mm(k.D) - 0.5 || k.bar.given < k.need - 0.5).map((k) => ({ message: `${k.mark} has ${Math.round(k.bar.given)} mm²/m; it needs ${Math.round(Math.max(k.need, 1.2 * U.mm(k.D)))}.`, where: k.mark, values: { given: k.bar.given, needed: k.need } })), "Every footing has more steel than the least allowed and than its bending needs.", { sheet: S.footD });
    put("footing-stress", "Footings and soil are not overloaded", r.foot.marks.filter((k) => k.gross > md.basis.sbc + 0.01 || k.tv > k.tc || k.vp > k.tp).map((k) => ({ message: `${k.mark}: soil pressure ${k.gross.toFixed(0)} of ${md.basis.sbc} kN/m², shear ${k.tv.toFixed(2)} of ${k.tc.toFixed(2)}, punching ${k.vp.toFixed(2)} of ${k.tp.toFixed(2)} N/mm².`, where: k.mark })), `The highest soil pressure is ${Math.max(...r.foot.marks.map((k) => k.gross)).toFixed(0)} of ${md.basis.sbc} kN/m².`, { sheet: S.footD });
    bad = []; for (const c of r.columns.marks) { if (c.use > 1) bad.push({ message: `${c.mark} is loaded to ${(100 * c.use).toFixed(0)}% of what it can carry.`, where: c.mark }); if (c.pct < 0.8 || c.pct > 4) bad.push({ message: `${c.mark} has ${c.pct.toFixed(2)}% steel; 0.8% to 4% is allowed.`, where: c.mark }); if (c.Vc > c.Vcap) bad.push({ message: `${c.mark}'s links are too few for the push of an earthquake.`, where: c.mark }); }
    put("columns-strong", "Columns carry their loads", bad, `The hardest worked column uses ${(100 * Math.max(...r.columns.marks.map((c) => c.use))).toFixed(0)}% of its strength.`, { sheet: S.col });
    put("column-beam", "Columns are stronger than the beams they hold", r.columns.marks.filter((c) => c.ratio < val("overstrength")).map((c) => ({ message: `${c.mark} is ${c.ratio.toFixed(2)} times its beams; ${val("overstrength")} is needed.`, where: c.mark })), md.floors.length > 1 ? `The least is ${Math.min(...r.columns.marks.map((c) => c.ratio)).toFixed(1)} times; ${val("overstrength")} is needed.` : "One floor only: the rule does not apply at the roof.", { sheet: S.col });
    bad = []; for (const q of r.beams.marks) { if (q.top.Mr < q.hog - 0.5 || q.bot.Mr < q.sag - 0.5) bad.push({ message: `${q.mark} can't carry its bending.`, where: q.mark }); if (q.spanDepth > q.spanDepthMax) bad.push({ message: `${q.mark} would sag too much.`, where: q.mark }); if (q.tv > val("tauMax")[md.basis.fck]) bad.push({ message: `${q.mark} is too small for its shear.`, where: q.mark }); }
    put("beams-strong", "Beams carry their loads without sagging", bad, "Every beam passes in bending, shear and sag.", { sheet: S.beams });
    bad = []; for (const b of r.a.beams) { const ends = b.type === "main" ? [b.n1, b.n2].map((n) => cols.some((c) => c.id === n) || r.a.beams.some((q) => q !== b && q.type === "main" && q.level === b.level && (q.n1 === n || q.n2 === n) && q.o === b.o)) : (b.sup || []).map((s) => !!s && s.level === b.level && b.at >= s.a && b.at <= s.b); if (ends.length < 2 || ends.some((e) => !e)) bad.push({ message: `Beam ${b.mark} at ${b.id.split(":")[1]} rests on nothing at one end.`, where: b.mark, sheet: b.level === "plinth" ? S.plinth : S.beams }); }
    put("beam-ends", "Beams rest on something at both ends", bad, "Every beam meets a column or another beam at both ends.", { sheet: S.beams });
    bad = []; for (const c of cols) { const on = r.a.colMembers.filter((q) => q.col === c.id).length; if (on !== r.a.levels.length) bad.push({ message: `The column at ${c.id} stops part way up.`, where: c.id }); if (!F.some((q) => q.cols.includes(c.id))) bad.push({ message: `The column at ${c.id} has no footing.`, where: c.id }); }
    put("columns-aligned", "Columns stand one above another on a footing", bad, "Every column runs straight from its footing to the roof.", { sheet: S.grid });
    put("slabs-strong", "Slabs carry their loads without sagging", r.slabs.panels.filter((p) => p.given < p.need || p.ratio > p.max).map((p) => ({ message: `Panel ${p.p.id} does not have enough steel.`, where: p.p.id })), "Every panel passes in bending and sag.", { sheet: S.slab });
    const span = Math.max(...r.beams.marks.map((q) => q.span));
    put("span", "No beam spans more than 6 m", span > 6.01 ? [{ message: `A beam spans ${span.toFixed(2)} m.` }] : [], `The longest is ${span.toFixed(2)} m.`, { sheet: S.beams, values: { m: +span.toFixed(2) } });
    put("sway", "Sway in an earthquake", r.a.info.drift > val("drift") ? [{ message: `Each storey leans ${(1000 * r.a.info.drift).toFixed(1)} mm for each metre; 4 is the most.` }] : [], `${(1000 * r.a.info.drift).toFixed(1)} mm for each metre of height; 4 is the most.`, { sheet: S.section, values: { drift: r.a.info.drift } });
    const tot = r.a.info.total.D + r.a.info.total.L;
    put("loads-ground", "All the load reaches the ground", Math.abs(r.a.info.react - tot) > 0.01 * tot ? [{ message: `The loads add up to ${tot.toFixed(0)} kN but the footings push back with ${r.a.info.react.toFixed(0)} kN.` }] : [], `Loads ${tot.toFixed(0)} kN, footings ${r.a.info.react.toFixed(0)} kN.`, { values: { loads: tot, footings: r.a.info.react } });

    // ── the drawings against themselves ──
    bad = [];
    for (const s of sheets) {
        const chains = new Map();
        for (const it of s.items) if (it.t === "dim") { if (it.s !== U.len(it.b - it.a, md.units)) bad.push({ message: `${s.no}: a dimension reads ${it.s} but measures ${f(it.b - it.a)}.`, sheet: s.no }); const k = [it.view, it.axis, it.line].join(); if (!chains.has(k)) chains.set(k, []); chains.get(k).push(it); }
        for (const l of chains.values()) { const sum = l.reduce((t, d) => t + d.value, 0), all = Math.max(...l.map((d) => d.b)) - Math.min(...l.map((d) => d.a)); if (sum !== all) bad.push({ message: `${s.no}: a line of dimensions adds up to ${f(sum)}, not ${f(all)}.`, sheet: s.no, values: { sum, all } }); }
    }
    put("dimensions-add", "Dimensions add up", bad, "Every line of dimensions adds up to its overall size.");
    // the same mark is always the same size: in the schedules, and as measured on the drawing
    const size = new Map(); bad = [];
    const same = (kind, mark, w, h, s) => { const k = `${kind} ${mark}`, v = [w, h].map((q) => Math.round(q / 2)).join("x"), was = size.get(k); if (was && was.v !== v) bad.push({ message: `${mark} is ${f(Math.round(w))} x ${f(Math.round(h))} on ${s.no} but another size on ${was.no}.`, sheet: s.no, where: mark }); else if (!was) size.set(k, { v, no: s.no }); };
    for (const s of sheets) {
        for (const q of s.schedule || []) if (q.w) same(q.kind, q.mark, q.w, q.h, s);
        for (const it of s.items) if (it.t === "poly" && it.tag && (it.tag[0] === "column" || it.tag[0] === "footing") && it.tag[2] && it.tag[1]) { const k = s.views[it.view].k, xs = it.loops[0].map((p) => p[0]), ys = it.loops[0].map((p) => p[1]); same(it.tag[0], it.tag[1], (Math.max(...xs) - Math.min(...xs)) / k, (Math.max(...ys) - Math.min(...ys)) / k, s); }
    }
    put("one-mark-one-size", "One mark, one size", bad, "Each mark has the same size on every sheet, as measured from the drawing.");
    // drawn, labelled and listed
    const missing = [], unequal = [];
    for (const s of sheets) {
        if (!s.schedule || s.kind !== "struct") continue;
        const drawn = new Map(), lab = new Set();
        for (const it of s.items) if (it.tag) { const [k, mark, id] = it.tag, n = (s.mult || {})[it.view] || 1; if (k === "label") lab.add(`${mark}|${id}`); else if (id) drawn.set(`${k}|${mark}|${id}`, n); if (k === "panel") lab.add(`${mark}|${id}`); }
        if (!drawn.size) continue;
        const rows = new Map(s.schedule.map((q) => [`${q.kind}|${q.mark}`, q.qty])), cnt = {};
        for (const [k, n] of drawn) { const [kind, mark, id] = k.split("|"); if (!rows.has(`${kind}|${mark}`)) missing.push({ message: `${mark === "undefined" ? "A member" : mark} at ${id} is drawn on ${s.no} but is not in its schedule.`, sheet: s.no, where: id }); if (!lab.has(`${mark}|${id}`)) missing.push({ message: `The ${kind} at ${id} has no mark on ${s.no}.`, sheet: s.no, where: id }); cnt[`${kind}|${mark}`] = (cnt[`${kind}|${mark}`] || 0) + n; }
        for (const [k, q] of rows) if ((cnt[k] || 0) !== q) unequal.push({ message: `${s.no} lists ${q} of ${k.split("|")[1]} but ${cnt[k] || 0} are drawn.`, sheet: s.no, where: k.split("|")[1], values: { listed: q, drawn: cnt[k] || 0 } });
    }
    const ds = sheets.find((s) => /door and window/i.test(s.title));
    if (ds) { const c = {}; for (const s of sheets) for (const it of s.items) if (it.tag && it.tag[0] === "opening") c[it.tag[1]] = (c[it.tag[1]] || 0) + ((s.mult || {})[it.view] || 1); for (const q of ds.schedule) if ((c[q.mark] || 0) !== q.qty) unequal.push({ message: `${ds.no} lists ${q.qty} of ${q.mark} but ${c[q.mark] || 0} are on the plans.`, sheet: ds.no, where: q.mark }); }
    put("all-listed", "Everything drawn has a mark and is in the schedule", missing, "Every column, footing, beam and slab is marked and listed.");
    put("counts-match", "Schedules count what is drawn", unequal, "The numbers in every schedule equal what is drawn.");
    bad = []; const seen = new Set(); sheets.forEach((s, i) => { if (seen.has(s.no)) bad.push({ message: `Sheet number ${s.no} is used twice.`, sheet: s.no }); seen.add(s.no); if (s.no !== `S-${String(i + 1).padStart(2, "0")}` || s.of !== sheets.length) bad.push({ message: `The ${i + 1}${["st", "nd", "rd"][i] || "th"} sheet is numbered ${s.no} (${s.n} of ${s.of}).`, sheet: s.no }); });
    const idx = sheets[0].index || []; if (idx.length !== sheets.length || idx.some((t, i) => t !== sheets[i].title)) bad.push({ message: "The list of sheets on the cover does not match the set.", sheet: "S-01" });
    put("sheet-numbers", "Sheet numbers run in order", bad, `${sheets.length} sheets, none skipped or repeated.`);
    put("floors-agree", "Notes and drawings have the same floors", md.basis.floorsDesigned !== md.floors.length || r.a.levels.length !== md.floors.length + 1 ? [{ message: `The design is for ${md.basis.floorsDesigned} floors but ${md.floors.length} are drawn.`, sheet: S.cover, values: { designed: md.basis.floorsDesigned, drawn: md.floors.length } }] : [], `${md.floors.length} drawn, ${md.basis.floorsDesigned} designed for.`, { sheet: S.cover });
    const grades = new Set(), eds = new Map(); bad = [];
    for (const s of sheets) for (const it of s.items) if (it.t === "text") { for (const g of it.s.matchAll(/\bFe ?(\d{3})/g)) grades.add(g[1]); }
    for (const c of Object.values(CODES)) { if (!eds.has(c.code)) eds.set(c.code, c.edition); else if (eds.get(c.code) !== c.edition) bad.push({ message: `Two editions of ${c.code} are used.` }); }
    if (grades.size > 1) bad.push({ message: `Two steel grades appear in the set: Fe ${[...grades].join(" and Fe ")}.` });
    put("one-grade", "One steel grade and one edition of each code", bad, `Fe ${[...grades][0] || md.basis.fy} throughout; one edition of each code.`);
    const plain = (t) => String(t).toUpperCase().replace(/[^A-Z0-9]/g, ""), pts = new Set(md.grid.x.flatMap((x) => md.grid.y.map((y) => plain(x.id + y.id)))), marks = [...r.columns.marks, ...r.foot.marks, ...r.beams.marks, ...r.slabs.types].map((k) => k.mark);
    put("mark-like-grid", "No mark looks like a place on the grid", marks.filter((k) => pts.has(plain(k))).map((k) => ({ message: `The mark ${k} reads like grid point ${plain(k)}.`, where: k })), "Marks and grid points can't be mixed up.", { sheet: S.grid });
    put("status-line", "Every structural sheet carries the review line", sheets.filter((s) => s.kind === "struct" && !s.items.filter((i) => i.t === "text").map((i) => i.s).join(" ").includes(STATUS)).map((s) => ({ message: `${s.no} does not say that it is for the engineer's review.`, sheet: s.no })), "The line is on every structural sheet.");
    put("labels-clear", "Labels are easy to read", sheets.flatMap((s) => (s.problems || []).map((p) => ({ message: `${s.no}: ${p}.`, sheet: s.no }))), "No label sits on another.", { warn: true });

    // ── what the engineer has to settle ──
    put("soil", "Soil strength", md.basis.soil === "tested" ? [] : [{ message: `The soil value of ${md.basis.sbc} kN/m² is assumed. Get a soil test before digging.` }], "From a soil test.", { sheet: S.foot, warn: true });
    put("open-ground", "Open ground floor", md.basis.openGround ? [{ message: "The ground floor is open for parking. Its columns are designed for 2.5 times the earthquake bending; the engineer must decide if walls or braces are needed too." }] : [], "The ground floor has walls like the floors above.", { sheet: S.grid, warn: true });
    if (r.foot.marks.some((k) => k.type !== "single")) put("shared", "Shared footings", [{ message: "Columns at the plot line share footings with the next columns. The engineer should check these first." }], "", { sheet: S.footD, warn: true });
    if (r.notes.length) put("tanks-place", "Place for the tanks", r.notes.map((t) => ({ message: t })), "", { sheet: S.site, warn: true });
    const un = Object.values(CODES).filter((c) => !c.verifiedBy).length;
    put("codes-verified", "Code values confirmed by an engineer", un ? [{ message: `${un} of ${Object.keys(CODES).length} values taken from the codes have not been confirmed by a licensed engineer. They are listed on the last sheet.` }] : [], "All confirmed.", { warn: true, sheet: sheets[sheets.length - 1].no });
    return out;
}
module.exports = { run };
