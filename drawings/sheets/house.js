/** Sheets 1 to 8: cover, site, floors, terrace, section, elevation, openings. */
const U = require("../model/units");
const { box, hits, grow, unionArea, overlap, area } = require("../model/geom");
const { View, C, L, clean, width } = require("../drawing/sheet");
const { A, sheet, place, gridOn, len, nth, STATUS } = require("./frame");
const { drawFloor, outsideDims, clearOf, stairMap, drawStair } = require("./plan");
const { columnsOf, levelsOf } = require("../analysis/structure");
const IN = (v) => U.inch(v);
const PAD = { l: 30, r: 24, t: 32, b: 24 };
const and = (l) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}`);

/** Built-up and other areas, measured from the model. */
function areas(md) {
    const B = md.building, all = area(box(0, 0, B.width, B.depth)), per = md.floors.map((f) => {
        const open = f.rooms.filter((r) => ["balcony", "sitout", "parking"].includes(r.type));
        const cover = unionArea([...f.rooms, ...f.walls]);
        return { label: f.label, built: Math.min(all, cover), open: open.reduce((s, r) => s + area(r), 0), parking: open.filter((r) => r.type === "parking").reduce((s, r) => s + area(r), 0) };
    });
    return { plot: md.plot.width * md.plot.depth, ground: per[0].built, per, total: per.reduce((s, f) => s + f.built, 0) };
}
const sq = (md) => (u2) => (md.units === "metric" ? `${U.sqm(u2).toFixed(1)} sq m` : `${Math.round(U.sqft(u2)).toLocaleString("en-IN")} sq ft`);

function cover(md, r, list) {
    const s = sheet(md, "Cover, design basis and notes"), B = md.basis, f = len(md);
    s.text(A.x0 + 4, 268, clean(md.project.name, 60) || "Residence", { h: 7.5, font: "B", c: C.navy });
    const n = md.floors.length, park = md.floors[0].rooms.filter((q) => q.type === "parking").length;
    s.text(A.x0 + 4, 258, `${f(md.plot.width)} x ${f(md.plot.depth)} plot, road on the ${String(md.plot.facing).toLowerCase()}. ${n === 1 ? "Ground floor only" : `Ground + ${n - 1} floor${n > 2 ? "s" : ""}`}${md.lift ? ", lift" : ""}${park ? ", car parking" : ""}. Drawing set for the engineer's review.`, { h: 2.5, c: C.grey });
    s.line(A.x0 + 4, 253, A.x1, 253, { w: 0.6, c: C.gold });
    s.text(A.x0 + 4, 244, "Sheets", { h: 3.2, font: "B", c: C.navy });
    const rows = list.map((t, i) => [`S-${String(i + 1).padStart(2, "0")}`, t]), h = Math.ceil(rows.length / 2);
    s.table(A.x0 + 4, 240, [13, 62], [["Sheet", "Title"], ...rows.slice(0, h)]);
    s.table(A.x0 + 83, 240, [13, 62], [["Sheet", "Title"], ...rows.slice(h)]);
    s.text(182, 244, "Design basis", { h: 3.2, font: "B", c: C.navy });
    const ar = areas(md), q = sq(md);
    const basis = [["Item", "Value used"],
        ["Concrete and steel", `M${B.fck}, Fe ${B.fy}${B.fy === 500 ? "D" : ""}`],
        ["Soil", `${B.sbc} kN/m² allowed pressure, ${B.soil === "tested" ? "from a soil test" : "ASSUMED, not tested"}`],
        ["Founding depth", `${f(B.founding)} below ground`],
        ["Floors designed for", `${B.floorsDesigned} (ground${B.floorsDesigned > 1 ? ` + ${B.floorsDesigned - 1}` : " only"})`],
        ["Exposure", B.exposure[0].toUpperCase() + B.exposure.slice(1)],
        ["Clear cover", `Footing ${r.covers.footing}, column ${r.covers.column}, beam ${r.covers.beam}, slab ${r.covers.slab} mm`],
        ["Live load", "Rooms 2, passage, stair and balcony 3, terrace 1.5 kN/m²"],
        ["Earthquake", `Zone ${B.zone}, ductile frame (IS 1893 and IS 13920, 2016)`],
        ["Wind", `${B.wind} m/s basic speed (IS 875 Part 3, 2015)`],
        ["Water tank on roof", B.tankLitres ? `${B.tankLitres.toLocaleString("en-IN")} litres` : "None"],
        ["Built-up area", `${q(ar.total)} on all floors, ground floor ${q(ar.ground)}`]];
    let y = s.table(182, 240, [38, 125], basis, { red: B.soil === "tested" ? [] : [2] });
    if (B.soil !== "tested") {
        s.rect(182, y - 19, 345, y - 4, { w: 0.5, c: C.red, fill: "#FDF1F0" });
        s.text(185, y - 9.5, "The soil value is assumed.", { h: 2.6, font: "B", c: C.red });
        s.para(185, y - 14.5, "Get a soil test before anything is dug. If the result is lower, every footing here changes.", 156, { h: 2.1, c: C.red });
        y -= 19;
    }
    const y1 = Math.min(y - 9, 240 - (h + 1) * 5.6 - 9);
    s.notes(A.x0 + 4, y1, 150, "General notes", [
        "This set was worked out by software from the plan and the values on this sheet. A licensed structural engineer must check it, compare it with their own design, and sign it before any work starts.",
        "Do not measure from the paper: use the written dimensions. If two sheets disagree, stop and ask.",
        "Structural dimensions are to the concrete face; plan dimensions are to the wall face without plaster.",
        "Concrete is to be made to IS 456 with cubes tested; steel is to be ribbed bars to IS 1786.",
        `Lap length ${Math.round(r.ld)} x bar diameter. No more than half the bars of a section are to be lapped in one place.`,
        "Column steel is lapped only in the middle half of a storey, with links at the closer spacing over the lap.",
    ]);
    s.notes(182, y1, 162, "What these drawings do not cover", [
        "The sanctioned building plan. Local rules on open space, height, floor area and parking must be checked with the town authority.",
        "Soil testing, electrical, plumbing, rainwater and fire drawings.",
        ...(md.lift ? ["The lift: its pit, headroom, machine loads and openings must come from the lift maker before the pit is dug."] : []),
        "Changes made on site. A wall, tank or room added later adds load that is not in this design.",
        ...(B.openGround ? ["An open ground floor (parking) shakes more in an earthquake. Columns here are made stronger for it; the engineer must decide whether walls or braces are needed too."] : []),
        ...md.notes.filter((t) => /engineer|decide/i.test(t)).slice(0, 3),
        ...r.notes,
    ]);
    return s;
}

function site(md, r) {
    const s = sheet(md, "Site plan", { kind: "arch", north: true }), P = md.plot, sb = P.setbacks, f = len(md), B = md.building, ar = areas(md), q = sq(md);
    const v = place(s, P.width, P.depth + IN(70), { x0: A.x0, y0: A.y0, x1: 225, y1: A.y1 }, { l: 22, r: 16, t: 16, b: 8 }, 75, "Site plan", { x: -sb.left, y: -sb.front - IN(70) });
    const px0 = -sb.left, py0 = -sb.front, px1 = px0 + P.width, py1 = py0 + P.depth;
    v.rect(px0 - IN(20), py0 - IN(66), px1 + IN(20), py0 - IN(8), { fill: "#EEF0F2", c: C.light, layer: "PLOT" });
    v.text((px0 + px1) / 2, py0 - IN(40), `ROAD (${String(P.facing).toLowerCase()} side)${P.roadWidth ? `, ${f(P.roadWidth)} wide` : ""}`, { h: 2.6, font: "B", al: "c", c: C.grey });
    v.rect(px0, py0, px1, py1, { w: 0.6, dash: [8, 1.5], layer: "PLOT" });
    v.rect(0, 0, B.width, B.depth, { w: L.cut, fill: C.cream, layer: "WALL" }); v.hatch(box(0, 0, B.width, B.depth), IN(20), { layer: "WALL" });
    const park = md.floors[0].rooms.filter((x) => x.type === "parking");
    for (const p of park) v.box(p, { w: L.thin, fill: "#FFFFFF", dash: [2, 1] });
    for (const t of Object.values(r.tanks)) { v.box(grow(t, t.wall), { w: L.edge, c: C.blue, fill: "#EAF1F9", layer: "TANK" }); v.label(t, [{ s: t.name, h: 2.1, c: C.blue }], { out: { x: v.X(px1) + 5, y: v.Y((t.y0 + t.y1) / 2) } }); v.solid(grow(t, t.wall)); }
    for (const p of park) { v.label(p, [{ s: "Parking", h: 2.2 }]); v.solid(p); }
    v.label(box(0, park.length ? Math.max(...park.map((p) => p.y1)) : 0, B.width, B.depth), [{ s: "Building", h: 3.2, font: "B" }, { s: `${f(B.width)} x ${f(B.depth)}`, h: 2.4 }]);
    v.dims("h", py1, [px0, 0, B.width, px1], 6); v.dims("h", py1, [px0, px1], 11.5);
    v.dims("v", px0, [py0, 0, B.depth, py1], -7); v.dims("v", px0, [py0, py1], -12.5);
    const cov = (100 * ar.ground) / ar.plot, far = ar.total / ar.plot;
    s.text(238, 272, "Areas", { h: 3.2, font: "B", c: C.navy });
    let y = s.table(238, 268, [62, 44], [["Item", "Area"], ["Plot", q(ar.plot)], ...ar.per.map((p) => [p.label, q(p.built)]), ["All floors", q(ar.total)], ["Part that is parking", q(ar.per.reduce((t, p) => t + p.parking, 0))], ["Ground covered", `${cov.toFixed(0)}% of the plot`], ["Floor area ratio, before any deductions", far.toFixed(2)]], { al: "lr", bold: [ar.per.length + 2] });
    s.text(238, y - 9, "Open space around the building", { h: 3.2, font: "B", c: C.navy });
    y = s.table(238, y - 13, [62, 44], [["Side", "Distance"], ["Front (road)", f(sb.front)], ["Rear", f(sb.rear)], ["Left, seen from the road", f(sb.left)], ["Right, seen from the road", f(sb.right)]], { al: "lr" });
    const H = md.levels.plinth + md.floors.length * md.levels.storey;
    s.notes(238, y - 10, 106, "Notes", [
        "The boundary was not surveyed. Measure all four sides and both diagonals on site before marking out.",
        "Open space, ground cover and floor area limits differ by town. Check these figures against the local rules before applying for the plan.",
        `The roof is ${f(H)} above the ground, without the parapet.`,
        ...(P.roadWidth ? [] : ["Road width was not given; many towns fix the height and open space by it."]),
        ...(r.tanks.septic ? ["Keep the septic tank and its soak pit well away from any well or bore. Use the town sewer where there is one."] : []),
        ...r.notes,
    ]);
    return s;
}

/** The storeys that are drawn alike share a sheet. */
function floorGroups(md) {
    const out = [];
    md.floors.forEach((f, i) => {
        const key = i === 0 ? "g" : JSON.stringify([f.rooms, f.walls, f.doors, f.windows]);
        const same = out.find((g) => g.key === key);
        if (same) same.is.push(i); else out.push({ key, is: [i] });
    });
    return out.map((g) => ({ i: g.is[0], is: g.is, name: g.is[0] === 0 ? "Ground floor" : and(g.is.map((i) => nth[i].replace(" floor", ""))).replace(/ and (\w)/g, (t, c) => ` and ${c.toLowerCase()}`).replace(/, (\w)/g, (t, c) => `, ${c.toLowerCase()}`) + " floor" }));
}
function floorTitles(md) { return floorGroups(md).map((g) => `${g.name} plan${g.i === 0 && md.floors[0].rooms.some((r) => r.type === "parking") ? " with parking" : ""}`); }
function floors(md) {
    return floorGroups(md).map((g, k) => {
        const s = sheet(md, floorTitles(md)[k], { kind: "arch", north: true }), B = md.building, f = len(md), fl = md.floors[g.i], q = sq(md);
        const at = { x0: A.x0, y0: A.y0, x1: 250, y1: A.y1 }, v = place(s, B.width, B.depth, at, PAD, 75, s.title);
        gridOn(v, md, { top: 23, left: 23 });
        const { rooms } = drawFloor(v, md, g.i);
        outsideDims(v, md, g.i);
        s.text(262, 272, "Rooms", { h: 3.2, font: "B", c: C.navy });
        const list = rooms.filter((r) => r.type !== "lift" && !/^(lift|duct)/i.test(r.name));
        let y = s.table(262, 268, [33, 31, 19], [["Room", "Clear size", "Area"], ...list.map((r) => [r.name, `${f(r.x1 - r.x0)} x ${f(r.y1 - r.y0)}`, q(area(r))])], { al: "llr" });
        const count = {};
        for (const p of [...fl.doors, ...fl.windows]) count[p.mark] = (count[p.mark] || 0) + 1;
        s.text(262, y - 9, `Doors and windows${g.is.length > 1 ? ", each floor" : ""}`, { h: 3.2, font: "B", c: C.navy });
        const marks = Object.keys(md.openings).filter((m) => count[m]);
        y = s.table(262, y - 13, [14, 47, 22], [["Mark", "Opening, wide x high", "Number"], ...marks.map((m) => [m, `${f(md.openings[m].w)} x ${f(md.openings[m].h)}`, String(count[m])])], { al: "llr" });
        const st = md.stair ? [`Stair: ${md.stair.risers[0] + md.stair.risers[1]} risers of ${(U.toInch(md.levels.storey) / (md.stair.risers[0] + md.stair.risers[1])).toFixed(2)}", treads ${f(md.stair.tread)}, flights ${f(md.stair.flight)} wide.`] : [];
        if (y > 60) s.notes(262, y - 9, 82, "Notes", [`Outside walls 9", inside walls 4½" unless drawn thicker. Black squares are columns.`, ...st, ...(s.smaller ? [`Drawn at 1:${s.smaller} because 1:75 does not fit the sheet.`] : []), ...md.notes.filter((t) => t.startsWith(fl.label)).map((t) => t.slice(fl.label.length + 2)).map((t) => t[0].toUpperCase() + t.slice(1)).slice(0, 5)]);
        (s.mult = s.mult || {})[v.id] = g.is.length;
        return s;
    });
}

function terrace(md, r) {
    const s = sheet(md, "Terrace plan", { kind: "arch", north: true }), B = md.building, f = len(md), PT = IN(4.5);
    const v = place(s, B.width, B.depth, { x0: A.x0, y0: A.y0, x1: 250, y1: A.y1 }, PAD, 75, s.title);
    gridOn(v, md, { top: 15, left: 15 });
    v.poly([[[0, 0], [B.width, 0], [B.width, B.depth], [0, B.depth]], [[PT, PT], [B.width - PT, PT], [B.width - PT, B.depth - PT], [PT, B.depth - PT]]], { w: L.cut, fill: C.wall, layer: "WALL" });
    const st = md.stair && md.stair.toTerrace ? md.stair : null, cab = cabinOf(md);
    const slopeTo = [];
    if (cab) {
        const T = IN(9), out = grow(cab, 0), inn = grow(cab, -T), s0 = stairMap(st);
        // the door out: on the side the last step faces, where the terrace is
        const cand = [["x", 0, -1], ["x", 0, 1], ["y", -1, 0], ["y", 1, 0]].map(([along, dx, dy]) => ({ along, dx, dy }));
        const arrive = s0.P(s0.A - st.flight / 2, Math.max(0, s0.arrive / 2)), sides = [{ b: (a, w) => box(cab.x0, a, cab.x0 + T, a + w), free: cab.x0 > IN(40), o: "v", d: arrive[0] - cab.x0, dir: "-" }, { b: (a, w) => box(cab.x1 - T, a, cab.x1, a + w), free: B.width - cab.x1 > IN(40), o: "v", d: cab.x1 - arrive[0], dir: "+" }, { b: (a, w) => box(a, cab.y0, a + w, cab.y0 + T), free: cab.y0 > IN(40), o: "h", d: arrive[1] - cab.y0, dir: "-" }, { b: (a, w) => box(a, cab.y1 - T, a + w, cab.y1), free: B.depth - cab.y1 > IN(40), o: "h", d: cab.y1 - arrive[1], dir: "+" }].filter((q) => q.free).sort((p, q) => p.d - q.d);
        const e = sides[0], w = IN(36), lim = e && (e.o === "v" ? [cab.y0 + T, cab.y1 - T] : [cab.x0 + T, cab.x1 - T]), a = e && Math.round(Math.min(lim[1] - w, Math.max(lim[0], (e.o === "v" ? arrive[1] : arrive[0]) - w / 2))), door = e && e.b(a, w);
        const { outline } = require("../model/geom");
        v.poly(outline([box(out.x0, out.y0, out.x1, inn.y0), box(out.x0, inn.y1, out.x1, out.y1), box(out.x0, out.y0, inn.x0, out.y1), box(inn.x1, out.y0, out.x1, out.y1)], door ? [door] : []), { w: L.cut, fill: C.wall, layer: "WALL" });
        if (md.lift) { v.box(md.lift, { w: L.mid }); v.label(md.lift, [{ s: "Lift", h: 2.2 }]); }
        v.solid(out);
        drawStair(v, md, "top");
        if (door) { const at = e.o === "v" ? [e.dir === "-" ? cab.x0 : cab.x1, (door.y0 + door.y1) / 2] : [(door.x0 + door.x1) / 2, e.dir === "-" ? cab.y0 : cab.y1]; slopeTo.push(at); }
        { const right = B.width - cab.x1 > IN(80), X = right ? v.X(cab.x1) : v.X(cab.x0), y = v.Y(cab.y0) + 5; if (right || cab.x0 > IN(80)) s.leader(X + (right ? -1 : 1), y, X + (right ? 6 : -6), y, "Stair room", { al: right ? "l" : "r" }); else s.text(v.X((cab.x0 + cab.x1) / 2), v.Y(cab.y1) + 2, "Stair room", { h: 2.1, al: "c" }); }
    }
    // rainwater: two halves, each falling to its corners
    const m = B.depth / 2, arrow = (x, y0, y1) => { if (cab && hits(box(x - 2, Math.min(y0, y1), x + 2, Math.max(y0, y1)), grow(cab, IN(6)))) return; v.line(x, y0, x, y1, { w: L.mid, c: C.blue }); const g = Math.sign(y1 - y0); v.poly([[x, y1], [x - IN(4), y1 - g * IN(10)], [x + IN(4), y1 - g * IN(10)]], { fill: C.blue, c: null }); slopeTo.push([x, (y0 + y1) / 2]); };
    for (const x of [B.width * 0.25, B.width * 0.75]) { arrow(x, m - IN(24), IN(40)); arrow(x, m + IN(24), B.depth - IN(40)); }
    for (const [x, y] of [[IN(10), IN(10)], [B.width - IN(10), IN(10)], [IN(10), B.depth - IN(10)], [B.width - IN(10), B.depth - IN(10)]]) { v.circle(x, y, IN(3), { w: L.edge, c: C.blue }); v.solid(box(x - IN(4), y - IN(4), x + IN(4), y + IN(4))); }
    v.label(box(PT, IN(40), B.width - PT, m), [{ s: "Open terrace", h: 2.8, font: "B" }, { s: "slope 1 in 100 to the outlets", h: 2.1 }]);
    v.dims("h", B.depth, md.grid.x.map((g) => g.at), 6); v.dims("h", B.depth, [0, B.width], 11);
    v.dims("v", 0, md.grid.y.map((g) => g.at), -6); v.dims("v", 0, [0, B.depth], -11);
    if (cab) { v.dims("h", 0, [0, cab.x0, cab.x1, B.width], -7); v.dims("v", B.width, [0, cab.y0, cab.y1, B.depth], 7); }
    s.notes(262, 268, 82, "Notes", [
        `Parapet ${f(md.levels.parapet)} high, 4½" brick with a 3" concrete coping.`,
        "Waterproof the slab, then lay it to fall 1 in 100 to the four rainwater outlets (blue circles), with 4\" pipes.",
        ...(cab ? [`Stair room: 9" brick walls on the roof beams, ${f(md.levels.headroom)} high, with a ${f(r.slabs.T)} concrete roof.`] : ["No stair reaches this terrace. Use a fixed ladder with a guard."]),
        ...(md.basis.tankLitres ? [`Water tank: ${md.basis.tankLitres.toLocaleString("en-IN")} litres, ${cab ? "on the roof of the stair room only. The other parts of this slab are not designed for a tank" : "set over a column, on two dwarf walls. The open slab is not designed for a tank"}.`] : []),
        ...(s.smaller ? [`Drawn at 1:${s.smaller} because 1:75 does not fit the sheet.`] : []),
    ]);
    return s;
}
/** The room over the stair (and lift) on the terrace: outside faces. */
function cabinOf(md) {
    if (!md.stair || !md.stair.toTerrace) return null;
    const c = box(md.stair.bay.x0, md.stair.bay.y0, md.stair.bay.x1, md.stair.bay.y1), W = md.building.width, D = md.building.depth;
    // a bay drawn to wall middles grows to the wall's outer face, except at the outside of the house
    const w = grow(c, IN(4.5)), out = { x0: Math.max(0, c.x0 === 0 ? 0 : w.x0), y0: Math.max(0, c.y0 === 0 ? 0 : w.y0), x1: Math.min(W, c.x1 === W ? W : w.x1), y1: Math.min(D, c.y1 === D ? D : w.y1) };
    if (md.lift) { out.x0 = Math.min(out.x0, md.lift.x0 - IN(9)); out.y0 = Math.min(out.y0, md.lift.y0 - IN(9)); out.x1 = Math.max(out.x1, md.lift.x1 + IN(9)); out.y1 = Math.max(out.y1, md.lift.y1 + IN(9)); }
    return out;
}

function levelMark(v, x, z, name, f) {
    const X = v.X(x), Y = v.Y(z), s = v.s;
    const label = z === 0 ? "±0" : `+${f(z)}`;
    s.line(X, Y, X + 9 + width(label, 2.1, "B"), Y, { w: L.thin });
    s.poly([[X + 3, Y], [X + 1.6, Y + 2], [X + 4.4, Y + 2]], { fill: C.ink, c: null });
    s.text(X + 6, Y + 0.9, label, { h: 2.1, font: "B" });
    s.text(X + 11 + width(label, 2.1, "B"), Y + 0.1, name, { h: 2, c: C.grey });
}

function section(md, r) {
    const s = sheet(md, md.stair ? "Section through the stair" : "Section", { kind: "arch" }), f = len(md), LV = md.levels, st = md.stair, B = md.building, n = md.floors.length, fr = r.a;
    const ax = st ? st.along : "y", len0 = ax === "x" ? B.width : B.depth, t = st && stairMap(st);
    // the cut runs along the first flight; what is seen beyond is drawn light
    const at = st ? (ax === "x" ? t.P(st.flight / 2, 0)[1] : t.P(st.flight / 2, 0)[0]) : Math.round((md.grid.x[0].at + md.grid.x[1].at) / 2);
    const top = LV.plinth + n * LV.storey, cab = cabinOf(md), hi = cab ? top + LV.headroom + IN(5) : top + LV.parapet, low = md.basis.founding;
    const v = place(s, len0, hi + low, A, { l: 34, r: 40, t: 14, b: 18 }, 50, s.title, { x: 0, y: -low });
    const seg = (q) => (ax === "x" ? [q.x0, q.x1] : [q.y0, q.y1]), on = (q) => (ax === "x" ? q.y0 <= at && q.y1 >= at : q.x0 <= at && q.x1 >= at);
    const conc = { w: L.cut, fill: "#C3C9D0", layer: "SLAB_STEEL" }, bw = { w: L.cut, fill: C.wall, layer: "WALL" };
    v.rect(-IN(70), -IN(6), len0 + IN(70), 0, { fill: "#E9E4DA", c: null }); v.line(-IN(70), 0, len0 + IN(70), 0, { w: 0.7 });
    // plinth filling and floor
    v.rect(0, 0, len0, LV.plinth - IN(4), { fill: C.cream, c: C.light, w: L.thin }); v.rect(0, LV.plinth - IN(4), len0, LV.plinth, { w: L.edge, fill: "#DADDE0" });
    // columns and footings seen beyond the cut
    const cols = columnsOf(md), row = (ax === "x" ? md.grid.y : md.grid.x).map((g) => ({ id: g.id, d: Math.abs(g.at - at) })).sort((p, q) => p.d - q.d)[0].id, D = r.sizes;
    for (const c of cols.filter((q) => (ax === "x" ? q.gy : q.gx) === row)) {
        const [a, b] = seg(c), foot = r.foot.placed.find((q) => q.cols.includes(c.id)), [p, q] = seg(foot.r), ds = { w: L.thin, c: C.grey, dash: [2, 1] };
        v.rect(p, -low, q, -low + foot.D, { ...ds, layer: "FOOTING" }); v.rect(p - IN(3), -low - IN(6), q + IN(3), -low, { ...ds, layer: "FOOTING" });
        v.line(a, -low + foot.D, a, LV.plinth, { ...ds, layer: "COLUMN" }); v.line(b, -low + foot.D, b, LV.plinth, { ...ds, layer: "COLUMN" });
        for (let i = 0; i < n; i++) v.rect(a, LV.plinth + i * LV.storey, b, LV.plinth + (i + 1) * LV.storey - D.slab, { ...ds, layer: "COLUMN" });
    }
    const bay = st ? seg(st) : null, inBay = st && on(st.bay);
    for (let i = 0; i < n; i++) {
        const z0 = LV.plinth + i * LV.storey, z1 = z0 + LV.storey, fl = md.floors[i], under = z1 - D.slab;
        // cut walls, with the openings in them
        for (const w of fl.walls.filter(on)) {
            const [a, b] = seg(w), rail = w.kind === "rail", o = [...fl.doors, ...fl.windows].find((q) => on(q) && hits(q, w));
            if (rail) { v.rect(a, z0, b, z0 + LV.parapet, bw); continue; }
            if (!o) v.rect(a, z0, b, under, bw);
            else { const m = md.openings[o.mark], lin = z0 + m.sill + m.h; if (m.sill) v.rect(a, z0, b, z0 + m.sill, bw); v.rect(a, lin, b, lin + IN(6), conc); if (under > lin + IN(6)) v.rect(a, lin + IN(6), b, under, bw); if (o.along !== ax) { const c = (a + b) / 2; for (const e of [-IN(1), IN(1)]) v.line(c + e, z0 + m.sill, c + e, lin, { w: L.thin, c: C.blue, layer: "OPENING" }); } }
        }
        const last = i === n - 1, open = inBay && (!last || st.toTerrace);
        const parts = open ? [[0, bay[0]], [bay[1], len0]] : [[0, len0]];
        for (const [a, b] of parts) if (b > a) v.rect(a, under, b, z1, conc);
        const lv = last ? "roof" : `f${i + 1}`;
        for (const q of fr.beams.filter((b) => b.level === lv && (b.o === "h") !== (ax === "x") && b.a <= at && b.b >= at)) v.rect(q.at - q.bw / 2, z1 - q.D, q.at + q.bw / 2, under, conc);
        for (const rm of fl.rooms.filter((q) => on(q) && q.type !== "stairs" && !/lift|duct/i.test(q.name))) { const [a, b] = seg(rm); const p = { x0: v.X(a) + 1, x1: v.X(b) - 1, y0: v.Y(z0) + 2, y1: v.Y(under) - 6 }; s.label((p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2, [{ s: rm.name, h: 2.3, font: "B" }], p, { out: { x: (p.x0 + p.x1) / 2, y: p.y0 + 3 } }); }
    }
    for (const q of fr.beams.filter((b) => b.level === "plinth" && (b.o === "h") !== (ax === "x") && b.a <= at && b.b >= at)) v.rect(q.at - q.bw / 2, -q.D, q.at + q.bw / 2, 0, conc);
    // the stair
    if (inBay) {
        const waist = r.stair.waist, rise = LV.storey / (st.risers[0] + st.risers[1]), V = (q) => { const p = t.P(0, q); return ax === "x" ? p[0] : p[1]; }, up = st.toTerrace ? n : n - 1;
        for (let i = 0; i < up; i++) {
            const z0 = LV.plinth + i * LV.storey, mid = z0 + st.risers[0] * rise, z1 = z0 + LV.storey;
            const flight = (v0, z, count, dir, o) => {
                const pts = [];
                let a = v0, h = z;
                for (let k = 0; k < count; k++) { pts.push([V(a), h]); h += rise; pts.push([V(a), h]); if (k < count - 1) a += dir * st.tread; }
                const run = (count - 1) * st.tread, sl = Math.hypot(run, (count - 1) * rise) / (run || 1), drop = waist * sl;
                // its underside runs parallel to the inner corners of the steps, one waist below them
                const low = z <= LV.plinth ? Math.min(run, (drop / rise) * st.tread) : 0;
                v.poly([...pts, [V(a), h - rise - drop], [V(v0 + dir * low), z <= LV.plinth ? z : z - drop]], o);
            };
            flight(t.land, mid, st.risers[1], -1, { w: L.thin, c: C.grey, fill: "#F1F2F4", layer: "STAIR" });
            flight(t.start, z0, st.risers[0], 1, { ...conc, layer: "STAIR" });
            const [a, b] = [V(t.land), V(t.Lr)].sort((p, q) => p - q);
            v.rect(a, mid - waist, b, mid, { ...conc, layer: "STAIR" });
            if (t.arrive > 0) { const [c, d] = [V(0), V(t.arrive)].sort((p, q) => p - q); v.rect(c, z1 - waist, d, z1, { ...conc, layer: "STAIR" }); }
        }
    }
    // the roof edge, the stair room and the tank on it
    for (const [a, b] of [[0, IN(4.5)], [len0 - IN(4.5), len0]]) if (!(cab && inBay && hits({ x0: a, x1: b, y0: 0, y1: 1 }, { x0: seg(cab)[0], x1: seg(cab)[1], y0: 0, y1: 1 }))) { v.rect(a, top, b, top + LV.parapet - IN(3), bw); v.rect(a - IN(1), top + LV.parapet - IN(3), b + IN(1), top + LV.parapet, conc); }
    if (cab) {
        const [a, b] = seg(cab), z = top + LV.headroom, T = IN(9);
        v.rect(a, top, a + T, z, bw); v.rect(b - T, top, b, z, bw); v.rect(a - IN(6), z, b + IN(6), z + IN(5), conc);
        if (md.basis.tankLitres) s.text(v.X((a + b) / 2), v.Y(z + IN(5)) + 2.5, `${md.basis.tankLitres.toLocaleString("en-IN")} litre water tank on this roof`, { h: 2.1, al: "c", c: C.blue });
    }
    const X = len0 + IN(16);
    levelMark(v, X, 0, "Ground", f); levelMark(v, X, LV.plinth, "Ground floor", f);
    for (let i = 1; i <= n; i++) levelMark(v, X, LV.plinth + i * LV.storey, i === n ? "Terrace" : nth[i], f);
    levelMark(v, X, top + LV.parapet, "Parapet", f);
    if (cab && LV.headroom + IN(5) - LV.parapet > IN(12)) levelMark(v, X, top + LV.headroom + IN(5), "Stair room roof", f);
    v.dims("v", 0, [-low, 0, LV.plinth, ...md.floors.map((q, i) => LV.plinth + (i + 1) * LV.storey), ...(cab ? [top + LV.headroom] : [top + LV.parapet])], -9);
    v.dims("v", 0, [-low, cab ? top + LV.headroom : top + LV.parapet], -16);
    v.dims("h", -low, [0, ...(ax === "x" ? md.grid.x : md.grid.y).map((g) => g.at), len0], -9);
    s.heading((v.X(0) + v.X(len0)) / 2, A.y1 - 5, `Section along the ${st ? "stair's first flight" : "house"}, 1:${v.scale}`);
    return s;
}

function elevation(md) {
    const s = sheet(md, "Front elevation", { kind: "arch" }), f = len(md), LV = md.levels, B = md.building, n = md.floors.length, top = LV.plinth + n * LV.storey, cab = cabinOf(md), hi = top + (cab ? LV.headroom + IN(5) : LV.parapet);
    const v = place(s, B.width, hi, A, { l: 34, r: 42, t: 16, b: 20 }, 50, s.title);
    v.rect(-IN(60), -IN(5), B.width + IN(60), 0, { fill: "#E9E4DA", c: null });
    if (cab) { v.rect(cab.x0, top, cab.x1, top + LV.headroom, { w: L.thin, fill: "#F5F5F2" }); v.rect(cab.x0 - IN(6), top + LV.headroom, cab.x1 + IN(6), top + LV.headroom + IN(5), { w: L.thin, fill: "#E4E6E8" }); }
    v.rect(0, 0, B.width, LV.plinth, { w: L.edge, fill: "#DCD5C7" });
    for (let i = 0; i < n; i++) {
        const z0 = LV.plinth + i * LV.storey, z1 = z0 + LV.storey, fl = md.floors[i], open = fl.rooms.filter((r) => ["parking", "balcony", "sitout"].includes(r.type) && r.y0 < IN(12));
        v.rect(0, z0, B.width, z1, { w: L.edge, fill: "#FAF8F3" });
        // what stands back from the front face: darker, and with its own openings
        const front = (q) => q.y0 < IN(10), backs = open.map((r) => ({ r, y: r.y1 }));
        for (const { r, y } of backs) {
            const x0 = Math.max(r.x0, 0), x1 = Math.min(r.x1, B.width);
            v.rect(x0, z0, x1, z1 - IN(12), { w: L.thin, fill: "#DFE3E6" });
            for (const p of [...fl.doors, ...fl.windows]) if (p.along === "x" && p.y0 >= y - IN(12) && p.y1 <= y + IN(12) && p.x0 >= x0 - 1 && p.x1 <= x1 + 1) opening(v, md, p, z0, true);
            if (r.type !== "parking") v.rect(x0, z0, x1, z0 + LV.parapet, { w: L.edge, fill: "#F0EBDD" });
        }
        for (const c of columnsOf(md)) if (c.y0 < IN(12) && backs.some((b) => c.x1 > b.r.x0 && c.x0 < b.r.x1)) v.rect(c.x0, z0, c.x1, z1 - IN(12), { w: L.thin, fill: "#F3F0E8" });
        for (const p of [...fl.doors, ...fl.windows]) if (p.along === "x" && front(p) && !open.some((r) => p.x0 >= r.x0 && p.x1 <= r.x1)) { opening(v, md, p, z0, false); if (md.openings[p.mark].sill) v.rect(p.x0 - IN(6), z0 + md.openings[p.mark].sill + md.openings[p.mark].h, p.x1 + IN(6), z0 + md.openings[p.mark].sill + md.openings[p.mark].h + IN(4), { w: L.mid, fill: "#EDE7D8" }); }
        v.rect(-IN(1), z1 - IN(5), B.width + IN(1), z1, { w: L.mid, fill: "#EDE7D8" });
    }
    v.rect(0, top, B.width, top + LV.parapet - IN(3), { w: L.edge, fill: "#FAF8F3" }); v.rect(-IN(2), top + LV.parapet - IN(3), B.width + IN(2), top + LV.parapet, { w: L.edge, fill: "#EDE7D8" });
    v.line(-IN(60), 0, B.width + IN(60), 0, { w: 0.7 });
    const X = B.width + IN(16);
    levelMark(v, X, 0, "Ground", f); levelMark(v, X, LV.plinth, "Ground floor", f);
    for (let i = 1; i <= n; i++) levelMark(v, X, LV.plinth + i * LV.storey, i === n ? "Terrace" : nth[i], f);
    levelMark(v, X, top + LV.parapet, "Parapet", f);
    if (cab && LV.headroom + IN(5) - LV.parapet > IN(12)) levelMark(v, X, top + LV.headroom + IN(5), "Stair room roof", f);
    v.dims("v", 0, [0, LV.plinth, ...md.floors.map((q, i) => LV.plinth + (i + 1) * LV.storey), top + LV.parapet], -8); v.dims("v", 0, [0, top + LV.parapet], -15);
    v.dims("h", 0, [0, B.width], -9);
    s.heading((v.X(0) + v.X(B.width)) / 2, A.y1 - 5, `Seen from the road (${String(md.plot.facing).toLowerCase()}), 1:${v.scale}`);
    s.para(A.x0 + 4, 16, "Shapes and positions follow the plans exactly. Finishes, colours and mouldings are the architect's choice.", 300, { h: 2.1, c: C.grey });
    return s;
}
function opening(v, md, p, z0, back) {
    const m = md.openings[p.mark], a = z0 + m.sill, b = a + m.h, door = !m.sill, glass = { w: L.mid, fill: back ? "#C7D3DD" : "#D8E5EE", layer: "OPENING" };
    if (door) { v.rect(p.x0, a, p.x1, b, { ...glass, fill: p.swing === "open" ? "#C9CED3" : p.swing === "slide" ? "#C7D3DD" : "#B58A5C" }); if (p.swing !== "open") v.rect(p.x0 + IN(4), a + IN(5), p.x1 - IN(4), b - IN(5), { w: L.hair, layer: "OPENING" }); return; }
    v.rect(p.x0, a, p.x1, b, glass);
    const n = Math.max(1, Math.round((p.x1 - p.x0) / IN(24)));
    for (let i = 1; i < n; i++) { const x = p.x0 + ((p.x1 - p.x0) * i) / n; v.line(x, a, x, b, { w: L.thin, layer: "OPENING" }); }
}

function openings(md) {
    const s = sheet(md, "Door and window schedule", { kind: "arch" }), f = len(md), marks = Object.keys(md.openings), tot = {}, per = md.floors.map((fl) => { const c = {}; for (const p of [...fl.doors, ...fl.windows]) { c[p.mark] = (c[p.mark] || 0) + 1; tot[p.mark] = (tot[p.mark] || 0) + 1; } return c; });
    const used = marks.filter((m) => tot[m]), sc = 50, cell = 41, per7 = 8;
    let x = A.x0 + 4, y = 262;
    used.forEach((m, i) => {
        const o = md.openings[m], w = U.mm(o.w) / sc, base = y - 56, v = new View(s, { ox: x + 4 + (cell - 10 - w) / 2, oy: base, scale: sc, name: m }), door = !o.sill;
        s.line(x, base, x + cell - 4, base, { w: L.edge });
        v.rect(0, o.sill, o.w, o.sill + o.h, { w: L.cut, fill: door ? (/^O/.test(m) ? "#FFFFFF" : /glazed/i.test(o.name) ? "#DCE8F0" : "#EBDCC5") : "#DCE8F0", layer: "OPENING" });
        if (!/^O/.test(m)) v.rect(IN(3), o.sill + (door ? 0 : IN(3)), o.w - IN(3), o.sill + o.h - IN(3), { w: L.thin, layer: "OPENING" });
        if (!door) { const n = o.w >= U.feet(5) ? 3 : o.w >= U.feet(3) ? 2 : 1; for (let k = 1; k < n; k++) v.line((o.w * k) / n, o.sill, (o.w * k) / n, o.sill + o.h, { w: L.mid, layer: "OPENING" }); }
        v.dims("h", 0, [0, o.w], -5); v.dims("v", 0, o.sill ? [0, o.sill, o.sill + o.h] : [0, o.h], -3.4);
        s.text(x + cell / 2 - 1, y - 2, m, { h: 3, font: "B", al: "c", c: door ? C.gold : C.blue });
        x += cell;
        if ((i + 1) % per7 === 0) { x = A.x0 + 4; y -= 72; }
    });
    s.scaleText = `1:${sc}`;
    const ty = Math.min(y - 74, 262 - 74 * Math.ceil(used.length / per7)) + (used.length % per7 === 0 ? 72 : 0);
    const cols = md.floors.map((fl, i) => ["Ground", "First", "Second", "Third"][i]);
    s.table(A.x0 + 4, ty, [16, 82, 26, 26, 26, ...cols.map(() => 18), 18], [["Mark", "What it is", "Width", "Height", "Sill above floor", ...cols, "Total"], ...used.map((m) => { const o = md.openings[m]; return [m, clean(o.name, 70), f(o.w), f(o.h), o.sill ? f(o.sill) : "-", ...per.map((c) => String(c[m] || 0)), String(tot[m])]; })], { al: "ll" + "r".repeat(4 + cols.length) });
    s.schedule = used.map((m) => ({ kind: "opening", mark: m, qty: tot[m], per: per.map((c) => c[m] || 0) }));
    s.para(A.x0 + 4, ty - 5.6 * (used.length + 1) - 6, "Sizes are of the opening in the wall, without the frame. Measure every opening on site before ordering. Window grills and glass as chosen by the owner.", 320, { h: 2.1 });
    return s;
}
module.exports = { cover, site, floors, floorTitles, floorGroups, terrace, section, elevation, openings, areas, cabinOf, sq };
