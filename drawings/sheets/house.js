/** Sheets 1 to 8: cover, site, floors, terrace, section, elevation, openings. */
const U = require("../model/units");
const { box, hits, grow, unionArea, overlap, area } = require("../model/geom");
const { View, C, L, clean, fitScale, width } = require("../drawing/sheet");
const { A, sheet, place, gridOn, len, nth, STATUS } = require("./frame");
const { drawFloor, outsideDims, clearOf, stairMap, drawStair } = require("./plan");
const { axo, whole } = require("./axo");
const M = require("./patterns");
const { face, faceOf, bestSide, parkOf, RAIL, KERB, K } = require("./faces");
const { plinthDetail, parapetDetail } = require("./details");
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

function cover(md, r, list, sheets = []) {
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
    const e1 = s.notes(A.x0 + 4, y1, 150, "General notes", [
        "This set was worked out by software from the plan and the values on this sheet. A licensed structural engineer must check it, compare it with their own design, and sign it before any work starts.",
        "Do not measure from the paper: use the written dimensions. If two sheets disagree, stop and ask.",
        "Structural dimensions are to the concrete face; plan dimensions are to the wall face without plaster.",
        "Concrete is to be made to IS 456 with cubes tested; steel is to be ribbed bars to IS 1786.",
        `Lap length ${Math.round(r.ld)} x bar diameter. No more than half the bars of a section are to be lapped in one place.`,
        "Column steel is lapped only in the middle half of a storey, with links at the closer spacing over the lap.",
    ]);
    const e2 = s.notes(182, y1, 162, "What these drawings do not cover", [
        "The sanctioned building plan. Local rules on open space, height, floor area and parking must be checked with the town authority.",
        "Soil testing, electrical, plumbing, rainwater and fire drawings.",
        ...(md.lift ? ["The lift: its pit, headroom, machine loads and openings must come from the lift maker before the pit is dug."] : []),
        "Changes made on site. A wall, tank or room added later adds load that is not in this design.",
        ...(B.openGround ? ["An open ground floor (parking) shakes more in an earthquake. Columns here are made stronger for it; the engineer must decide whether walls or braces are needed too."] : []),
        ...md.notes.filter((t) => /engineer|decide/i.test(t)).slice(0, 3),
        ...r.notes,
    ]);
    // the house, then each floor with its walls cut
    const low = A.y0 + 4, high = Math.min(e1, e2) - 5, fl = sheets.filter((q) => q.cutaway).map((q) => q.cutaway).slice(0, 4);
    if (high - low > 38) {
        s.line(A.x0 + 4, high + 2, A.x1, high + 2, { w: L.thin, c: C.light });
        const n0 = fl.length + 1, w = (A.x1 - A.x0 - 4) / n0;
        const cell = (i) => ({ x0: A.x0 + 4 + i * w + 3, x1: A.x0 + 4 + (i + 1) * w - 3, y0: low + 7, y1: high - 1 });
        whole(s, md, cell(0), cab3(md)); s.text(A.x0 + 4 + w / 2, low + 1, "The house from the road", { h: 2.4, font: "B", al: "c", c: C.navy });
        fl.forEach((q, i) => { axo(s, md, q.i, cell(i + 1), q.pieces, stairMap); s.text(A.x0 + 4 + (i + 1.5) * w, low + 1, q.name, { h: 2.4, font: "B", al: "c", c: C.navy }); });
    }
    return s;
}

/** The compound wall with its gates, the paved way in, and planting where the open space allows it. */
function yard(v, md, [x0, y0, x1, y1], tanks) {
    const T = IN(4.5), B = md.building, W = x1 - x0, wl = { w: L.edge, fill: C.wall, layer: "WALL" }, park = md.floors[0].rooms.filter((r) => r.type === "parking" && r.y0 < IN(12));
    const big = Math.min(IN(120), W - IN(90)), mid = park.length ? (park[0].x0 + park[0].x1) / 2 : x0 + W * 0.35, g0 = Math.round(Math.min(Math.max(mid - big / 2, x0 + IN(14)), x1 - big - IN(62))), g1 = g0 + big, w0 = Math.min(g1 + IN(14), x1 - IN(50)), w1 = w0 + IN(36), gate = W > IN(200);
    if (gate) {
        const pv = { w: L.hair, c: C.light, layer: "PLOT" }, a = park.length ? Math.max(0, park[0].x0) : g0, b = park.length ? Math.min(B.width, park[0].x1) : g1;
        v.rect(Math.min(a, g0), y0, Math.max(b, w1), 0, { fill: "#F1F1EE", c: null });
        for (let x = Math.min(a, g0); x <= Math.max(b, w1) + 1; x += IN(24)) v.line(x, y0 + T, x, 0, pv);
        for (let y = y0 + IN(24); y < 0; y += IN(24)) v.line(Math.min(a, g0), y, Math.max(b, w1), y, pv);
    }
    v.poly([[[x0, y0], [x1, y0], [x1, y1], [x0, y1]], [[x0 + T, y0 + T], [x1 - T, y0 + T], [x1 - T, y1 - T], [x0 + T, y1 - T]]], wl);
    if (gate) for (const [a, b, leaves] of [[g0, g1, 2], [w0, w1, 1]]) {
        v.rect(a, y0 - 2, b, y0 + T + 2, { fill: "#F1F1EE", c: null });
        for (const x of [a - IN(9), b]) v.rect(x, y0, x + IN(9), y0 + IN(9), { w: L.edge, fill: C.ink, layer: "WALL" });
        const w = (b - a) / leaves, o = { w: L.mid, layer: "OPENING" }, y = y0 + T;
        const up = Math.min(w, -y - IN(2)), ang = Math.acos(Math.max(0, 1 - 0)) + Math.asin(Math.min(1, up / w)), px = w * Math.cos(ang), py = w * Math.sin(ang);
        v.line(a, y, a + px, y + py, o); v.arc(a, y, w, 0, (ang * 180) / Math.PI, { w: L.hair, layer: "OPENING" });
        if (leaves === 2) { v.line(b, y, b - px, y + py, o); v.arc(b, y, w, 180 - (ang * 180) / Math.PI, (ang * 180) / Math.PI, { w: L.hair, layer: "OPENING" }); }
        v.s.text(v.X((a + b) / 2), v.Y(y0) - 3, leaves === 2 ? "Gate" : "Wicket", v.o({ h: 2, al: "c", c: C.grey }));
    }
    // small trees, only where one fits clear of the house, the tanks and the way in
    const R = IN(15), put = (x, y) => { const q = box(x - R, y - R, x + R, y + R); if (hits(q, box(0, 0, B.width, B.depth)) || tanks.some((t) => hits(grow(t, IN(18)), q)) || q.x0 < x0 + T || q.x1 > x1 - T || q.y0 < y0 + T || q.y1 > y1 - T) return; if (gate && y < 0 && x > Math.min(0, g0) - R && x < Math.max(B.width, w1) + R) return; const n = 9; v.poly(Array.from({ length: n * 6 }, (_, i) => { const a = (i * 2 * Math.PI) / (n * 6), k = R * (0.88 + 0.12 * Math.abs(Math.sin((a * n) / 2))); return [x + k * Math.cos(a), y + k * Math.sin(a)]; }), { w: L.hair, c: "#4F7A5A", fill: "#E9F1E8", layer: "DETAIL" }); for (let i = 0; i < 6; i++) v.line(x, y, x + R * 0.6 * Math.cos(i * 1.05), y + R * 0.6 * Math.sin(i * 1.05), { w: L.hair, c: "#4F7A5A", layer: "DETAIL" }); v.solid(q); };
    for (let k = 0; k < 6; k++) { const y = y1 - T - R - IN(6), x = x0 + T + R + IN(6) + k * ((W - 2 * T - 2 * R - IN(12)) / 5); put(x, y); }
    for (const y of [B.depth * 0.3, B.depth * 0.7]) for (const x of [x0 / 2, (B.width + x1) / 2]) put(x, y);
}
function site(md, r) {
    const s = sheet(md, "Site plan", { kind: "arch", north: true }), P = md.plot, sb = P.setbacks, f = len(md), B = md.building, ar = areas(md), q = sq(md);
    const v = place(s, P.width, P.depth + IN(70), { x0: A.x0, y0: A.y0, x1: 225, y1: A.y1 }, { l: 22, r: 16, t: 16, b: 8 }, 75, "Site plan", { x: -sb.left, y: -sb.front - IN(70) });
    const px0 = -sb.left, py0 = -sb.front, px1 = px0 + P.width, py1 = py0 + P.depth;
    v.rect(px0 - IN(20), py0 - IN(66), px1 + IN(20), py0 - IN(8), { fill: "#EEF0F2", c: C.light, layer: "PLOT" });
    v.text((px0 + px1) / 2, py0 - IN(40), `ROAD (${String(P.facing).toLowerCase()} side)${P.roadWidth ? `, ${f(P.roadWidth)} wide` : ""}`, { h: 2.6, font: "B", al: "c", c: C.grey });
    v.rect(px0, py0, px1, py1, { w: 0.6, dash: [8, 1.5], layer: "PLOT" });
    yard(v, md, [px0, py0, px1, py1], Object.values(r.tanks));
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
    const e = s.notes(238, y - 10, 106, "Notes", [
        "The gates, paving and planting are suggestions. The compound wall is built inside the boundary line.",
        "The boundary was not surveyed. Measure all four sides and both diagonals on site before marking out.",
        "Open space, ground cover and floor area limits differ by town. Check these figures against the local rules before applying for the plan.",
        `The roof is ${f(H)} above the ground, without the parapet.`,
        ...(P.roadWidth ? [] : ["Road width was not given; many towns fix the height and open space by it."]),
        ...(r.tanks.septic ? ["Keep the septic tank and its soak pit well away from any well or bore. Use the town sewer where there is one."] : []),
        ...r.notes,
    ]);
    if (e - A.y0 > 56) { whole(s, md, { x0: 240, y0: A.y0 + 7, x1: 343, y1: Math.min(e - 5, A.y0 + 108) }, cab3(md)); s.text(291, A.y0 + 1.5, "The house on its plot, seen from the road. Not to scale.", { h: 2, al: "c", c: C.grey }); }
    return s;
}

const cab3 = (md) => cabinOf(md);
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
        const { rooms, pieces } = drawFloor(v, md, g.i, { same: g.is.slice(1) });
        outsideDims(v, md, g.i); cutMark(v, md);
        s.cutaway = { i: g.i, pieces, name: g.name };
        s.text(262, 272, "Rooms", { h: 3.2, font: "B", c: C.navy });
        const list = rooms.filter((r) => r.type !== "lift" && !/^(lift|duct)/i.test(r.name));
        let y = s.table(262, 268, [33, 31, 19], [["Room", "Clear size", "Area"], ...list.map((r) => [r.name, `${f(r.x1 - r.x0)} x ${f(r.y1 - r.y0)}`, q(area(r))])], { al: "llr" });
        const count = {};
        for (const p of [...fl.doors, ...fl.windows]) count[p.mark] = (count[p.mark] || 0) + 1;
        s.text(262, y - 9, `Doors and windows${g.is.length > 1 ? ", each floor" : ""}`, { h: 3.2, font: "B", c: C.navy });
        const marks = Object.keys(md.openings).filter((m) => count[m]);
        y = s.table(262, y - 13, [14, 47, 22], [["Mark", "Opening, wide x high", "Number"], ...marks.map((m) => [m, `${f(md.openings[m].w)} x ${f(md.openings[m].h)}`, String(count[m])])], { al: "llr" });
        const st = md.stair ? [`Stair: ${md.stair.risers[0] + md.stair.risers[1]} risers of ${(U.toInch(md.levels.storey) / (md.stair.risers[0] + md.stair.risers[1])).toFixed(2)}", treads ${f(md.stair.tread)}, flights ${f(md.stair.flight)} wide.`] : [];
        if (y > 60) y = s.notes(262, y - 9, 82, "Notes", [`Outside walls 9", inside walls 4½" unless drawn thicker. Black squares are columns. Furniture shows the use of a room only.`, ...st, ...(g.i === 0 && parkOf(md) < md.levels.plinth ? [`The parking floor is ${f(parkOf(md))} above the ground and the house floor ${f(md.levels.plinth)}: steps lead up. Slope the parking to the road.`] : []), ...(md.stair ? [`A and A mark where the section is cut.`] : []), ...(s.smaller ? [`Drawn at 1:${s.smaller} because 1:75 does not fit the sheet.`] : []), ...md.notes.filter((t) => t.startsWith(fl.label)).map((t) => t.slice(fl.label.length + 2)).map((t) => t[0].toUpperCase() + t.slice(1)).slice(0, 5)]);
        // the same floor from above, in what is left of the column
        if (y - 14 > A.y0 + 34) { const e = axo(s, md, g.i, { x0: 258, y0: A.y0 + 7, x1: 345, y1: Math.min(y - 6, A.y0 + 100) }, pieces, stairMap); s.text((e.box.x0 + e.box.x1) / 2, A.y0 + 1.5, "Seen from the front, walls cut at 4'. Not to scale.", { h: 2, al: "c", c: C.grey }); }
        (s.mult = s.mult || {})[v.id] = g.is.length;
        return s;
    });
}

/** Where the section is cut: along which way, and at what distance. */
function cutOf(md) {
    const st = md.stair, t = st && stairMap(st), ax = st ? st.along : "y";
    return { ax, at: st ? (ax === "x" ? t.P(st.flight / 2, 0)[1] : t.P(st.flight / 2, 0)[0]) : Math.round((md.grid.x[0].at + md.grid.x[1].at) / 2) };
}
/** The two A's on a plan, at the ends of the cut, pointing the way the section looks. */
function cutMark(v, md) {
    const { ax, at } = cutOf(md), s = v.s, B = md.building, X = ax === "x";
    for (const end of [0, 1]) {
        const base = X ? (end ? v.X(B.width) : v.X(0)) : end ? v.Y(B.depth) : v.Y(0), sg = end ? 1 : -1, q = X ? v.Y(at) : v.X(at);
        const spot = (o) => { const p = base + sg * o; return X ? { x0: p - 3.4, x1: p + 3.4, y0: q - 1, y1: q + 8 } : { x0: q - 1, x1: q + 8, y0: p - 3.4, y1: p + 3.4 }; };
        const o = [16.5, 18, 19.5, 21, 14, 12, 24, 26, 28, 30, 4].find((k) => s.clear(spot(k), 0.2, false)) || 18, p = base + sg * o, ln = { w: 0.6, c: C.red, layer: "TEXT" };
        if (X) { s.line(p - 3, q, p + 3, q, v.o(ln)); s.poly([[p - 1.3, q + 0.2], [p + 1.3, q + 0.2], [p, q + 2.8]], v.o({ fill: C.red, c: null, layer: "TEXT" })); s.text(p, q + 4, "A", v.o({ h: 2.8, font: "B", al: "c", c: C.red, bg: true })); }
        else { s.line(q, p - 3, q, p + 3, v.o(ln)); s.poly([[q + 0.2, p - 1.3], [q + 0.2, p + 1.3], [q + 2.8, p]], v.o({ fill: C.red, c: null, layer: "TEXT" })); s.text(q + 5.2, p - 1.4, "A", v.o({ h: 2.8, font: "B", al: "c", c: C.red, bg: true })); }
    }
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
    v.label(box(PT, IN(40), B.width - PT, m), [{ s: "Open terrace", h: 2.8, font: "B" }, { s: "slope 1 in 100 to the outlets", h: 2.1 }], { text: { bg: true } });
    v.dims("h", B.depth, md.grid.x.map((g) => g.at), 6); v.dims("h", B.depth, [0, B.width], 11);
    v.dims("v", 0, md.grid.y.map((g) => g.at), -6); v.dims("v", 0, [0, B.depth], -11);
    if (cab) { v.dims("h", 0, [0, cab.x0, cab.x1, B.width], -7); v.dims("v", B.width, [0, cab.y0, cab.y1, B.depth], 7); }
    const e = s.notes(262, 268, 82, "Notes", [
        `Parapet ${f(md.levels.parapet)} high, 4½" brick with a 3" concrete coping.`,
        "Waterproof the slab, then lay it to fall 1 in 100 to the four rainwater outlets (blue circles), with 4\" pipes.",
        ...(cab ? [`Stair room: 9" brick walls on the roof beams, ${f(md.levels.headroom)} high, with a ${f(r.slabs.T)} concrete roof.`] : ["No stair reaches this terrace. Use a fixed ladder with a guard."]),
        ...(md.basis.tankLitres ? [`Water tank: ${md.basis.tankLitres.toLocaleString("en-IN")} litres, ${cab ? "on the roof of the stair room only. The other parts of this slab are not designed for a tank" : "set over a column, on two dwarf walls. The open slab is not designed for a tank"}.`] : []),
        ...(s.smaller ? [`Drawn at 1:${s.smaller} because 1:75 does not fit the sheet.`] : []),
    ]);
    if (e - parapetDetail(s, md, r) > A.y0 + 4) parapetDetail(s, md, r, { x0: 262, x1: 344, y1: e - 6 });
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

/** A level: its name over a line, its height under it. x is on the paper. */
function levelMark(v, X, z, name, f, under) {
    const Y = v.Y(z), s = v.s, label = z === 0 ? "±0" : `+${f(z)}`;
    s.line(X, Y, X + 20, Y, v.o({ w: L.thin, layer: "TEXT" }));
    s.poly([[X + 1.8, Y], [X + 0.5, Y - 1.9], [X + 3.1, Y - 1.9]], v.o({ fill: C.ink, c: null, layer: "TEXT" }));
    s.text(X + 4.2, Y - 2.9, label, v.o({ h: 2, font: "B" }));
    if (under) s.text(X + 5.4 + width(label, 2, "B"), Y - 2.9, name, v.o({ h: 2, c: C.grey })); else s.text(X + 0.4, Y + 0.9, name, v.o({ h: 2, c: C.grey }));
}
function levels(v, md, X, cab) {
    const LV = md.levels, n = md.floors.length, f = len(md), top = LV.plinth + n * LV.storey, list = [[0, "Ground"], [LV.plinth, "Ground floor"], ...md.floors.map((q, i) => [LV.plinth + (i + 1) * LV.storey, i === n - 1 ? "Terrace" : nth[i + 1]]), [top + LV.parapet, "Parapet"], ...(cab ? [[top + LV.headroom + IN(5), "Stair room roof"]] : [])];
    // where the next one up is close, the words of the lower one go under its line
    list.sort((a, b) => a[0] - b[0]).forEach(([z, name], i) => levelMark(v, X, z, name, f, i < list.length - 1 && v.Y(list[i + 1][0]) - v.Y(z) < 7.2));
}

function section(md, r) {
    const s = sheet(md, md.stair ? "Section A-A through the stair" : "Section A-A", { kind: "arch" }), f = len(md), LV = md.levels, st = md.stair, B = md.building, n = md.floors.length, fr = r.a, park = parkOf(md);
    // the cut runs along the first flight; what is seen beyond is drawn light
    const { ax, at } = cutOf(md), len0 = ax === "x" ? B.width : B.depth, t = st && stairMap(st);
    const top = LV.plinth + n * LV.storey, cab = cabinOf(md), hi = cab ? top + LV.headroom + IN(5) : top + LV.parapet, low = md.basis.founding;
    const v = place(s, len0, hi + low, { ...A, x1: 268 }, { l: 24, r: 46, t: 12, b: 20 }, 50, s.title, { x: 0, y: -low });
    const seg = (q) => (ax === "x" ? [q.x0, q.x1] : [q.y0, q.y1]), on = (q) => (ax === "x" ? q.y0 <= at && q.y1 >= at : q.x0 <= at && q.x1 >= at);
    const conc = { w: L.cut, fill: "#D5D9DE", layer: "SLAB" }, bw = { w: L.cut, fill: "#F0DCD0", layer: "WALL" };
    const wall = (a, z, b, q) => { v.rect(a, z, b, q, bw); M.brick(v, { x0: a, y0: z, x1: b, y1: q }); };
    const slab = (a, z, b, q) => { v.rect(a, z, b, q, conc); M.concrete(v, { x0: a, y0: z, x1: b, y1: q }, { per: 3 }); };
    // earth as deep as the footings, open where they are dug
    const e0 = -IN(44), e1 = len0 + IN(44);
    v.rect(e0, -low, e1, 0, { fill: "#F7F2E7", c: null }); M.earth(v, { x0: e0, y0: -low, x1: e1, y1: -IN(2) }, { gap: 6 }); v.line(e0, 0, e1, 0, { w: 0.7 });
    // plinth filling and floor, lower where cars stand
    const fg = md.floors[0], zones = fg.rooms.filter((q) => on(q) && q.type === "parking").map(seg);
    let runs = [[0, len0]];
    for (const [a, b] of park < LV.plinth ? zones : []) runs = runs.flatMap(([p, q]) => (b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]].filter(([x, y]) => y - x > IN(2))));
    const ground = (a, b, z) => { const q = z - IN(4); if (q > 0) { v.rect(a, 0, b, q, { fill: "#FBF6EA", c: C.light, w: L.thin }); M.sand(v, { x0: a, y0: 0, x1: b, y1: q }, { per: 3.2 }); } v.rect(a, Math.max(0, q), b, z, { ...conc, w: L.edge }); };
    for (const [a, b] of runs) ground(a, b, LV.plinth);
    if (park < LV.plinth) for (const [a, b] of zones) ground(Math.max(0, a), Math.min(len0, b), park);
    // columns and footings that stand beyond the cut
    const cols = columnsOf(md), row = (ax === "x" ? md.grid.y : md.grid.x).map((g) => ({ id: g.id, d: Math.abs(g.at - at) })).sort((p, q) => p.d - q.d)[0].id, D = r.sizes, ds = { w: L.thin, c: C.grey, dash: [2, 1] };
    for (const c of cols.filter((q) => (ax === "x" ? q.gy : q.gx) === row)) {
        const [a, b] = seg(c), foot = r.foot.placed.find((q) => q.cols.includes(c.id)), [p, q] = seg(foot.r);
        v.rect(p - IN(3), -low - IN(4), q + IN(3), -low, { w: L.thin, c: C.grey, fill: "#EFEAE0", layer: "FOOTING" }); v.rect(p, -low, q, -low + foot.D, { w: L.mid, fill: "#E8EBEE", layer: "FOOTING" });
        v.rect(a, -low + foot.D, b, 0, { w: L.mid, fill: "#E8EBEE", layer: "COLUMN" });
        for (let i = 0; i < n; i++) v.rect(a, i ? LV.plinth + i * LV.storey : 0, b, LV.plinth + (i + 1) * LV.storey - D.slab, { ...ds, layer: "COLUMN" });
        s.solid(v.X(a), v.Y(0), v.X(b), v.Y(top));
    }
    const bay = st ? seg(st) : null, inBay = st && on(st.bay), clearAt = [], sills = [];
    for (let i = 0; i < n; i++) {
        const z0 = LV.plinth + i * LV.storey, z1 = z0 + LV.storey, fl = md.floors[i], under = z1 - D.slab, seen = fl.rooms.filter((q) => on(q) && !/lift|duct/i.test(q.name));
        // doors and windows in the wall beyond, seen from inside
        for (const rm of seen) for (const p of [...fl.doors, ...fl.windows].filter((q) => q.along === ax)) {
            const [a, b] = seg(p), [c, d] = seg(rm), far = ax === "x" ? [p.y0, p.y1, rm.y1] : [p.x0, p.x1, rm.x1], m = md.openings[p.mark];
            if (far[0] > far[2] + IN(11) || far[1] < far[2] - IN(11) || a < c - IN(2) || b > d + IN(2) || rm.type === "stairs") continue;
            v.rect(a, z0 + m.sill, b, z0 + m.sill + m.h, { w: L.hair, c: C.grey, fill: m.sill ? "#EAF2F7" : "#F6F1E8", layer: "OPENING" });
            if (m.sill) v.line((a + b) / 2, z0 + m.sill, (a + b) / 2, z0 + m.sill + m.h, { w: L.hair, c: C.grey, layer: "OPENING" });
        }
        // cut walls, with the openings in them
        for (const w of fl.walls.filter(on)) {
            const [a, b] = seg(w), rail = w.kind === "rail", o = [...fl.doors, ...fl.windows].find((q) => on(q) && hits(q, w));
            if (rail) { v.rect(a, z0, b, z0 + KERB, conc); v.rect((a + b) / 2 - IN(0.8), z0 + KERB, (a + b) / 2 + IN(0.8), z0 + RAIL, { w: L.mid, fill: C.grey, layer: "DETAIL" }); continue; }
            const from = i === 0 ? 0 : z0;
            if (!o) wall(a, from, b, under);
            else {
                const m = md.openings[o.mark], lin = z0 + m.sill + m.h;
                if (m.sill || from < z0) wall(a, from, b, z0 + m.sill);
                slab(a, lin, b, lin + IN(6)); if (under > lin + IN(6)) wall(a, lin + IN(6), b, under);
                if (o.along !== ax) { const c = (a + b) / 2; for (const e of [-IN(1), IN(1)]) v.line(c + e, z0 + m.sill, c + e, lin, { w: L.thin, c: C.blue, layer: "OPENING" }); }
                if (m.sill && (a < IN(12) || b > len0 - IN(12))) { const out = a < IN(12) ? -1 : 1, e = out < 0 ? a : b; if (m.w >= IN(30)) v.poly([[e, lin + IN(1)], [e + out * IN(18), lin + IN(1)], [e + out * IN(18), lin + IN(3.5)], [e, lin + IN(5)]], conc); if (!sills.some((q) => q.i === i)) sills.push({ i, out, z: [z0, z0 + m.sill, lin, under] }); }
            }
        }
        const last = i === n - 1, isOpen = inBay && (!last || st.toTerrace);
        const parts = isOpen ? [[0, bay[0]], [bay[1], len0]] : [[0, len0]];
        for (const [a, b] of parts) if (b > a) slab(a, under, b, z1);
        const lv = last ? "roof" : `f${i + 1}`;
        for (const q of fr.beams.filter((b) => b.level === lv && (b.o === "h") !== (ax === "x") && b.a <= at && b.b >= at)) slab(q.at - q.bw / 2, z1 - q.D, q.at + q.bw / 2, under);
        for (const rm of seen.filter((q) => q.type !== "stairs")) {
            const [a, b] = seg(rm), base = i === 0 && rm.type === "parking" ? park : z0;
            if (b - a > IN(76) && !clearAt.some((q) => q.i === i)) { const x = b - IN(9); v.dims("v", x, [base, under], 0.6); s.solid(v.X(x) - 3.6, v.Y(base), v.X(x) + 1.4, v.Y(under)); clearAt.push({ i }); }
            const p = { x0: v.X(a) + 1, x1: v.X(b) - 1, y0: v.Y(base) + 2, y1: v.Y(under) - 6 };
            s.label((p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2, [{ s: rm.name, h: 2.3, font: "B" }], p, { out: { x: (p.x0 + p.x1) / 2, y: p.y0 + 3 } });
        }
    }
    for (const q of fr.beams.filter((b) => b.level === "plinth" && (b.o === "h") !== (ax === "x") && b.a <= at && b.b >= at)) slab(q.at - q.bw / 2, -q.D, q.at + q.bw / 2, 0);
    // the stair
    if (inBay) {
        const waist = r.stair.waist, rise = LV.storey / (st.risers[0] + st.risers[1]), V = (q) => { const p = t.P(0, q); return ax === "x" ? p[0] : p[1]; }, up = st.toTerrace ? n : n - 1;
        for (let i = 0; i < up; i++) {
            const z0 = LV.plinth + i * LV.storey, mid = z0 + st.risers[0] * rise, z1 = z0 + LV.storey;
            const flight = (v0, z, count, dir, o, near) => {
                const pts = [], nose = [];
                let a = v0, h = z;
                for (let k = 0; k < count; k++) { pts.push([V(a), h]); h += rise; pts.push([V(a), h]); nose.push([V(a), h]); if (k < count - 1) a += dir * st.tread; }
                const run = (count - 1) * st.tread, sl = Math.hypot(run, (count - 1) * rise) / (run || 1), drop = waist * sl;
                // its underside runs parallel to the inner corners of the steps, one waist below them
                const low = z <= LV.plinth ? Math.min(run, (drop / rise) * st.tread) : 0;
                v.poly([...pts, [V(a), h - rise - drop], [V(v0 + dir * low), z <= LV.plinth ? z : z - drop]], o);
                // handrail, 3'-0" above the nosings
                const p = nose[0], q = nose[nose.length - 1], hr = IN(36), rl = { w: near ? L.edge : L.thin, c: near ? C.ink : C.grey, layer: "STAIR" };
                v.line(p[0], p[1] + hr, q[0], q[1] + hr, rl);
                nose.forEach(([x, y], k) => { if (k % 2 === 0 || k === nose.length - 1) v.line(x, y, x, y + hr, { ...rl, w: L.hair }); });
            };
            flight(t.land, mid, st.risers[1], -1, { w: L.thin, c: C.grey, fill: "#F1F2F4", layer: "STAIR" });
            flight(t.start, z0, st.risers[0], 1, { ...conc, layer: "STAIR" }, true);
            const [a, b] = [V(t.land), V(t.Lr)].sort((p, q) => p - q);
            slab(a, mid - waist, b, mid);
            if (t.arrive > 0) { const [c, d] = [V(0), V(t.arrive)].sort((p, q) => p - q); slab(c, z1 - waist, d, z1); }
        }
    }
    // the roof edge, the stair room and the tank on it
    for (const [a, b] of [[0, IN(4.5)], [len0 - IN(4.5), len0]]) if (!(cab && inBay && hits({ x0: a, x1: b, y0: 0, y1: 1 }, { x0: seg(cab)[0], x1: seg(cab)[1], y0: 0, y1: 1 }))) { wall(a, top, b, top + LV.parapet - IN(3)); v.rect(a - IN(1), top + LV.parapet - IN(3), b + IN(1), top + LV.parapet, conc); }
    if (cab) {
        const [a, b] = seg(cab), z = top + LV.headroom, T = IN(9);
        wall(a, top, a + T, z); wall(b - T, top, b, z); slab(a - IN(6), z, b + IN(6), z + IN(5));
        if (md.basis.tankLitres) s.text(v.X((a + b) / 2), v.Y(z + IN(5)) + 2.5, `${md.basis.tankLitres.toLocaleString("en-IN")} litre water tank on this roof`, { h: 2.1, al: "c", c: C.blue });
    }
    const right = v.X(len0);
    for (const q of sills.filter((k) => k.out > 0)) v.dims("v", len0, q.z, 13); for (const q of sills.filter((k) => k.out < 0 && !sills.some((j) => j.i === k.i && j.out > 0))) v.dims("v", 0, q.z, -7);
    levels(v, md, right + 17, cab && LV.headroom + IN(5) - LV.parapet > IN(12));
    const side = sills.some((q) => q.out < 0) ? 6.5 : 0;
    v.dims("v", 0, [-low, 0, LV.plinth, ...md.floors.map((q, i) => LV.plinth + (i + 1) * LV.storey), ...(cab ? [top + LV.headroom] : [top + LV.parapet])], -8 - side);
    v.dims("v", 0, [-low, cab ? top + LV.headroom : top + LV.parapet], -14 - side);
    v.dims("h", -low, [0, ...(ax === "x" ? md.grid.x : md.grid.y).map((g) => g.at), len0], -9);
    (ax === "x" ? md.grid.x : md.grid.y).forEach((g) => { const x = v.X(g.at), y = v.Y(-low) - 18; s.circle(x, y, 3, v.o({ w: L.mid, layer: "GRID" })); s.text(x, y - 1.1, g.id, v.o({ h: 2.3, font: "B", al: "c" })); });
    s.heading((v.X(0) + v.X(len0)) / 2, A.y1 - 5, `Section A-A, along the ${st ? "stair's first flight" : "house"}, 1:${v.scale}`);
    const rise = st && LV.storey / (st.risers[0] + st.risers[1]);
    const e = s.notes(272, 272, 72, "Notes", [
        `Clear height in the rooms ${f(LV.storey - D.slab)} from floor to slab, and ${f(LV.storey - D.main)} under the main beams.`,
        "Lintels 6\" deep run over every opening. Sunshades stand out 1'-6\" over outside windows.",
        ...(st ? [`Stair: risers ${U.toInch(rise).toFixed(2)}", treads ${f(st.tread)}, waist ${f(r.stair.waist)}, handrail 3'-0" above the steps.`] : []),
        `Footings stand ${f(low)} below the ground. The dashed columns are behind the cut.`,
        "Fill the plinth in 6\" layers, watered and rammed, before the floor is laid.",
    ]);
    if (e - plinthDetail(s, md, r) > A.y0 + 3) plinthDetail(s, md, r, { x0: 272, x1: 344, y1: e - 6 });
    return s;
}

function elevation(md, r) {
    const side = bestSide(md), s = sheet(md, "Front and side elevations", { kind: "arch" }), f = len(md), LV = md.levels, B = md.building, n = md.floors.length, top = LV.plinth + n * LV.storey, cab = cabinOf(md), hi = top + (cab ? LV.headroom + IN(5) : LV.parapet);
    const W = B.width, D = B.depth, l = 18, gap = 28, e = 4, sc = fitScale(W + D, hi, A.x1 - A.x0 - l - gap - e, 286 - 62 - 30, 50), k = 25.4 / U.PER_INCH / sc, wide = (W + D) * k + l + gap + e, x0 = A.x0 + (A.x1 - A.x0 - wide) / 2 + l, h = hi * k, y0 = 62 + (286 - 62 - 14 - h - 12) / 2 + 10;
    const v = new View(s, { ox: x0, oy: y0, scale: sc, name: "Front elevation" }), v2 = new View(s, { ox: x0 + W * k + gap, oy: y0, scale: sc, name: "Side elevation" });
    s.scaleText = `1:${sc}`;
    for (const [q, S, t] of [[v, W, "front"], [v2, D, side]]) {
        q.rect(-6 / k, -3.2 / k, S + 6 / k, 0, { fill: "#F7F2E7", c: null }); M.earth(q, { x0: -6 / k, y0: -3.4 / k, x1: S + 6 / k, y1: 0 }, { gap: 4 });
        face(q, md, t, cab);
        q.line(-6 / k, 0, S + 6 / k, 0, { w: 0.7 });
    }
    levels(v, md, v.X(W) + 4, cab && LV.headroom + IN(5) - LV.parapet > IN(12));
    v.dims("v", 0, [0, LV.plinth, ...md.floors.map((q, i) => LV.plinth + (i + 1) * LV.storey), top + LV.parapet], -8); v.dims("v", 0, [0, top + LV.parapet], -14);
    v.dims("h", 0, [0, W], -9); v2.dims("h", 0, [0, D], -9);
    const way = { north: ["west", "east"], east: ["north", "south"], south: ["east", "west"], west: ["south", "north"] }[String(md.plot.facing).toLowerCase()], hy = v.Y(hi) + 12;
    s.heading((v.X(0) + v.X(W)) / 2, hy, `From the road (${String(md.plot.facing).toLowerCase()}), 1:${sc}`);
    s.heading((v2.X(0) + v2.X(D)) / 2, hy, `From the ${side}${way ? ` (${side === "right" ? way[0] : way[1]})` : ""}, 1:${sc}`);
    s.notes(A.x0 + 6, 48, 158, "Suggested finishes", [
        "Outside walls: 20 mm cement plaster in two coats, primer and weather-proof paint.",
        "Panels between the windows: wood-look tile or grooved plaster. Bands and copings: a shade darker than the walls.",
        "Plinth: rough stone or granite up to the floor level, over the damp-proof course.",
    ]);
    s.notes(A.x0 + 178, 48, 156, "Notes", [
        "Every opening is where the plans put it. Colours and mouldings are the owner's and architect's choice.",
        ...(md.floors.some((q) => q.walls.some((w) => w.kind === "rail")) ? ["Balcony railing: steel, 3'-6\" high on a 6\" kerb, upright bars with gaps of 4\" or less so a child can't climb or slip through."] : []),
        "Windows: fly mesh and safety grille inside, and a 1'-6\" sunshade with a drip groove outside.",
        "The compound wall and gates are left out so the house can be seen.",
    ]);
    return s;
}

function openings(md) {
    const s = sheet(md, "Door and window schedule", { kind: "arch" }), f = len(md), marks = Object.keys(md.openings), tot = {}, per = md.floors.map((fl) => { const c = {}; for (const p of [...fl.doors, ...fl.windows]) { c[p.mark] = (c[p.mark] || 0) + 1; tot[p.mark] = (tot[p.mark] || 0) + 1; } return c; });
    const used = marks.filter((m) => tot[m]), sc = 50, cell = 41, per7 = 8;
    let x = A.x0 + 4, y = 262;
    used.forEach((m, i) => {
        const o = md.openings[m], w = U.mm(o.w) / sc, base = y - 56, v = new View(s, { ox: x + 4 + (cell - 10 - w) / 2, oy: base, scale: sc, name: m });
        s.line(x, base, x + cell - 4, base, { w: L.edge });
        leafOf(v, m, o);
        v.dims("h", 0, [0, o.w], -5); v.dims("v", 0, o.sill ? [0, o.sill, o.sill + o.h] : [0, o.h], -3.4);
        s.text(x + cell / 2 - 1, y - 2, m, { h: 3, font: "B", al: "c", c: o.sill ? C.blue : C.gold });
        x += cell;
        if ((i + 1) % per7 === 0) { x = A.x0 + 4; y -= 72; }
    });
    s.scaleText = `1:${sc}`;
    const ty = Math.min(y - 74, 262 - 74 * Math.ceil(used.length / per7)) + (used.length % per7 === 0 ? 72 : 0);
    const cols = md.floors.map((fl, i) => ["Ground", "First", "Second", "Third"][i]);
    const e = s.table(A.x0 + 4, ty, [16, 82, 26, 26, 26, ...cols.map(() => 18), 18], [["Mark", "What it is", "Width", "Height", "Sill above floor", ...cols, "Total"], ...used.map((m) => { const o = md.openings[m]; return [m, clean(o.name, 70), f(o.w), f(o.h), o.sill ? f(o.sill) : "-", ...per.map((c) => String(c[m] || 0)), String(tot[m])]; })], { al: "ll" + "r".repeat(4 + cols.length) });
    s.schedule = used.map((m) => ({ kind: "opening", mark: m, qty: tot[m], per: per.map((c) => c[m] || 0) }));
    s.para(A.x0 + 4, e - 6, "Sizes are of the opening in the wall, without the frame. Measure every opening on site before ordering. Thin crossing lines on a leaf point to its hinges; arrows show a sliding leaf. Window grills and glass as chosen by the owner.", 320, { h: 2.1 });
    return s;
}
/** One door or window seen from the front, with its frame, leaves, handle, glass and mesh. */
function leafOf(v, m, o) {
    const op = { layer: "OPENING" }, z = o.sill, top = z + o.h, F = IN(2.5), R = (a, b, c, d, q) => v.rect(a, b, c, d, { w: L.thin, ...op, ...q }), ln = (a, b, c, d, q) => v.line(a, b, c, d, { w: L.thin, ...op, ...q });
    if (/^O/.test(m) || /lift/i.test(o.name)) {
        R(0, z, o.w, top, { w: L.cut, fill: /lift/i.test(o.name) ? "#E4E7EA" : "#FFFFFF" });
        if (/lift/i.test(o.name)) { ln(o.w / 2, z, o.w / 2, top); R(F, z, o.w - F, top - F); } else { ln(0, z, o.w, top, { w: L.hair, c: C.light }); ln(o.w, z, 0, top, { w: L.hair, c: C.light }); }
        return;
    }
    const glass = (a, b, c, d) => { R(a, b, c, d, { fill: "#D3E3EE" }); const W = c - a, H = d - b, g = Math.min(W, H) * 0.4; for (const k of [0.15, 0.28]) ln(a + W * k, b + H * 0.55, a + W * k + g, b + H * 0.55 + g, { w: L.hair, c: "#FFFFFF" }); };
    const arrow = (x, y, dir) => { ln(x - IN(6), y, x + IN(6), y, { w: L.mid, c: C.blue }); v.poly([[x + dir * IN(9), y], [x + dir * IN(5), y + IN(2)], [x + dir * IN(5), y - IN(2)]], { fill: C.blue, c: null, ...op }); };
    if (!z && /glazed|sliding/i.test(o.name)) { R(0, z, o.w, top, { w: L.cut, fill: "#FFFFFF" }); const w = (o.w - 2 * F) / 2; for (const k of [0, 1]) { glass(F + k * w + IN(2), z + IN(4), F + (k + 1) * w - IN(2), top - F - IN(2)); arrow(F + (k + 0.5) * w, z + o.h * 0.45, k ? -1 : 1); } return; }
    if (!z) {
        const metal = /steel|metal/i.test(o.name), main = /main/i.test(o.name), wet = /bath|toilet|wash/i.test(o.name), double = o.w > U.feet(3) + IN(8), n = double ? 2 : 1, w = (o.w - 2 * F) / n;
        R(0, z, o.w, top, { w: L.cut, fill: metal ? "#AEB6BE" : "#C99E6B" });
        for (let k = 0; k < n; k++) {
            const a = F + k * w, b = a + w, i0 = a + IN(4), i1 = b - IN(4), H = top - F;
            R(a, z, b, H, { fill: main ? "#D9B485" : metal ? "#DDE1E5" : wet ? "#EEF0F1" : "#EBDCC5" });
            if (wet) for (let q = z + IN(6); q < z + IN(18); q += IN(2)) ln(i0, q, i1, q, { c: C.grey });
            for (const [p, q] of main ? [[0.06, 0.28], [0.32, 0.62], [0.66, 0.94]] : wet ? [[0.28, 0.93]] : [[0.07, 0.42], [0.5, 0.94]]) { const c = z + (H - z) * p, d = z + (H - z) * q; R(i0, c, i1, d); if (i1 - i0 > IN(12)) R(i0 + IN(2), c + IN(2), i1 - IN(2), d - IN(2), { w: L.hair }); }
            const hx = n === 2 ? (k ? a + IN(2) : b - IN(2)) : b - IN(2); v.circle(hx, z + IN(39), IN(1.1), { fill: C.ink, c: null, ...op }); ln(hx, z + IN(39), hx + (hx > (a + b) / 2 ? -IN(5) : IN(5)), z + IN(39), { w: L.edge });
            // the point of the swing lines is at the hinges
            const hinge = n === 2 ? (k ? b : a) : a, free = hinge === a ? b : a; ln(free, z, hinge, (z + H) / 2, { w: L.hair, c: C.grey, dash: [1.4, 0.9] }); ln(free, H, hinge, (z + H) / 2, { w: L.hair, c: C.grey, dash: [1.4, 0.9] });
        }
        return;
    }
    R(0, z, o.w, top, { w: L.cut, fill: "#FFFFFF" });
    if (o.h <= IN(30)) { R(F, z + F, o.w - F, top - F, { fill: "#D3E3EE" }); for (let q = z + F + IN(3); q < top - F; q += IN(3)) ln(F, q, o.w - F, q, { c: "#6F8492" }); return; }
    const n = o.w >= U.feet(5) ? 3 : o.w >= U.feet(3) ? 2 : 1, w = (o.w - 2 * F) / n;
    for (let k = 0; k < n; k++) { const a = F + k * w + IN(1.2), b = F + (k + 1) * w - IN(1.2); glass(a, z + F + IN(1.2), b, top - F - IN(1.2)); if (n > 1 && /slid/i.test(o.name) && (k === 0 || k === n - 1)) arrow((a + b) / 2, z + o.h * 0.3, k ? -1 : 1); }
    for (let q = z + IN(8); q < top - IN(5); q += IN(6)) ln(F, q, o.w - F, q, { w: L.hair, c: "#6F8492" });
}
module.exports = { cover, site, floors, floorTitles, floorGroups, terrace, section, elevation, openings, areas, cabinOf, sq };
