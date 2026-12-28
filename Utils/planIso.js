/**
 * A floor plan as a 3D cutaway — the architect's "dollhouse" view, drawn from the plan's
 * own geometry (every wall is where the drawing says it is).
 *
 *   one horizontal cut through the whole floor at 4'6": every wall stops there, its
 *   top the dark section, so you look down into every room; windows show their sill
 *   and glass; doors stand open; floors in wood, tile, stone and deck on a plinth; the
 *   same furniture the 2D sheet places (Utils/planRender.furnish), built in three
 *   dimensions and cut by the same plane; the designed stair as steps; soft shade
 *   along the foot of every wall and under the furniture
 *
 * A steep three-quarter camera (50° down) so a near wall hides little of the room
 * behind it. Walls are one union of rectangles and every piece is drawn back to front
 * by a proper depth order, so nothing shows a seam or pokes through.
 *
 * Four views, one from each corner (`view` 0–3). SVG only, flutter_svg-safe: polygons
 * and a few gradients, no filters or patterns.
 */
const { furnish, wallsOf } = require("./planRender");

const r1 = (n) => Math.round(n * 10) / 10;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const EPS = 0.06;

const H_CUT = 4.5;     // the cut: every wall, door and tall piece stops here
const SILL = 2.4;      // window sill
const EXT = 0.75, INT = 0.375;
const ELEV = (50 * Math.PI) / 180, AZ = (42 * Math.PI) / 180;
const KX = Math.cos(AZ), KV = Math.sin(AZ), FY = Math.sin(ELEV), ZY = Math.cos(ELEV);

/* ── colour ───────────────────────────────────────────────────────────────────────── */
function hex(c) { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function shade(c, k) {
    const [r, g, b] = hex(c);
    const f = (v) => Math.max(0, Math.min(255, Math.round(k >= 1 ? v + (255 - v) * (k - 1) : v * k)));
    return `#${[f(r), f(g), f(b)].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}
const FLOOR = {
    wood: { base: "#D9B88F", line: "#C29B6F" },
    tile: { base: "#E3E6E9", line: "#C9CFD5" },
    warm: { base: "#E9E2D7", line: "#D3C8B8" },
    stone: { base: "#D3D3D1", line: "#BDBDBA" },
    deck: { base: "#CDB28D", line: "#B39570" },
};
const FLOOR_OF = { living: "wood", master_bedroom: "wood", bedroom: "wood", dining: "wood", study: "wood", passage: "wood", kitchen: "warm", bathroom: "tile", toilet: "tile", utility: "tile", pooja: "warm", stairs: "stone", parking: "stone", balcony: "deck", sitout: "deck", store: "stone", dress: "wood" };
const WALL = { face: "#F4F2EE", side: "#E1DDD5", top: "#46494D", outer: "#EAE6DF", outerSide: "#D5D0C7" };

/* ── geometry helpers ─────────────────────────────────────────────────────────────── */

/** Rotate a plan rect a quarter turn k times (counter-clockwise), within a W×D footprint. */
function rotRect(b, k, W, D) {
    let { x0, x1, y0, y1 } = b, w = W, d = D;
    for (let i = 0; i < k; i++) {
        [x0, x1, y0, y1] = [y0, y1, w - x1, w - x0];
        [w, d] = [d, w];
    }
    return { ...b, x0, x1, y0, y1 };
}
const rotDims = (W, D, k) => (k % 2 ? [D, W] : [W, D]);

/** A piece's local frame (u along the wall, v into the room) → plan point (the 2D sheet's frames). */
function framePt(f, u, v) {
    switch (f.rot) {
        case 0: return [f.ox + u, f.oy - v];
        case 180: return [f.ox - u, f.oy + v];
        case -90: return [f.ox + v, f.oy + u];
        default: return [f.ox - v, f.oy - u];   // 90
    }
}
/** A box in a piece's frame → an axis-aligned plan box. */
function frameBox(f, u0, u1, v0, v1, z0, z1, color, extra = {}) {
    const [ax, ay] = framePt(f, u0, v0), [bx, by] = framePt(f, u1, v1);
    return { x0: Math.min(ax, bx), x1: Math.max(ax, bx), y0: Math.min(ay, by), y1: Math.max(ay, by), z0, z1, color, ...extra };
}

/* ── furniture in three dimensions ─────────────────────────────────────────────────── */
/** Each returns boxes (and a few cylinders) in plan, from the 2D placement's frame. */
function model(p) {
    const f = (p.frameBox || p.box).frame;
    const w = p.w, d = p.d;
    const B = (u0, u1, v0, v1, z0, z1, c, x) => frameBox(f, u0, u1, v0, v1, z0, z1, c, x);
    const out = [];
    switch (p.piece) {
        case "bed": {
            const side = p.opts.noSides ? 0 : 1.5;
            const bx = p.opts.noSides ? 0 : side + 0.1, bw = w - 2 * side - (p.opts.noSides ? 0 : 0.2);
            if (!p.opts.noSides) {
                out.push(B(0, side - 0.1, 0.05, 1.55, 0, 1.6, "#C49A6C"), B(w - side + 0.1, w, 0.05, 1.55, 0, 1.6, "#C49A6C"));
                out.push({ cyl: true, ...centerOf(B(0.35, side - 0.45, 0.4, 1.2, 1.6, 2.4, "#F2E2B8")), r: 0.32, z0: 1.6, z1: 2.25, color: "#F4E7C3" });
                out.push({ cyl: true, ...centerOf(B(w - side + 0.45, w - 0.35, 0.4, 1.2, 1.6, 2.4, "#F2E2B8")), r: 0.32, z0: 1.6, z1: 2.25, color: "#F4E7C3" });
            }
            out.push(B(bx, bx + bw, 0, 0.45, 0, 3.6, "#B28C66"));                                   // headboard
            out.push(B(bx, bx + bw, 0.45, d, 0, 1.15, "#EDEAE4"));                                     // base
            out.push(B(bx + 0.08, bx + bw - 0.08, 0.5, d - 0.05, 1.15, 1.75, "#FBFAF8"));            // mattress
            out.push(B(bx + 0.4, bx + bw / 2 - 0.2, 0.65, 1.8, 1.75, 2.2, "#FFFFFF"), B(bx + bw / 2 + 0.2, bx + bw - 0.4, 0.65, 1.8, 1.75, 2.2, "#FFFFFF"));
            out.push(B(bx + 0.05, bx + bw - 0.05, 2.3, d, 1.75, 1.95, p.opts.duvet || "#7F9DBF"));   // duvet
            break;
        }
        case "wardrobe": out.push(B(0, w, 0, d, 0, 7, "#DCC7A5")); break;
        case "sofa": {
            out.push(B(0, w, 0, d, 0, 1.3, "#D7D2C9"));
            out.push(B(0, w, 0, 0.8, 1.3, 2.7, "#CDC7BC"));
            out.push(B(0, 0.7, 0.8, d, 1.3, 2.1, "#CDC7BC"), B(w - 0.7, w, 0.8, d, 1.3, 2.1, "#CDC7BC"));
            out.push(B(0.8, w - 0.8, 0.85, d - 0.1, 1.3, 1.65, "#E3DFD8"));
            out.push(B(0.95, 2.1, 0.85, 1.25, 1.65, 2.5, "#9DB4C8"), B(w - 2.1, w - 0.95, 0.85, 1.25, 1.65, 2.5, "#E6C58E"));
            break;
        }
        case "armchair": out.push(B(0, w, 0, d, 0, 1.4, "#A9BED0"), B(0, w, 0, 0.6, 1.4, 2.6, "#94AABC")); break;
        case "coffee": out.push(B(0, w, 0, d, 1.25, 1.45, "#B98F63"), B(0.1, w - 0.1, 0.1, d - 0.1, 0, 1.25, "#A47A50", { legs: true })); break;
        case "tv": out.push(B(0, w, 0, d, 0, 1.6, "#C49A6C"), B(w * 0.15, w * 0.85, 0.15, 0.35, 1.6, 4.4, "#202326")); break;
        case "rug": out.push(B(0, w, 0, d, 0, 0.04, "#E6DFD2", { flat: true })); break;
        case "dining": {
            // the box carries the chairs; the table is the middle third
            const fb = p.frameBox ? p.frameBox.frame : f;
            const T = (u0, u1, v0, v1, z0, z1, c, x) => frameBox(fb, u0, u1, v0, v1, z0, z1, c, x);
            const seats = w >= 5.5 ? 3 : 2, cw = 1.4, gap = (w - seats * cw) / (seats + 1);
            for (let i = 0; i < seats; i++) {
                const x = gap + i * (cw + gap);
                out.push(T(x, x + cw, -1.25, -0.1, 0, 1.5, "#5F6B5B"), T(x, x + cw, -1.25, -1.0, 1.5, 3.2, "#56614F"));
                out.push(T(x, x + cw, d + 0.1, d + 1.25, 0, 1.5, "#5F6B5B"), T(x, x + cw, d + 1.0, d + 1.25, 1.5, 3.2, "#56614F"));
            }
            out.push(T(0, w, 0, d, 2.3, 2.5, "#C08F60"), T(0.25, w - 0.25, 0.25, d - 0.25, 0, 2.3, "#A27650", { legs: true }));
            break;
        }
        case "counter": {
            out.push(B(0, w, 0, d, 0, 2.7, "#2F4157"));                         // cabinets
            out.push(B(-0.05, w + 0.05, -0.05, d + 0.05, 2.7, 2.95, "#F1F0EC")); // top
            if (p.opts.hob) out.push(B(p.opts.hob, p.opts.hob + 1.9, 0.25, 1.75, 2.95, 3.0, "#1E2124", { flat: true }));
            if (p.opts.sink) out.push(B(p.opts.sink, p.opts.sink + 2, 0.3, 1.7, 2.95, 2.97, "#BFC8CF", { flat: true }));
            out.push(B(0, w, 0, 0.9, 4.6, 6.9, "#3A4D63"));                     // wall cabinets above
            break;
        }
        case "fridge": out.push(B(0, w, 0, d, 0, 6, "#D9DDE2")); break;
        case "wc": out.push(B(w * 0.15, w * 0.85, 0, 0.6, 0, 2.6, "#FAFAFA"), { cyl: true, ...centerOf(B(0, w, 0.6, d, 0, 1.4, "#FFF")), r: Math.min(w, d - 0.6) * 0.45, z0: 0, z1: 1.35, color: "#FDFDFD" }); break;
        case "basin": out.push(B(0, w, 0, d, 0, 2.7, "#E9E5DE"), B(0, w, 0, d, 2.7, 2.9, "#FBFBFA")); break;
        case "shower": out.push(B(0, w, 0, d, 0, 0.1, "#CBD8E2", { flat: true }), B(0, w, d - 0.08, d, 0, 6.5, "#A9CBE0", { glass: true })); break;
        case "pooja": out.push(B(0, w, 0, d, 0, 2.4, "#C9925A"), B(0.25, w - 0.25, 0, d * 0.55, 2.4, 4.6, "#B07C49"), B(0.45, w - 0.45, 0, d * 0.3, 4.6, 5.4, "#E2AE60")); break;
        case "car": {
            for (const [u, v] of [[0.25, d * 0.16], [w - 0.75, d * 0.16], [0.25, d * 0.72], [w - 0.75, d * 0.72]]) out.push(B(u, u + 0.5, v, v + 1.8, 0, 1.0, "#25282B"));
            out.push(B(0.2, w - 0.2, 0.2, d - 0.2, 0.9, 2.7, "#B9C0C7"));          // body
            out.push(B(0.6, w - 0.6, d * 0.3, d * 0.74, 2.7, 4.2, "#56616B"));     // glass all round
            out.push(B(0.75, w - 0.75, d * 0.36, d * 0.7, 4.2, 4.4, "#AEB6BE"));   // roof
            break;
        }
        case "scooter": out.push(B(w * 0.38, w * 0.62, 0, d, 0, 1.3, "#25282B"), B(w * 0.25, w * 0.75, d * 0.45, d * 0.95, 1, 2.5, "#9C4B36"), B(w * 0.22, w * 0.78, d * 0.22, d * 0.3, 0.8, 3.2, "#9C4B36")); break;
        case "chair": out.push(B(0, w, 0, d, 0, 1.5, "#B98D63"), B(0, w, 0, 0.45, 1.5, 3, "#A97D55")); break;
        case "washer": out.push(B(0, w, 0, d, 0, 2.8, "#F1F3F5")); break;
        case "desk": out.push(B(0, w, 0, d, 2.3, 2.5, "#C49A6C"), B(0.1, w - 0.1, 0.1, d - 0.1, 0, 2.3, "#A27650", { legs: true }), B(w / 2 - 0.75, w / 2 + 0.75, d + 0.15, d + 1.55, 0, 1.5, "#3E4A57")); break;
        case "shelves": out.push(B(0, w, 0, d, 0, 6, "#D2BC98")); break;
        case "plant": {
            const c = centerOf(B(0, w, 0, w, 0, 1, "#000"));
            out.push({ cyl: true, ...c, r: w * 0.28, z0: 0, z1: 1.3, color: "#BBA78C" });
            out.push({ blob: true, ...c, r: w * 0.5, z0: 1.3, z1: 3.6, color: "#6E9A55" });
            break;
        }
        default: break;
    }
    const legged = [];
    for (const b of out) {
        if (!b.legs) { legged.push(b); continue; }
        const t = 0.18;
        for (const [x0, y0] of [[b.x0, b.y0], [b.x1 - t, b.y0], [b.x0, b.y1 - t], [b.x1 - t, b.y1 - t]]) legged.push({ x0, x1: x0 + t, y0, y1: y0 + t, z0: b.z0, z1: b.z1, color: b.color });
    }
    return legged;
}
function centerOf(b) { return { cx: (b.x0 + b.x1) / 2, cy: (b.y0 + b.y1) / 2, x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1 }; }

/* ── the stair, as steps ──────────────────────────────────────────────────────────── */
function stairBoxes(w) {
    const fr = w.frame, out = [];
    const at = (u, v) => {
        const uu = fr.flipU ? fr.A - u : u, vv = fr.flipV ? fr.L - v : v;
        return fr.alongZ ? [fr.x0 + uu, fr.z0 + vv] : [fr.x0 + vv, fr.z0 + uu];
    };
    const box = (u0, u1, v0, v1, z1, c) => {
        const [ax, ay] = at(u0, v0), [bx, by] = at(u1, v1);
        return { x0: Math.min(ax, bx), x1: Math.max(ax, bx), y0: Math.min(ay, by), y1: Math.max(ay, by), z0: 0, z1, color: c };
    };
    const lane2 = w.w + w.gap, land = fr.L - w.Ld;
    for (let k = 0; k < w.n1 - 1; k++) out.push(box(0, w.w, w.arr0 + k * w.t, w.arr0 + (k + 1) * w.t, (k + 1) * w.r, "#D6D2CB"));
    const zl = (w.n1) * w.r;
    const CAP = H_CUT;
    out.push(box(0, fr.A, land, fr.L, Math.min(zl, CAP), "#CFCAC2"));
    for (let k = 0; k < w.n2 - 1; k++) {
        const z = zl + (k + 1) * w.r;
        if (z > CAP) break;
        out.push(box(lane2, fr.A, land - (k + 1) * w.t, land - k * w.t, z, "#D6D2CB"));
    }
    return out;
}


/* ── the picture ──────────────────────────────────────────────────────────────────── */

/** Walls as non-overlapping blocks: the union of every run (doors cut out), solid or window. */
function wallBlocks(g) {
    const W = g.width, D = g.depth;
    const onLine = (list, o, at) => list.filter((d) => d.o === o && Math.abs(d.at - at) < 0.2).map((d) => [d.a, d.b]);
    const cut = (spans, list) => {
        let out = spans;
        for (const [ca, cb] of list) {
            const nx = [];
            for (const [s0, s1] of out) {
                if (cb <= s0 || ca >= s1) { nx.push([s0, s1]); continue; }
                if (ca > s0) nx.push([s0, ca]);
                if (cb < s1) nx.push([cb, s1]);
            }
            out = nx;
        }
        return out;
    };
    const rects = [];
    for (const w of wallsOf(g)) {
        const th = w.ext ? EXT : INT, lim = w.o === "h" ? W : D, ext = w.ext ? 0 : th / 2;
        const spans = cut([[Math.max(0, w.a - ext), Math.min(lim, w.b + ext)]], onLine(g.doors || [], w.o, w.at));
        const wins = onLine(g.windows || [], w.o, w.at);
        for (const [a, b] of spans) {
            let pts = [a, b];
            for (const [wa, wb] of wins) { if (wa > a && wa < b) pts.push(wa); if (wb > a && wb < b) pts.push(wb); }
            pts = [...new Set(pts)].sort((p, q) => p - q);
            for (let i = 1; i < pts.length; i++) {
                const s0 = pts[i - 1], s1 = pts[i];
                if (s1 - s0 < 0.05) continue;
                const win = wins.some(([wa, wb]) => s0 >= wa - 0.01 && s1 <= wb + 0.01);
                if (w.o === "h") { const y0 = w.ext ? (w.at < EPS ? 0 : D - th) : w.at - th / 2; rects.push({ x0: s0, x1: s1, y0, y1: y0 + th, win }); }
                else { const x0 = w.ext ? (w.at < EPS ? 0 : W - th) : w.at - th / 2; rects.push({ x0, x1: x0 + th, y0: s0, y1: s1, win }); }
            }
        }
    }
    // rasterise on the breakpoints, solid over window, then merge runs into blocks
    const q = (v) => Math.round(v * 1000) / 1000;
    const xs = [...new Set(rects.flatMap((r) => [q(r.x0), q(r.x1)]))].sort((a, b) => a - b);
    const ys = [...new Set(rects.flatMap((r) => [q(r.y0), q(r.y1)]))].sort((a, b) => a - b);
    const xi = new Map(xs.map((v, i) => [v, i])), yi = new Map(ys.map((v, i) => [v, i]));
    const grid = ys.map(() => new Uint8Array(xs.length));
    for (const r of rects) {
        const v = r.win ? 1 : 2;
        for (let j = yi.get(q(r.y0)); j < yi.get(q(r.y1)); j++) for (let i = xi.get(q(r.x0)); i < xi.get(q(r.x1)); i++) if (grid[j][i] < v) grid[j][i] = v;
    }
    const runs = [];   // per band: [i0, i1, v]
    for (let j = 0; j < ys.length - 1; j++) {
        const row = [];
        let i = 0;
        while (i < xs.length - 1) {
            const v = grid[j][i];
            if (!v) { i++; continue; }
            let k = i;
            while (k + 1 < xs.length - 1 && grid[j][k + 1] === v) k++;
            row.push([i, k + 1, v]);
            i = k + 1;
        }
        runs.push(row);
    }
    // stack identical runs of consecutive bands
    const out = [], open = new Map();
    for (let j = 0; j <= runs.length; j++) {
        const row = runs[j] || [];
        const keys = new Set(row.map((r) => r.join(",")));
        for (const [k, b] of [...open]) if (!keys.has(k)) { out.push(b); open.delete(k); }
        for (const r of row) {
            const k = r.join(",");
            if (open.has(k)) open.get(k).y1 = ys[j + 1];
            else open.set(k, { x0: xs[r[0]], x1: xs[r[1]], y0: ys[j], y1: ys[j + 1], win: r[2] === 1 });
        }
    }
    return out;
}

/** Back-to-front order for axis-aligned boxes: separated along an axis → the far one first. */
function depthOrder(items, proj) {
    const n = items.length;
    const rect = items.map((s) => {
        let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
        for (const x of [s.x0, s.x1]) for (const y of [s.y0, s.y1]) for (const z of [s.z0, s.z1]) {
            const [a, b] = proj(x, y, z);
            if (a < x0) x0 = a; if (a > x1) x1 = a; if (b < y0) y0 = b; if (b > y1) y1 = b;
        }
        return { x0, x1, y0, y1 };
    });
    const key = (s) => (s.x0 + s.x1) / 2 - (s.y0 + s.y1) / 2 + (s.z0 + s.z1) * 0.01;
    const behind = (a, b) => {   // 1: a before b, -1: b before a, 0: unknown
        const e = 0.001;
        if (a.x1 <= b.x0 + e) return 1; if (b.x1 <= a.x0 + e) return -1;
        if (a.y0 >= b.y1 - e) return 1; if (b.y0 >= a.y1 - e) return -1;
        if (a.z1 <= b.z0 + e) return 1; if (b.z1 <= a.z0 + e) return -1;
        return 0;
    };
    const after = items.map(() => []), indeg = new Array(n).fill(0);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const A = rect[i], B = rect[j];
        if (A.x1 <= B.x0 || B.x1 <= A.x0 || A.y1 <= B.y0 || B.y1 <= A.y0) continue;
        const r = behind(items[i], items[j]);
        if (r > 0) { after[i].push(j); indeg[j]++; } else if (r < 0) { after[j].push(i); indeg[i]++; }
    }
    const keys = items.map(key);
    const done = new Uint8Array(n), out = [];
    // Kahn, taking the farthest ready box first; a cycle (boxes that meet) is broken by the same rule
    const ready = [];
    for (let i = 0; i < n; i++) if (!indeg[i]) ready.push(i);
    while (out.length < n) {
        let pick = -1;
        if (ready.length) {
            let bi = 0;
            for (let k = 1; k < ready.length; k++) if (keys[ready[k]] < keys[ready[bi]]) bi = k;
            pick = ready.splice(bi, 1)[0];
        } else {
            for (let i = 0; i < n; i++) if (!done[i] && (pick < 0 || keys[i] < keys[pick])) pick = i;
        }
        if (done[pick]) continue;
        done[pick] = 1;
        out.push(items[pick]);
        for (const j of after[pick]) if (!done[j] && --indeg[j] === 0) ready.push(j);
    }
    return out;
}

/** A piece of furniture moved clear of the outer walls (the sheet sets it 3" off the room edge). */
function clearOfWalls(boxes, W, D) {
    if (!boxes.length) return boxes;
    const bx0 = Math.min(...boxes.map((b) => b.x0)), bx1 = Math.max(...boxes.map((b) => b.x1));
    const by0 = Math.min(...boxes.map((b) => b.y0)), by1 = Math.max(...boxes.map((b) => b.y1));
    const m = EXT + 0.08;
    let dx = 0, dy = 0;
    if (bx0 < m) dx = m - bx0; else if (bx1 > W - m) dx = W - m - bx1;
    if (by0 < m) dy = m - by0; else if (by1 > D - m) dy = D - m - by1;
    if (!dx && !dy) return boxes;
    return boxes.map((b) => ({ ...b, x0: b.x0 + dx, x1: b.x1 + dx, y0: b.y0 + dy, y1: b.y1 + dy, ...(b.cx != null ? { cx: b.cx + dx, cy: b.cy + dy } : {}) }));
}

/**
 * @param g   geometry { width, depth, rooms, doors, windows, stair }
 * @param o   { view: 0–3, title, floorLabel, labels: true, furniture: true }
 */
function isoSvg(g, o = {}) {
    const k = ((Number(o.view) || 0) % 4 + 4) % 4;
    const W0 = g.width, D0 = g.depth;
    const [W, D] = rotDims(W0, D0, k);
    const R = (b) => rotRect(b, k, W0, D0);
    const turnC = (b) => { const t = R(b); return b.cx != null ? { ...t, cx: (t.x0 + t.x1) / 2, cy: (t.y0 + t.y1) / 2 } : t; };

    const floors = g.rooms.map((r) => R({ x0: r.x, x1: r.x + r.w, y0: r.y, y1: r.y + r.d, type: r.type, name: r.name }));
    const solids = [];

    // walls, cut at one height; a window is its sill below and glass up to the cut
    for (const b0 of wallBlocks(g)) {
        const b = R(b0);
        if (!b0.win) { solids.push({ ...b, z0: 0, z1: H_CUT, wall: true }); continue; }
        solids.push({ ...b, z0: 0, z1: SILL, wall: true });
        const alongX = b.x1 - b.x0 >= b.y1 - b.y0, t = 0.06;
        const mid = alongX ? (b.y0 + b.y1) / 2 : (b.x0 + b.x1) / 2;
        solids.push(alongX ? { x0: b.x0, x1: b.x1, y0: mid - t, y1: mid + t, z0: SILL, z1: H_CUT, glass: true } : { x0: mid - t, x1: mid + t, y0: b.y0, y1: b.y1, z0: SILL, z1: H_CUT, glass: true });
    }
    // doors stand open, hinged at one end, swung into their room
    for (const d of g.doors || []) {
        if (d.open || d.kind === "opening" || d.kind === "gap" || d.stair) continue;
        const into = d.into || (d.o === "h" ? (d.at < D0 / 2 ? 1 : -1) : (d.at < W0 / 2 ? 1 : -1));
        const len = Math.abs(d.b - d.a) - 0.15, t = 0.14;
        const leaf = d.o === "h"
            ? { x0: d.a + 0.05, x1: d.a + 0.05 + t, y0: Math.min(d.at, d.at + into * len), y1: Math.max(d.at, d.at + into * len) }
            : { x0: Math.min(d.at, d.at + into * len), x1: Math.max(d.at, d.at + into * len), y0: d.a + 0.05, y1: d.a + 0.05 + t };
        solids.push({ ...R(leaf), z0: 0, z1: H_CUT - 0.05, color: d.main ? "#8A5A35" : "#B88B5E", door: true });
    }
    // furniture, cut by the same plane
    if (o.furniture !== false) {
        for (const r of g.rooms) for (const p of furnish(r, g)) {
            const parts = clearOfWalls(model(p).map((m) => (m.cyl || m.blob ? { ...m, x0: m.cx - m.r, x1: m.cx + m.r, y0: m.cy - m.r, y1: m.cy + m.r } : m)), W0, D0);
            for (const m of parts) {
                if (m.z0 >= H_CUT - 0.1) continue;                 // hung above the cut (wall cabinets)
                const c = { ...m, cut: m.z1 > H_CUT };
                if (c.cut) c.z1 = H_CUT;
                solids.push(turnC(c));
            }
        }
    }
    if (g.stair && g.stair.walk) for (const s of stairBoxes(g.stair.walk)) solids.push(R({ ...s, step: true }));

    /* projection: the viewer at the front-right corner, 50° down */
    const P = (x, y, z) => { const v = D - y; return [x * KX - v * KV, (x * KV + v * KX) * FY - z * ZY]; };
    const corners = [];
    for (const [x, y] of [[0, 0], [W, 0], [0, D], [W, D]]) for (const z of [-1.4, H_CUT]) corners.push(P(x, y, z));
    const minX = Math.min(...corners.map((c) => c[0])), maxX = Math.max(...corners.map((c) => c[0]));
    const minY = Math.min(...corners.map((c) => c[1])), maxY = Math.max(...corners.map((c) => c[1]));
    const Wd = 1200, Hd = Math.round(Math.min(1150, Math.max(760, ((maxY - minY) / (maxX - minX)) * 1060 + 230)));
    const sc = Math.min((Wd - 120) / (maxX - minX), (Hd - 210) / (maxY - minY));
    const ox = (Wd - (maxX - minX) * sc) / 2 - minX * sc, oy = 120 + (Hd - 210 - (maxY - minY) * sc) / 2 - minY * sc;
    const S = (x, y, z) => { const [a, b] = P(x, y, z); return [ox + a * sc, oy + b * sc]; };
    const pts = (list) => list.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ");
    const poly = (list, fill, extra = "") => `<polygon points="${pts(list)}" fill="${fill}"${extra}/>`;
    const quad = (x0, y0, x1, y1, z) => [S(x0, y0, z), S(x1, y0, z), S(x1, y1, z), S(x0, y1, z)];

    const out = [];
    out.push(`<defs><radialGradient id="gshadow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2A2F36" stop-opacity="0.28"/><stop offset="0.6" stop-color="#2A2F36" stop-opacity="0.10"/><stop offset="1" stop-color="#2A2F36" stop-opacity="0"/></radialGradient><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F3F1"/><stop offset="1" stop-color="#E2E3E4"/></linearGradient></defs>`);
    out.push(`<rect width="${Wd}" height="${Hd}" fill="url(#bg)"/>`);
    const [gcx, gcy] = S(W / 2, D / 2, -1.4);
    out.push(`<ellipse cx="${r1(gcx + 14)}" cy="${r1(gcy + 26)}" rx="${r1((maxX - minX) * sc * 0.6)}" ry="${r1((maxY - minY) * sc * 0.34)}" fill="url(#gshadow)"/>`);

    // the plinth: a slab under the floor, its two near faces, a lighter lip
    out.push(poly([S(W, 0, 0), S(W, D, 0), S(W, D, -1.4), S(W, 0, -1.4)], "#A9A49B"));
    out.push(poly([S(0, 0, 0), S(W, 0, 0), S(W, 0, -1.4), S(0, 0, -1.4)], "#BFBAB1"));
    out.push(poly([S(0, 0, 0), S(W, 0, 0), S(W, 0, -0.18), S(0, 0, -0.18)], "#D6D1C8"));
    out.push(poly([S(W, 0, 0), S(W, D, 0), S(W, D, -0.18), S(W, 0, -0.18)], "#C6C1B8"));

    // floors, planks or tiles
    for (const f of floors) {
        const mat = FLOOR_OF[f.type] || "wood", m = FLOOR[mat];
        out.push(poly(quad(f.x0, f.y0, f.x1, f.y1, 0), m.base));
        const lines = [];
        if (mat === "wood" || mat === "deck") {
            const step = mat === "deck" ? 0.5 : 0.62;
            const alongX = f.x1 - f.x0 >= f.y1 - f.y0;
            let n = 0;
            if (alongX) for (let y = f.y0 + step; y < f.y1; y += step, n++) {
                lines.push([S(f.x0, y, 0), S(f.x1, y, 0)]);
                // board ends, staggered
                for (let x = f.x0 + ((n * 2.3) % 4) + 1; x < f.x1 - 0.5; x += 4) lines.push([S(x, y - step, 0), S(x, y, 0)]);
            }
            else for (let x = f.x0 + step; x < f.x1; x += step, n++) {
                lines.push([S(x, f.y0, 0), S(x, f.y1, 0)]);
                for (let y = f.y0 + ((n * 2.3) % 4) + 1; y < f.y1 - 0.5; y += 4) lines.push([S(x - step, y, 0), S(x, y, 0)]);
            }
        } else {
            const step = mat === "stone" ? 2 : mat === "tile" ? 1 : 2;
            for (let y = f.y0 + step; y < f.y1; y += step) lines.push([S(f.x0, y, 0), S(f.x1, y, 0)]);
            for (let x = f.x0 + step; x < f.x1; x += step) lines.push([S(x, f.y0, 0), S(x, f.y1, 0)]);
        }
        if (lines.length) out.push(`<path d="${lines.map(([a, b]) => `M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}`).join("")}" stroke="${m.line}" stroke-width="0.6" stroke-opacity="0.55" fill="none"/>`);
    }

    // soft shade on the floor: along the foot of every wall, then under the furniture
    const shadeG = [];
    for (const s of solids) {
        if (!s.wall) continue;
        for (const [wd, op] of [[0.9, 0.05], [0.45, 0.06]]) {
            shadeG.push(poly(quad(Math.max(0, s.x0 - wd), Math.max(0, s.y0 - wd), Math.min(W, s.x1 + wd), Math.min(D, s.y1 + wd), 0.01), "#3A2E22", ` fill-opacity="${op}"`));
        }
    }
    for (const s of solids) {
        if (s.wall || s.glass || s.flat || s.step || s.door || s.z0 > 0.6 || s.z1 - s.z0 < 0.7) continue;
        const off = Math.min(0.7, (s.z1 - s.z0) * 0.18);
        shadeG.push(poly(quad(s.x0 - 0.12, s.y0 - off, s.x1 + off, s.y1 + 0.12, 0.01), "#3A2E22", ` fill-opacity="0.13"`));
    }
    out.push(`<g id="shade">${shadeG.join("")}</g>`);

    // the solids, back to front (rugs and floor inlays first, under everything)
    const flats = solids.filter((s) => s.flat && s.z1 <= 0.1);
    const rest = solids.filter((s) => !(s.flat && s.z1 <= 0.1) && s.x1 - s.x0 > 0.001 && s.y1 - s.y0 > 0.001);
    for (const s of flats) out.push(poly(quad(s.x0, s.y0, s.x1, s.y1, s.z1), s.color || "#E6DFD2"));
    for (const s of depthOrder(rest, P)) {
        if (s.cyl || s.blob) { out.push(cylinder(s, S)); continue; }
        if (s.glass) {
            const front = s.x1 - s.x0 >= s.y1 - s.y0;
            const pane = front ? [S(s.x0, s.y0, s.z0), S(s.x1, s.y0, s.z0), S(s.x1, s.y0, s.z1), S(s.x0, s.y0, s.z1)] : [S(s.x1, s.y0, s.z0), S(s.x1, s.y1, s.z0), S(s.x1, s.y1, s.z1), S(s.x1, s.y0, s.z1)];
            out.push(poly(pane, s.color || "#9CC3DA", ` fill-opacity="${s.color ? 0.5 : 0.38}"`));
            // the frame: sill line, mullions, and the cut edge on top
            const L = front ? s.x1 - s.x0 : s.y1 - s.y0;
            const at = (u, z) => (front ? S(s.x0 + u, s.y0, z) : S(s.x1, s.y0 + u, z));
            const segs = [[at(0, s.z0), at(L, s.z0)], [at(0, s.z1), at(L, s.z1)], [at(0, s.z0), at(0, s.z1)], [at(L, s.z0), at(L, s.z1)]];
            for (let u = L / Math.max(1, Math.round(L / 2.2)); u < L - 0.3; u += L / Math.max(1, Math.round(L / 2.2))) segs.push([at(u, s.z0), at(u, s.z1)]);
            out.push(`<path d="${segs.map(([a, b]) => `M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}`).join("")}" stroke="#4A5058" stroke-width="1.3" fill="none"/>`);
            out.push(poly([at(0.25, s.z0 + 0.15), at(0.7, s.z0 + 0.15), at(0.25, s.z1 - 0.15)], "#FFFFFF", ` fill-opacity="0.45"`));
            if (!s.color) out.push(poly(quad(s.x0, s.y0, s.x1, s.y1, s.z1), "#5B6169"));
            continue;
        }
        let topC, frontC, sideC, edge;
        if (s.wall) { frontC = "#F7F6F3"; sideC = "#E2DED7"; topC = "#3F4347"; edge = "#C9C4BB"; }
        else {
            const c = s.color || "#CCCCCC";
            topC = s.cut ? shade(c, 0.97) : shade(c, 1.07); frontC = shade(c, 0.93); sideC = shade(c, 0.78); edge = shade(c, 0.66);
        }
        const st = (c) => ` stroke="${c}" stroke-width="0.5" stroke-linejoin="round"`;
        if (s.z1 - s.z0 > 0.02) {
            out.push(poly([S(s.x0, s.y0, s.z0), S(s.x1, s.y0, s.z0), S(s.x1, s.y0, s.z1), S(s.x0, s.y0, s.z1)], frontC, st(frontC)));
            out.push(poly([S(s.x1, s.y0, s.z0), S(s.x1, s.y1, s.z0), S(s.x1, s.y1, s.z1), S(s.x1, s.y0, s.z1)], sideC, st(sideC)));
        }
        out.push(poly(quad(s.x0, s.y0, s.x1, s.y1, s.z1), topC, st(topC)));
        // a crisp edge where the faces meet, on furniture and the near corner of walls
        if (!s.wall && s.z1 - s.z0 > 0.3) {
            const a = S(s.x1, s.y0, s.z0), b = S(s.x1, s.y0, s.z1);
            out.push(`<line x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}" stroke="${edge}" stroke-width="0.6" stroke-opacity="0.6"/>`);
        }
    }

    // room names on the floor, small, where nothing tall stands
    if (o.labels !== false) {
        for (const f of floors) {
            if (f.type === "stairs") continue;
            const [x, y] = S((f.x0 + f.x1) / 2, (f.y0 + f.y1) / 2, 0.05);
            const name = String(f.name || "");
            const fs = 10.5, wpx = name.length * fs * 0.57 + 14;
            out.push(`<rect x="${r1(x - wpx / 2)}" y="${r1(y - 8.5)}" width="${r1(wpx)}" height="17" rx="8.5" fill="#FFFFFF" fill-opacity="0.82"/>`);
            out.push(`<text x="${r1(x)}" y="${r1(y + 3.8)}" font-family="Arial, Helvetica, sans-serif" font-size="${fs}" font-weight="700" fill="#2B2E31" text-anchor="middle">${esc(name)}</text>`);
        }
    }
    // a north arrow, read from the plot's facing and the view
    if (g.facing) {
        const fd = require("./vastu").facingDegrees(g.facing);
        // north in plan coordinates (x across, y back from the road), turned with the view
        const bearingRight = fd + 270, bearingBack = fd + 180;
        const nx = Math.cos((bearingRight * Math.PI) / 180);   // north·right
        const ny = Math.cos((bearingBack * Math.PI) / 180);                                                          // north·back
        let vx = nx, vy = ny;
        for (let i = 0; i < k; i++) [vx, vy] = [vy, -vx];
        const [ax, ay] = P(vx, vy + D, 0), [bx, by] = P(0, D, 0);
        const len = Math.hypot(ax - bx, ay - by) || 1, ux = (ax - bx) / len, uy = (ay - by) / len;
        const cx = Wd - 70, cy = 70, Lp = 26;
        out.push(`<circle cx="${cx}" cy="${cy}" r="30" fill="#FFFFFF" fill-opacity="0.85" stroke="#B9B6AF" stroke-width="1"/>`);
        // a compass needle: red to the north, grey to the south
        out.push(poly([[cx + ux * Lp * 0.85, cy + uy * Lp * 0.85], [cx - uy * 6, cy + ux * 6], [cx + uy * 6, cy - ux * 6]], "#C4502F"));
        out.push(poly([[cx - ux * Lp * 0.85, cy - uy * Lp * 0.85], [cx - uy * 6, cy + ux * 6], [cx + uy * 6, cy - ux * 6]], "#9AA0A6"));
        out.push(`<text x="${r1(cx + ux * (Lp + 12))}" y="${r1(cy + uy * (Lp + 12) + 4)}" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" fill="#2B2E31" text-anchor="middle">N</text>`);
    }

    const caption = [o.title, o.floorLabel, "3D cutaway"].filter(Boolean).join(" · ");
    out.push(`<text x="40" y="54" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="#24282C">${esc(caption)}</text>`);
    out.push(`<text x="40" y="78" font-family="Arial, Helvetica, sans-serif" font-size="12.5" fill="#5B6168">${esc(`${VIEW_NAMES[k]} · cut at 4'6" to show the rooms · furniture indicative · drawn from the plan`)}</text>`);

    return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${Wd}" height="${Hd}" viewBox="0 0 ${Wd} ${Hd}">\n${out.join("\n")}\n</svg>`, width: Wd, height: Hd, view: k };
}
const VIEW_NAMES = ["From the road, right corner", "From the right side", "From the back", "From the left side"];

/** A cylinder (pot, lamp, WC bowl) or a leafy blob, sampled as polygons. */
function cylinder(s, S) {
    const n = 20, ring = (z, rr = s.r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return S(s.cx + Math.cos(a) * rr, s.cy + Math.sin(a) * rr, z); });
    const P2 = (list) => list.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ");
    if (s.blob) {
        let o = "";
        for (let i = 0; i < 4; i++) {
            const z = s.z0 + ((s.z1 - s.z0) * (i + 1)) / 4.2, rr = s.r * (1 - i * 0.17);
            o += `<polygon points="${P2(ring(z, rr))}" fill="${shade(s.color, 0.78 + i * 0.12)}"/>`;
        }
        return o;
    }
    // the near half of the ring (towards the viewer: +x, −y), from bottom to top
    const half = (z) => Array.from({ length: n / 2 + 1 }, (_, i) => { const a = -0.5 * Math.PI - AZ + (i / (n / 2)) * Math.PI; return S(s.cx + Math.cos(a) * s.r, s.cy + Math.sin(a) * s.r, z); });
    const side = [...half(s.z0), ...half(s.z1).reverse()];
    return `<polygon points="${P2(side)}" fill="${shade(s.color, 0.84)}"/><polygon points="${P2(ring(s.z1))}" fill="${shade(s.color, 1.04)}"/>`;
}

module.exports = { isoSvg, model, rotRect, wallBlocks, depthOrder };
