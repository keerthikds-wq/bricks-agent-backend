/** What every sheet shares: border, title block, north arrow, grid bubbles, and placing a plan at a true scale. */
const U = require("../model/units");
const { Sheet, View, W, H, C, L, wrap, clean, fitScale } = require("../drawing/sheet");

/** The room for drawing, and the strip down the right for the title block, in mm. */
const A = { x0: 11, y0: 11, x1: 346, y1: 286 }, TB = { x0: 350, x1: 414, y0: 6, y1: 291 };
const STATUS = "FOR ENGINEER'S REVIEW. NOT FOR CONSTRUCTION UNTIL SIGNED.";
const PLAN_STATUS = "FOR REVIEW. NOT A SANCTIONED BUILDING PLAN.";
const BEARING = { north: 0, "north-east": 45, "north east": 45, northeast: 45, east: 90, "south-east": 135, "south east": 135, southeast: 135, south: 180, "south-west": 225, "south west": 225, southwest: 225, west: 270, "north-west": 315, "north west": 315, northwest: 315 };
/** The road is at the bottom of the sheet; which way north points, in degrees from the right. */
const northAngle = (md) => (BEARING[String(md.plot.facing || "").toLowerCase()] ?? 0) - 90;

function sheet(md, title, o = {}) { return new Sheet({ title, units: md.units, scaleText: "As shown", kind: "struct", ...o }); }

function north(s, x, y, md, r = 7) {
    const a = (northAngle(md) * Math.PI) / 180, P = (d, t) => [x + r * d * Math.cos(a + t), y + r * d * Math.sin(a + t)];
    s.circle(x, y, r, { w: L.thin, c: C.grey });
    s.poly([P(0.92, 0), P(0.62, 2.5), P(0.3, Math.PI)], { fill: C.ink, w: L.thin });
    s.poly([P(0.92, 0), P(0.62, -2.5), P(0.3, Math.PI)], { fill: "#FFFFFF", w: L.thin });
    s.text(x + (r + 3.2) * Math.cos(a), y + (r + 3.2) * Math.sin(a) - 1.4, "N", { h: 2.8, font: "B", al: "c", free: true });
}

/** Numbers the sheets and draws each one's border and title block. */
function finish(sheets, md) {
    const P = md.project, F = md.firm || {}, x = TB.x0, w = TB.x1 - TB.x0, revs = (P.revisions || []).slice(-3), rev = revs.length ? revs[revs.length - 1].rev : "R0";
    sheets.forEach((s, i) => {
        s.no = `S-${String(i + 1).padStart(2, "0")}`; s.n = i + 1; s.of = sheets.length;
        s.rect(6, 6, W - 6, H - 6, { w: 0.7 });
        s.line(x, TB.y0, x, TB.y1, { w: 0.5 });
        let y = TB.y1;
        const rule = (at) => s.line(x, at, TB.x1, at, { w: L.edge });
        const block = (h, f) => { f(y); y -= h; rule(y); };
        const T = { free: true };
        block(27, (t) => {
            const name = clean(F.name, 60) || "(your firm's name)";
            const e = s.para(x + 3, t - 7, name, w - 6, { h: 3.4, font: "B", c: C.navy, ...T });
            s.para(x + 3, e + 0.6, [clean(F.address, 90), clean(F.phone, 30)].filter(Boolean).join("\n"), w - 6, { h: 2, c: C.grey, ...T });
        });
        block(33, (t) => {
            s.text(x + 3, t - 5, "Project", { h: 2, c: C.grey, ...T });
            let e = s.para(x + 3, t - 9.6, clean(P.name, 70) || "Residence", w - 6, { h: 2.7, font: "B", ...T });
            e = s.para(x + 3, e - 0.4, [P.client ? `For ${clean(P.client, 50)}` : "", clean(P.address, 90)].filter(Boolean).join("\n"), w - 6, { h: 2, ...T });
            s.text(x + 3, t - 30.5, `Plot ${U.len(md.plot.width, md.units)} x ${U.len(md.plot.depth, md.units)}, road on the ${String(md.plot.facing).toLowerCase()}`, { h: 2, c: C.grey, ...T });
        });
        block(30, (t) => {
            s.text(x + 3, t - 5, "Sheet", { h: 2, c: C.grey, ...T });
            s.para(x + 3, t - 11, s.title, w - 6, { h: 3.6, font: "B", ...T });
        });
        block(20, (t) => {
            s.para(x + 3, t - 5.4, s.kind === "struct" ? STATUS : PLAN_STATUS, w - 6, { h: 2.4, font: "B", c: s.kind === "struct" ? C.red : C.navy, ...T });
        });
        block(24, (t) => {
            [["Scale", s.scaleText], ["Date", P.date], ["Revision", rev], ["Drawing no.", clean(P.drawingNo, 24) || "-"]].forEach(([k, v], j) => {
                const cx = x + 3 + (j % 2) * (w / 2), cy = t - 5 - Math.floor(j / 2) * 11;
                s.text(cx, cy, k, { h: 2, c: C.grey, ...T });
                s.para(cx, cy - 4, v, w / 2 - 4, { h: 2.1, font: "B", lead: 3, ...T });
            });
        });
        block(24, (t) => {
            s.text(x + 3, t - 5, "Revisions", { h: 2, c: C.grey, ...T });
            revs.forEach((r, j) => { s.text(x + 3, t - 9.6 - j * 4.4, `${clean(r.rev, 5)}  ${clean(r.date, 12)}`, { h: 2, ...T }); s.text(x + 28, t - 9.6 - j * 4.4, wrap(clean(r.note, 40), 2, "R", w - 31)[0], { h: 2, ...T }); });
        });
        if (s.north) block(26, (t) => north(s, x + w / 2, t - 13.5, md)); else block(26, () => {});
        block(75, (t) => {
            s.text(x + 3, t - 5, "Structural engineer", { h: 2, c: C.grey, ...T });
            [["Name", 13], ["Licence number", 13], ["Signature", 24], ["Date", 13]].reduce((at, [k, h]) => { s.rect(x + 3, at - h, x + w - 3, at, { w: L.thin, c: C.grey }); s.text(x + 5, at - 4, k, { h: 2, c: C.grey, ...T }); return at - h - 1; }, t - 7.5);
        });
        s.text(x + w / 2, (y + TB.y0) / 2 - 2, `${s.no} (${s.n} of ${s.of})`, { h: 4.4, font: "B", al: "c", c: C.navy, ...T });
        s.texts.push({ x0: x, y0: 0, x1: W, y1: H, s: "(title block)" });
    });
    return sheets;
}

/**
 * A plan's View, in the middle of a box on the sheet, at 1:75 or the next standard scale that
 * fits. pad = mm kept free round it for dimensions: { l, r, t, b }.
 */
function place(s, w, d, at, pad, want = 75, name = "", from = { x: 0, y: 0 }) {
    const aw = at.x1 - at.x0 - pad.l - pad.r, ah = at.y1 - at.y0 - pad.t - pad.b, sc = fitScale(w, d, aw, ah, want), pw = U.mm(w) / sc, ph = U.mm(d) / sc;
    const v = new View(s, { ox: at.x0 + pad.l + (at.align === "l" ? 0 : (aw - pw) / 2), oy: at.y0 + pad.b + (ah - ph) / 2, scale: sc, x0: from.x, y0: from.y, name });
    s.scaleText = s.views.length > 1 && s.scaleText !== `1:${sc}` ? "As shown" : `1:${sc}`;
    if (sc > want && want === 75) s.smaller = sc;
    return v;
}
/** Grid lines, chain-dashed, with their letters on top and numbers on the left. */
function gridOn(v, md, o = {}) {
    const B = md.building, r = 3.2, dash = { w: L.hair, c: C.grey, dash: [6, 1.2], layer: "GRID" }, top = v.Y(B.depth) + (o.top ?? 15), left = v.X(0) - (o.left ?? 14), low = v.Y(0) - (o.low ?? 2), right = v.X(B.width) + (o.right ?? 2);
    for (const g of md.grid.x) { v.s.line(v.X(g.at), low, v.X(g.at), top, v.o(dash)); v.s.circle(v.X(g.at), top + r, r, v.o({ w: L.mid, fill: "#FFFFFF", layer: "GRID" })); v.s.text(v.X(g.at), top + r - 1.2, g.id, v.o({ h: 2.4, font: "B", al: "c" })); }
    for (const g of md.grid.y) { v.s.line(left, v.Y(g.at), right, v.Y(g.at), v.o(dash)); v.s.circle(left - r, v.Y(g.at), r, v.o({ w: L.mid, fill: "#FFFFFF", layer: "GRID" })); v.s.text(left - r, v.Y(g.at) - 1.2, g.id, v.o({ h: 2.4, font: "B", al: "c" })); }
}
/** Dimensions between grid lines and overall, on the top and the left. */
function gridDims(v, md, o = {}) {
    const B = md.building, gx = md.grid.x.map((g) => g.at), gy = md.grid.y.map((g) => g.at);
    v.dims("h", B.depth, gx, o.a ?? 6); v.dims("h", B.depth, [0, B.width], o.b ?? 11);
    v.dims("v", 0, gy, -(o.a ?? 6)); v.dims("v", 0, [0, B.depth], -(o.b ?? 11));
}
const len = (md) => (u) => U.len(u, md.units);
const nth = ["Ground floor", "First floor", "Second floor", "Third floor"];
module.exports = { A, TB, STATUS, PLAN_STATUS, sheet, finish, place, gridOn, gridDims, north, northAngle, len, nth };
