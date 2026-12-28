/**
 * A solved floor plan, drawn as a finished sheet — in any of the drawing styles.
 *
 * Input is the plan's geometry in feet (Utils/planDrawing geometryOf): rooms as
 * rectangles (x from the left, y back from the road), doors and windows as spans
 * on wall lines, the designed staircase. Every style draws the SAME geometry, so
 * switching style never moves a wall, and every number on the sheet is computed
 * from it — a label and its wall can't disagree.
 *
 *   walls        real thickness: 9" outside, 4½" inside, openings cut out
 *   doors        leaf + swing into the room it serves; openings and gaps as clear spans
 *   windows      frame, glass and sill in the outer wall
 *   furniture    beds, wardrobes, sofas, dining, kitchen counters with hob and sink,
 *                WC, basin, shower, pooja unit, car, sit-out chairs, washing machine —
 *                at real sizes, kept clear of door swings
 *   dimensions   a room chain and an overall chain on all four sides (ft-in or mm)
 *   labels       name, size, area (sq ft or m²); a room schedule; a title block,
 *                scale bar and north arrow
 *
 * Styles: technical · colored · furnished · blueprint · monochrome · hand · watercolor.
 * (The 3D isometric is drawn by Utils/plan3d.)
 *
 * SVG for flutter_svg and Cloudinary: no <pattern>, <marker>, CSS, filters or
 * dominant-baseline. Hand-drawn and watercolour looks are made in geometry
 * (jittered strokes, layered washes), not filters. Groups carry CAD layer ids
 * (A-WALL, A-DOOR, A-GLAZ, A-FURN, A-DIMS, A-ANNO) for export.
 */

const STYLES = {
    technical: {
        label: "Technical", bg: "#FFFFFF", wall: "#2B2E31", line: "#1C1E20", thin: "#4B5563", furnLine: "#6B7280", furnFill: "#FFFFFF",
        text: "#111827", sub: "#4B5563", dim: "#1C1E20", fills: null, furnColor: false, font: "Arial, Helvetica, sans-serif", upper: false,
    },
    colored: {
        label: "Colored", bg: "#FFFFFF", wall: "#3A3D40", line: "#2B2E31", thin: "#4B5563", furnLine: "#7B8088", furnFill: "#FFFFFF",
        text: "#1F2937", sub: "#4B5563", dim: "#374151", furnColor: false, font: "Arial, Helvetica, sans-serif",
        fills: { living: "#F8E4D4", master_bedroom: "#DCD5F1", bedroom: "#E5DFF5", kitchen: "#FCE1CB", dining: "#FCEBD8", bathroom: "#D5ECF6", toilet: "#D5ECF6", pooja: "#FBE6C2", stairs: "#ECECEC", passage: "#F2EFE9", utility: "#E3EEDC", balcony: "#DFF0DA", sitout: "#DFF0DA", parking: "#E9E9E9", study: "#E2EEE4", store: "#ECE7DE" },
    },
    furnished: {
        label: "Furnished", bg: "#FFFFFF", wall: "#34373A", line: "#2B2E31", thin: "#5B6169", furnLine: "#5F5A53", furnFill: "#FFFFFF",
        text: "#1F2937", sub: "#4B5563", dim: "#374151", furnColor: true, font: "Arial, Helvetica, sans-serif",
        fills: { living: "#EBD3B2", master_bedroom: "#E8CFAD", bedroom: "#EBD3B2", kitchen: "#EDE5DA", dining: "#EBD3B2", bathroom: "#E1E6EA", toilet: "#E1E6EA", pooja: "#F0DDBF", stairs: "#E4E0DA", passage: "#EDE3D3", utility: "#E1E6EA", balcony: "#D9C4A6", sitout: "#D9C4A6", parking: "#D8D8D6", study: "#EBD3B2", store: "#E6E1D8" },
        floors: { wood: ["living", "master_bedroom", "bedroom", "dining", "study", "passage"], tile: ["kitchen", "bathroom", "toilet", "utility", "pooja"], deck: ["balcony", "sitout"] },
    },
    blueprint: {
        label: "Blueprint", bg: "#1D4F8C", wall: "#FFFFFF", wallOpacity: 0.92, line: "#FFFFFF", thin: "#D6E4F5", furnLine: "#CFE0F5", furnFill: "none",
        text: "#FFFFFF", sub: "#D6E4F5", dim: "#E8F0FA", fills: null, furnColor: false, font: "Arial, Helvetica, sans-serif", grid: "#FFFFFF",
    },
    monochrome: {
        label: "Monochrome", bg: "#FFFFFF", wall: "#333333", line: "#222222", thin: "#555555", furnLine: "#7A7A7A", furnFill: "#FFFFFF",
        text: "#1A1A1A", sub: "#555555", dim: "#333333", furnColor: false, font: "Arial, Helvetica, sans-serif",
        fills: { living: "#F2F2F2", master_bedroom: "#E6E6E6", bedroom: "#E9E9E9", kitchen: "#DEDEDE", dining: "#EFEFEF", bathroom: "#D6D6D6", toilet: "#D6D6D6", pooja: "#E2E2E2", stairs: "#E4E4E4", passage: "#F6F6F6", utility: "#DADADA", balcony: "#EDEDED", sitout: "#EDEDED", parking: "#E0E0E0", study: "#E9E9E9", store: "#E0E0E0" },
    },
    hand: {
        label: "Hand-drawn", bg: "#FFFDF7", wall: "#2A2A2A", line: "#2A2A2A", thin: "#3E3E3E", furnLine: "#4A4A4A", furnFill: "none",
        text: "#222222", sub: "#4A4A4A", dim: "#333333", fills: null, furnColor: false, jitter: 0.9, hatch: true,
        font: "'Segoe Print', 'Comic Sans MS', 'Bradley Hand', cursive",
    },
    watercolor: {
        label: "Watercolor", bg: "#FBF6EC", wall: "#3B342C", line: "#3B342C", thin: "#5A5046", furnLine: "#6B5F52", furnFill: "none",
        text: "#3B342C", sub: "#6B5F52", dim: "#5A5046", furnColor: false, jitter: 0.5, wash: true, font: "Georgia, 'Times New Roman', serif",
        fills: { living: "#F2B88B", master_bedroom: "#A99BD9", bedroom: "#B8ACE0", kitchen: "#F5C27A", dining: "#F2C9A0", bathroom: "#8CC6E3", toilet: "#8CC6E3", pooja: "#F3C969", stairs: "#C9C2B8", passage: "#E3D7C3", utility: "#A9CFA0", balcony: "#9FD08F", sitout: "#9FD08F", parking: "#BDB8B0", study: "#A9D2B4", store: "#D8CDB8" },
    },
};
const STYLE_KEYS = Object.keys(STYLES);

const LABEL = {
    living: "Living", master_bedroom: "Master bedroom", bedroom: "Bedroom", kitchen: "Kitchen", dining: "Dining",
    bathroom: "Bath", toilet: "Toilet", pooja: "Pooja", stairs: "Stairs", utility: "Utility", balcony: "Balcony",
    sitout: "Sit-out", parking: "Parking", study: "Study", passage: "Passage", store: "Store",
};

const EXT = 0.75;   // 9" outer wall, in feet
const { vehicles } = require("./parkingBays");
const V = require("./vastu");
const INT = 0.375;  // 4½" partition
const r1 = (n) => Math.round(n * 10) / 10;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const EPS = 0.06;

/* ── units ─────────────────────────────────────────────────────────────────────────── */
function ftIn(feet) {
    let inches = Math.round(Math.abs(feet) * 12);
    const ft = Math.floor(inches / 12);
    inches -= ft * 12;
    return `${ft}'-${inches}"`;
}
const mm = (feet) => Math.round((feet * 304.8) / 10) * 10;
const lenText = (feet, units) => (units === "metric" ? String(mm(feet)) : ftIn(feet));
const areaText = (sqft, units) => (units === "metric" ? `${(sqft * 0.09290304).toFixed(1)} m²` : `${Math.round(sqft)} sq ft`);

/* ── a little deterministic randomness, for the hand-drawn and watercolour looks ──── */
function rng(seed) {
    let t = Math.floor(Math.abs(seed) * 1000) + 7;
    return () => {
        t = (t * 1103515245 + 12345) & 0x7fffffff;
        return t / 0x7fffffff;
    };
}

/* ── walls from rooms ─────────────────────────────────────────────────────────────── */

/** Merge [a,b] intervals on one line. */
function merge(list) {
    const s = list.filter(([a, b]) => b - a > EPS).sort((x, y) => x[0] - y[0]);
    const out = [];
    for (const [a, b] of s) {
        if (out.length && a <= out[out.length - 1][1] + EPS) out[out.length - 1][1] = Math.max(out[out.length - 1][1], b);
        else out.push([a, b]);
    }
    return out;
}
/** Intervals minus cuts. */
function subtract(list, cuts) {
    let out = list.map((x) => [...x]);
    for (const [ca, cb] of cuts) {
        const next = [];
        for (const [a, b] of out) {
            if (cb <= a + EPS || ca >= b - EPS) { next.push([a, b]); continue; }
            if (ca > a + EPS) next.push([a, ca]);
            if (cb < b - EPS) next.push([cb, b]);
        }
        out = next;
    }
    return out;
}

/**
 * The plan's walls: the outer ring, and a partition wherever a room's edge is not on
 * the outside. Each wall is { o, at, a, b, ext } on a line; openings (doors, gaps,
 * windows) are cut out of them.
 */
function wallsOf(g) {
    const W = g.width, D = g.depth;
    const lines = new Map();   // "h|12.5" → intervals
    const key = (o, at) => `${o}|${Math.round(at * 100) / 100}`;
    const add = (o, at, a, b) => {
        const k = key(o, at);
        if (!lines.has(k)) lines.set(k, { o, at: Math.round(at * 100) / 100, list: [] });
        lines.get(k).list.push([Math.max(0, a), Math.min(o === "h" ? W : D, b)]);
    };
    const onEdge = (o, at) => (o === "h" ? at < EPS || at > D - EPS : at < EPS || at > W - EPS);
    for (const r of g.rooms) {
        const edges = [["h", r.y, r.x, r.x + r.w], ["h", r.y + r.d, r.x, r.x + r.w], ["v", r.x, r.y, r.y + r.d], ["v", r.x + r.w, r.y, r.y + r.d]];
        for (const [o, at, a, b] of edges) if (!onEdge(o, at)) add(o, at, a, b);
    }
    const out = [];
    for (const { o, at, list } of lines.values()) for (const [a, b] of merge(list)) out.push({ o, at, a, b, ext: false });
    out.push({ o: "h", at: 0, a: 0, b: W, ext: true }, { o: "h", at: D, a: 0, b: W, ext: true }, { o: "v", at: 0, a: 0, b: D, ext: true }, { o: "v", at: W, a: 0, b: D, ext: true });
    return out;
}

/* ── furniture: drawn in its own frame (x along the wall, y into the room), feet ──── */

/**
 * Each piece returns SVG drawn with a pen `P` that knows the style and the scale.
 * w × d in feet; the frame's origin is the back-left corner against the wall.
 */
const PIECES = {
    bed(P, w, d, o) {
        const t = P.st;
        const duvet = o.duvet || "#7F9DBF";
        const side = o.noSides ? 0 : 1.5, bw = w - 2 * side - (o.noSides ? 0 : 0.2);
        const bx = o.noSides ? 0 : side + 0.1;
        let s = "";
        if (!o.noSides) {
            s += P.rect(0, 0.05, side - 0.1, 1.5, { fill: P.wood(), r: 0.08 });                  // side tables
            s += P.rect(w - side + 0.1, 0.05, side - 0.1, 1.5, { fill: P.wood(), r: 0.08 });
        }
        if (t.furnColor && !o.noSides) {
            s += P.circle(side / 2 - 0.05, 0.8, 0.32, { fill: "#F3E3B5" });                    // lamps
            s += P.circle(w - side / 2 + 0.05, 0.8, 0.32, { fill: "#F3E3B5" });
        }
        s += P.rect(bx, 0, bw, d, { fill: t.furnColor ? "#FFFFFF" : P.ff(), r: 0.15 });          // bed frame
        s += P.rect(bx, 0, bw, 0.45, { fill: t.furnColor ? "#B48A62" : P.ff() });                // headboard
        s += P.rect(bx + 0.35, 0.65, bw / 2 - 0.55, 1.15, { fill: "#FFFFFF", r: 0.25 });          // pillows
        s += P.rect(bx + bw / 2 + 0.2, 0.65, bw / 2 - 0.55, 1.15, { fill: "#FFFFFF", r: 0.25 });
        s += P.rect(bx + 0.08, 2.15, bw - 0.16, d - 2.25, { fill: t.furnColor ? duvet : P.ff(), r: 0.12 });   // duvet
        s += P.line(bx + 0.08, 2.75, bx + bw - 0.08, 2.75, { opacity: 0.6 });                     // fold
        return s;
    },
    wardrobe(P, w, d) {
        let s = P.rect(0, 0, w, d, { fill: P.wood(0.9) });
        const n = Math.max(2, Math.round(w / 2));
        for (let i = 1; i < n; i++) s += P.line((w * i) / n, 0, (w * i) / n, d, { opacity: 0.7 });
        s += P.line(0.15, d * 0.55, w - 0.15, d * 0.55, { dash: true, opacity: 0.6 });
        return s;
    },
    sofa(P, w, d) {
        const t = P.st;
        const fill = t.furnColor ? "#D8D1C4" : P.ff();
        let s = P.rect(0, 0, w, d, { fill, r: 0.35 });
        s += P.rect(0, 0, w, 0.75, { fill: t.furnColor ? "#C9C1B2" : P.ff(), r: 0.3 });           // back
        s += P.rect(0, 0, 0.7, d, { fill: t.furnColor ? "#C9C1B2" : P.ff(), r: 0.3 });             // arms
        s += P.rect(w - 0.7, 0, 0.7, d, { fill: t.furnColor ? "#C9C1B2" : P.ff(), r: 0.3 });
        const seats = Math.max(2, Math.round((w - 1.4) / 2.2));
        const sw = (w - 1.4) / seats;
        for (let i = 1; i < seats; i++) s += P.line(0.7 + sw * i, 0.8, 0.7 + sw * i, d - 0.1, { opacity: 0.6 });
        if (t.furnColor) s += P.rect(0.95, 0.85, 1.2, 0.9, { fill: "#9DB4C8", r: 0.25 }) + P.rect(w - 2.15, 0.85, 1.2, 0.9, { fill: "#E6C58E", r: 0.25 });
        return s;
    },
    armchair(P, w, d) {
        const t = P.st;
        let s = P.rect(0, 0, w, d, { fill: t.furnColor ? "#A9BED0" : P.ff(), r: 0.35 });
        s += P.rect(0, 0, w, 0.6, { fill: t.furnColor ? "#94AABC" : P.ff(), r: 0.3 });
        return s;
    },
    coffee(P, w, d) { return P.rect(0, 0, w, d, { fill: P.wood(), r: 0.2 }) + (P.st.furnColor ? P.circle(w * 0.3, d / 2, 0.35, { fill: "#6E9C5A" }) : ""); },
    tv(P, w, d) { return P.rect(0, 0, w, d, { fill: P.wood(0.85) }) + P.rect(w * 0.18, 0.1, w * 0.64, 0.35, { fill: P.st.furnColor ? "#2B2E31" : P.ff() }); },
    rug(P, w, d) { return P.st.furnColor ? P.rect(0, 0, w, d, { fill: "#E9DECD", stroke: "#D6C7B0", r: 0.1 }) : ""; },
    dining(P, w, d) {
        const t = P.st;
        let s = "";
        const seats = w >= 5.5 ? 3 : 2;
        const cw = 1.4, gap = (w - seats * cw) / (seats + 1);
        for (let i = 0; i < seats; i++) {
            const x = gap + i * (cw + gap);
            s += P.rect(x, -1.25, cw, 1.15, { fill: t.furnColor ? "#5F6B5B" : P.ff(), r: 0.25 });
            s += P.rect(x, d + 0.1, cw, 1.15, { fill: t.furnColor ? "#5F6B5B" : P.ff(), r: 0.25 });
        }
        s += P.rect(0, 0, w, d, { fill: P.wood(), r: 0.15 });
        if (t.furnColor) s += P.circle(w / 2, d / 2, 0.42, { fill: "#6E9C5A" });
        return s;
    },
    counter(P, w, d, o) {
        let s = P.rect(0, 0, w, d, { fill: P.st.furnColor ? "#F4F1EC" : P.ff() });
        s += P.line(0, d - 0.15, w, d - 0.15, { opacity: 0.5 });
        if (o.hob) {                                                                              // a 2 × 2 ft hob, four burners
            const hx = o.hob;
            s += P.rect(hx, 0.2, 1.9, 1.6, { fill: P.st.furnColor ? "#2F3236" : P.ff(), r: 0.08 });
            for (const [cx, cy] of [[0.5, 0.6], [1.4, 0.6], [0.5, 1.4], [1.4, 1.4]]) s += P.circle(hx + cx, 0.2 + cy * 0.8 + 0.1, 0.26, { fill: "none", stroke: P.st.furnColor ? "#B9BDC2" : P.st.furnLine });
        }
        if (o.sink) {
            const sx = o.sink;
            s += P.rect(sx, 0.25, 2, 1.5, { fill: P.st.furnColor ? "#DCE3E8" : P.ff(), r: 0.2 });
            s += P.circle(sx + 1, 0.4, 0.12, { fill: P.st.furnColor ? "#9AA4AD" : "none" });
        }
        return s;
    },
    fridge(P, w, d) { return P.rect(0, 0, w, d, { fill: P.st.furnColor ? "#E7EAEE" : P.ff(), r: 0.12 }) + P.line(0.15, d * 0.35, w - 0.15, d * 0.35, { opacity: 0.6 }); },
    wc(P, w, d) {
        let s = P.rect(w * 0.15, 0, w * 0.7, 0.6, { fill: P.st.furnColor ? "#FFFFFF" : P.ff(), r: 0.1 });
        s += P.ellipse(w / 2, 0.6 + (d - 0.6) / 2, w * 0.36, (d - 0.6) / 2, { fill: P.st.furnColor ? "#FFFFFF" : P.ff() });
        s += P.ellipse(w / 2, 0.6 + (d - 0.6) / 2 + 0.05, w * 0.22, (d - 0.6) / 2 - 0.25, { fill: "none", opacity: 0.6 });
        return s;
    },
    basin(P, w, d) {
        return P.rect(0, 0, w, d, { fill: P.st.furnColor ? "#FFFFFF" : P.ff(), r: 0.15 }) + P.ellipse(w / 2, d * 0.55, w * 0.33, d * 0.3, { fill: P.st.furnColor ? "#E3E9EE" : "none" }) + P.circle(w / 2, 0.18, 0.08, { fill: P.st.furnLine });
    },
    shower(P, w, d) {
        let s = P.rect(0, 0, w, d, { fill: P.st.furnColor ? "#D7E2EA" : P.ff() });
        s += P.line(0, 0, w, d, { opacity: 0.45 }) + P.line(w, 0, 0, d, { opacity: 0.45 });
        s += P.circle(w / 2, d / 2, 0.16, { fill: "none" });
        s += P.line(0, d, w, d, { width: 1.6 });                                                      // the glass
        return s;
    },
    pooja(P, w, d) {
        const t = P.st;
        let s = P.rect(0, 0, w, d, { fill: t.furnColor ? "#C9925A" : P.ff() });
        s += P.rect(0.25, 0, w - 0.5, d * 0.55, { fill: t.furnColor ? "#B07C49" : P.ff() });
        s += P.rect(0.5, 0, w - 1, d * 0.3, { fill: t.furnColor ? "#E8B66A" : P.ff() });
        s += P.circle(w / 2, d * 0.78, 0.13, { fill: t.furnColor ? "#F2A43A" : "none" });           // a diya
        return s;
    },
    car(P, w, d) {
        const t = P.st;
        const body = t.furnColor ? "#A7B0B8" : P.ff();
        let s = P.rect(0.15, 0, w - 0.3, d, { fill: body, r: 1.1 });
        s += P.path(`M ${0.55} ${d * 0.27} L ${w - 0.55} ${d * 0.27} L ${w - 0.9} ${d * 0.37} L ${0.9} ${d * 0.37} Z`, { fill: t.furnColor ? "#5E6C78" : "none" });   // windscreen
        s += P.path(`M ${0.7} ${d * 0.8} L ${w - 0.7} ${d * 0.8} L ${w - 0.95} ${d * 0.72} L ${0.95} ${d * 0.72} Z`, { fill: t.furnColor ? "#5E6C78" : "none" });     // rear glass
        s += P.rect(0.7, d * 0.39, w - 1.4, d * 0.31, { fill: t.furnColor ? "#B8C0C7" : "none", r: 0.3 });                                                            // roof
        s += P.rect(-0.1, d * 0.3, 0.3, 0.45, { fill: body }) + P.rect(w - 0.2, d * 0.3, 0.3, 0.45, { fill: body });                                                   // mirrors
        return s;
    },
    scooter(P, w, d) {
        const c = P.st.furnColor, m = w / 2;
        return P.rect(m - 0.22, 0, 0.44, 1.5, { fill: c ? "#3A3F46" : P.ff(), r: 0.2 }) + P.rect(m - 0.22, d - 1.5, 0.44, 1.5, { fill: c ? "#3A3F46" : P.ff(), r: 0.2 })     // wheels
            + P.rect(m - 0.62, d * 0.24, 1.24, d * 0.2, { fill: c ? "#9C4B36" : P.ff(), r: 0.35 }) + P.rect(m - 0.5, d * 0.46, 1, d * 0.46, { fill: c ? "#9C4B36" : P.ff(), r: 0.45 })   // shield, body
            + P.rect(m - 0.4, d * 0.52, 0.8, d * 0.32, { fill: c ? "#2F343A" : "none", r: 0.35 }) + P.rect(m - 1.05, d * 0.27, 2.1, 0.22, { fill: c ? "#2F343A" : P.ff(), r: 0.1 });            // seat, handlebar
    },
    chair(P, w, d) { return P.rect(0, 0, w, d, { fill: P.st.furnColor ? "#B98D63" : P.ff(), r: 0.3 }) + P.rect(0, 0, w, 0.45, { fill: P.st.furnColor ? "#A97D55" : P.ff(), r: 0.2 }); },
    side(P, w) { return P.circle(w / 2, w / 2, w / 2, { fill: P.wood() }); },
    washer(P, w, d) { return P.rect(0, 0, w, d, { fill: P.st.furnColor ? "#F2F4F6" : P.ff(), r: 0.12 }) + P.circle(w / 2, d / 2 + 0.1, w * 0.3, { fill: "none" }); },
    desk(P, w, d) { return P.rect(0, 0, w, d, { fill: P.wood() }) + P.rect(w / 2 - 0.75, d + 0.15, 1.5, 1.4, { fill: P.st.furnColor ? "#3E4A57" : P.ff(), r: 0.35 }); },
    shelves(P, w, d) {
        let s = P.rect(0, 0, w, d, { fill: P.wood(0.9) });
        for (let x = 1; x < w; x += 1) s += P.line(x, 0, x, d, { opacity: 0.4 });
        return s;
    },
    plant(P, w) {
        if (!P.st.furnColor && P.st.key !== "watercolor") return P.circle(w / 2, w / 2, w / 2.2, { fill: "none", opacity: 0.6 });
        let s = "";
        const c = w / 2;
        for (let i = 0; i < 7; i++) {
            const a = (i / 7) * Math.PI * 2;
            s += P.ellipse(c + Math.cos(a) * w * 0.22, c + Math.sin(a) * w * 0.22, w * 0.22, w * 0.13, { fill: i % 2 ? "#5E8C4A" : "#79A65B", stroke: "none", rot: (a * 180) / Math.PI });
        }
        return s + P.circle(c, c, w * 0.1, { fill: "#4C7A3B", stroke: "none" });
    },
};

/* ── placing furniture in a room, clear of door swings ────────────────────────────── */

// free-standing spots in a room (fractions), nearest the middle first
const SPOTS = [];
for (const fx of [0.5, 0.44, 0.56, 0.38, 0.62, 0.32, 0.68]) for (let fy = 0.25; fy <= 0.751; fy += 0.025) SPOTS.push([fx, fy]);
SPOTS.sort((p, q) => Math.hypot(p[0] - 0.5, p[1] - 0.5) - Math.hypot(q[0] - 0.5, q[1] - 0.5));

// positions along a wall to try, nearest the middle first, in small steps
const FINE = Array.from({ length: 33 }, (_, i) => 0.1 + i * 0.025).sort((a, b) => Math.abs(a - 0.5) - Math.abs(b - 0.5));

/** Where each wall of room r has a door (spans along that side), and the swing squares inside. */
function openingsOf(r, g) {
    const sides = { s: [], n: [], w: [], e: [] };   // s = road side (y = r.y), n = back (y = r.y + r.d)
    const keep = [];
    const near = (v, w) => Math.abs(v - w) < 0.2;
    for (const d of g.doors || []) {
        const swing = d.b - d.a;
        const leafless = d.open || d.kind === "gap" || d.kind === "opening";
        // into: +1 = towards larger y (h) / x (v); 0 = not known, so both sides
        const intoHere = (dir) => leafless || !d.into || d.into === dir;
        const len = leafless ? Math.min(swing, 1.5) : swing;
        if (d.o === "h") {
            if (d.b < r.x + 0.1 || d.a > r.x + r.w - 0.1) continue;
            if (near(d.at, r.y)) { sides.s.push([d.a - r.x, d.b - r.x]); if (intoHere(1)) keep.push({ x: d.a, y: r.y, w: swing, d: len }); }
            else if (near(d.at, r.y + r.d)) { sides.n.push([d.a - r.x, d.b - r.x]); if (intoHere(-1)) keep.push({ x: d.a, y: r.y + r.d - len, w: swing, d: len }); }
        } else {
            if (d.b < r.y + 0.1 || d.a > r.y + r.d - 0.1) continue;
            if (near(d.at, r.x)) { sides.w.push([d.a - r.y, d.b - r.y]); if (intoHere(1)) keep.push({ x: r.x, y: d.a, w: len, d: swing }); }
            else if (near(d.at, r.x + r.w)) { sides.e.push([d.a - r.y, d.b - r.y]); if (intoHere(-1)) keep.push({ x: r.x + r.w - len, y: d.a, w: len, d: swing }); }
        }
    }
    const wins = { s: [], n: [], w: [], e: [] };
    for (const d of g.windows || []) {
        if (d.o === "h") {
            if (d.b < r.x || d.a > r.x + r.w) continue;
            if (near(d.at, r.y)) wins.s.push([d.a - r.x, d.b - r.x]);
            else if (near(d.at, r.y + r.d)) wins.n.push([d.a - r.x, d.b - r.x]);
        } else {
            if (d.b < r.y || d.a > r.y + r.d) continue;
            if (near(d.at, r.x)) wins.w.push([d.a - r.y, d.b - r.y]);
            else if (near(d.at, r.x + r.w)) wins.e.push([d.a - r.y, d.b - r.y]);
        }
    }
    return { sides, keep, wins };
}

const overlap = (a, b, m = 0) => a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.d + m && a.y + a.d + m > b.y;

/**
 * Put a piece w × d against side `side` of room r (inset by the wall's half-thickness),
 * at fraction `at` along the side. Returns its plan rectangle and its frame transform.
 */
function against(r, side, w, d, at = 0.5, inset = 0.3) {
    const along = side === "s" || side === "n" ? r.w : r.d;
    const pos = Math.max(inset, Math.min(along - w - inset, along * at - w / 2));
    if (side === "n") return { x: r.x + pos, y: r.y + r.d - inset - d, w, d, frame: { ox: r.x + pos, oy: r.y + r.d - inset, rot: 0 } };
    if (side === "s") return { x: r.x + pos, y: r.y + inset, w, d, frame: { ox: r.x + pos + w, oy: r.y + inset, rot: 180 } };
    // left wall: into the room is +x on the page, along the wall runs up the page (rotate -90)
    if (side === "w") return { x: r.x + inset, y: r.y + pos, w: d, d: w, frame: { ox: r.x + inset, oy: r.y + pos, rot: -90 } };
    // right wall: into the room is -x, along the wall runs down the page (rotate 90)
    return { x: r.x + r.w - inset - d, y: r.y + pos, w: d, d: w, frame: { ox: r.x + r.w - inset, oy: r.y + pos + w, rot: 90 } };
}
/** A free-standing piece centred at (cx, cy) in plan, long side along x. */
function centred(cx, cy, w, d) {
    return { x: cx - w / 2, y: cy - d / 2, w, d, frame: { ox: cx - w / 2, oy: cy + d / 2, rot: 0 } };
}

/** The furniture for one room: [{ piece, w, d, box, opts }]. */
function furnish(r, g) {
    const { sides, keep, wins } = openingsOf(r, g);
    const placed = [];
    const inside = (b) => b.x >= r.x + 0.15 && b.y >= r.y + 0.15 && b.x + b.w <= r.x + r.w - 0.15 && b.y + b.d <= r.y + r.d - 0.15;
    // a leaf sweeps a quarter circle, so in a small wet room the swing's far corner is usable
    const km = ["bathroom", "toilet", "utility", "pooja", "store", "dress"].includes(r.type) ? -0.55 : r.type === "kitchen" ? 0 : 0.2;
    const free = (b, m = 0.25) => inside(b) && !keep.some((k) => overlap(b, k, km)) && !placed.some((p) => !p.under && overlap(b, p.box, m));
    const doorless = (side) => sides[side].length === 0;
    const windowless = (side) => wins[side].length === 0;
    const longSides = ["n", "s", "w", "e"].sort((a, b) => ((b === "n" || b === "s") ? r.w : r.d) - ((a === "n" || a === "s") ? r.w : r.d));
    const tryPut = (piece, w, d, sidesOrder, ats = [0.5, 0.3, 0.7, 0.15, 0.85], opts = {}, m) => {
        for (const side of sidesOrder) for (const at of ats) {
            const box = against(r, side, w, d, at);
            if (free(box, m)) { placed.push({ piece, w, d, box, opts }); box.side = side; return box; }
        }
        return null;
    };
    const t = r.type;
    const minDim = Math.min(r.w, r.d);
    if (t === "master_bedroom" || t === "bedroom") {
        const bedW = t === "master_bedroom" && r.w >= 11 && r.d >= 11 ? 9.2 : 8;    // 6' or 5' bed + side tables
        const bedD = 6.6;
        const order = longSides.filter(doorless).concat(longSides.filter((s) => !doorless(s)));
        const duvet = t === "master_bedroom" ? "#6E8FB5" : "#7FA07E";
        const ats = FINE;
        // a bed with side tables; then a smaller one; then a bed alone, in a tight room
        const bed = tryPut("bed", bedW, bedD, order, ats, { duvet })
            || tryPut("bed", bedW - 1.5, bedD - 0.3, order, ats, { duvet })
            || tryPut("bed", bedW > 8 ? 6 : 5, bedD - 0.2, order, ats.concat([0.1, 0.9]), { duvet, noSides: true }, 0.1);
        const wardW = Math.min(7, Math.max(4, minDim - 4));
        tryPut("wardrobe", wardW, 2, ["n", "s", "w", "e"].filter((s) => windowless(s)), [0.2, 0.8, 0.5]) || tryPut("wardrobe", 4, 2, ["n", "s", "w", "e"], [0.2, 0.8]);
        if (r.w * r.d > 130) tryPut("plant", 1.3, 1.3, ["n", "s", "w", "e"], [0.95, 0.05]);
        void bed;
    } else if (t === "living") {
        let sofaW = Math.min(7.5, Math.max(5.5, r.w * 0.5));
        let sofa = null;
        for (const sw of [sofaW, 5.5, 4.6, 4]) {
            if (sw > sofaW) continue;
            sofa = tryPut("sofa", sw, 3, longSides.filter(doorless).concat(longSides), FINE);
            if (sofa) { sofaW = sw; break; }
        }
        if (sofa) {
            const opp = { n: "s", s: "n", w: "e", e: "w" };
            const side = sofa.side;
            tryPut("tv", 5.5, 1.5, [opp[side]], [0.5, 0.4, 0.6, 0.3, 0.7]);
            // coffee table and rug in front of the sofa
            const cx = sofa.x + sofa.w / 2, cy = sofa.y + sofa.d / 2;
            const dir = { n: [0, -1], s: [0, 1], w: [1, 0], e: [-1, 0] }[side];
            const tw = side === "n" || side === "s" ? 3.6 : 2, td = side === "n" || side === "s" ? 2 : 3.6;
            const ct = centred(cx + dir[0] * 3.4, cy + dir[1] * 3.4, tw, td);
            const rw = side === "n" || side === "s" ? sofaW + 1 : 7.5, rd = side === "n" || side === "s" ? 7.5 : sofaW + 1;
            const rug = centred(cx + dir[0] * 2.6, cy + dir[1] * 2.6, rw, rd);
            if (inside(rug)) placed.unshift({ piece: "rug", w: rw, d: rd, box: rug, opts: {}, under: true });
            if (free(ct, 0.1)) placed.push({ piece: "coffee", w: tw, d: td, box: ct, opts: {} });
            tryPut("armchair", 2.6, 2.6, [side === "n" || side === "s" ? "w" : "n", side === "n" || side === "s" ? "e" : "s"], [0.35, 0.65, 0.5]);
        }
        tryPut("plant", 1.4, 1.4, ["n", "s", "w", "e"], [0.97, 0.03]);
    } else if (t === "dining") {
        const long = r.w >= r.d;
        const sizes = [[Math.min(6, Math.max(3.8, (long ? r.w : r.d) - 4.5)), 3], [4.5, 2.6], [3.6, 2.5]];
        place: for (const [tw, td] of sizes) {
            if (minDim < td + 2.8) continue;
            // the table with its chairs needs 1.3 ft each side; try the centre, then nudged spots
            for (const [fx, fy] of SPOTS) {
                const cx = r.x + r.w * fx, cy = r.y + r.d * fy;
                const box = long ? centred(cx, cy, tw, td) : { x: cx - td / 2, y: cy - tw / 2, w: td, d: tw, frame: { ox: cx + td / 2, oy: cy + tw / 2, rot: 90 } };
                const withChairs = long ? { x: box.x, y: box.y - 1.3, w: box.w, d: box.d + 2.6 } : { x: box.x - 1.3, y: box.y, w: box.w + 2.6, d: box.d };
                if (free(withChairs, 0)) { placed.push({ piece: "dining", w: tw, d: td, box: withChairs, frameBox: box, opts: {} }); break place; }
            }
        }
    } else if (t === "kitchen") {
        const order = longSides.filter(doorless).concat(longSides);
        const side = order[0];
        const along = side === "n" || side === "s" ? r.w : r.d;
        const len = Math.max(4, along - 0.6);
        const box = against(r, side, len, 2, 0.5);
        const fridgeAt = len >= 9 ? len - 2.6 : null;
        const clen = fridgeAt ? len - 2.8 : len;
        const cbox = against(r, side, clen, 2, 0);
        if (free(cbox, 0)) {
            placed.push({ piece: "counter", w: clen, d: 2, box: cbox, opts: { hob: Math.min(clen - 2.2, clen * 0.62), sink: Math.max(0.4, clen * 0.15) } });
            if (fridgeAt) tryPut("fridge", 2.5, 2.4, [side], [0.98, 0.02]);
        } else if (free(box, 0)) placed.push({ piece: "counter", w: len, d: 2, box, opts: { hob: len * 0.6, sink: 0.4 } });
        // an L along the next wall, when the kitchen is roomy
        if (minDim >= 8) {
            const next = { n: ["w", "e"], s: ["e", "w"], w: ["s", "n"], e: ["n", "s"] }[side];
            for (const s2 of next) {
                const along2 = s2 === "n" || s2 === "s" ? r.w : r.d;
                const l2 = Math.min(5, along2 - 2.8);
                if (l2 < 2.5) continue;
                // along w/e walls the position runs up the plan; along n/s, left to right
                const highEnd = side === "n" || side === "e";
                const pos = highEnd ? along2 - 2.3 - l2 : 2.3;
                const b2 = against(r, s2, l2, 2, (pos + l2 / 2) / along2);
                if (free(b2, 0.05)) { placed.push({ piece: "counter", w: l2, d: 2, box: b2, opts: {} }); break; }
            }
        }
    } else if (t === "bathroom" || t === "toilet") {
        const order = ["n", "s", "w", "e"].filter(doorless).concat(["n", "s", "w", "e"]);
        if (t === "bathroom" && minDim >= 4.5) tryPut("shower", 3, 3, order, [0.99, 0.01], {}, 0.05);
        tryPut("wc", 1.6, 2.3, order, FINE, {}, 0.15) || tryPut("wc", 1.4, 2.1, order, FINE, {}, 0.05);
        tryPut("basin", 1.8, 1.4, order, [0.15, 0.85, 0.5, 0.02, 0.98].concat(FINE), {}, 0.15);
    } else if (t === "pooja") {
        tryPut("pooja", Math.min(3, r.w - 1), 1.6, ["n", "w", "e", "s"].filter(doorless).concat(["n", "w", "e", "s"]));
    } else if (t === "parking" && /stilt|two-wheeler/i.test(r.name)) {
        for (const v of vehicles(r)) {
            const w = v.across ? v.d : v.w, d = v.across ? v.w : v.d, x = v.x - w / 2, y = v.y - d / 2;
            placed.push({ piece: v.k, w: v.w, d: v.d, box: { x, y, w, d, frame: v.across ? { ox: x + w, oy: y + d, rot: 90 } : { ox: x, oy: y + d, rot: 0 } }, opts: {} });
        }
    } else if (t === "parking") {
        const along = r.d >= r.w;
        const cw = 6, cd = Math.min(14.5, (along ? r.d : r.w) - 1);
        if (cd >= 11) {
            const box = along ? { x: r.x + r.w / 2 - cw / 2, y: r.y + r.d / 2 - cd / 2, w: cw, d: cd, frame: { ox: r.x + r.w / 2 - cw / 2, oy: r.y + r.d / 2 + cd / 2, rot: 0 } }
                : { x: r.x + r.w / 2 - cd / 2, y: r.y + r.d / 2 - cw / 2, w: cd, d: cw, frame: { ox: r.x + r.w / 2 - cd / 2, oy: r.y + r.d / 2 - cw / 2, rot: 90 } };
            if (!along) box.frame = { ox: r.x + r.w / 2 + cd / 2, oy: r.y + r.d / 2 + cw / 2, rot: 90 };
            placed.push({ piece: "car", w: cw, d: cd, box, opts: {} });
        }
    } else if (t === "sitout" || t === "balcony") {
        if (minDim >= 4) {
            tryPut("chair", 2.2, 2.2, ["n", "e", "w"], [0.25]);
            tryPut("chair", 2.2, 2.2, ["n", "e", "w"], [0.75]);
            tryPut("plant", 1.4, 1.4, ["n", "s", "w", "e"], [0.98, 0.02]);
        }
    } else if (t === "utility") {
        tryPut("washer", 2, 2, ["n", "w", "e", "s"].filter(doorless).concat(["n", "w", "e", "s"]), [0.2, 0.8]);
        tryPut("basin", 1.8, 1.4, ["n", "w", "e", "s"], [0.8, 0.2]);
    } else if (t === "study") {
        tryPut("desk", 4, 2, longSides.filter(windowless).concat(longSides), [0.5]);
        tryPut("shelves", Math.min(5, minDim - 2), 1.2, ["n", "s", "w", "e"], [0.2, 0.8]);
    } else if (t === "dress") {
        let n = 0;
        for (const side of longSides) {
            const along = side === "n" || side === "s" ? r.w : r.d;
            for (const len of [along - 1.2, along * 0.65, 3]) {
                if (len < 2.5) continue;
                if (tryPut("wardrobe", len, 1.9, [side], FINE, {}, 0.05)) { n++; break; }
            }
            if (n >= 2) break;
        }
    } else if (t === "store") {
        tryPut("shelves", Math.max(2, (r.w >= r.d ? r.w : r.d) - 1), 1.25, longSides, [0.5]);
    }
    return placed;
}

/* ── the pen: one style, one scale ────────────────────────────────────────────────── */

function makePen(st, s, X, Y) {
    const jit = st.jitter || 0;
    const R = rng(7);
    // a hand-drawn stroke: a little wobble, and a second pass slightly off
    const wobble = (x1, y1, x2, y2) => {
        if (!jit) return `M ${r1(x1)} ${r1(y1)} L ${r1(x2)} ${r1(y2)}`;
        const len = Math.hypot(x2 - x1, y2 - y1);
        const n = Math.max(2, Math.round(len / 40));
        let d = `M ${r1(x1 + (R() - 0.5) * jit)} ${r1(y1 + (R() - 0.5) * jit)}`;
        for (let i = 1; i <= n; i++) {
            const t = i / n;
            d += ` L ${r1(x1 + (x2 - x1) * t + (R() - 0.5) * jit * 1.6)} ${r1(y1 + (y2 - y1) * t + (R() - 0.5) * jit * 1.6)}`;
        }
        return d;
    };
    const P = {
        st, s,
        ff: () => (st.furnFill === "none" ? "none" : st.furnFill),
        wood: (k = 1) => (st.furnColor ? (k < 1 ? "#C49A70" : "#C9A27A") : (st.furnFill === "none" ? "none" : st.furnFill)),
        // shapes in a furniture frame (feet, y into the room); the caller wraps them in a transform
        rect(x, y, w, h, o = {}) {
            const fill = o.fill ?? P.ff();
            const stroke = o.stroke ?? st.furnLine;
            if (jit) {
                const pts = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([a, b]) => [a * s, b * s]);
                let d = "";
                for (let i = 0; i < 4; i++) d += wobble(pts[i][0], pts[i][1], pts[(i + 1) % 4][0], pts[(i + 1) % 4][1]) + " ";
                return (fill !== "none" ? `<rect x="${r1(x * s)}" y="${r1(y * s)}" width="${r1(w * s)}" height="${r1(h * s)}" fill="${fill}"/>` : "") + `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="0.9" stroke-linecap="round"/>`;
            }
            const rr = o.r ? ` rx="${r1(o.r * s)}"` : "";
            return `<rect x="${r1(x * s)}" y="${r1(y * s)}" width="${r1(w * s)}" height="${r1(h * s)}"${rr} fill="${fill}" stroke="${stroke}" stroke-width="${o.width || 0.8}"${o.opacity ? ` stroke-opacity="${o.opacity}"` : ""}/>`;
        },
        line(x1, y1, x2, y2, o = {}) {
            if (jit) return `<path d="${wobble(x1 * s, y1 * s, x2 * s, y2 * s)}" fill="none" stroke="${o.stroke || st.furnLine}" stroke-width="${o.width || 0.8}" stroke-linecap="round"/>`;
            return `<line x1="${r1(x1 * s)}" y1="${r1(y1 * s)}" x2="${r1(x2 * s)}" y2="${r1(y2 * s)}" stroke="${o.stroke || st.furnLine}" stroke-width="${o.width || 0.8}"${o.dash ? ' stroke-dasharray="3 2"' : ""}${o.opacity ? ` stroke-opacity="${o.opacity}"` : ""}/>`;
        },
        circle(cx, cy, rad, o = {}) {
            return `<circle cx="${r1(cx * s)}" cy="${r1(cy * s)}" r="${r1(rad * s)}" fill="${o.fill ?? P.ff()}" stroke="${o.stroke ?? st.furnLine}" stroke-width="0.8"${o.opacity ? ` stroke-opacity="${o.opacity}"` : ""}/>`;
        },
        ellipse(cx, cy, rx, ry, o = {}) {
            const rot = o.rot ? ` transform="rotate(${r1(o.rot)} ${r1(cx * s)} ${r1(cy * s)})"` : "";
            return `<ellipse cx="${r1(cx * s)}" cy="${r1(cy * s)}" rx="${r1(rx * s)}" ry="${r1(ry * s)}" fill="${o.fill ?? P.ff()}" stroke="${o.stroke ?? st.furnLine}" stroke-width="0.8"${o.opacity ? ` stroke-opacity="${o.opacity}"` : ""}${rot}/>`;
        },
        path(d, o = {}) {
            const scaled = d.replace(/-?\d+(\.\d+)?/g, (n) => r1(Number(n) * s));
            return `<path d="${scaled}" fill="${o.fill ?? P.ff()}" stroke="${o.stroke ?? st.furnLine}" stroke-width="0.8"/>`;
        },
        // plan-space strokes (px already)
        seg(x1, y1, x2, y2, stroke, width = 1, extra = "") {
            if (jit) return `<path d="${wobble(x1, y1, x2, y2)}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"${extra}/>`;
            return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${stroke}" stroke-width="${width}"${extra}/>`;
        },
        wobble,
        R,
    };
    return P;
}

/* ── the sheet ───────────────────────────────────────────────────────────────────── */

/**
 * @param g      geometry in feet { width, depth, rooms, doors, windows, stair, facing }
 * @param o      { style, units: "imperial"|"metric", furniture, dims, schedule, title, floorLabel,
 *                 subtitle, plot: { width, depth }, builder, project, date, sheetNo,
 *                 vastu: true (the Vastu check under the schedule), vastuGrid (the nine zones over the plan),
 *                 upper: true for a floor above the ground (no main door) }
 * @returns      { svg, width, height, style }
 */
function renderPlan(g, o = {}) {
    const key = STYLES[o.style] ? o.style : "colored";
    const st = { ...STYLES[key], key };
    const units = o.units === "metric" ? "metric" : "imperial";
    const showFurniture = o.furniture !== undefined ? !!o.furniture : key === "furnished" || key === "technical" || key === "colored" || key === "blueprint" || key === "watercolor" || key === "hand" || key === "monochrome";
    const showDims = o.dims !== false;
    const showSchedule = o.schedule !== false;
    const W = g.width, D = g.depth;
    const mainDoor = (g.doors || []).find((d) => d.main && d.o === "h" && Math.abs(d.at) < EPS);
    const vastu = o.vastu !== false && g.facing ? V.report(g.rooms, { W, D, facing: g.facing, door: o.upper ? null : mainDoor, upper: !!o.upper }) : null;

    // the drawing area: plan fits in ~860 px wide, ~900 tall; margins for the dimension chains
    const s = Math.min(860 / W, 900 / D, 36);
    const margin = showDims ? 108 : 50;
    const left = margin, top = 118 + (showDims ? 64 : 20);
    const bw = W * s, bd = D * s;
    const schedW = showSchedule ? 300 : 0;
    const width = Math.round(Math.max(left + bw + margin + schedW, 720));
    const sheetBottom = top + bd + (showDims ? 92 : 44);
    const height = Math.round(sheetBottom + 150);
    const X = (fx) => left + fx * s;
    const Y = (fy) => top + bd - fy * s;   // the road side at the bottom
    const P = makePen(st, s, X, Y);
    const font = st.font;
    const out = [];
    const T = (x, y, txt, size, o2 = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-family="${font}" font-size="${r1(size)}"${o2.bold ? ' font-weight="700"' : ""}${o2.italic ? ' font-style="italic"' : ""} fill="${o2.fill || st.text}" text-anchor="${o2.anchor || "middle"}"${o2.spacing ? ` letter-spacing="${o2.spacing}"` : ""}${o2.rotate ? ` transform="rotate(${o2.rotate} ${r1(x)} ${r1(y)})"` : ""}>${esc(txt)}</text>`;

    /* background */
    out.push(`<rect width="${width}" height="${height}" fill="${st.bg}"/>`);
    if (st.grid) {
        let grid = "";
        const step = Math.max(12, s);
        for (let x = 0; x < width; x += step) grid += `<line x1="${r1(x)}" y1="0" x2="${r1(x)}" y2="${height}" stroke="${st.grid}" stroke-opacity="0.07" stroke-width="1"/>`;
        for (let y = 0; y < height; y += step) grid += `<line x1="0" y1="${r1(y)}" x2="${width}" y2="${r1(y)}" stroke="${st.grid}" stroke-opacity="0.07" stroke-width="1"/>`;
        out.push(`<g id="grid">${grid}</g>`);
    }
    if (key === "watercolor") {
        const R = rng(3);
        let speck = "";
        for (let i = 0; i < 260; i++) speck += `<circle cx="${r1(R() * width)}" cy="${r1(R() * height)}" r="${r1(R() * 1.4 + 0.3)}" fill="#C9B79A" fill-opacity="${r1(R() * 0.18 + 0.04)}"/>`;
        out.push(`<g id="paper">${speck}</g>`);
    }

    /* title */
    const title = o.title || "Floor plan";
    const floorLabel = o.floorLabel || "";
    out.push(T(40, 46, floorLabel ? `${title} · ${floorLabel}` : title, 22, { anchor: "start", bold: true }));
    const carpet = g.rooms.reduce((a, r) => a + r.w * r.d, 0);
    const sub = o.subtitle || [
        `Built-up ${lenText(W, units)} × ${lenText(D, units)}${units === "metric" ? " mm" : ""} · ${areaText(W * D, units)}`,
        o.plot ? `plot ${lenText(o.plot.width, units)} × ${lenText(o.plot.depth, units)}${units === "metric" ? " mm" : ""}` : null,
        g.facing ? `${g.facing}-facing` : null,
    ].filter(Boolean).join(" · ");
    out.push(T(40, 70, sub, 12.5, { anchor: "start", fill: st.sub }));
    out.push(`<line x1="40" y1="86" x2="${width - 40}" y2="86" stroke="${st.thin}" stroke-opacity="0.35" stroke-width="1"/>`);

    /* rooms: floors and washes */
    const roomsPx = g.rooms.map((r) => ({ ...r, px: X(r.x), py: Y(r.y + r.d), pw: r.w * s, pd: r.d * s }));
    const fillFor = (r) => (st.fills ? st.fills[r.type] || st.fills.living : null);
    const floorG = [];
    for (const r of roomsPx) {
        const f = fillFor(r);
        if (st.wash && f) {
            // a watercolour wash: three soft layers with ragged edges
            const R = rng(r.x * 31 + r.y * 17 + 1);
            for (let k = 0; k < 3; k++) {
                const inset = 2 + k * 3;
                const pts = [];
                const x0 = r.px + inset, y0 = r.py + inset, x1 = r.px + r.pw - inset, y1 = r.py + r.pd - inset;
                const nx = Math.max(3, Math.round(r.pw / 30)), ny = Math.max(3, Math.round(r.pd / 30));
                for (let i = 0; i <= nx; i++) pts.push([x0 + ((x1 - x0) * i) / nx, y0 + (R() - 0.5) * 6]);
                for (let i = 1; i <= ny; i++) pts.push([x1 + (R() - 0.5) * 6, y0 + ((y1 - y0) * i) / ny]);
                for (let i = nx - 1; i >= 0; i--) pts.push([x0 + ((x1 - x0) * i) / nx, y1 + (R() - 0.5) * 6]);
                for (let i = ny - 1; i >= 1; i--) pts.push([x0 + (R() - 0.5) * 6, y0 + ((y1 - y0) * i) / ny]);
                floorG.push(`<polygon points="${pts.map(([a, b]) => `${r1(a)},${r1(b)}`).join(" ")}" fill="${f}" fill-opacity="${[0.28, 0.22, 0.18][k]}"/>`);
            }
            continue;
        }
        if (f) floorG.push(`<rect x="${r1(r.px)}" y="${r1(r.py)}" width="${r1(r.pw)}" height="${r1(r.pd)}" fill="${f}"/>`);
        // furnished floors: wood planks, tile grids, deck boards
        if (st.floors) {
            const fl = st.floors;
            if (fl.wood.includes(r.type)) {
                const alongX = r.pw >= r.pd;
                const step = Math.max(5, 0.5 * s);
                if (alongX) for (let y = r.py + step; y < r.py + r.pd; y += step) floorG.push(`<line x1="${r1(r.px)}" y1="${r1(y)}" x2="${r1(r.px + r.pw)}" y2="${r1(y)}" stroke="#C9A97F" stroke-opacity="0.45" stroke-width="0.7"/>`);
                else for (let x = r.px + step; x < r.px + r.pw; x += step) floorG.push(`<line x1="${r1(x)}" y1="${r1(r.py)}" x2="${r1(x)}" y2="${r1(r.py + r.pd)}" stroke="#C9A97F" stroke-opacity="0.45" stroke-width="0.7"/>`);
            } else if (fl.tile.includes(r.type)) {
                const step = Math.max(8, 1 * s);
                for (let y = r.py + step; y < r.py + r.pd; y += step) floorG.push(`<line x1="${r1(r.px)}" y1="${r1(y)}" x2="${r1(r.px + r.pw)}" y2="${r1(y)}" stroke="#C3CBD2" stroke-width="0.6"/>`);
                for (let x = r.px + step; x < r.px + r.pw; x += step) floorG.push(`<line x1="${r1(x)}" y1="${r1(r.py)}" x2="${r1(x)}" y2="${r1(r.py + r.pd)}" stroke="#C3CBD2" stroke-width="0.6"/>`);
            } else if (fl.deck.includes(r.type)) {
                const step = Math.max(5, 0.45 * s);
                for (let x = r.px + step; x < r.px + r.pw; x += step) floorG.push(`<line x1="${r1(x)}" y1="${r1(r.py)}" x2="${r1(x)}" y2="${r1(r.py + r.pd)}" stroke="#B89F7E" stroke-width="0.7"/>`);
            }
        }
    }
    out.push(`<g id="A-FLOR">${floorG.join("")}</g>`);

    // the columns under a building on stilts
    const posts = new Map(g.rooms.flatMap((r) => r.columns || []).map((c) => [`${c.x},${c.y}`, c]));
    const postsG = [...posts.values()].map((c) => `<rect x="${r1(Math.min(X(c.x - c.b / 2), X(c.x + c.b / 2)))}" y="${r1(Math.min(Y(c.y - c.d / 2), Y(c.y + c.d / 2)))}" width="${r1(Math.abs(X(c.b) - X(0)))}" height="${r1(Math.abs(Y(c.d) - Y(0)))}" fill="#23272C"/>`).join("");
    if (postsG) out.push(`<g id="S-COLS">${postsG}</g>`);

    /* furniture (under the walls, over the floors) */
    const labelsAvoid = [];
    if (showFurniture) {
        const furn = [];
        for (const r of g.rooms) {
            for (const p of furnish(r, g)) {
                const draw = PIECES[p.piece];
                if (!draw) continue;
                const svg = draw(P, p.w, p.d, p.opts || {});
                if (!svg) continue;
                const f = (p.frameBox || p.box).frame;
                // frame → plan: origin at (ox, oy) in feet, y into the room = down the page for rot 0 (north wall)
                const tx = X(f.ox), ty = Y(f.oy);
                furn.push(`<g transform="translate(${r1(tx)} ${r1(ty)}) rotate(${f.rot})">${svg}</g>`);
                if (!p.under) labelsAvoid.push(p.box);
            }
        }
        out.push(`<g id="A-FURN">${furn.join("")}</g>`);
    }

    /* stairs */
    const stairRooms = g.rooms.filter((r) => r.type === "stairs");
    if (stairRooms.length) {
        const sg = [];
        if (g.stair && g.stair.walk) sg.push(stairSvg(g.stair.walk, { X, Y, s, st, P }));
        else for (const r of stairRooms) {
            const n = Math.floor(r.d / 0.85);
            for (let i = 1; i < n; i++) sg.push(P.seg(X(r.x) + 3, Y(r.y + i * 0.85), X(r.x + r.w) - 3, Y(r.y + i * 0.85), st.thin, 0.8));
        }
        out.push(`<g id="A-STRS">${sg.join("")}</g>`);
    }

    /* walls, with openings cut */
    const cuts = new Map();
    const cutKey = (o2, at) => `${o2}|${Math.round(at * 100) / 100}`;
    const addCut = (o2, at, a, b) => { const k = cutKey(o2, at); if (!cuts.has(k)) cuts.set(k, []); cuts.get(k).push([a, b]); };
    for (const d of g.doors || []) addCut(d.o, d.at, d.a, d.b);
    for (const w of g.windows || []) addCut(w.o, w.at, w.a, w.b);
    const wallG = [];
    const wallFill = st.wall;
    const wallOp = st.wallOpacity ? ` fill-opacity="${st.wallOpacity}"` : "";
    const hatchLines = [];
    for (const w of wallsOf(g)) {
        const th = w.ext ? EXT : INT;
        const near = [...cuts.entries()].filter(([k]) => { const [o2, at] = k.split("|"); return o2 === w.o && Math.abs(Number(at) - w.at) < 0.2; }).flatMap(([, v]) => v);
        const ext = w.ext ? 0 : th / 2;   // partitions run into the walls they meet
        const lim = w.o === "h" ? W : D;
        for (const [a, b] of subtract([[Math.max(0, w.a - ext), Math.min(lim, w.b + ext)]], near)) {
            let rx, ry, rw, rh;
            if (w.o === "h") {
                const y0 = w.ext ? (w.at < EPS ? 0 : D - th) : w.at - th / 2;
                rx = X(a); rw = (b - a) * s; ry = Y(y0 + th); rh = th * s;
            } else {
                const x0 = w.ext ? (w.at < EPS ? 0 : W - th) : w.at - th / 2;
                rx = X(x0); rw = th * s; ry = Y(b); rh = (b - a) * s;
            }
            if (st.hatch) {
                // a hand-drawn wall: wobbly outline and diagonal hatching
                hatchLines.push(`<path d="${P.wobble(rx, ry, rx + rw, ry)} ${P.wobble(rx + rw, ry, rx + rw, ry + rh)} ${P.wobble(rx + rw, ry + rh, rx, ry + rh)} ${P.wobble(rx, ry + rh, rx, ry)}" fill="none" stroke="${st.wall}" stroke-width="1.3" stroke-linecap="round"/>`);
                const stp = 5;
                for (let k = -rh; k < rw; k += stp) {
                    const t0 = Math.max(0, -k), t1 = Math.min(rh, rw - k);
                    if (t1 > t0) hatchLines.push(`<line x1="${r1(rx + t0 + k)}" y1="${r1(ry + t0)}" x2="${r1(rx + t1 + k)}" y2="${r1(ry + t1)}" stroke="${st.wall}" stroke-width="0.6" stroke-opacity="0.7"/>`);
                }
                continue;
            }
            wallG.push(`<rect x="${r1(rx)}" y="${r1(ry)}" width="${r1(Math.max(0.5, rw))}" height="${r1(Math.max(0.5, rh))}" fill="${wallFill}"${wallOp}/>`);
        }
    }
    out.push(`<g id="A-WALL">${wallG.join("")}${hatchLines.join("")}</g>`);

    /* windows */
    const glaz = [];
    for (const w of g.windows || []) {
        const ext = (w.o === "h" && (w.at < EPS || w.at > D - EPS)) || (w.o === "v" && (w.at < EPS || w.at > W - EPS));
        const th = ext ? EXT : INT;
        if (w.o === "h") {
            const y0 = ext ? (w.at < EPS ? 0 : D - th) : w.at - th / 2;
            const xa = X(w.a), xb = X(w.b), ya = Y(y0 + th), yb = Y(y0);
            glaz.push(`<rect x="${r1(xa)}" y="${r1(ya)}" width="${r1(xb - xa)}" height="${r1(yb - ya)}" fill="${st.bg === "#1D4F8C" ? "#2A5E9C" : "#FFFFFF"}" stroke="${st.line}" stroke-width="0.9"/>`);
            glaz.push(P.seg(xa, (ya + yb) / 2 - 1.2, xb, (ya + yb) / 2 - 1.2, st.line, 0.8), P.seg(xa, (ya + yb) / 2 + 1.2, xb, (ya + yb) / 2 + 1.2, st.line, 0.8));
        } else {
            const x0 = ext ? (w.at < EPS ? 0 : W - th) : w.at - th / 2;
            const xa = X(x0), xb = X(x0 + th), ya = Y(w.b), yb = Y(w.a);
            glaz.push(`<rect x="${r1(xa)}" y="${r1(ya)}" width="${r1(xb - xa)}" height="${r1(yb - ya)}" fill="${st.bg === "#1D4F8C" ? "#2A5E9C" : "#FFFFFF"}" stroke="${st.line}" stroke-width="0.9"/>`);
            glaz.push(P.seg((xa + xb) / 2 - 1.2, ya, (xa + xb) / 2 - 1.2, yb, st.line, 0.8), P.seg((xa + xb) / 2 + 1.2, ya, (xa + xb) / 2 + 1.2, yb, st.line, 0.8));
        }
    }
    out.push(`<g id="A-GLAZ">${glaz.join("")}</g>`);

    /* doors */
    const doorG = [];
    let entry = null;
    for (const d of g.doors || []) {
        const len = (d.b - d.a) * s;
        if (d.open || d.kind === "gap" || d.kind === "opening") {
            // a clear opening: the lintel shown dashed
            if (d.o === "h") doorG.push(P.seg(X(d.a), Y(d.at), X(d.b), Y(d.at), st.thin, 0.7, ' stroke-dasharray="4 3"'));
            else doorG.push(P.seg(X(d.at), Y(d.a), X(d.at), Y(d.b), st.thin, 0.7, ' stroke-dasharray="4 3"'));
            continue;
        }
        // the leaf swings into `into` (+1 = larger y / x); an older plan without it swings into the building
        const into = d.into || (d.o === "h" ? (d.at < D / 2 ? 1 : -1) : (d.at < W / 2 ? 1 : -1));
        if (d.o === "h") {
            const y = Y(d.at), xa = X(d.a), xb = X(d.b);
            const ey = y - into * len;   // +y in plan is up the page
            doorG.push(P.seg(xa, y, xa, ey, st.line, 1.6));
            doorG.push(`<path d="M ${r1(xb)} ${r1(y)} A ${r1(len)} ${r1(len)} 0 0 ${into > 0 ? 0 : 1} ${r1(xa)} ${r1(ey)}" fill="none" stroke="${st.thin}" stroke-width="0.8"/>`);
            if (d.main) entry = { x: (xa + xb) / 2, y, o: "h", side: d.at < EPS ? "bottom" : "top" };
        } else {
            const x = X(d.at), ya = Y(d.a), yb = Y(d.b);
            const ex = x + into * len;
            doorG.push(P.seg(x, ya, ex, ya, st.line, 1.6));
            doorG.push(`<path d="M ${r1(x)} ${r1(yb)} A ${r1(len)} ${r1(len)} 0 0 ${into > 0 ? 1 : 0} ${r1(ex)} ${r1(ya)}" fill="none" stroke="${st.thin}" stroke-width="0.8"/>`);
            if (d.main) entry = { x, y: (ya + yb) / 2, o: "v", side: d.at < EPS ? "left" : "right" };
        }
    }
    out.push(`<g id="A-DOOR">${doorG.join("")}</g>`);

    /* labels */
    const anno = [];
    for (const r of roomsPx) {
        if (r.type === "stairs" && g.stair && g.stair.walk) continue;
        const name = r.name || LABEL[r.type] || "Room";
        const sizeTxt = units === "metric" ? `${(r.w * 0.3048).toFixed(2)} × ${(r.d * 0.3048).toFixed(2)} m` : `${ftIn(r.w)} × ${ftIn(r.d)}`;
        const area = areaText(r.w * r.d, units);
        const big = Math.max(9, Math.min(15, r.pw / 7, r.pd / 3.2));
        const room = r.pw - 10;
        const fits = (t, sz) => t.length * sz * 0.56 <= room;
        let nm = st.upper ? name.toUpperCase() : name;
        if (!fits(nm, big)) nm = nm.replace(/^Common\s+/i, "").replace(/\s*bedroom/i, " bed").replace(/^Car\s+/i, "").replace(/^./, (c) => c.toUpperCase());
        let sz = big;
        while (sz > 7.5 && !fits(nm, sz)) sz -= 0.5;
        let ds = Math.max(7.5, sz - 3);
        while (ds > 7 && sizeTxt.length * ds * 0.5 > room) ds -= 0.5;
        // the label sits where furniture isn't: every spot on a grid, nearest the middle first
        const cands = [];
        for (let fx = 0.2; fx <= 0.801; fx += 0.075) for (let fy = 0.16; fy <= 0.861; fy += 0.07) cands.push([fx, fy]);
        cands.sort((p, q) => Math.hypot(p[0] - 0.5, (p[1] - 0.5) * 0.8) - Math.hypot(q[0] - 0.5, (q[1] - 0.5) * 0.8));
        let at = [0.5, 0.5];
        const clear = (c, k) => {
            const blockH = ((sz + ds * 2 + 8) * k) / s, blockW = (Math.max(nm.length * sz * 0.56, sizeTxt.length * ds * 0.5) * k) / s;
            const cx = r.x + r.w * c[0], cy = r.y + r.d * (1 - c[1]) - blockH * 0.2;
            const box = { x: cx - blockW / 2, y: cy - blockH / 2, w: blockW, d: blockH };
            if (box.x < r.x + 0.2 || box.x + box.w > r.x + r.w - 0.2 || box.y < r.y + 0.2 || box.y + box.d > r.y + r.d - 0.2) return false;
            return !labelsAvoid.some((q) => q.x < box.x + box.w && q.x + q.w > box.x && q.y < box.y + box.d && q.y + q.d > box.y);
        };
        let found = cands.find((c) => clear(c, 1));
        if (!found) {
            // a crowded room: try the label a size smaller
            const k = 0.82;
            found = cands.find((c) => clear(c, k));
            if (found) { sz *= k; ds *= k; }
        }
        if (found) at = found;
        const cx = r.px + r.pw * at[0], cy = r.py + r.pd * at[1];
        const plate = showFurniture && st.key !== "hand" && st.key !== "watercolor";
        if (plate) {
            const pw = Math.min(r.pw - 6, Math.max(nm.length * sz * 0.56, sizeTxt.length * ds * 0.5) + 10);
            const ph = sz + ds * 2 + 10;
            const pf = st.bg === "#1D4F8C" ? "#1D4F8C" : fillFor(r) || st.bg;
            anno.push(`<rect x="${r1(cx - pw / 2)}" y="${r1(cy - sz - 2)}" width="${r1(pw)}" height="${r1(ph)}" rx="3" fill="${pf}" fill-opacity="0.82"/>`);
        }
        anno.push(T(cx, cy, nm, sz, { bold: true, italic: st.key === "watercolor" }));
        anno.push(T(cx, cy + ds + 3, sizeTxt, ds, { fill: st.sub }));
        if (Math.min(r.w, r.d) >= 5.5) anno.push(T(cx, cy + ds * 2 + 5, area, ds, { fill: st.sub }));
    }
    if (g.stair && g.stair.walk && g.stair.report) {
        const sr = stairRooms[0];
        if (sr) anno.push(T(X(sr.x + sr.w / 2), Y(sr.y + sr.d) + 12, `Stairs · ${g.stair.report.risers} × ${g.stair.report.riser_mm} mm`, 8.5, { bold: true, fill: st.sub }));
    }
    if (entry) {
        if (entry.side === "bottom") anno.push(`<polygon points="${r1(entry.x)},${r1(entry.y + 12)} ${r1(entry.x - 7)},${r1(entry.y + 25)} ${r1(entry.x + 7)},${r1(entry.y + 25)}" fill="#D95B2B"/>`, T(entry.x, entry.y + 38, "ENTRY", 10.5, { bold: true, fill: "#D95B2B", spacing: 1 }));
    }
    out.push(`<g id="A-ANNO">${anno.join("")}</g>`);

    /* dimension chains: rooms, then overall, on all four sides */
    if (showDims) {
        const dims = [];
        const tick = (x, y) => P.seg(x - 4, y + 4, x + 4, y - 4, st.dim, 1.1);
        const chainH = (y, xs, labelAbove) => {
            dims.push(P.seg(X(xs[0]) - 6, y, X(xs[xs.length - 1]) + 6, y, st.dim, 0.8));
            for (let i = 0; i < xs.length; i++) {
                dims.push(tick(X(xs[i]), y));
                if (i) {
                    const a = xs[i - 1], b = xs[i];
                    const txt = lenText(b - a, units);
                    const fsz = Math.min(11, Math.max(7, ((b - a) * s) / (txt.length * 0.62)));
                    if ((b - a) * s > txt.length * fsz * 0.5) dims.push(T(X((a + b) / 2), labelAbove ? y - 5 : y + fsz + 3, txt, fsz, { fill: st.dim }));
                }
            }
        };
        const chainV = (x, ys, labelLeft) => {
            dims.push(P.seg(x, Y(ys[0]) + 6, x, Y(ys[ys.length - 1]) - 6, st.dim, 0.8));
            for (let i = 0; i < ys.length; i++) {
                dims.push(tick(x, Y(ys[i])));
                if (i) {
                    const a = ys[i - 1], b = ys[i];
                    const txt = lenText(b - a, units);
                    const fsz = Math.min(11, Math.max(7, ((b - a) * s) / (txt.length * 0.62)));
                    if ((b - a) * s > txt.length * fsz * 0.5) {
                        const tx = labelLeft ? x - 5 : x + 5, ty = Y((a + b) / 2);
                        dims.push(T(tx, ty, txt, fsz, { fill: st.dim, rotate: -90 }));
                    }
                }
            }
        };
        const breaks = (side) => {
            const set = new Set([0, side === "top" || side === "bottom" ? W : D]);
            for (const r of g.rooms) {
                if (side === "bottom" && r.y < EPS) { set.add(r.x); set.add(r.x + r.w); }
                if (side === "top" && r.y + r.d > D - EPS) { set.add(r.x); set.add(r.x + r.w); }
                if (side === "left" && r.x < EPS) { set.add(r.y); set.add(r.y + r.d); }
                if (side === "right" && r.x + r.w > W - EPS) { set.add(r.y); set.add(r.y + r.d); }
            }
            return [...set].map((v) => Math.round(v * 1000) / 1000).sort((a, b) => a - b).filter((v, i, arr) => i === 0 || v - arr[i - 1] > 0.3);
        };
        chainH(Y(D) - 30, breaks("top"), true);
        chainH(Y(D) - 58, [0, W], true);
        chainH(Y(0) + 44, breaks("bottom"), false);
        chainH(Y(0) + 70, [0, W], false);
        chainV(X(0) - 30, breaks("left"), true);
        chainV(X(0) - 58, [0, D], true);
        chainV(X(W) + 30, breaks("right"), false);
        chainV(X(W) + 58, [0, D], false);
        if (units === "metric") dims.push(T(X(W), Y(0) + 88, "All dimensions in millimetres", 9.5, { anchor: "end", fill: st.sub }));
        out.push(`<g id="A-DIMS">${dims.join("")}</g>`);
    }

    /* the Vastu grid: the footprint in nine, each named on the real compass */
    if (o.vastuGrid && g.facing) {
        let vg = "";
        for (const t of [1 / 3, 2 / 3]) {
            vg += P.seg(X(W * t), Y(0), X(W * t), Y(D), "#C4502F", 1.1, ' stroke-dasharray="7 5" stroke-opacity="0.75"');
            vg += P.seg(X(0), Y(D * t), X(W), Y(D * t), "#C4502F", 1.1, ' stroke-dasharray="7 5" stroke-opacity="0.75"');
        }
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
            const z = V.zoneOf(W * (i + 0.5) / 3, D * (j + 0.5) / 3, W, D, g.facing);
            const cx = X(W * (i + 0.12) / 3), cy = Y(D * (j + 0.88) / 3);
            vg += `<rect x="${r1(cx - 4)}" y="${r1(cy - 12)}" width="${z === "C" ? 72 : 28}" height="17" rx="4" fill="#C4502F" fill-opacity="0.85"/>`;
            vg += T(cx + (z === "C" ? 32 : 10), cy + 1, z === "C" ? "BRAHMA" : z, 10.5, { bold: true, fill: "#FFFFFF" });
        }
        out.push(`<g id="vastu-grid">${vg}</g>`);
    }

    /* north arrow and scale bar */
    const deg = { north: 0, "north-east": 45, east: 90, "south-east": 135, south: 180, "south-west": 225, west: 270, "north-west": 315 }[String(g.facing || "north").toLowerCase()] ?? 0;
    // the road is drawn at the bottom; north points opposite the road for a north-facing plot
    const northAngle = (180 - deg + 360) % 360;
    const nx = left + bw + (showDims ? 64 : 20) - 6, ny = 118;
    out.push(`<g id="north" transform="translate(${r1(nx)} ${ny}) rotate(${northAngle})"><circle r="17" fill="none" stroke="${st.line}" stroke-width="1.2"/><polygon points="0,-14 6,8 0,3 -6,8" fill="${st.line}"/></g>`);
    out.push(T(nx, ny - 22, "N", 11, { bold: true }));
    const barFt = units === "metric" ? 3.28084 * 1 : 5;   // 1 m or 5 ft per block
    const bx = left, by = sheetBottom + 4;
    let bar = "";
    for (let i = 0; i < 4; i++) bar += `<rect x="${r1(bx + i * barFt * s)}" y="${r1(by)}" width="${r1(barFt * s)}" height="6" fill="${i % 2 ? st.bg : st.line}" stroke="${st.line}" stroke-width="0.8"/>`;
    bar += T(bx, by + 20, "0", 9.5, { fill: st.sub });
    bar += T(bx + 4 * barFt * s, by + 20, units === "metric" ? "4 m" : "20 ft", 9.5, { fill: st.sub });
    out.push(`<g id="scale">${bar}</g>`);

    /* the room schedule */
    if (showSchedule) {
        const sx = width - schedW - 10, sy = top - 30;
        const rows = [...g.rooms].sort((a, b) => b.w * b.d - a.w * a.d);
        let sch = T(sx + 10, sy, "ROOM SCHEDULE", 11, { anchor: "start", bold: true, spacing: 1, fill: st.sub });
        sch += `<line x1="${sx + 10}" y1="${sy + 8}" x2="${sx + schedW - 20}" y2="${sy + 8}" stroke="${st.thin}" stroke-opacity="0.5"/>`;
        rows.forEach((r, i) => {
            const y = sy + 28 + i * 21;
            if (st.fills) sch += `<rect x="${sx + 10}" y="${y - 10}" width="10" height="10" rx="2" fill="${fillFor(r)}" stroke="${st.thin}" stroke-opacity="0.4"/>`;
            sch += T(sx + 28, y, r.name || LABEL[r.type], 11, { anchor: "start" });
            sch += T(sx + schedW - 20, y, areaText(r.w * r.d, units), 11, { anchor: "end", fill: st.sub });
        });
        const ty = sy + 28 + rows.length * 21 + 4;
        sch += `<line x1="${sx + 10}" y1="${ty - 12}" x2="${sx + schedW - 20}" y2="${ty - 12}" stroke="${st.thin}" stroke-opacity="0.5"/>`;
        sch += T(sx + 10, ty + 4, "Carpet area", 11.5, { anchor: "start", bold: true });
        sch += T(sx + schedW - 20, ty + 4, areaText(carpet, units), 11.5, { anchor: "end", bold: true });
        sch += T(sx + 10, ty + 24, "Built-up area", 11, { anchor: "start", fill: st.sub });
        sch += T(sx + schedW - 20, ty + 24, areaText(W * D, units), 11, { anchor: "end", fill: st.sub });
        out.push(`<g id="schedule">${sch}</g>`);

        /* the Vastu check: where each room sits of the nine zones, and whether Vastu wants it there */
        if (vastu) {
            const vy = ty + 58;
            const DOT = { ideal: "#3F8F4F", ok: "#D49A2A", neutral: "#A8A39A", avoid: "#C4502F" };
            let vs = T(sx + 10, vy, `VASTU CHECK · ${vastu.score}/100`, 11, { anchor: "start", bold: true, spacing: 1, fill: st.sub });
            vs += T(sx + schedW - 20, vy, vastu.compliant ? "COMPLIANT" : "NOT COMPLIANT", 10, { anchor: "end", bold: true, spacing: 0.8, fill: vastu.compliant ? "#3F8F4F" : "#C4502F" });
            vs += `<line x1="${sx + 10}" y1="${vy + 8}" x2="${sx + schedW - 20}" y2="${vy + 8}" stroke="${st.thin}" stroke-opacity="0.5"/>`;
            const lines = [
                ...(vastu.entrance ? [{ name: "Main door", zone_name: vastu.entrance.zone ? V.NAME[vastu.entrance.zone] : "", verdict: vastu.entrance.verdict }] : []),
                ...vastu.rooms.slice().sort((a, b) => b.weight - a.weight),
            ].slice(0, 11);
            lines.forEach((l, i) => {
                const y = vy + 27 + i * 19;
                vs += `<circle cx="${sx + 15}" cy="${y - 4}" r="4.5" fill="${DOT[l.verdict] || DOT.neutral}"/>`;
                vs += T(sx + 28, y, l.name, 10.5, { anchor: "start" });
                vs += T(sx + schedW - 20, y, l.zone_name, 10.5, { anchor: "end", fill: st.sub });
            });
            const ky = vy + 27 + lines.length * 19 + 2;
            let kx = sx + 10;
            for (const [v, label] of [["ideal", "ideal"], ["ok", "fine"], ["avoid", "avoid"]]) {
                vs += `<circle cx="${kx + 4}" cy="${ky - 3}" r="3.5" fill="${DOT[v]}"/>`;
                vs += T(kx + 12, ky, label, 9.5, { anchor: "start", fill: st.sub });
                kx += 62;
            }
            out.push(`<g id="vastu">${vs}</g>`);
        }
    }

    /* the title block */
    const tbW = 430, tbH = 74, tbx = width - tbW - 30, tby = height - tbH - 24;
    let tb = `<rect x="${tbx}" y="${tby}" width="${tbW}" height="${tbH}" fill="none" stroke="${st.line}" stroke-width="1"/>`;
    tb += `<line x1="${tbx + 270}" y1="${tby}" x2="${tbx + 270}" y2="${tby + tbH}" stroke="${st.line}" stroke-width="0.8"/>`;
    tb += T(tbx + 12, tby + 22, o.project || title, 12.5, { anchor: "start", bold: true });
    tb += T(tbx + 12, tby + 40, [floorLabel, STYLES[key].label].filter(Boolean).join(" · "), 10.5, { anchor: "start", fill: st.sub });
    tb += T(tbx + 12, tby + 60, o.builder ? `Drawn by ${o.builder} · Bricks Agent` : "Drawn by Bricks Agent", 10, { anchor: "start", fill: st.sub });
    tb += T(tbx + 282, tby + 22, units === "metric" ? "Units: mm" : "Units: ft-in", 10.5, { anchor: "start", fill: st.sub });
    tb += T(tbx + 282, tby + 40, o.date || new Date().toISOString().slice(0, 10), 10.5, { anchor: "start", fill: st.sub });
    tb += T(tbx + 282, tby + 60, o.sheetNo ? `Sheet ${o.sheetNo}` : "Not for construction", 10, { anchor: "start", fill: st.sub });
    out.push(`<g id="titleblock">${tb}</g>`);
    out.push(T(40, height - 30, "Preliminary layout — have an engineer check the structure, staircase and plumbing before building.", 9.5, { anchor: "start", fill: st.sub }));

    return {
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n${out.join("\n")}\n</svg>`,
        width, height, style: key, units,
        carpet_sqft: Math.round(carpet), builtup_sqft: Math.round(W * D), vastu,
    };
}

/** The designed dog-leg (Utils/stairDesign walk), in the sheet's style. */
function stairSvg(w, { X, Y, s, st, P }) {
    const fr = w.frame;
    const at = (u, v) => {
        const uu = fr.flipU ? fr.A - u : u, vv = fr.flipV ? fr.L - v : v;
        const [x, z] = fr.alongZ ? [fr.x0 + uu, fr.z0 + vv] : [fr.x0 + vv, fr.z0 + uu];
        return [X(x), Y(z)];
    };
    const ln = (u0, v0, u1, v1, stroke, width = 0.8) => { const [ax, ay] = at(u0, v0), [bx, by] = at(u1, v1); return P.seg(ax, ay, bx, by, stroke, width); };
    const out = [];
    const A = fr.A, L = fr.L, lane2 = w.w + w.gap;
    const t1 = w.n1 - 1, t2 = w.n2 - 1, land = L - w.Ld;
    for (let k = 0; k <= t1; k++) out.push(ln(0, w.arr0 + k * w.t, w.w, w.arr0 + k * w.t, st.thin));
    for (let k = 0; k <= t2; k++) out.push(ln(lane2, land - k * w.t, A, land - k * w.t, st.thin));
    out.push(ln(0, land, A, land, st.line, 1.1));
    out.push(ln(w.w, w.arr0, w.w, land, st.line, 1));
    out.push(ln(lane2, w.va, lane2, land, st.line, 1));
    const um1 = w.w / 2, um2 = (lane2 + A) / 2, vm = land + w.Ld / 2;
    const pts = [[um1, w.arr0 + 0.35], [um1, vm], [um2, vm], [um2, w.va + 0.6]].map(([u, v]) => at(u, v));
    out.push(`<polyline points="${pts.map(([a, b]) => `${r1(a)},${r1(b)}`).join(" ")}" fill="none" stroke="#D95B2B" stroke-width="1.3"/>`);
    const [hx, hy] = at(um2, w.va + 0.25), [bx, by] = at(um2, w.va + 0.95);
    const ang = Math.atan2(hy - by, hx - bx), a = 8;
    out.push(`<polygon points="${r1(hx)},${r1(hy)} ${r1(hx - a * Math.cos(ang - 0.45))},${r1(hy - a * Math.sin(ang - 0.45))} ${r1(hx - a * Math.cos(ang + 0.45))},${r1(hy - a * Math.sin(ang + 0.45))}" fill="#D95B2B"/>`);
    const [lx, ly] = at(um1, w.arr0 + Math.min(2.2, t1 * w.t * 0.35));
    out.push(`<rect x="${r1(lx - 11)}" y="${r1(ly - 8)}" width="22" height="13" rx="2" fill="${st.bg}"/>`);
    out.push(`<text x="${r1(lx)}" y="${r1(ly + 2)}" font-family="${st.font}" font-size="9" font-weight="700" fill="#D95B2B" text-anchor="middle">UP</text>`);
    void s;
    return out.join("");
}

module.exports = { renderPlan, wallsOf, furnish, STYLES, STYLE_KEYS, ftIn, lenText, areaText };
