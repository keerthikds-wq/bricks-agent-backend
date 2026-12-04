/**
 * 3D views of a plan, drawn by code from the plan's exact geometry.
 *
 *   dollhouseSvg  one floor, walls cut at about waist height so every room
 *                 and its furniture can be seen, from any of 4 corners.
 *   buildingSvg   the whole building: every floor stacked, windows and doors
 *                 where the plans put them, slabs, parapet, on its plot.
 *
 * Isometric SVG rather than a 3D engine: it is exact (the same feet as the
 * plan), needs no AI and no downloads, draws in the app with the same
 * flutter_svg as the plans, and Cloudinary can turn it into a PNG to share.
 * Furniture is simple massing (bed, sofa, dining set, counters, WC…) sized to
 * Indian norms — enough to read a room, not a rendering.
 */

const FONT = "Arial, Helvetica, sans-serif";
const INK = "#1F2A37";
const COS = Math.cos(Math.PI / 6), SIN = 0.5;

const FLOOR = {
    living: "#E9DCC8", master_bedroom: "#D3DCEB", bedroom: "#DCE3EE", kitchen: "#F1E0BF", dining: "#EBDCC6",
    bathroom: "#CFE6E2", toilet: "#CFE6E2", pooja: "#F5DCC6", stairs: "#E2E2E2", utility: "#E4E4DE",
    balcony: "#DCEAD3", sitout: "#DCEAD3", parking: "#D9D9D9", study: "#E2DCEE", passage: "#EFEFEA", store: "#E4E4DE",
};
const WALL = "#F4EFE6", GLASS = "#8FB3C9", WOOD = "#A0714F", FABRIC = "#7D8FA6", WHITE = "#FAFAF7";

/* ───────────────────────────── geometry helpers ───────────────────────────── */

function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f)))));
    return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * Turn plan coordinates (x across from the left, y back from the road) into
 * view coordinates for one of four corners. In view space the viewer looks
 * from +X,+Y, so the road-side right corner is nearest in view 0.
 */
function viewer(W, D, view) {
    const v = ((view % 4) + 4) % 4;
    // first flip y so the road side is near, then turn by v quarter turns
    const base = (x, y) => [x, D - y];
    const turn = [
        (x, y) => [x, y],
        (x, y) => [D - y, x],
        (x, y) => [W - x, D - y],
        (x, y) => [y, W - x],
    ][v];
    const size = v % 2 ? [D, W] : [W, D];
    const pt = (x, y) => turn(...base(x, y));
    const rect = (x0, y0, x1, y1) => {
        const a = pt(x0, y0), b = pt(x1, y1);
        return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
    };
    return { pt, rect, size };
}

function projector(scale, ox, oy) {
    return (x, y, z) => [ox + (x - y) * COS * scale, oy + (x + y) * SIN * scale - z * scale];
}

/** A box as 3 visible faces. */
function box(P, x0, y0, z0, x1, y1, z1, color, opts = {}) {
    if (x1 - x0 < 1e-3 || y1 - y0 < 1e-3 || z1 - z0 < 1e-3) return null;
    // seamless: a wall drawn in short pieces should read as one wall, so its
    // side faces are outlined in their own colour (only the top keeps an edge)
    const poly = (pts, fill, edge) => `<polygon points="${pts.map((p) => P(...p).map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="${fill}" stroke="${edge}" stroke-width="${opts.sw || 0.6}" stroke-linejoin="round"/>`;
    const line = opts.stroke || shade(color, -0.35);
    const sx = shade(color, -0.1), sy = shade(color, -0.22);
    const svg = [
        poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], sx, opts.seamless ? sx : line),
        poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], sy, opts.seamless ? sy : line),
        poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], shade(color, opts.topLift ?? 0.08), line),
    ].join("");
    // far-to-near: smaller x+y first; then lower first
    return { key: (x0 + x1) / 2 + (y0 + y1) / 2 + z0 * 0.01, svg };
}

/** A flat quad at height z (floors, slabs, plot). */
function flat(P, x0, y0, x1, y1, z, color, stroke = "none") {
    const pts = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]].map((p) => P(...p).map((v) => v.toFixed(1)).join(",")).join(" ");
    return `<polygon points="${pts}" fill="${color}" stroke="${stroke}" stroke-width="0.8"/>`;
}

/**
 * Wall runs from the room rectangles: every room edge, merged where rooms
 * share it, with door openings cut out. Windows are returned too.
 */
function wallsOf(g) {
    const key = (v) => Math.round(v * 100) / 100;
    const lines = { h: new Map(), v: new Map() };
    const add = (o, at, a, b) => {
        const m = lines[o], k = key(at);
        if (!m.has(k)) m.set(k, []);
        m.get(k).push([Math.min(a, b), Math.max(a, b)]);
    };
    for (const r of g.rooms) {
        add("h", r.y, r.x, r.x + r.w); add("h", r.y + r.d, r.x, r.x + r.w);
        add("v", r.x, r.y, r.y + r.d); add("v", r.x + r.w, r.y, r.y + r.d);
    }
    const merge = (iv) => {
        iv.sort((p, q) => p[0] - q[0]);
        const out = [];
        for (const [a, b] of iv) {
            if (out.length && a <= out[out.length - 1][1] + 0.05) out[out.length - 1][1] = Math.max(out[out.length - 1][1], b);
            else out.push([a, b]);
        }
        return out;
    };
    const cut = (iv, holes) => {
        let parts = iv.map((p) => p.slice());
        for (const [ha, hb] of holes) {
            const next = [];
            for (const [a, b] of parts) {
                if (hb <= a || ha >= b) { next.push([a, b]); continue; }
                if (ha > a) next.push([a, ha]);
                if (hb < b) next.push([hb, b]);
            }
            parts = next;
        }
        return parts.filter(([a, b]) => b - a > 0.05);
    };
    const exterior = (o, at) => (o === "h" ? at < 0.05 || Math.abs(at - g.depth) < 0.05 : at < 0.05 || Math.abs(at - g.width) < 0.05);
    const runs = [];
    for (const o of ["h", "v"]) {
        for (const [k, iv] of lines[o]) {
            const holes = g.doors.filter((d) => d.o === o && Math.abs(d.at - k) < 0.2).map((d) => [d.a, d.b]);
            const wins = g.windows.filter((w) => w.o === o && Math.abs(w.at - k) < 0.2).map((w) => [w.a, w.b]);
            for (const [a, b] of cut(merge(iv), holes)) runs.push({ o, at: k, a, b, ext: exterior(o, k), wins });
        }
    }
    return runs;
}

/** Split a run into pieces no longer than `step` so the painter's sort behaves. */
function pieces(a, b, step = 1.5) {
    const n = Math.max(1, Math.ceil((b - a) / step));
    return Array.from({ length: n }, (_, i) => [a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n]);
}

/* ───────────────────────────────── furniture ──────────────────────────────── */

/**
 * Furniture for one room, in plan feet. Each item: [x0, y0, x1, y1, z0, z1, color].
 * "Back" is the side away from the road (bigger y).
 */
function furnish(r) {
    const out = [];
    const { x, y, w, d } = r;
    const cx = x + w / 2;
    const put = (x0, y0, x1, y1, z0, z1, c) => { if (x1 - x0 > 0.3 && y1 - y0 > 0.3) out.push([x0, y0, x1, y1, z0, z1, c]); };
    const m = 0.6;   // gap from the wall
    switch (r.type) {
        case "master_bedroom":
        case "bedroom": {
            const bw = Math.min(r.type === "master_bedroom" ? 6 : 5, w - 2 * m), bl = Math.min(6.5, d - 2.5);
            if (bw < 3 || bl < 4) break;
            const by1 = y + d - m;
            put(cx - bw / 2, by1 - bl, cx + bw / 2, by1, 0, 1.6, WHITE);              // mattress
            put(cx - bw / 2, by1 - 0.4, cx + bw / 2, by1, 0, 3, WOOD);                 // headboard
            put(cx - bw / 2 + 0.3, by1 - 1.6, cx + bw / 2 - 0.3, by1 - 0.5, 1.6, 2.0, "#E8E2D8"); // pillows
            if (w - bw > 5) put(x + m, y + d - m - 6, x + m + 2, y + d - m, 0, 4, WOOD); // wardrobe
            break;
        }
        case "living": {
            if (r.name === "Family lounge" && (w < 7 || d < 7)) break;
            const sw = Math.min(7, w - 2 * m);
            if (sw < 4 || d < 7) break;
            const sy1 = y + d - m;
            put(cx - sw / 2, sy1 - 3, cx + sw / 2, sy1, 0, 1.5, FABRIC);                // seat
            put(cx - sw / 2, sy1 - 0.8, cx + sw / 2, sy1, 1.5, 2.8, shade(FABRIC, -0.15)); // back
            put(cx - 1.6, sy1 - 6, cx + 1.6, sy1 - 4.2, 0, 1.3, WOOD);                  // coffee table
            if (d > 11) put(cx - 2.5, y + m, cx + 2.5, y + m + 1.5, 0, 1.8, "#555B66"); // TV unit
            break;
        }
        case "dining": {
            if (w < 7 || d < 7) break;
            const tw = Math.min(5, w - 4), tl = 3;
            const cy = y + d / 2;
            put(cx - tw / 2, cy - tl / 2, cx + tw / 2, cy + tl / 2, 0, 2.5, WOOD);
            for (const sx of [-1, 1]) {
                for (const k of [-0.25, 0.25]) {
                    const chx = cx + k * tw;
                    const chy = cy + sx * (tl / 2 + 0.9);
                    put(chx - 0.7, chy - 0.7, chx + 0.7, chy + 0.7, 0, 1.5, shade(WOOD, 0.2));
                }
            }
            break;
        }
        case "kitchen": {
            // L-shaped counter along the back wall and the longer side
            const deep = 2;
            put(x + m * 0.3, y + d - deep - 0.2, x + w - 0.2, y + d - 0.2, 0, 3, "#C9C3B8");
            put(x + 0.2, y + 0.5, x + 0.2 + deep, y + d - deep - 0.2, 0, 3, "#C9C3B8");
            put(x + w / 2 - 1, y + d - deep, x + w / 2 + 1, y + d - 0.6, 3, 3.15, "#2F3540");   // hob
            break;
        }
        case "bathroom":
        case "toilet": {
            if (w < 3 || d < 3) break;
            put(x + w - 2.3, y + d - 2.6, x + w - 0.5, y + d - 0.4, 0, 1.4, WHITE);     // WC
            put(x + 0.4, y + d - 1.8, x + 2.0, y + d - 0.3, 2.4, 2.9, WHITE);           // basin
            break;
        }
        case "pooja":
            put(cx - 1, y + d - 2, cx + 1, y + d - 0.4, 0, 3.2, "#C8922E");
            put(cx - 0.6, y + d - 1.6, cx + 0.6, y + d - 0.6, 3.2, 3.8, "#E0B14A");
            break;
        case "study":
            put(x + m, y + d - 2.4, x + Math.min(w - m, m + 4.5), y + d - m, 0, 2.5, WOOD);
            break;
        case "utility":
            put(x + 0.4, y + d - 2.4, x + 2.4, y + d - 0.4, 0, 2.8, WHITE);           // washing machine
            break;
        case "parking": {
            const cw = Math.min(6, w - 1.5), cl = Math.min(13.5, d - 2);
            if (cw < 4.5 || cl < 9) break;
            const c0 = y + (d - cl) / 2;
            put(cx - cw / 2, c0, cx + cw / 2, c0 + cl, 0.6, 3, "#B4532A");              // body
            put(cx - cw / 2 + 0.4, c0 + cl * 0.3, cx + cw / 2 - 0.4, c0 + cl * 0.72, 3, 4.6, "#3C4654"); // cabin
            break;
        }
        case "stairs": {
            // treads rising away from the road
            const n = Math.max(3, Math.floor(d));
            for (let i = 0; i < n; i++) {
                const t0 = y + (d * i) / n, t1 = y + (d * (i + 1)) / n;
                put(x + 0.3, t0, x + w - 0.3, t1, 0, Math.min(4.5, 0.55 * (i + 1)), "#D7D2C8");
            }
            break;
        }
        default:
    }
    return out;
}

/* ──────────────────────────────── the views ───────────────────────────────── */

function frame(width, height, title, subtitle, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width)}" height="${Math.round(height)}" viewBox="0 0 ${Math.round(width)} ${Math.round(height)}">
<rect width="${Math.round(width)}" height="${Math.round(height)}" fill="#FFFFFF"/>
<text x="32" y="40" font-family="${FONT}" font-size="21" font-weight="700" fill="${INK}">${esc(title)}</text>
<text x="32" y="63" font-family="${FONT}" font-size="12.5" fill="#6B7280">${esc(subtitle)}</text>
${body}
</svg>`;
}
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Fit a set of 3D points into a canvas; returns the projector and canvas size. */
function fit(pointsXYZ, maxW, top) {
    const raw = pointsXYZ.map(([x, y, z]) => [(x - y) * COS, (x + y) * SIN - z]);
    const xs = raw.map((p) => p[0]), ys = raw.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const scale = Math.min((maxW - 80) / (maxX - minX), 820 / (maxY - minY));
    const P = projector(scale, 40 - minX * scale, top - minY * scale);
    return { P, width: maxW, height: top + (maxY - minY) * scale + 70, scale };
}

const VIEW_NAMES = ["from the road, right corner", "from the right side", "from the back", "from the left side"];

/**
 * One floor, cut away at `cutH` feet so the rooms read from above.
 */
function dollhouseSvg(g, { view = 0, title = "3D view", floorLabel = "Ground floor", cutH = 4.2 } = {}) {
    const V = viewer(g.width, g.depth, view);
    const [VW, VD] = V.size;
    const { P, width, height } = fit([[0, 0, 0], [VW, 0, 0], [0, VD, 0], [VW, VD, 0], [0, 0, cutH], [VW, VD, cutH]], 960, 110);
    const floors = [], items = [], labels = [];

    for (const r of g.rooms) {
        const [x0, y0, x1, y1] = V.rect(r.x, r.y, r.x + r.w, r.y + r.d);
        floors.push(flat(P, x0, y0, x1, y1, 0, FLOOR[r.type] || "#EEE", shade(FLOOR[r.type] || "#EEE", -0.2)));
        for (const f of furnish(r)) {
            const [a0, b0, a1, b1] = V.rect(f[0], f[1], f[2], f[3]);
            const bx = box(P, a0, b0, f[4], a1, b1, f[5], f[6]);
            if (bx) items.push(bx);
        }
        const [lx, ly] = P((x0 + x1) / 2, (y0 + y1) / 2, 0.05);
        if (r.w >= 3.5 && r.d >= 3.5) {
            labels.push(`<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" font-family="${FONT}" font-size="${r.w * r.d > 80 ? 12 : 10}" font-weight="700" fill="${INK}" text-anchor="middle" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">${esc(r.name.replace(/^Common\s+/i, "").replace(/^./, (c) => c.toUpperCase()))}</text>`);
        }
    }

    const T = 0.6;   // wall thickness, ft
    for (const run of wallsOf(g)) {
        for (const [a, b] of pieces(run.a, run.b)) {
            // a window cuts the wall down to sill height
            const inWin = run.wins.some(([wa, wb]) => a >= wa - 0.05 && b <= wb + 0.05);
            const zTop = inWin ? 3 : cutH;
            const [px0, py0, px1, py1] = run.o === "h"
                ? V.rect(a, run.at - T / 2, b, run.at + T / 2)
                : V.rect(run.at - T / 2, a, run.at + T / 2, b);
            const bx = box(P, px0, py0, 0, px1, py1, zTop, WALL, { stroke: "#B9B0A2", topLift: -0.25, seamless: true });
            if (bx) items.push(bx);
        }
    }
    items.sort((p, q) => p.key - q.key);
    const body = floors.join("\n") + "\n" + items.map((i) => i.svg).join("\n") + "\n" + labels.join("\n") +
        `\n<text x="32" y="${(height - 30).toFixed(0)}" font-family="${FONT}" font-size="11.5" fill="#6B7280">Walls cut at waist height to show the rooms. Furniture is indicative. Drawn from the plan by Bricks Agent.</text>`;
    return frame(width, height, `${title} · ${floorLabel}`, `3D view ${VIEW_NAMES[view % 4]} · ${Math.round(g.width)}' × ${Math.round(g.depth)}'`, body);
}

/**
 * The whole building: each floor's outside walls at full height with its
 * windows and doors, slabs between floors, a parapet on the roof, on the plot.
 */
function buildingSvg(floorsGeo, { view = 0, title = "Building", plot = null, setbacks = null, floorH = 10 } = {}) {
    const g0 = floorsGeo[0];
    const sb = setbacks || { front: 0, side: 0, rear: 0 };
    const PW = plot ? plot.width : g0.width, PD = plot ? plot.depth : g0.depth;
    // plan coordinates of the building on the plot
    const offX = sb.side, offY = sb.front;
    const V = viewer(PW, PD, view);
    const [VW, VD] = V.size;
    const n = floorsGeo.length;
    const H = n * floorH + 3;
    const road = V.rect(-4, -14, PW + 4, -1);
    const { P, width, height } = fit([[0, 0, 0], [VW, 0, 0], [0, VD, 0], [VW, VD, 0], [0, 0, H], [VW, VD, H],
        [road[0], road[1], 0], [road[2], road[3], 0]], 960, 110);
    const items = [];
    const base = [];
    base.push(flat(P, road[0], road[1], road[2], road[3], 0, "#CFD3D8", "#B5BAC1"));

    // plot and the open ground around the building
    const [q0, r0, q1, r1] = V.rect(0, 0, PW, PD);
    base.push(flat(P, q0, r0, q1, r1, 0, "#E4EEDC", "#B9CDAE"));
    const [b0, c0, b1, c1] = V.rect(offX, offY, offX + g0.width, offY + g0.depth);
    base.push(flat(P, b0 - 0.8, c0 - 0.8, b1 + 0.8, c1 + 0.8, 0, "#D8D2C6"));

    const T = 0.75;
    floorsGeo.forEach((g, fi) => {
        const z0 = fi * floorH;
        // slab under each upper floor, and the roof slab
        const slab = (z) => {
            const [s0, t0, s1, t1] = V.rect(offX - 0.3, offY - 0.3, offX + g.width + 0.3, offY + g.depth + 0.3);
            const bx = box(P, s0, t0, z, s1, t1, z + 0.6, "#D6CFC2", { stroke: "#A79F91" });
            if (bx) { bx.key = z * 1e4 - 1e3; items.push(bx); }
        };
        if (fi > 0) slab(z0 - 0.6);
        for (const run of wallsOf(g)) {
            if (!run.ext) continue;
            for (const [a, b] of pieces(run.a, run.b, 2)) {
                const win = run.wins.some(([wa, wb]) => (a + b) / 2 >= wa && (a + b) / 2 <= wb);
                const segs = win ? [[0, 3, WALL], [3, 7, GLASS], [7, floorH, WALL]] : [[0, floorH, WALL]];
                for (const [za, zb, col] of segs) {
                    const [px0, py0, px1, py1] = run.o === "h"
                        ? V.rect(offX + a, offY + run.at - T / 2, offX + b, offY + run.at + T / 2)
                        : V.rect(offX + run.at - T / 2, offY + a, offX + run.at + T / 2, offY + b);
                    const bx = box(P, px0, py0, z0 + za, px1, py1, z0 + zb, col, { stroke: col === GLASS ? "#5E7F93" : "#B9B0A2", seamless: col !== GLASS });
                    if (bx) { bx.key += z0 * 1e4; items.push(bx); }
                }
            }
        }
        // door openings on the outside walls: a dark leaf set into the opening
        for (const d of g.doors) {
            const isExt = d.o === "h" ? d.at < 0.05 || Math.abs(d.at - g.depth) < 0.05 : d.at < 0.05 || Math.abs(d.at - g.width) < 0.05;
            if (!isExt) continue;
            const zt = d.open ? floorH : 7;
            const [px0, py0, px1, py1] = d.o === "h"
                ? V.rect(offX + d.a, offY + d.at - 0.15, offX + d.b, offY + d.at + 0.15)
                : V.rect(offX + d.at - 0.15, offY + d.a, offX + d.at + 0.15, offY + d.b);
            if (!d.open) { const bx = box(P, px0, py0, z0, px1, py1, z0 + zt, d.main ? "#7A4A2B" : WOOD); if (bx) { bx.key += z0 * 1e4; items.push(bx); } }
            const [l0, m0, l1, m1] = d.o === "h"
                ? V.rect(offX + d.a, offY + d.at - T / 2, offX + d.b, offY + d.at + T / 2)
                : V.rect(offX + d.at - T / 2, offY + d.a, offX + d.at + T / 2, offY + d.b);
            const lintel = box(P, l0, m0, z0 + zt, l1, m1, z0 + floorH, WALL, { stroke: "#B9B0A2" });
            if (lintel) { lintel.key += z0 * 1e4; items.push(lintel); }
        }
    });
    // roof slab and parapet
    const gt = floorsGeo[n - 1], zr = n * floorH;
    const [s0, t0, s1, t1] = V.rect(offX - 0.3, offY - 0.3, offX + gt.width + 0.3, offY + gt.depth + 0.3);
    const roof = box(P, s0, t0, zr - 0.6, s1, t1, zr, "#D6CFC2", { stroke: "#A79F91" });
    if (roof) { roof.key = (zr - 0.6) * 1e4 - 1e3; items.push(roof); }
    const par = (x0, y0, x1, y1) => {
        const [a0, a1, a2, a3] = V.rect(offX + x0, offY + y0, offX + x1, offY + y1);
        const bx = box(P, a0, a1, zr, a2, a3, zr + 3, "#EDE6DA", { stroke: "#B9B0A2" });
        if (bx) { bx.key += zr * 1e4; items.push(bx); }
    };
    par(-0.3, -0.3, gt.width + 0.3, 0.3); par(-0.3, gt.depth - 0.3, gt.width + 0.3, gt.depth + 0.3);
    par(-0.3, 0.3, 0.3, gt.depth - 0.3); par(gt.width - 0.3, 0.3, gt.width + 0.3, gt.depth - 0.3);

    items.sort((p, q) => p.key - q.key);
    const floorsWord = n === 1 ? "Ground floor" : `G+${n - 1}`;
    const body = base.join("\n") + "\n" + items.map((i) => i.svg).join("\n") +
        `\n<text x="32" y="${(height - 30).toFixed(0)}" font-family="${FONT}" font-size="11.5" fill="#6B7280">Massing from the floor plans: wall, window and door positions are the plans' own. Finishes and elevation design are not shown.</text>`;
    return frame(width, height, title, `${floorsWord} · ${VIEW_NAMES[view % 4]}${plot ? ` · plot ${PW}' × ${PD}'` : ""}`, body);
}

module.exports = { dollhouseSvg, buildingSvg, wallsOf, furnish, viewer };
