/**
 * Plans drawn to scale — site plans and floor plans as SVG.
 *
 * The old path asked an image model to "draw a blueprint with dimensions".
 * Image models can't count: the labels came out garbled and the rooms didn't
 * add up to the plot. Here the geometry is computed, so every number on the
 * drawing is exact:
 *   - Site plan: pure geometry (plot, road, setbacks, north). No AI at all.
 *   - Floor plan: the AI only decides WHICH rooms go WHERE (rows from the road
 *     to the back, with rough sizes); this file scales them to fill the
 *     footprint exactly and draws walls, doors, windows and dimensions.
 *
 * The SVG avoids <pattern>, <marker>, CSS and dominant-baseline so it renders
 * the same in the app (flutter_svg) and in Cloudinary's PNG conversion.
 */

const INK    = "#1F2A37";
const MUTED  = "#6B7280";
const ACCENT = "#B4532A";   // Fired Earth terracotta
const FONT   = "Arial, Helvetica, sans-serif";

const DEFAULT_SETBACKS = { front: 5, rear: 5, side: 3 };

const ROOM_TYPES = {
    living:         { fill: "#F3EDE4", label: "Living" },
    master_bedroom: { fill: "#E3EAF5", label: "Master bedroom" },
    bedroom:        { fill: "#E8EEF6", label: "Bedroom" },
    kitchen:        { fill: "#FBEFD9", label: "Kitchen" },
    dining:         { fill: "#F6EBDD", label: "Dining" },
    bathroom:       { fill: "#E2F1EF", label: "Bath" },
    toilet:         { fill: "#E2F1EF", label: "Toilet" },
    pooja:          { fill: "#FCEBDD", label: "Pooja" },
    stairs:         { fill: "#EEEEEE", label: "Stairs" },
    utility:        { fill: "#EFEFEA", label: "Utility" },
    balcony:        { fill: "#EAF4E4", label: "Balcony" },
    sitout:         { fill: "#EAF4E4", label: "Sit-out" },
    parking:        { fill: "#ECECEC", label: "Parking" },
    study:          { fill: "#EEE9F5", label: "Study" },
    passage:        { fill: "#F7F7F5", label: "Passage" },
    store:          { fill: "#EFEFEA", label: "Store" },
};

const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const r1 = (n) => Math.round(n * 10) / 10;

/** 12.5 → 12'-6"  (feet and inches, the way Indian site drawings are labelled) */
function ftIn(feet) {
    let f = Math.floor(feet + 1e-6);
    let i = Math.round((feet - f) * 12);
    if (i === 12) { f += 1; i = 0; }
    return `${f}'-${i}"`;
}

/** "N", "north", "north-east", "NE" → degrees clockwise from north. */
function facingDegrees(facing) {
    const k = String(facing || "north").toLowerCase().replace(/[^a-z]/g, "");
    const map = { n: 0, north: 0, ne: 45, northeast: 45, e: 90, east: 90, se: 135, southeast: 135,
        s: 180, south: 180, sw: 225, southwest: 225, w: 270, west: 270, nw: 315, northwest: 315 };
    return map[k] == null ? 0 : map[k];
}

/**
 * The road is drawn at the bottom, so the front of the plot points down the
 * page. The north arrow turns to match: a north-facing plot has north
 * pointing down.
 */
const northArrowAngle = (facing) => (180 - facingDegrees(facing) + 360) % 360;

function northArrow(cx, cy, angle) {
    return `<g transform="translate(${cx},${cy})">
  <circle r="26" fill="#FFFFFF" stroke="${INK}" stroke-width="1.5"/>
  <g transform="rotate(${angle})">
    <polygon points="0,-21 7,6 0,1 -7,6" fill="${INK}"/>
    <text x="0" y="-30" font-family="${FONT}" font-size="14" font-weight="700" fill="${INK}" text-anchor="middle" transform="rotate(${-angle} 0 -35)">N</text>
  </g>
</g>`;
}

/** Scale bar: alternating 5 ft (or 10 ft) blocks. */
function scaleBar(x, y, s, plotMax) {
    const step = plotMax > 80 ? 10 : 5;
    const n = 4;
    let out = "";
    for (let i = 0; i < n; i++) {
        out += `<rect x="${x + i * step * s}" y="${y}" width="${step * s}" height="7" fill="${i % 2 ? "#FFFFFF" : INK}" stroke="${INK}" stroke-width="1"/>`;
    }
    for (let i = 0; i <= n; i++) {
        out += `<text x="${x + i * step * s}" y="${y + 22}" font-family="${FONT}" font-size="11" fill="${MUTED}" text-anchor="middle">${i * step}'</text>`;
    }
    return out;
}

/** A dimension line with end ticks and a centred label. */
function dimH(x1, x2, y, label) {
    return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${MUTED}" stroke-width="1"/>
<line x1="${x1}" y1="${y - 6}" x2="${x1}" y2="${y + 6}" stroke="${MUTED}" stroke-width="1"/>
<line x1="${x2}" y1="${y - 6}" x2="${x2}" y2="${y + 6}" stroke="${MUTED}" stroke-width="1"/>
<rect x="${(x1 + x2) / 2 - 34}" y="${y - 9}" width="68" height="18" fill="#FFFFFF"/>
<text x="${(x1 + x2) / 2}" y="${y + 5}" font-family="${FONT}" font-size="13" font-weight="700" fill="${INK}" text-anchor="middle">${esc(label)}</text>`;
}

function dimV(x, y1, y2, label) {
    const cy = (y1 + y2) / 2;
    return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${MUTED}" stroke-width="1"/>
<line x1="${x - 6}" y1="${y1}" x2="${x + 6}" y2="${y1}" stroke="${MUTED}" stroke-width="1"/>
<line x1="${x - 6}" y1="${y2}" x2="${x + 6}" y2="${y2}" stroke="${MUTED}" stroke-width="1"/>
<g transform="rotate(-90 ${x} ${cy})">
<rect x="${x - 34}" y="${cy - 9}" width="68" height="18" fill="#FFFFFF"/>
<text x="${x}" y="${cy + 5}" font-family="${FONT}" font-size="13" font-weight="700" fill="${INK}" text-anchor="middle">${esc(label)}</text>
</g>`;
}

function titleBlock(width, title, subtitle) {
    return `<text x="40" y="44" font-family="${FONT}" font-size="22" font-weight="700" fill="${INK}">${esc(title)}</text>
<text x="40" y="68" font-family="${FONT}" font-size="13" fill="${MUTED}">${esc(subtitle)}</text>
<line x1="40" y1="82" x2="${width - 40}" y2="82" stroke="#E5E7EB" stroke-width="1"/>`;
}

function footer(width, y, lines) {
    return lines.map((l, i) =>
        `<text x="40" y="${y + i * 17}" font-family="${FONT}" font-size="11.5" fill="${MUTED}">${esc(l)}</text>`).join("\n");
}

const pxPerFt = (w, l, maxW = 820, maxH = 760) => Math.max(4, Math.min(maxW / w, maxH / l, 30));

/**
 * The open space left round the building: what the builder gave, else typical values.
 * On a small site (up to about 100 sq m) towns ask for less, and a site under 24' wide is
 * usually built against the neighbour on one side with a passage on the other. Rules differ
 * by town — these are assumptions, and whoever uses them says so (`assumed`).
 *
 * `side` is the gap on the left (where the building starts); `left` and `right` are both
 * gaps; `oneSide` means one side is 0 and the planner may choose which.
 */
function setbacksFor(input = {}, plot = null) {
    const given = (v) => v !== "" && v != null && Number.isFinite(Number(v)) && Number(v) >= 0 && Number(v) < 40;
    const n = (v, d) => (given(v) ? Number(v) : d);
    const pw = Number(plot && plot.width) || Number(input.plot_width) || 0, pd = Number(plot && plot.depth) || Number(input.plot_length) || 0;
    const small = pw > 0 && pd > 0 && pw * pd <= 1100;
    const def = small ? { front: pd < 36 ? 3.5 : 5, rear: 3 } : DEFAULT_SETBACKS;
    const both = given(input.side_setback) || given(input.left_setback) || given(input.right_setback);
    const oneSide = !both && small && pw < 24;
    const left = oneSide ? 0 : n(input.left_setback, n(input.side_setback, DEFAULT_SETBACKS.side));
    const right = oneSide ? DEFAULT_SETBACKS.side : n(input.right_setback, n(input.side_setback, DEFAULT_SETBACKS.side));
    return {
        front: n(input.front_setback, def.front), rear: n(input.rear_setback, def.rear), side: left, left, right,
        ...(oneSide ? { oneSide: true } : {}),
        ...(![input.front_setback, input.rear_setback].every(given) || !both ? { assumed: true } : {}),
    };
}

/** The buildable footprint left after setbacks (never below a 10×10 core). */
function footprint(plotW, plotL, sb) {
    return {
        width: Math.max(10, plotW - (sb.left ?? sb.side) - (sb.right ?? sb.side)),
        depth: Math.max(10, plotL - sb.front - sb.rear),
    };
}

/* ─────────────────────────────── Site plan ─────────────────────────────── */

function sitePlanSvg({ plotWidth, plotDepth, facing = "North", road = "", title = "Site plan", place = "", setbacks }) {
    const W = Number(plotWidth), L = Number(plotDepth);
    const sb = setbacksFor(setbacks, { width: W, depth: L });
    const fp = footprint(W, L, sb);
    const s  = pxPerFt(W, L);

    const left = 110, top = 150;
    const pw = W * s, pl = L * s;
    const roadH = 56;
    const width  = Math.max(left + pw + 110, 720);
    const height = top + pl + roadH + 150;

    const bx = left + sb.side * s, by = top + sb.rear * s;
    const bw = fp.width * s, bl = fp.depth * s;
    const area = Math.round(W * L);
    const builtArea = Math.round(fp.width * fp.depth);

    const parts = [];
    parts.push(`<rect width="${width}" height="${height}" fill="#FFFFFF"/>`);
    parts.push(titleBlock(width, title,
        `Plot ${ftIn(W)} × ${ftIn(L)} (${area.toLocaleString("en-IN")} sq ft) · ${facing}-facing${place ? ` · ${place}` : ""}`));

    // plot with setback band, then the buildable area on top
    parts.push(`<rect x="${left}" y="${top}" width="${pw}" height="${pl}" fill="#F1E6DC" stroke="${INK}" stroke-width="3"/>`);
    parts.push(`<rect x="${bx}" y="${by}" width="${bw}" height="${bl}" fill="#FFFFFF" stroke="${ACCENT}" stroke-width="2" stroke-dasharray="10 6"/>`);
    const cx = bx + bw / 2, cy = by + bl / 2;
    parts.push(`<text x="${cx}" y="${cy - 14}" font-family="${FONT}" font-size="16" font-weight="700" fill="${ACCENT}" text-anchor="middle">Buildable area</text>`);
    parts.push(`<text x="${cx}" y="${cy + 8}" font-family="${FONT}" font-size="14" fill="${INK}" text-anchor="middle">${ftIn(fp.width)} × ${ftIn(fp.depth)}</text>`);
    parts.push(`<text x="${cx}" y="${cy + 28}" font-family="${FONT}" font-size="13" fill="${MUTED}" text-anchor="middle">≈ ${builtArea.toLocaleString("en-IN")} sq ft per floor</text>`);

    // setback labels
    const lab = (x, y, t, rot) => `<text x="${x}" y="${y}" font-family="${FONT}" font-size="11.5" fill="${ACCENT}" text-anchor="middle"${rot ? ` transform="rotate(-90 ${x} ${y})"` : ""}>${esc(t)}</text>`;
    if (sb.front * s >= 14) parts.push(lab(cx, top + pl - (sb.front * s) / 2 + 4, `${ftIn(sb.front)} front setback`));
    if (sb.rear * s >= 14)  parts.push(lab(cx, top + (sb.rear * s) / 2 + 4, `${ftIn(sb.rear)} rear setback`));
    if (sb.left * s >= 14) parts.push(lab(left + (sb.left * s) / 2 + 4, cy, `${ftIn(sb.left)} side`, true));
    if (sb.right * s >= 14) parts.push(lab(left + pw - (sb.right * s) / 2 + 4, cy, `${ftIn(sb.right)} side`, true));

    // gate on the road side, centred
    const gate = Math.min(10, W * 0.4) * s;
    parts.push(`<rect x="${left + pw / 2 - gate / 2}" y="${top + pl - 2}" width="${gate}" height="4" fill="#FFFFFF"/>`);
    parts.push(`<text x="${left + pw / 2}" y="${top + pl - 8}" font-family="${FONT}" font-size="11" fill="${INK}" text-anchor="middle">Gate</text>`);

    // road
    const ry = top + pl + 14;
    parts.push(`<rect x="${left - 40}" y="${ry}" width="${pw + 80}" height="${roadH}" fill="#E5E7EB"/>`);
    parts.push(`<line x1="${left - 30}" y1="${ry + roadH / 2}" x2="${left + pw + 30}" y2="${ry + roadH / 2}" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="16 12"/>`);
    parts.push(`<text x="${left + pw / 2}" y="${ry + roadH / 2 - 8}" font-family="${FONT}" font-size="13" font-weight="700" fill="${INK}" text-anchor="middle">ROAD${road ? ` — ${esc(road)}` : ""}</text>`);

    // dimensions
    parts.push(dimH(left, left + pw, top - 26, ftIn(W)));
    parts.push(dimV(left - 30, top, top + pl, ftIn(L)));

    parts.push(northArrow(width - 70, 125, northArrowAngle(facing)));
    parts.push(scaleBar(left, ry + roadH + 30, s, Math.max(W, L)));
    parts.push(footer(width, ry + roadH + 82, [
        "Drawn to scale by Bricks Agent from your plot size.",
        "Setbacks shown are typical values — confirm them with your local authority before you build.",
    ]));

    return {
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width)}" height="${Math.round(height)}" viewBox="0 0 ${Math.round(width)} ${Math.round(height)}">\n${parts.join("\n")}\n</svg>`,
        summary: {
            plot: { width_ft: W, depth_ft: L, area_sqft: area },
            setbacks_ft: sb,
            buildable: { width_ft: r1(fp.width), depth_ft: r1(fp.depth), area_sqft: builtArea },
        },
    };
}

/* ─────────────────────────────── Floor plan ────────────────────────────── */

function inferType(name) {
    const n = String(name || "").toLowerCase();
    if (/master/.test(n)) return "master_bedroom";
    if (/bed|room\s*\d/.test(n)) return "bedroom";
    if (/kitchen/.test(n)) return "kitchen";
    if (/dining/.test(n)) return "dining";
    if (/toilet|wc/.test(n)) return "toilet";
    if (/bath/.test(n)) return "bathroom";
    if (/pooja|puja|prayer/.test(n)) return "pooja";
    if (/stair/.test(n)) return "stairs";
    if (/utility|wash/.test(n)) return "utility";
    if (/balcony/.test(n)) return "balcony";
    if (/sit\s*-?out|verandah|porch/.test(n)) return "sitout";
    if (/parking|car|garage/.test(n)) return "parking";
    if (/study|office/.test(n)) return "study";
    if (/passage|corridor|lobby/.test(n)) return "passage";
    if (/store/.test(n)) return "store";
    return "living";
}

/** Scale `values` to sum to `total`, keeping each ≥ `min` where possible. */
function fitTo(values, total, min) {
    let v = values.map((x) => (Number.isFinite(x) && x > 0 ? x : 1));
    if (min * v.length > total) min = total / v.length;
    for (let pass = 0; pass < 4; pass++) {
        const sum = v.reduce((a, b) => a + b, 0);
        v = v.map((x) => (x / sum) * total);
        const small = v.filter((x) => x < min).length;
        if (!small) break;
        v = v.map((x) => Math.max(x, min));
    }
    const sum = v.reduce((a, b) => a + b, 0);
    return v.map((x) => (x / sum) * total);
}

/** Small rooms stop growing here; the rest of the row takes the space. */
const MAX_WIDTH = { stairs: 8, pooja: 7, toilet: 8, bathroom: 8, utility: 7, store: 7, sitout: 9 };

/**
 * Like fitTo, but a cell whose rooms are all small (stairs, pooja, baths…)
 * is capped and its excess handed to the cells that can use it.
 */
function fitWidths(cells, total) {
    // a cell pinned to an exact width (the stairs, so every floor's flight lines up)
    // keeps it; the others share what is left
    const fixedSum = cells.reduce((a, c) => a + (c.fixed || 0), 0);
    const flexIdx = cells.map((c, i) => (c.fixed ? -1 : i)).filter((i) => i >= 0);
    let v = cells.map((c) => c.fixed || 0);
    const flex = flexIdx.length ? fitTo(flexIdx.map((i) => cells[i].want), Math.max(4, total - fixedSum), 4) : [];
    flexIdx.forEach((i, k) => { v[i] = flex[k]; });
    const capOf = (c) => {
        const caps = c.rooms.map((m) => MAX_WIDTH[m.type]);
        return caps.every((x) => x) ? Math.max(...caps) : Infinity;
    };
    for (let pass = 0; pass < 3; pass++) {
        let excess = 0;
        const free = [];
        v = v.map((x, i) => {
            if (cells[i].fixed) return x;
            const cap = capOf(cells[i]);
            if (x > cap) { excess += x - cap; return cap; }
            if (cap === Infinity) free.push(i);
            return x;
        });
        if (excess < 1e-6 || !free.length) break;
        const freeSum = free.reduce((a, i) => a + v[i], 0);
        for (const i of free) v[i] += excess * (v[i] / freeSum);
    }
    return v;
}

/**
 * Turn whatever the model returned into rows that exactly fill the footprint.
 *
 * A row runs across the plot; it is a list of cells from left to right. A cell
 * is one room, or a STACK of two small rooms one behind the other (bath and
 * toilet, pooja and store) so a toilet is never as deep as a bedroom.
 *
 * Returns null when there is nothing usable (caller then uses a standard layout).
 */
// Relative sizes the AI may give instead of feet (asking a model for exact
// feet makes it do arithmetic for a minute and a half; the drawing scales anyway).
const SIZE = {
    width: { S: 5, M: 8, L: 11.5 },
    depth: { S: 8, M: 10, L: 12.5 },
    stack: { S: 4, M: 6, L: 8 },
};
const want = (o, ft, scale) => {
    const k = String((o && o.size) || "").trim().toUpperCase()[0];
    return SIZE[scale][k] || Number(o && o[ft]);
};

function normalizeLayout(raw, fpWidth, fpDepth) {
    const roomOf = (m) => {
        const type = ROOM_TYPES[m.type] ? m.type : inferType(m.name || m.type);
        return { name: String(m.name || ROOM_TYPES[type].label).trim().slice(0, 28), type, want: want(m, "depth_ft", "stack") };
    };
    const named = (m) => m && String(m.name || m.type || "").trim();

    const rowsIn = Array.isArray(raw && raw.rows) ? raw.rows.slice(0, 5) : [];
    const rows = rowsIn.map((r) => {
        const cells = (Array.isArray(r && r.rooms) ? r.rooms : []).slice(0, 5).map((c) => {
            if (c && Array.isArray(c.stack)) {
                const rooms = c.stack.filter(named).slice(0, 2).map(roomOf);
                return rooms.length ? { want: want(c, "width_ft", "width"), fixed: Number(c.fixed_ft) || null, rooms } : null;
            }
            return named(c) ? { want: want(c, "width_ft", "width"), fixed: Number(c.fixed_ft) || null, rooms: [roomOf(c)] } : null;
        }).filter(Boolean);
        return { want: want(r, "depth_ft", "depth"), cells };
    }).filter((r) => r.cells.length);
    if (!rows.length) return null;

    const depths = fitTo(rows.map((r) => r.want), fpDepth, 6);
    return rows.map((r, i) => {
        const widths = fitWidths(r.cells, fpWidth);
        return {
            depth: depths[i],
            cells: r.cells.map((c, j) => {
                const ds = c.rooms.length > 1 ? fitTo(c.rooms.map((m) => m.want), depths[i], 4) : [depths[i]];
                return { width: widths[j], rooms: c.rooms.map((m, k) => ({ name: m.name, type: m.type, depth: ds[k] })) };
            }),
        };
    });
}

/** A sensible standard layout when the AI is unavailable or returns nonsense. */
function standardLayout(bhk, floors) {
    const stairs = floors > 1;
    const R = (name, type, width_ft) => ({ name, type, width_ft });
    const S = (width_ft, a, b) => ({ width_ft, stack: [{ name: a[0], type: a[1], depth_ft: a[2] }, { name: b[0], type: b[1], depth_ft: b[2] }] });
    const layouts = {
        1: [
            { depth_ft: 12, rooms: [R("Living", "living", 14), stairs ? R("Stairs", "stairs", 4) : R("Sit-out", "sitout", 6)] },
            { depth_ft: 10, rooms: [R("Kitchen", "kitchen", 9), R("Dining", "dining", 9)] },
            { depth_ft: 11, rooms: [R("Bedroom", "master_bedroom", 12), S(6, ["Bath", "bathroom", 7], ["Utility", "utility", 4])] },
        ],
        2: [
            { depth_ft: 13, rooms: [R("Living", "living", 15), R("Bedroom 2", "bedroom", 11)] },
            { depth_ft: 10, rooms: [R("Dining", "dining", 10), R("Kitchen", "kitchen", 9), stairs ? R("Stairs", "stairs", 5) : R("Pooja", "pooja", 5)] },
            { depth_ft: 12, rooms: [R("Master bedroom", "master_bedroom", 14), S(7, ["Bath", "bathroom", 7], ["Toilet", "toilet", 5])] },
        ],
        3: [
            { depth_ft: 13, rooms: [R("Living", "living", 15), R("Bedroom 3", "bedroom", 11)] },
            { depth_ft: 11, rooms: [R("Dining", "dining", 10), R("Kitchen", "kitchen", 9), stairs ? R("Stairs", "stairs", 5) : S(5, ["Pooja", "pooja", 5], ["Toilet", "toilet", 6])] },
            { depth_ft: 12, rooms: [R("Master bedroom", "master_bedroom", 13), S(6, ["Bath", "bathroom", 7], ["Utility", "utility", 5]), R("Bedroom 2", "bedroom", 11)] },
        ],
    };
    return { rows: layouts[Math.min(3, Math.max(1, bhk || 2))] };
}

/** "3BHK", "3 bhk", "three bedroom" → 3 */
function bhkFrom(text) {
    const t = String(text || "").toLowerCase();
    const m = t.match(/(\d)\s*-?\s*bhk/) || t.match(/(\d)\s*bed/);
    if (m) return Number(m[1]);
    const words = { one: 1, two: 2, three: 3, four: 4 };
    const w = t.match(/\b(one|two|three|four)\s*(bhk|bed)/);
    return w ? words[w[1]] : null;
}

/**
 * @param plan  optional, from Utils/planCheck for this floor: { rooms (feet, with ids),
 *              doors (Utils/planRules.planDoors), stair (Utils/stairDesign for the flight
 *              that starts here), toTerrace } — when given, the doors and the stair are
 *              drawn exactly as checked (a dog-leg with its treads, landing and UP arrow)
 *              instead of being guessed here.
 */
function floorPlanSvg({ rows, fpWidth, fpDepth, plotWidth, plotDepth, facing = "North", title = "Floor plan", floorLabel = "Ground floor", entrance = true, plan = null }) {
    const s = pxPerFt(fpWidth, fpDepth, 860, 780);
    const left = 110, top = 150;
    const bw = fpWidth * s, bl = fpDepth * s;
    const width  = Math.max(left + bw + 110, 720);
    const height = top + bl + 190;
    const WALL = Math.max(5, Math.min(9, 0.75 * s));   // ~9" brick wall
    const IW   = Math.max(3, WALL * 0.55);
    const lastRow = rows.length - 1;

    // Room rectangles. Row 0 is on the road side, so it is drawn at the
    // BOTTOM; inside a stack the first room is the one nearer the road.
    const rooms = [];
    const cells = [];
    let yBottom = top + bl;
    rows.forEach((row, ri) => {
        const h = row.depth * s;
        const y = yBottom - h;
        let x = left;
        row.cells.forEach((cell, ci) => {
            const w = cell.width * s;
            const c = { x, y, w, h, row: ri, col: ci, first: ci === 0, last: ci === row.cells.length - 1, rooms: [] };
            let yb = y + h;
            cell.rooms.forEach((m, k) => {
                const rh = m.depth * s;
                // a band may hold two rooms side by side
                const parts2 = m.split || [{ name: m.name, type: m.type, width: cell.width }];
                let px = x;
                parts2.forEach((p, pi) => {
                    const r = { ...m, split: undefined, name: p.name, type: p.type, width: p.width, x: px, y: yb - rh, w: p.width * s, h: rh, row: ri, cell: c,
                        stackIndex: k, stackCount: cell.rooms.length, part: pi, firstPart: pi === 0, lastPart: pi === parts2.length - 1 };
                    px += p.width * s;
                    c.rooms.push(r);
                    rooms.push(r);
                });
                yb -= rh;
            });
            cells.push(c);
            x += w;
        });
        yBottom = y;
    });

    // the room the main door opens into: a living room on the road side
    const front = rooms.filter((r) => r.row === 0 && r.stackIndex === 0);
    // an upper floor has no main door: it is reached by the stairs
    const entry = !entrance ? null : front.find((r) => r.type === "living") || front.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0];

    const fillOf = (r) => (ROOM_TYPES[r.type] || ROOM_TYPES.living).fill;
    // plan feet → drawing px (y from the road, which is drawn at the bottom)
    const X = (fx) => left + fx * s, Y = (fy) => top + bl - fy * s;
    const parts = [];
    parts.push(`<rect width="${width}" height="${height}" fill="#FFFFFF"/>`);
    const totalArea = Math.round(fpWidth * fpDepth);
    parts.push(titleBlock(width, `${title} · ${floorLabel}`,
        `Built-up ${ftIn(fpWidth)} × ${ftIn(fpDepth)} (≈ ${totalArea.toLocaleString("en-IN")} sq ft) on a ${ftIn(plotWidth)} × ${ftIn(plotDepth)} plot · ${facing}-facing`));

    // fills (+ stair treads)
    for (const r of rooms) {
        parts.push(`<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${fillOf(r)}"/>`);
        if (r.type === "stairs" && plan && plan.stair && plan.stair.walk) {
            parts.push(dogLegSvg(plan.stair.walk, { X, Y, s, toTerrace: plan.toTerrace, arriving: plan.arriving }));
        } else if (r.type === "stairs") {
            for (let yy = r.y + s; yy < r.y + r.h - 2; yy += s) {
                parts.push(`<line x1="${r.x + 4}" y1="${yy}" x2="${r.x + r.w - 4}" y2="${yy}" stroke="#9CA3AF" stroke-width="1"/>`);
            }
            parts.push(`<line x1="${r.x + r.w / 2}" y1="${r.y + r.h - 10}" x2="${r.x + r.w / 2}" y2="${r.y + 12}" stroke="${INK}" stroke-width="1.2"/>`);
            parts.push(`<polygon points="${r.x + r.w / 2},${r.y + 6} ${r.x + r.w / 2 - 5},${r.y + 15} ${r.x + r.w / 2 + 5},${r.y + 15}" fill="${INK}"/>`);
        }
    }

    // interior walls: between rows, between cells, inside stacks
    for (const c of cells) {
        if (c.row < lastRow) parts.push(`<line x1="${c.x}" y1="${c.y}" x2="${c.x + c.w}" y2="${c.y}" stroke="${INK}" stroke-width="${IW}"/>`);
        if (!c.last) parts.push(`<line x1="${c.x + c.w}" y1="${c.y}" x2="${c.x + c.w}" y2="${c.y + c.h}" stroke="${INK}" stroke-width="${IW}"/>`);
        for (const r of c.rooms) {
            if (r.stackIndex > 0 && r.firstPart) parts.push(`<line x1="${c.x}" y1="${r.y + r.h}" x2="${c.x + c.w}" y2="${r.y + r.h}" stroke="${INK}" stroke-width="${IW}"/>`);
            if (!r.lastPart) parts.push(`<line x1="${r.x + r.w}" y1="${r.y}" x2="${r.x + r.w}" y2="${r.y + r.h}" stroke="${INK}" stroke-width="${IW}"/>`);
        }
    }
    parts.push(`<rect x="${left}" y="${top}" width="${bw}" height="${bl}" fill="none" stroke="${INK}" stroke-width="${WALL}"/>`);

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    // A door in a horizontal wall at `edgeY`, centred at `frac` of the room's
    // width; dir -1 swings up, +1 swings down (always into room r).
    const doorH = (r, edgeY, dir, widthFt, wall, frac = 0.2) => {
        const dw = Math.min(widthFt * s, r.w - 2 * IW - 4);
        if (dw < 10) return null;
        const x0 = r.x + clamp(frac * r.w - dw / 2, IW + 4, r.w - dw - IW - 2);
        const ey = edgeY + dir * dw;
        return { cx: x0 + dw / 2, rec: { o: "h", at: edgeY, a: x0, b: x0 + dw }, svg: `<rect x="${x0}" y="${edgeY - wall / 2 - 0.5}" width="${dw}" height="${wall + 1}" fill="${fillOf(r)}"/>
<line x1="${x0}" y1="${edgeY}" x2="${x0}" y2="${ey}" stroke="${INK}" stroke-width="1.6"/>
<path d="M ${x0 + dw} ${edgeY} A ${dw} ${dw} 0 0 ${dir < 0 ? 0 : 1} ${x0} ${ey}" fill="none" stroke="${MUTED}" stroke-width="1" stroke-dasharray="3 3"/>` };
    };
    // A door in a vertical wall at `edgeX`, centred at `frac` of the room's
    // height; dir +1 swings right, -1 swings left (always into room r).
    const doorV = (r, edgeX, dir, widthFt, frac = 0.75) => {
        const dw = Math.min(widthFt * s, r.h - 2 * IW - 4);
        if (dw < 10) return null;
        const y0 = r.y + clamp(frac * r.h - dw / 2, IW + 4, r.h - dw - IW - 2);
        const ex = edgeX + dir * dw;
        return { cy: y0 + dw / 2, rec: { o: "v", at: edgeX, a: y0, b: y0 + dw }, svg: `<rect x="${edgeX - IW / 2 - 0.5}" y="${y0}" width="${IW + 1}" height="${dw}" fill="${fillOf(r)}"/>
<line x1="${edgeX}" y1="${y0 + dw}" x2="${ex}" y2="${y0 + dw}" stroke="${INK}" stroke-width="1.6"/>
<path d="M ${edgeX} ${y0} A ${dw} ${dw} 0 0 ${dir > 0 ? 1 : 0} ${ex} ${y0 + dw}" fill="none" stroke="${MUTED}" stroke-width="1" stroke-dasharray="3 3"/>` };
    };
    const party = (plan && plan.party) || [];   // sides built against a neighbour
    const wins = [];   // window openings, for the 3D views
    const winH = (cx, y, len) => (wins.push({ o: "h", at: y, a: cx - len / 2, b: cx + len / 2 }), `<rect x="${cx - len / 2}" y="${y - WALL / 2 - 0.5}" width="${len}" height="${WALL + 1}" fill="#FFFFFF"/>
<line x1="${cx - len / 2}" y1="${y - WALL / 4}" x2="${cx + len / 2}" y2="${y - WALL / 4}" stroke="${INK}" stroke-width="1"/>
<line x1="${cx - len / 2}" y1="${y + WALL / 4}" x2="${cx + len / 2}" y2="${y + WALL / 4}" stroke="${INK}" stroke-width="1"/>`);
    const winV = (x, cy, len) => (wins.push({ o: "v", at: x, a: cy - len / 2, b: cy + len / 2 }), `<rect x="${x - WALL / 2 - 0.5}" y="${cy - len / 2}" width="${WALL + 1}" height="${len}" fill="#FFFFFF"/>
<line x1="${x - WALL / 4}" y1="${cy - len / 2}" x2="${x - WALL / 4}" y2="${cy + len / 2}" stroke="${INK}" stroke-width="1"/>
<line x1="${x + WALL / 4}" y1="${cy - len / 2}" x2="${x + WALL / 4}" y2="${cy + len / 2}" stroke="${INK}" stroke-width="1"/>`);

    // Where may a door lead? Every inside wall position is scored by what is on
    // the other side, so a bath opens off a bedroom, a kitchen off the dining,
    // and nothing opens into a pooja room, a toilet or the stairs.
    const WET = new Set(["bathroom", "toilet"]);
    // an attached bath opens off a bedroom; a common toilet off a shared space
    const GOOD_FOR = {
        bathroom: { master_bedroom: 4, bedroom: 3, passage: 3, dining: 2, utility: 2, living: 1 },
        toilet:   { passage: 3, dining: 3, utility: 2, living: 2, bedroom: 1, master_bedroom: 1 },
        pooja:   { living: 3, dining: 3, passage: 3, bedroom: 1, master_bedroom: 1 },
        kitchen: { dining: 3, passage: 3, living: 2, utility: 2 },
        sleep:   { living: 3, dining: 3, passage: 3, sitout: 1, kitchen: 1 },
        service: { kitchen: 3, dining: 2, passage: 2, utility: 2 },
        common:  { living: 3, dining: 3, passage: 3, sitout: 2, kitchen: 1 },
    };
    const groupOf = (t) => (WET.has(t) ? t : t === "pooja" ? "pooja" : t === "kitchen" ? "kitchen"
        : /bedroom|study/.test(t) ? "sleep" : t === "utility" || t === "store" ? "service" : "common");
    const roomAt = (x, y) => rooms.find((o) => x > o.x && x < o.x + o.w && y > o.y && y < o.y + o.h);

    // Candidate doors in room r's four walls, each with the room on the other side.
    const optionsFor = (r) => {
        const dWidth = WET.has(r.type) ? 2.5 : 3;
        const probe = IW + 3;
        const out = [];
        for (const frac of [0.2, 0.5, 0.8]) {
            out.push({ pref: 3, make: () => doorH(r, r.y + r.h, -1, dWidth, IW, frac), at: (d) => roomAt(d.cx, r.y + r.h + probe) });
            out.push({ pref: 1, make: () => doorH(r, r.y, 1, dWidth, IW, frac), at: (d) => roomAt(d.cx, r.y - probe) });
        }
        for (const frac of [0.75, 0.3]) {
            out.push({ pref: 2, make: () => doorV(r, r.x, 1, dWidth, frac), at: (d) => roomAt(r.x - probe, d.cy) });
            out.push({ pref: 2, make: () => doorV(r, r.x + r.w, -1, dWidth, frac), at: (d) => roomAt(r.x + r.w + probe, d.cy) });
        }
        return out;
    };

    // Which rooms you may walk THROUGH to reach another: shared rooms lead
    // anywhere; a kitchen only to its utility or store; a bedroom only to its
    // bath; nothing passes through a bath, toilet or pooja room.
    const via = (from, to) => {
        const f = from.type, t = to.type;
        if (["living", "dining", "passage", "sitout"].includes(f)) return true;
        if (f === "stairs") return ["living", "dining", "passage", "sitout"].includes(t);   // an upper floor's landing
        if (f === "kitchen") return ["utility", "store", "dining"].includes(t);
        if (/bedroom/.test(f)) return t === "bathroom" || t === "balcony";
        if (f === "utility") return t === "store";
        if (f === "parking") return t === "living";
        return false;
    };

    // Doors grow out from the entry like a tree: every room gets exactly one,
    // from the best room already reachable. One door per pair, so two rooms
    // never both cut a door into the same wall.
    const doorSvgs = [];
    const reached = new Set(entry ? [entry] : (rooms.filter((r) => r.type === "stairs").slice(0, 1).length ? rooms.filter((r) => r.type === "stairs").slice(0, 1) : rooms.slice(0, 1)));
    const doorRecs = [];
    const pending = () => rooms.filter((r) => !reached.has(r));
    while (pending().length) {
        let best = null;
        for (const strict of [true, false]) {
            for (const u of pending()) {
                const want = GOOD_FOR[groupOf(u.type)];
                for (const o of optionsFor(u)) {
                    const d = o.make();
                    if (!d) continue;
                    const other = o.at(d);
                    if (!other || !reached.has(other)) continue;
                    if (strict && !via(other, u)) continue;
                    const score = (want[other.type] || 1) * 10 + o.pref;
                    if (!best || score > best.score) best = { u, d, score };
                }
            }
            if (best) break;
        }
        if (!best) break;   // an island no wall reaches — leave it doorless rather than invent one
        reached.add(best.u);
        if (best.u.type !== "stairs") { doorSvgs.push(best.d.svg); doorRecs.push(best.d.rec); }   // stairs: an open flight
    }

    let entryDoorX = null;
    const planRecs = [];
    if (plan && plan.doors) {
        for (const d of plan.doors) {
            const fr = plan.rooms;
            const serve = d.to != null ? fr[d.to] : fr[d.from];
            const exterior = d.from == null;
            const fill = fillOf(d.stair ? (fr[d.to] || serve) : (serve || { type: "living" }));
            const ww = exterior ? WALL : IW;
            if (d.o === "h") {
                const y = Y(d.at), xa = X(d.a), xb = X(d.b);
                parts.push(`<rect x="${r1(xa)}" y="${r1(y - ww / 2 - 0.5)}" width="${r1(xb - xa)}" height="${r1(ww + 1)}" fill="${fill}"/>`);
            } else {
                const x = X(d.at), ya = Y(d.b), yb = Y(d.a);
                parts.push(`<rect x="${r1(x - ww / 2 - 0.5)}" y="${r1(ya)}" width="${r1(ww + 1)}" height="${r1(yb - ya)}" fill="${fill}"/>`);
            }
            if ((d.kind === "door" || d.kind === "main") && d.swing != null) parts.push(leafSvg(d, fr[d.swing], { X, Y, s }));
            if (d.kind === "main" && exterior && d.o === "h" && Math.abs(d.at) < 0.05) entryDoorX = X((d.a + d.b) / 2);
            // `into`: which side the leaf swings to — +1 towards larger y (h) or x (v), -1 the other way
            const sw = (d.kind === "door" || d.kind === "main") && d.swing != null ? fr[d.swing] : null;
            const into = sw ? (d.o === "h" ? (sw.y + sw.d / 2 > d.at ? 1 : -1) : (sw.x + sw.w / 2 > d.at ? 1 : -1)) : 0;
            if (!d.stair) planRecs.push({ o: d.o, at: d.at, a: d.a, b: d.b, kind: d.kind || "door", into, ...(d.kind === "main" && exterior ? { main: true } : {}), ...(d.kind === "opening" || d.kind === "gap" ? { open: true } : {}) });
        }
    } else {
        if (entry) {
            const d = doorH(entry, top + bl, -1, 3.5, WALL);                 // main door, road side
            if (d) { entryDoorX = d.cx; parts.push(d.svg); doorRecs.push({ ...d.rec, main: true }); }
        }
        parts.push(...doorSvgs);
    }
    for (const r of rooms) {
        const top_ = r.stackIndex === r.stackCount - 1;
        const wet = WET.has(r.type);
        if (r.type === "parking" && r.row === 0) {
            // a car needs an open front, not a window
            if (plan && plan.doors) continue;          // its opening is one of the plan's doors
            const gw = r.w * 0.8;
            doorRecs.push({ o: "h", at: top + bl, a: r.x + (r.w - gw) / 2, b: r.x + (r.w + gw) / 2, open: true });
            parts.push(`<rect x="${r.x + (r.w - gw) / 2}" y="${top + bl - WALL / 2 - 0.5}" width="${gw}" height="${WALL + 1}" fill="${fillOf(r)}"/>`);
            continue;
        }

        if (r.type === "stairs" || r.type === "passage") continue;
        const winLen = (avail) => Math.min((wet ? 2 : 4) * s, avail * 0.4);
        // never a window in a wall shared with the neighbour
        if (r.cell.first && r.firstPart && !party.includes("left")) parts.push(winV(left, r.y + r.h / 2, winLen(r.h)));
        if (r.cell.last && r.lastPart && !party.includes("right"))  parts.push(winV(left + bw, r.y + r.h / 2, winLen(r.h)));
        if (r.row === lastRow && top_) parts.push(winH(r.x + r.w / 2, top, winLen(r.w)));
        if (r.row === 0 && r.stackIndex === 0 && r !== entry) parts.push(winH(r.x + r.w * 0.62, top + bl, Math.min(4 * s, r.w * 0.35)));
    }

    // labels
    for (const r of rooms) {
        if (r.type === "stairs" && plan && plan.stair && plan.stair.walk) {
            // a designed stair: its name and rise/going on the landing, clear of the treads
            const w = plan.stair.walk, fr = w.frame, rep = plan.stair.report;
            const uu = fr.A / 2, vv = fr.L - w.Ld * 0.3;
            const [x, z] = fr.alongZ ? [fr.x0 + (fr.flipU ? fr.A - uu : uu), fr.z0 + (fr.flipV ? fr.L - vv : vv)] : [fr.x0 + (fr.flipV ? fr.L - vv : vv), fr.z0 + (fr.flipU ? fr.A - uu : uu)];
            const sz = Math.max(7.5, Math.min(10, s * 0.4));
            const txt = `Stairs · ${rep.risers} × ${rep.riser_mm} mm`;
            parts.push(`<rect x="${r1(X(x) - txt.length * sz * 0.3)}" y="${r1(Y(z) - sz * 0.8)}" width="${r1(txt.length * sz * 0.6)}" height="${r1(sz * 1.35)}" rx="2" fill="#FFFFFF" fill-opacity="0.9"/>`);
            parts.push(`<text x="${r1(X(x))}" y="${r1(Y(z) + sz * 0.3)}" font-family="${FONT}" font-size="${r1(sz)}" font-weight="700" fill="${INK}" text-anchor="middle">${esc(txt)}</text>`);
            continue;
        }
        const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
        const big = Math.max(9, Math.min(16, r.w / 6.5, r.h / 3));
        const small = Math.max(8.5, big - 3);
        // fit the label to the room: shorter words first, then a smaller font
        // (bold Arial runs about 0.58 em per character)
        const room = r.w - 10;
        const fits = (t, size) => t.length * size * 0.58 <= room;
        let name = r.name;
        if (!fits(name, big)) {
            const short = name.replace(/^common\s+/i, "").replace(/\s*bedroom/i, " bed").replace(/^car\s+/i, "");
            if (short !== name) name = short.trim().replace(/^./, (c) => c.toUpperCase());
        }
        let size = big;
        while (size > 8 && !fits(name, size)) size -= 0.5;
        const dims = `${ftIn(r.width)} × ${ftIn(r.depth)}`;
        let dsize = Math.min(small, size);
        while (dsize > 7.5 && dims.length * dsize * 0.52 > room) dsize -= 0.5;
        parts.push(`<text x="${cx}" y="${cy - 2}" font-family="${FONT}" font-size="${r1(size)}" font-weight="700" fill="${INK}" text-anchor="middle">${esc(name)}</text>`);
        parts.push(`<text x="${cx}" y="${r1(cy + dsize + 3)}" font-family="${FONT}" font-size="${r1(dsize)}" fill="${MUTED}" text-anchor="middle">${dims}</text>`);
    }

    if (entryDoorX != null) {
        parts.push(`<polygon points="${entryDoorX},${top + bl + 10} ${entryDoorX - 7},${top + bl + 24} ${entryDoorX + 7},${top + bl + 24}" fill="${ACCENT}"/>`);
        parts.push(`<text x="${entryDoorX}" y="${top + bl + 40}" font-family="${FONT}" font-size="12" font-weight="700" fill="${ACCENT}" text-anchor="middle">ENTRY</text>`);
    }
    parts.push(`<text x="${left + bw / 2}" y="${top + bl + 66}" font-family="${FONT}" font-size="12" fill="${MUTED}" text-anchor="middle">Road side</text>`);
    parts.push(dimH(left, left + bw, top - 26, ftIn(fpWidth)));
    parts.push(dimV(left - 30, top, top + bl, ftIn(fpDepth)));
    parts.push(northArrow(width - 70, 125, northArrowAngle(facing)));
    parts.push(scaleBar(left, top + bl + 88, s, Math.max(fpWidth, fpDepth)));
    parts.push(footer(width, top + bl + 140, [
        "Laid out from your brief and drawn to scale by Bricks Agent. Wall thickness not deducted from room sizes.",
        "Preliminary — have an architect or engineer check structure, staircase and plumbing before you build.",
    ]));

    return {
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width)}" height="${Math.round(height)}" viewBox="0 0 ${Math.round(width)} ${Math.round(height)}">\n${parts.join("\n")}\n</svg>`,
        rooms: rooms.map((r) => ({ name: r.name, type: r.type, width_ft: r1(r.width), depth_ft: r1(r.depth), area_sqft: Math.round(r.width * r.depth) })),
        geometry: geometryOf(),
    };

    // The same plan in feet — x from the left, y back from the road side — for the 3D views.
    function geometryOf() {
        const fy = (py) => (top + bl - py) / s, fx = (px) => (px - left) / s;
        const ft = (rec) => (rec.o === "h"
            ? { ...rec, at: fy(rec.at), a: fx(rec.a), b: fx(rec.b) }
            : { ...rec, at: fx(rec.at), a: fy(rec.b), b: fy(rec.a) });
        return {
            width: fpWidth, depth: fpDepth,
            rooms: rooms.map((r) => ({ name: r.name, type: r.type, x: fx(r.x), y: fy(r.y + r.h), w: r.w / s, d: r.h / s })),
            doors: plan && plan.doors ? planRecs : doorRecs.map(ft),
            windows: wins.map(ft),
            // the designed staircase, for drawing it in any style (Utils/planRender)
            stair: plan && plan.stair && plan.stair.walk ? { walk: plan.stair.walk, report: plan.stair.report || null, toTerrace: !!plan.toTerrace } : null,
            facing,
            ...(party.length ? { party } : {}),
        };
    }
}

/** A door leaf and its swing, drawn into the room it serves (feet record → px). */
function leafSvg(d, room, { X, Y, s }) {
    const dw = (d.b - d.a) * s;
    if (d.o === "h") {
        const y = Y(d.at), xa = X(d.a), xb = X(d.b);
        const up = room.y + room.d / 2 > d.at;                 // the room is further from the road: drawn above
        const ey = up ? y - dw : y + dw;
        return `<line x1="${r1(xa)}" y1="${r1(y)}" x2="${r1(xa)}" y2="${r1(ey)}" stroke="${INK}" stroke-width="1.6"/>
<path d="M ${r1(xb)} ${r1(y)} A ${r1(dw)} ${r1(dw)} 0 0 ${up ? 0 : 1} ${r1(xa)} ${r1(ey)}" fill="none" stroke="${MUTED}" stroke-width="1" stroke-dasharray="3 3"/>`;
    }
    const x = X(d.at), ya = Y(d.a), yb = Y(d.b);                // ya is the lower point on paper
    const right = room.x + room.w / 2 > d.at;
    const ex = right ? x + dw : x - dw;
    return `<line x1="${r1(x)}" y1="${r1(ya)}" x2="${r1(ex)}" y2="${r1(ya)}" stroke="${INK}" stroke-width="1.6"/>
<path d="M ${r1(x)} ${r1(yb)} A ${r1(dw)} ${r1(dw)} 0 0 ${right ? 1 : 0} ${r1(ex)} ${r1(ya)}" fill="none" stroke="${MUTED}" stroke-width="1" stroke-dasharray="3 3"/>`;
}

/**
 * A dog-leg drawn from its design (Utils/stairDesign walk data): both
 * flights' treads, the mid landing, the well and its railing, and the
 * walking line with an UP arrow from the first step.
 */
function dogLegSvg(w, { X, Y, s, toTerrace = false }) {
    const fr = w.frame;
    const P = (u, v) => {
        const uu = fr.flipU ? fr.A - u : u, vv = fr.flipV ? fr.L - v : v;
        const [x, z] = fr.alongZ ? [fr.x0 + uu, fr.z0 + vv] : [fr.x0 + vv, fr.z0 + uu];
        return [X(x), Y(z)];
    };
    const line = (u0, v0, u1, v1, stroke, width = 1, dash = "") => {
        const [ax, ay] = P(u0, v0), [bx, by] = P(u1, v1);
        return `<line x1="${r1(ax)}" y1="${r1(ay)}" x2="${r1(bx)}" y2="${r1(by)}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
    };
    const poly = (pts, attrs) => `<polyline points="${pts.map(([u, v]) => P(u, v).map(r1).join(",")).join(" ")}" ${attrs}/>`;
    const out = [];
    const A = fr.A, L = fr.L, lane2 = w.w + w.gap;
    const t1 = w.n1 - 1, t2 = w.n2 - 1, land = L - w.Ld;
    // flight 1 (lane 1): nosing lines from the first step to the landing
    for (let k = 0; k <= t1; k++) out.push(line(0, w.arr0 + k * w.t, w.w, w.arr0 + k * w.t, "#9CA3AF"));
    // flight 2 (lane 2): from the landing back towards the step-off end
    for (let k = 0; k <= t2; k++) out.push(line(lane2, land - k * w.t, A, land - k * w.t, "#9CA3AF"));
    // the landing edge, and the well with its railing
    out.push(line(0, land, A, land, INK, 1.2));
    out.push(line(w.w, w.arr0, w.w, land, INK, 1.1));
    out.push(line(lane2, w.va, lane2, land, INK, 1.1));
    // the walking line, up flight 1, across the landing, up flight 2
    const um1 = w.w / 2, um2 = (lane2 + A) / 2, vm = land + w.Ld / 2;
    out.push(poly([[um1, w.arr0 + 0.35], [um1, vm], [um2, vm], [um2, w.va + 0.6]], `fill="none" stroke="${ACCENT}" stroke-width="1.4"`));
    const [hx, hy] = P(um2, w.va + 0.25), [bx, by] = P(um2, w.va + 0.95);
    const ang = Math.atan2(hy - by, hx - bx), a = 5;
    out.push(`<polygon points="${r1(hx)},${r1(hy)} ${r1(hx - a * Math.cos(ang - 0.45) * 1.6)},${r1(hy - a * Math.sin(ang - 0.45) * 1.6)} ${r1(hx - a * Math.cos(ang + 0.45) * 1.6)},${r1(hy - a * Math.sin(ang + 0.45) * 1.6)}" fill="${ACCENT}"/>`);
    // "UP" on a white tab at the first steps, clear of the walking line's start
    const fs_ = r1(Math.max(7.5, Math.min(10, s * 0.38)));
    const [lx, ly] = P(um1, w.arr0 + Math.min(2.2, t1 * w.t * 0.35));
    out.push(`<rect x="${r1(lx - fs_ * 1.1)}" y="${r1(ly - fs_ * 0.75)}" width="${r1(fs_ * 2.2)}" height="${r1(fs_ * 1.4)}" rx="2" fill="#FFFFFF"/>`);
    out.push(`<text x="${r1(lx)}" y="${r1(ly + fs_ * 0.38)}" font-family="${FONT}" font-size="${fs_}" font-weight="700" fill="${ACCENT}" text-anchor="middle">UP</text>`);
    return out.join("\n");
}

/* ───────────────────────── Planner (brief → layout) ───────────────────── */

/**
 * Reads a builder's brief ("3BHK, pooja, vastu, car parking") and arranges a
 * floor in rows: shared rooms at the front, kitchen and dining in the middle,
 * bedrooms at the back. It runs in milliseconds and always answers.
 *
 * Why rules and not the AI: the only free models on RapidRouter reason before
 * they answer, and arranging a floor made them reason for 85-115 s and run out
 * of room 2 times in 3 (measured 2026-12-04). A builder tapping a button can't
 * wait two minutes for a coin toss.
 *
 * Vastu: every left/right order of each row is tried and scored by where each
 * room lands on the real compass (from the plot's facing), so the kitchen goes
 * as near the south-east as the rows allow, the master bedroom the south-west
 * and the pooja the north-east. The notes report where each one actually
 * landed — never what we hoped for.
 */
function readBrief(brief, floors) {
    const t = String(brief || "").toLowerCase();
    const no = (w) => new RegExp(`\\b(no|without|not needed|don'?t need)\\b[^.,;]{0,20}\\b${w}|\\b${w}\\b[^.,;]{0,12}\\b(not needed|not required|no need)`).test(t);
    const has = (re, w) => re.test(t) && !no(w);
    let bhk = bhkFrom(t);
    if (!bhk) {
        const words = (t.match(/bed\s*rooms?/g) || []).length;
        bhk = words ? Math.min(4, words) : 2;
    }
    return {
        bhk: Math.max(1, Math.min(6, bhk)),
        // every Indian home is planned to vastu unless the brief says otherwise
        vastu: !no("vaa?stu") && !/\b(ignore|skip)\b[^.,;]{0,12}\bvaa?stu/.test(t),
        vastuAsked: /vaa?stu/.test(t) && !no("vaa?stu"),
        pooja: has(/pooja|puja|prayer|mandir/, "(pooja|puja)"),
        parking: has(/parking|car\b|garage/, "(parking|car)"),
        study: has(/study|office|work from home|wfh/, "study"),
        rent: /\b(rent|rental|tenants?|let out|to let|units? per floor|portions?)\b/.test(t),
        utility: has(/utility|wash(ing)? area|washing/, "utility"),
        sitout: has(/sit\s*-?out|verandah|veranda|porch/, "sit"),
        stairs: floors > 1 || /stair|duplex|g\s*\+\s*[1-3]|first floor/.test(t),
        attachedAll: /(all|every|each)\s+(bed)?rooms?[^.,;]{0,25}attached|attached[^.,;]{0,25}(all|every|each)/.test(t),
    };
}

const PREF = {   // compass bearing each room would like, and how much it cares
    kitchen: [135, 3], master_bedroom: [225, 3], pooja: [45, 3],
    toilet: [315, 0.6], bathroom: [270, 0.3], stairs: [225, 0.5], living: [45, 0.5],
};

function compass(facing) {
    const f = facingDegrees(facing);
    const u = (b) => [Math.sin((b * Math.PI) / 180), Math.cos((b * Math.PI) / 180)];   // [east, north]
    // On the road looking at the house you face f+180, so your right hand
    // (= the right of the drawing) points to f+270.
    const right = u(f + 270), back = u(f + 180);
    // (x across from the left, y from the road) → bearing from the house centre
    return (dx, dy) => {
        const e = dx * right[0] + dy * back[0], n = dx * right[1] + dy * back[1];
        return ((Math.atan2(e, n) * 180) / Math.PI + 360) % 360;
    };
}
const angleGap = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

function permutations(list) {
    if (list.length <= 1) return [list];
    const out = [];
    list.forEach((x, i) => {
        for (const p of permutations([...list.slice(0, i), ...list.slice(i + 1)])) out.push([x, ...p]);
    });
    return out;
}

const cellTypes = (c) => (c.stack ? c.stack.map((m) => m.type) : [c.type]);

const ROW_DEPTH = [13, 10.5, 12];   // front, middle, back (relative)

/**
 * Score one row in one order: compass (when vastu), side-by-side pairs, and
 * bedrooms that would be stuck without an outside wall.
 */
function rowScore(cells, rowIndex, ctx) {
    const { fpWidth, fpDepth, bearingOf, vastu } = ctx;
    const total = cells.reduce((a, c) => a + c.width_ft, 0);
    const dTotal = ROW_DEPTH.reduce((a, c) => a + c, 0);
    const yMid = ((ROW_DEPTH.slice(0, rowIndex).reduce((a, c) => a + c, 0) + ROW_DEPTH[rowIndex] / 2) / dTotal) * fpDepth;
    let x = 0, score = 0;
    cells.forEach((c, i) => {
        const cx = ((x + c.width_ft / 2) / total) * fpWidth;
        x += c.width_ft;
        const types = cellTypes(c);
        if (vastu) {
            for (const type of types) {
                const pref = PREF[type];
                if (!pref) continue;
                const b = bearingOf(cx - fpWidth / 2, yMid - fpDepth / 2);
                // asked-for vastu outweighs the plain conventions below
                score += 7 * pref[1] * Math.cos((angleGap(b, pref[0]) * Math.PI) / 180);
            }
        }
        const edge = i === 0 || i === cells.length - 1;
        if (!edge && rowIndex === 1 && types.some((t) => /bedroom/.test(t))) score -= 4;   // no outside wall
        if (!edge && types.includes("stairs")) score -= 6;   // a flight at the side lines up floor to floor
        // a common toilet wants a shared room beside it (rows above/below are checked later)
        if (types.includes("toilet")) {
            const shared = [cells[i - 1], cells[i + 1]].some((n) => n && cellTypes(n).some((t) => ["living", "dining", "passage", "sitout"].includes(t)));
            if (!shared) score -= 10;
        }
        const next = cells[i + 1];
        if (next) {
            const a = types, b = cellTypes(next);
            const pair = (u, v) => (a.includes(u) && b.includes(v)) || (a.includes(v) && b.includes(u));
            if (pair("kitchen", "dining")) score += 4;
            if (pair("master_bedroom", "bathroom")) score += 4;
            if (pair("bedroom", "bathroom")) score += 1;
            if (pair("living", "dining")) score += 1;
            if (pair("pooja", "toilet") || pair("pooja", "bathroom")) score -= 5;
            if (pair("kitchen", "toilet") || pair("kitchen", "bathroom")) score -= 3;
            if (pair("utility", "kitchen")) score += 1;
        }
    });
    return score;
}

/** Best left-to-right order for one row. */
function arrangeRow(cells, rowIndex, ctx) {
    let best = cells, bestScore = -Infinity;
    const pin = ctx.pin && ctx.pin.row === rowIndex ? ctx.pin : null;
    for (const p of permutations(cells)) {
        if (pin) {
            const at = p.findIndex((c) => cellTypes(c).includes("stairs"));
            if (at !== (pin.side === "left" ? 0 : p.length - 1)) continue;
        }
        const s = rowScore(p, rowIndex, ctx);
        if (s > bestScore + 1e-6) { best = p; bestScore = s; }   // ties keep the template order
    }
    return { cells: best, score: bestScore };
}

/** x-range of each cell of a row, in feet, for checks across rows. */
function spans(cells, fpWidth) {
    const total = cells.reduce((a, c) => a + c.width_ft, 0);
    let x = 0;
    return cells.map((c) => { const s = { c, x0: (x / total) * fpWidth }; x += c.width_ft; s.x1 = (x / total) * fpWidth; return s; });
}

/**
 * Search every way of putting the movable pieces into the three rows (and
 * every left-to-right order of each row) and keep the best-scoring floor.
 * `pin` holds the stairs at one edge of one row so upper floors line up
 * with the floor below.
 */
function arrangeFloor({ fixed, movable, fpWidth, fpDepth, facing = "North", vastu = false, pin = null }) {
    const bearingOf = compass(facing);
    const ctx = { fpWidth, fpDepth, bearingOf, vastu, pin };
    const maxCells = fpWidth >= 36 ? 5 : 4;

    let best = null;
    const choose = (i, rows) => {
        if (i === movable.length) {
            if (rows.some((r) => r.length > maxCells) || rows.some((r) => !r.length)) return;
            let total = 0;
            const ordered = rows.map((r, ri) => { const a = arrangeRow(r, ri, ctx); total += a.score; return a.cells; });
            // across rows: kitchen with dining directly in front or behind it
            const sp = ordered.map((r) => spans(r, fpWidth));
            const find = (t) => { for (let ri = 0; ri < 3; ri++) for (const s of sp[ri]) if (cellTypes(s.c).includes(t)) return { ri, ...s }; return null; };
            const k = find("kitchen"), d = find("dining");
            if (k && d && k.ri !== d.ri && Math.abs(k.ri - d.ri) === 1 && Math.min(k.x1, d.x1) - Math.max(k.x0, d.x0) > 3) total += 3;
            // every bedroom, kitchen, pooja, stairs and common toilet must open off a
            // shared room (beside it, or directly in front/behind) — otherwise the
            // only way in is through someone's bedroom
            const SHARED = ["living", "dining", "passage", "sitout"];
            const touchesShared = (ri, s) => {
                const row = sp[ri], i = row.indexOf(s);
                if ([row[i - 1], row[i + 1]].some((n) => n && cellTypes(n.c).some((t) => SHARED.includes(t)))) return true;
                for (const rj of [ri - 1, ri + 1]) {
                    if (rj < 0 || rj > 2) continue;
                    for (const o of sp[rj]) {
                        if (cellTypes(o.c).some((t) => SHARED.includes(t)) && Math.min(s.x1, o.x1) - Math.max(s.x0, o.x0) > 3) return true;
                    }
                }
                return false;
            };
            for (let ri = 0; ri < 3; ri++) {
                for (const s of sp[ri]) {
                    const needs = cellTypes(s.c).some((t) => /bedroom|study/.test(t) || ["kitchen", "stairs", "pooja", "toilet", "parking"].includes(t));
                    // a common toilet reached only through a bedroom is worse than any compass miss
                    if (needs && !touchesShared(ri, s)) total -= cellTypes(s.c).includes("toilet") ? 25 : 8;
                }
            }
            // a bedroom, kitchen or bath stretched across most of the plot is
            // wasted floor: prefer layouts that share the band
            for (const row of sp) {
                for (const s of row) {
                    const wide = s.x1 - s.x0;
                    if (wide > 17 && cellTypes(s.c).some((t) => /bedroom|kitchen|pooja|toilet|bathroom|study|store|utility/.test(t))) total -= (wide - 17) * 1.5;
                }
            }
            // a car drives in from the road: parking belongs at a front corner
            for (const s of sp[0]) {
                if (cellTypes(s.c).includes("parking") && s !== sp[0][0] && s !== sp[0][sp[0].length - 1]) total -= 6;
            }
            // crowding, and plain-house conventions that only vastu may overrule
            for (const r of ordered) { const avg = fpWidth / r.length; if (avg < 7) total -= (7 - avg) * 3; }
            if (k && k.ri === 1) total += 1;
            if (!best || total > best.score + 1e-6) best = { score: total, rows: ordered };
            return;
        }
        const [piece, allowed] = movable[i];
        const items = Array.isArray(piece) ? piece : [piece];
        for (const ri of allowed) {
            const next = rows.map((r) => r.slice());
            next[ri].push(...items);
            choose(i + 1, next);
        }
    };
    choose(0, fixed.map((r) => r.slice()));

    if (!best) return null;   // nothing fits these rules on this footprint
    const rows = best.rows.map((cells, ri) => ({ depth_ft: ROW_DEPTH[ri], rooms: cells }));
    const layout = normalizeLayout({ rows }, fpWidth, fpDepth);

    let vastuNote = null;
    if (vastu) {
        // report where the key rooms actually landed — not where we hoped
        const where = {};
        let yy = 0;
        layout.forEach((row) => {
            let xx = 0;
            row.cells.forEach((c) => {
                let sy = yy;
                c.rooms.forEach((m) => {
                    const bearing = bearingOf(xx + c.width / 2 - fpWidth / 2, sy + m.depth / 2 - fpDepth / 2);
                    if (PREF[m.type] && !where[m.type]) where[m.type] = DIRS[Math.round(bearing / 45) % 8];
                    sy += m.depth;
                });
                xx += c.width;
            });
            yy += row.depth;
        });
        const said = [["kitchen", "Kitchen"], ["master_bedroom", "Master bedroom"], ["pooja", "Pooja"]]
            .filter(([key]) => where[key]).map(([key, label]) => `${label} ${where[key]}`);
        if (said.length) vastuNote = `Vastu: ${said.join(", ")}.`;
    }
    return { rows: layout, vastuNote, score: best.score };
}

function layoutFromBrief({ brief, floors = 1, facing = "North", fpWidth, fpDepth }) {
    const b = readBrief(brief, floors);
    const R = (name, type, width_ft) => ({ name, type, width_ft });
    const S = (width_ft, a, c) => ({ width_ft, stack: [{ name: a[0], type: a[1], depth_ft: a[2] }, { name: c[0], type: c[1], depth_ft: c[2] }] });
    const notes = [];

    // How many bedrooms fit on this floor: three rows hold three, a big plot four.
    const groundBeds = Math.min(b.bhk, fpDepth >= 40 && fpWidth >= 28 ? 4 : 3);
    if (b.bhk > groundBeds) {
        notes.push(`${b.bhk - groundBeds} bedroom${b.bhk - groundBeds > 1 ? "s go" : " goes"} on the first floor — stairs added.`);
        b.stairs = true;
    }
    const masterBath = groundBeds >= 2 || b.attachedAll;
    const common = groundBeds >= 2;
    if (b.attachedAll && groundBeds >= 2) {
        notes.push("Attached baths for every bedroom need a wider plot — shown: an attached bath for the master bedroom and a common toilet.");
    }

    // Fixed pieces, and pieces the planner may move between rows.
    const fixed = [
        [R("Living", "living", 15)],
        [R("Dining", "dining", 10)],
        [],
    ];
    if (b.parking) fixed[0].push(R("Car parking", "parking", 10));
    if (b.sitout && !b.parking) fixed[0].push(R("Sit-out", "sitout", 6));
    if (b.stairs) fixed[1].push(R("Stairs", "stairs", 5));
    if (b.utility && !b.pooja && masterBath && common) fixed[1].push(R("Utility", "utility", 5));

    const movable = [
        // [piece, rows it may go in]
        [R("Kitchen", "kitchen", 9), [1, 0, 2]],
        [[R(groundBeds === 1 ? "Bedroom" : "Master bedroom", "master_bedroom", 13),
          masterBath && common ? S(6, ["Common toilet", "toilet", 5], ["Bath", "bathroom", 7])
              : S(6, ["Bath", "bathroom", 7], [b.utility ? "Utility" : "Store", b.utility ? "utility" : "store", 4])], [2, 0]],
    ];
    if (b.pooja) {
        movable.push([b.utility && masterBath && common ? S(5, ["Pooja", "pooja", 5], ["Utility", "utility", 5]) : R("Pooja", "pooja", 5), [1, 0, 2]]);
    }
    for (let i = 2; i <= groundBeds; i++) movable.push([R(`Bedroom ${i}`, "bedroom", 11), [0, 2, 1]]);
    if (b.study) movable.push([R("Study", "study", 9), [0, 1]]);

    const out = arrangeFloor({ fixed, movable, fpWidth, fpDepth, facing, vastu: b.vastu })
        // a footprint too tight for the rules: the standard layout always fits
        || { rows: normalizeLayout(standardLayout(Math.min(3, b.bhk), floors), fpWidth, fpDepth), vastuNote: null };
    if (out.vastuNote) notes.unshift(out.vastuNote);
    const layout = out.rows;
    return { rows: layout, notes, brief: b };
}

const DIRS = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"];

module.exports = {
    sitePlanSvg, floorPlanSvg, normalizeLayout, standardLayout, bhkFrom,
    layoutFromBrief, readBrief, arrangeFloor, ROW_DEPTH, cellTypes, compass,
    setbacksFor, footprint, ftIn, northArrowAngle, ROOM_TYPES,
};
