/**
 * One sheet of paper as a list of marks, in millimetres from its bottom-left corner.
 *
 * The PDF, the DXF and the preview on the phone are all written from this one list, so they
 * cannot disagree. Building geometry goes through a View, which places it at a true scale; the
 * text of a dimension is always worked out here from its two ends and can't be typed.
 */
const path = require("path");
const U = require("../model/units");

const W = 420, H = 297;              // A3, landscape
const MIN_TEXT = 2;                   // mm, the height of a capital when printed
const PT = 1 / 0.7 / 0.352778;       // capital height in mm → font size in points (Figtree capitals are 0.7 em)
const FONTS = { R: path.join(__dirname, "../fonts/Figtree-Regular.ttf"), B: path.join(__dirname, "../fonts/Figtree-Bold.ttf") };

const C = {
    ink: "#14181F", grey: "#6B737E", light: "#B9C0C8", wall: "#CFD5DB", concrete: "#D9DDE2", cream: "#F3F0E8",
    navy: "#1D3557", gold: "#A9781B", red: "#B3261E", blue: "#1F5FA8", green: "#1E7145", magenta: "#8E3B7A", steel: "#9A5B12", furniture: "#A08C76", head: "#E8ECF1",
};
/** Line weights, mm: what is cut is heavy, what is only seen is light. */
const L = { cut: 0.5, edge: 0.3, mid: 0.2, thin: 0.13, hair: 0.09 };

const _fk = {}, _adv = { R: new Map(), B: new Map() };
/** The printed width of a text, mm. */
function width(s, h, font = "R") {
    const f = _fk[font] || (_fk[font] = require("fontkit").openSync(FONTS[font]));
    let w = 0;
    for (const ch of String(s)) {
        if (!_adv[font].has(ch)) _adv[font].set(ch, f.glyphForCodePoint(ch.codePointAt(0)).advanceWidth / f.unitsPerEm);
        w += _adv[font].get(ch);
    }
    return (w * h) / 0.7;
}
function wrap(s, h, font, max) {
    const out = [];
    for (const para of String(s).split("\n")) {
        let line = "";
        for (const word of para.split(" ")) {
            const t = line ? `${line} ${word}` : word;
            if (line && width(t, h, font) > max) { out.push(line); line = word; } else line = t;
        }
        out.push(line);
    }
    return out;
}
/** Text from people: no control characters, one line, a sane length. */
const clean = (s, n = 120) => String(s == null ? "" : s).replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202E\uFEFF]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);

class Sheet {
    constructor(meta) { Object.assign(this, meta); this.items = []; this.texts = []; this.solids = []; this.views = []; }
    add(it) { this.items.push(it); return it; }
    line(x0, y0, x1, y1, o = {}) { this.add({ t: "line", x0, y0, x1, y1, w: L.mid, c: C.ink, ...o }); }
    poly(pts, o = {}) { this.add({ t: "poly", loops: Array.isArray(pts[0][0]) ? pts : [pts], w: L.mid, c: C.ink, close: true, ...o }); }
    rect(x0, y0, x1, y1, o = {}) { this.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    circle(x, y, r, o = {}) { this.add({ t: "circle", x, y, r, w: L.mid, c: C.ink, ...o }); }
    /** An arc from angle a0 through sweep degrees, anticlockwise. */
    arc(x, y, r, a0, sweep, o = {}) { this.add({ t: "arc", x, y, r, a0, sweep, w: L.thin, c: C.ink, ...o }); }

    /** Where a text would sit: its box on the paper. */
    static boxOf(x, y, s, h, font, al, rot) {
        const w = width(s, h, font), dx = al === "c" ? -w / 2 : al === "r" ? -w : 0;
        return rot === 90 ? { x0: x - h, y0: y + dx, x1: x + h * 0.25, y1: y + dx + w } : { x0: x + dx, y0: y - h * 0.25, x1: x + dx + w, y1: y + h };
    }
    /** x, y = the text's baseline; al: l, c, r. h = height of its capitals in mm. */
    text(x, y, s, o = {}) {
        const { h = 2.2, font = "R", al = "l", rot = 0, c = C.ink, bg = false, free = false, ...more } = o;
        s = String(s);
        if (h < MIN_TEXT - 1e-9) throw new Error(`text "${s}" is ${h} mm high: the least is ${MIN_TEXT} mm`);
        if (!s) return null;
        const b = Sheet.boxOf(x, y, s, h, font, al, rot);
        this.add({ t: "text", x, y, s, h, font, al, rot, c, bg, box: b, ...more });
        if (!free) this.texts.push({ ...b, s });
        return b;
    }
    para(x, y, s, max, o = {}) {
        const h = o.h || 2.2, lead = o.lead || h * 1.75;
        for (const ln of wrap(s, h, o.font || "R", max)) { this.text(x, y, ln, { ...o, h }); y -= lead; }
        return y;
    }
    notes(x, y, max, head, list, o = {}) {
        const h = o.h || 2.1;
        this.text(x, y, head, { h: 2.9, font: "B", c: C.navy });
        y -= 5.6;
        list.forEach((t, i) => { this.text(x, y, `${i + 1}.`, { h }); y = this.para(x + 5.5, y, t, max - 5.5, { h }) - 1; });
        return y;
    }
    /** Cells wrap; y is the top. Returns the bottom. */
    table(x, y, widths, rows, o = {}) {
        const h = o.h || 2.1, lead = h * 1.55, head = o.head ?? 1, X = [x];
        for (const w of widths) X.push(X[X.length - 1] + w);
        rows.forEach((r, i) => {
            const bold = i < head || (o.bold || []).includes(i), font = bold ? "B" : "R";
            // `one`: keep every row to one line, cutting what does not fit
            const cellsL = r.map((v, j) => { const w = wrap(v == null ? "" : v, h, font, widths[j] - 2.4); return o.one && w.length > 1 ? [`${w[0].replace(/[,;]$/, "")} …`] : w; });
            const n = Math.max(1, ...cellsL.map((q) => q.length)), rh = Math.max(o.rh || 5.6, o.one ? 0 : n * lead + (o.rh && o.rh < 5 ? 1.2 : 2));
            if (i < head) this.rect(x, y - rh, X[X.length - 1], y, { fill: C.head, c: null });
            const red = (o.red || []).includes(i);
            cellsL.forEach((ls, j) => {
                this.rect(X[j], y - rh, X[j + 1], y, { w: L.thin, c: C.grey });
                const al = (o.al || "")[j] || "l", tx = al === "c" ? (X[j] + X[j + 1]) / 2 : al === "r" ? X[j + 1] - 1.2 : X[j] + 1.2;
                let ty = y - (rh - (ls.length - 1) * lead - h) / 2 - h;
                for (const t of ls) { this.text(tx, ty, t, { h, font, al, c: red ? C.red : C.ink }); ty -= lead; }
            });
            y -= rh;
        });
        return y;
    }
    heading(x, y, s, sub) {
        const b = this.text(x, y, s, { h: 3.2, font: "B", al: "c" });
        this.line(b.x0 - 2, y - 1.5, b.x1 + 2, y - 1.5, { w: L.edge });
        if (sub) this.text(x, y - 5.5, sub, { h: 2.1, al: "c", c: C.grey });
    }
    /** A line from a point out to its words. */
    leader(x0, y0, x1, y1, s, o = {}) {
        this.line(x0, y0, x1, y1, { w: L.thin, c: C.grey });
        this.circle(x0, y0, 0.45, { fill: C.ink, c: null });
        const al = o.al || (x1 >= x0 ? "l" : "r");
        return this.text(x1 + (al === "l" ? 1 : -1), y1 - (o.h || 2.1) / 2, s, { h: 2.1, ...o, al });
    }
    /** Is this box clear of every text and every solid thing on the sheet? */
    clear(b, pad = 0.4, solids = true) {
        const hit = (q) => b.x0 - pad < q.x1 && q.x0 < b.x1 + pad && b.y0 - pad < q.y1 && q.y0 < b.y1 + pad;
        return !this.texts.some(hit) && !(solids && this.solids.some(hit));
    }
    solid(x0, y0, x1, y1) { this.solids.push({ x0: Math.min(x0, x1), y0: Math.min(y0, y1), x1: Math.max(x0, x1), y1: Math.max(y0, y1) }); }
    /**
     * Lines of text kept clear of walls and other labels: tries the middle, then around it
     * inside `within` (a box on the paper), then smaller text, then a leader line out.
     * lines: [{ s, h, font, c }]. Returns true when it is inside.
     */
    label(cx, cy, lines, within, o = {}) {
        lines = lines.filter((l) => l && l.s);
        const fits = (scale, rot) => {
            const ls = lines.map((l) => ({ font: "R", c: C.ink, ...l, h: Math.max(MIN_TEXT, (l.h || 2.2) * scale) }));
            const ws = Math.max(...ls.map((l) => width(l.s, l.h, l.font))), hs = ls.reduce((a, l) => a + l.h * 1.55, 0) - ls[0].h * 0.55;
            const [bw, bh] = rot ? [hs, ws] : [ws, hs];
            const rx = (within.x1 - within.x0 - bw) / 2, ry = (within.y1 - within.y0 - bh) / 2;
            if (rx < 0 || ry < 0) return null;
            const mx = (within.x0 + within.x1) / 2, my = (within.y0 + within.y1) / 2, tries = [];
            for (let i = -6; i <= 6; i++) for (let j = -8; j <= 8; j++) tries.push([mx + (rx * i) / 6, my + (ry * j) / 8]);
            tries.sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy));
            for (const [x, y] of tries) {
                const b = { x0: x - bw / 2, y0: y - bh / 2, x1: x + bw / 2, y1: y + bh / 2 };
                if (this.clear(b, 0.5)) return { ls, x, y, bh, bw, rot };
            }
            return null;
        };
        const spot = fits(1, 0) || fits(0.8, 0) || (o.dry ? null : fits(0.8, 90));
        if (o.dry) return !!spot;
        if (spot) {
            let off = spot.rot ? spot.x - spot.bw / 2 : spot.y + spot.bh / 2;
            for (const l of spot.ls) {
                if (spot.rot) { off += l.h; this.text(off, spot.y, l.s, { ...l, al: "c", rot: 90, ...o.text }); off += l.h * 0.55; }
                else { off -= l.h; this.text(spot.x, off, l.s, { ...l, al: "c", ...o.text }); off -= l.h * 0.55; }
            }
            return true;
        }
        if (lines.length > 1) return this.label(cx, cy, lines.slice(0, 1), within, { ...o, dropped: [...(o.dropped || []), ...lines.slice(1)] });
        const out = o.out || { x: within.x1 + 14, y: cy };
        for (const dy of [0, 4, -4, 8, -8, 12, -12, 16, -16, 20, -20, 26, -26, 32, -32]) {
            const s = lines[0].s, al = out.x >= cx ? "l" : "r", b = Sheet.boxOf(out.x + (al === "l" ? 1 : -1), out.y + dy - 1, s, 2, "R", al, 0);
            if (!this.clear(b, 0.4)) continue;
            this.leader(cx, cy, out.x, out.y + dy, s, { ...o.text, al, h: 2 });
            return false;
        }
        this.problems = [...(this.problems || []), `no clear place for the label "${lines[0].s}"`];
        return false;
    }
}

/** Building units placed on a sheet at a true scale: 1 mm of paper is `scale` mm of building. */
class View {
    constructor(sheet, { ox, oy, scale, x0 = 0, y0 = 0, name = "" }) {
        Object.assign(this, { s: sheet, ox, oy, scale, x0, y0, name, k: 25.4 / U.PER_INCH / scale, id: sheet.views.length });
        sheet.views.push(this);
    }
    X(x) { return this.ox + (x - this.x0) * this.k; }
    Y(y) { return this.oy + (y - this.y0) * this.k; }
    o(o) { return { view: this.id, ...o }; }
    line(x0, y0, x1, y1, o) { this.s.line(this.X(x0), this.Y(y0), this.X(x1), this.Y(y1), this.o(o)); }
    rect(x0, y0, x1, y1, o) { this.s.rect(this.X(x0), this.Y(y0), this.X(x1), this.Y(y1), this.o(o)); }
    box(r, o) { this.rect(r.x0, r.y0, r.x1, r.y1, o); }
    poly(loops, o) { const l = Array.isArray(loops[0][0]) ? loops : [loops]; this.s.poly(l.map((q) => q.map(([x, y]) => [this.X(x), this.Y(y)])), this.o(o)); }
    circle(x, y, r, o) { this.s.circle(this.X(x), this.Y(y), r * this.k, this.o(o)); }
    arc(x, y, r, a0, sweep, o) { this.s.arc(this.X(x), this.Y(y), r * this.k, a0, sweep, this.o(o)); }
    text(x, y, s, o) { return this.s.text(this.X(x), this.Y(y), s, this.o(o)); }
    solid(r) { this.s.solid(this.X(r.x0), this.Y(r.y0), this.X(r.x1), this.Y(r.y1)); }
    paper(r) { return { x0: this.X(r.x0), y0: this.Y(r.y0), x1: this.X(r.x1), y1: this.Y(r.y1) }; }
    label(r, lines, o) { const b = this.paper(r); return this.s.label((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, lines, { x0: b.x0 + 0.6, y0: b.y0 + 0.6, x1: b.x1 - 0.6, y1: b.y1 - 0.6 }, { ...o, text: { view: this.id, ...(o && o.text) } }); }
    hatch(r, step, o = {}) {
        const w = r.x1 - r.x0, h = r.y1 - r.y0;
        for (let s = step; s < w + h; s += step) {
            const a = Math.max(0, s - h), b = Math.min(w, s);
            this.line(r.x0 + a, r.y0 + (s - a), r.x0 + b, r.y0 + (s - b), { w: L.hair, c: C.light, ...o });
        }
    }
    /** A chain of dimensions. axis 'h': xs along x, drawn `off` mm above (+) or below (−) y. */
    dims(axis, at, vals, off, o = {}) {
        const units = this.s.units, P = axis === "h" ? (v) => this.X(v) : (v) => this.Y(v);
        const base = axis === "h" ? this.Y(at) : this.X(at), l = base + off, sg = Math.sign(off) || 1, h = o.h || MIN_TEXT;
        const list = [...new Set(vals)].sort((a, b) => a - b), ln = (a, b, c, d, q) => (axis === "h" ? this.s.line(a, b, c, d, q) : this.s.line(b, a, d, c, q));
        const part = { view: this.id, dim: true }, chain = (this.s.chains = (this.s.chains || 0) + 1);
        ln(P(list[0]), l, P(list[list.length - 1]), l, { w: L.thin, c: C.grey, ...part });
        for (const v of list) {
            const p = P(v);
            this.s.line(...(axis === "h" ? [p - 0.9, l - 0.9, p + 0.9, l + 0.9] : [l - 0.9, p - 0.9, l + 0.9, p + 0.9]), { w: L.edge, ...part });
            ln(p, l - sg * Math.min(3, Math.abs(off) - 0.5), p, l + sg * 1.2, { w: L.hair, c: C.grey, ...part });
        }
        let last = null;
        for (let i = 1; i < list.length; i++) {
            const a = list[i - 1], b = list[i], s = U.len(b - a, units), w = width(s, h), span = P(b) - P(a), c = (P(a) + P(b)) / 2;
            // inside its own span when it fits, else stepped off the line, never over a neighbour
            let placed = null;
            const opts = w + 1.4 <= span ? [[c, axis === "h" ? 0.95 : -0.95]] : [];
            for (const lift of [1, 2, 3]) for (const dx of [0, w * 0.35, -w * 0.35, w * 0.7, -w * 0.7]) opts.push([c + dx, sg * (axis === "h" ? 0.7 + (lift - 1) * (h + 0.9) + (sg < 0 ? h + 0.2 : 0) + 0.4 : 0.7 + lift * (h + 0.9) - h - 0.4)]);
            for (const [pc, lift] of opts) {
                const [tx, ty] = axis === "h" ? [pc, l + lift] : [l + (lift > 0 ? lift + h : lift), pc];
                const bx = Sheet.boxOf(tx, ty, s, h, "R", "c", axis === "h" ? 0 : 90);
                if (this.s.clear(bx, 0.15, false)) { placed = [tx, ty]; break; }
            }
            if (!placed) { this.s.problems = [...(this.s.problems || []), `no clear place for the dimension ${s}`]; placed = [axis === "h" ? c : l, axis === "h" ? l + 0.7 : c]; }
            this.s.text(placed[0], placed[1], s, { h, al: "c", rot: axis === "h" ? 0 : 90, bg: true, ...part });
            this.s.add({ t: "dim", axis, view: this.id, a, b, at, line: l, chain, value: b - a, s });
            last = s;
        }
        return last;
    }
}

/** The largest standard scale at which w × h (units) fits in the paper box, never larger than `want`. */
const SCALES = [10, 15, 20, 25, 30, 40, 50, 75, 100, 125, 150, 200];
function fitScale(w, h, availW, availH, want) {
    for (const s of SCALES) if (s >= want && (U.mm(w) / s) <= availW && (U.mm(h) / s) <= availH) return s;
    return 250;
}

module.exports = { Sheet, View, W, H, C, L, PT, FONTS, MIN_TEXT, width, wrap, clean, fitScale };
