/** What a cut material looks like: brick, concrete, earth, sand. Drawn in a box of the building, at a size fixed on the paper. */
const { C, L } = require("../drawing/sheet");

/** The same scatter every time, so a set drawn twice is the same to the last byte. */
const scatter = (seed) => { let a = seed >>> 0 || 1; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; };
const mm = (v, r) => ({ x0: Math.min(v.X(r.x0), v.X(r.x1)), y0: Math.min(v.Y(r.y0), v.Y(r.y1)), x1: Math.max(v.X(r.x0), v.X(r.x1)), y1: Math.max(v.Y(r.y0), v.Y(r.y1)) });
/** Lines at 45° across a paper box, `gap` mm apart. */
function lines(v, b, gap, o, back) {
    const w = b.x1 - b.x0, h = b.y1 - b.y0, u = gap * Math.SQRT2;
    for (let q = u * (0.5 + 0); q < w + h; q += u) {
        const a = Math.max(0, q - h), e = Math.min(w, q);
        if (back) v.s.line(b.x1 - a, b.y0 + (q - a), b.x1 - e, b.y0 + (q - e), v.o(o)); else v.s.line(b.x0 + a, b.y0 + (q - a), b.x0 + e, b.y0 + (q - e), v.o(o));
    }
}
const brick = (v, r, gap = 1.1) => lines(v, mm(v, r), gap, { w: L.hair, c: "#8C5B45", layer: "WALL" }, true);
function concrete(v, r, o = {}) {
    const b = mm(v, r), w = b.x1 - b.x0, h = b.y1 - b.y0, n = Math.min(220, Math.round((w * h) / (o.per || 5))), R = scatter(Math.round(w * 97 + h * 31 + n)), q = { w: L.hair, c: "#7A838D", layer: o.layer || "SLAB" };
    if (Math.min(w, h) < 0.9) return;
    for (let i = 0; i < n; i++) {
        const z = 0.25 + R() * 0.35, x = b.x0 + z + R() * (w - 2 * z), y = b.y0 + z + R() * (h - 2 * z), a = R() * 6.3;
        if (z > w / 2 || z > h / 2) continue;
        if (i % 3 === 0) v.s.poly([0, 2.1, 4.2].map((t) => [x + z * Math.cos(a + t), y + z * Math.sin(a + t)]), v.o(q)); else v.s.circle(x, y, 0.09, v.o({ fill: "#7A838D", c: null, layer: q.layer }));
    }
}
function sand(v, r, o = {}) {
    const b = mm(v, r), w = b.x1 - b.x0, h = b.y1 - b.y0, n = Math.min(400, Math.round((w * h) / (o.per || 2.2))), R = scatter(Math.round(w * 53 + h * 19 + n));
    for (let i = 0; i < n; i++) v.s.circle(b.x0 + 0.2 + R() * Math.max(0, w - 0.4), b.y0 + 0.2 + R() * Math.max(0, h - 0.4), 0.09, v.o({ fill: "#A58B5F", c: null, layer: "DETAIL" }));
}
/** Earth: groups of three short strokes, turned one way and the other. */
function earth(v, r, o = {}) {
    const b = mm(v, r), c = { w: L.hair, c: "#8A7350", layer: "DETAIL" }, g = o.gap || 4.2;
    let row = 0;
    for (let y = b.y1 - 0.4; y > b.y0 + 1.6; y -= g * 0.62, row++) for (let x = b.x0 + 0.6 + (row % 2) * (g / 2); x < b.x1 - 2.4; x += g) for (let k = 0; k < 3; k++) { const d = k * 0.55, up = (row + Math.round(x / g)) % 2; v.s.line(...(up ? [x + d, y - 1.5 + d * 0, x + d + 1.1, y - 0.4] : [x + d + 1.1, y - 1.5, x + d, y - 0.4]), v.o(c)); }
}
/** A number in a ring at the end of a line, for a list beside the drawing. */
function ring(s, x0, y0, x, y, n) {
    const d = Math.hypot(x - x0, y - y0) || 1;
    s.line(x0, y0, x - ((x - x0) / d) * 2, y - ((y - y0) / d) * 2, { w: L.thin, c: C.grey }); s.circle(x0, y0, 0.4, { fill: C.ink, c: null });
    s.circle(x, y, 2, { w: L.thin, c: C.navy, fill: "#FFFFFF" }); s.text(x, y - 1, String(n), { h: 2, font: "B", al: "c", c: C.navy });
}
/** Where a drawing is broken off. */
function snap(v, x0, y0, x1, y1) { const X0 = v.X(x0), Y0 = v.Y(y0), X1 = v.X(x1), Y1 = v.Y(y1), l = Math.hypot(X1 - X0, Y1 - Y0), ux = (X1 - X0) / l, uy = (Y1 - Y0) / l, m = l / 2, P = (a, b) => [X0 + ux * a - uy * b, Y0 + uy * a + ux * b]; v.s.poly([P(-1.5, 0), P(m - 1, 0), P(m - 0.4, 1.4), P(m + 0.4, -1.4), P(m + 1, 0), P(l + 1.5, 0)], v.o({ w: L.thin, close: false, c: C.grey, layer: "DETAIL" })); }

module.exports = { brick, concrete, sand, earth, ring, snap, lines };
