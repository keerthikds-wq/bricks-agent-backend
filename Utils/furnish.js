/**
 * What stands in each room, and where.
 *
 * Every room type has one layout, written as an interior designer would sketch
 * it: a back wall, and the pieces set out from it. The layout is then tried
 * against each of the room's four walls, plain and mirrored, and the best fit
 * wins: nothing in a doorway, no wardrobe across a window, and a clear way to
 * walk from every door to every other door. Pieces that would block are left
 * out, the least important first.
 *
 * A piece: { k, x, z, w, d, h, r }: kind, centre on the plan (feet), its own
 * width / depth / height, and the way it faces (degrees, 0 = toward the road).
 * The viewer models it (viewer3d/src/furniture.js); `boxes` is the same piece as
 * simple solids, for the walk grid, the light and the plan.
 *
 * Sizes are ordinary Indian ones: a 6' × 6'6" queen bed, a 2' deep wardrobe,
 * a 2' counter at 2'10", a 7' three-seater.
 */
const { vehicles, isTwoWheeler, isStiltBay } = require("./parkingBays");
const r2 = (v) => Math.round(v * 100) / 100;

/* ───────────── each piece as solids: [u0, v0, u1, v1, y0, y1, colour] from its centre ───────────── */
const WOOD = "#9A6B45", FABRIC = "#C9BFAF", LINEN = "#F3EFE7", STONE = "#C9C3B8", GREEN = "#5E8C5A";
const whole = (c) => (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 0, p.h, c]];
const SOLIDS = {
    bed: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 0, 1.75, LINEN], [-p.w / 2, -p.d / 2, p.w / 2, -p.d / 2 + 0.35, 1.75, 3.6, WOOD]],
    sofa: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 0, 1.4, FABRIC], [-p.w / 2, -p.d / 2, p.w / 2, -p.d / 2 + 0.8, 1.4, 2.6, FABRIC]],
    chaise: whole(FABRIC),
    rug: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 0, 0.04, "#C9A27A"]],
    armchair: (p) => [[-p.w / 2 + 0.15, -p.d / 2 + 0.3, p.w / 2 - 0.15, p.d / 2 - 0.2, 0.7, 1.4, "#8A4A2C"], [-p.w / 2 + 0.2, -p.d / 2, p.w / 2 - 0.2, -p.d / 2 + 0.5, 1.4, 2.6, "#8A4A2C"]],
    chair: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 1.2, 1.5, "#B38A63"], [-p.w / 2, -p.d / 2, p.w / 2, -p.d / 2 + 0.2, 1.5, 3, "#B38A63"]],
    table: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, p.h - 0.15, p.h, WOOD], [-p.w / 2 + 0.7, -0.4, p.w / 2 - 0.7, 0.4, 0, p.h - 0.15, WOOD]],
    desk: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, p.h - 0.15, p.h, WOOD]],
    counter: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 0, p.h - 0.12, STONE], [-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, p.h - 0.12, p.h, "#2F3540"]],
    uppers: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 4.9, 7.1, "#E9E3D8"]],
    plant: (p) => [[-0.55, -0.55, 0.55, 0.55, 0, 1.4, "#B98B68"], [-0.9, -0.9, 0.9, 0.9, 2, p.h, GREEN]],
    planter: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 0, 1.2, "#B98B68"], [-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 1.2, 2.4, GREEN]],
    floorlamp: () => [[-0.25, -0.25, 0.25, 0.25, 0, 0.1, "#4C4A46"]],
    basin: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 1.6, p.h, WOOD]],
    wc: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 0, 1.4, "#FAFAF7"]],
    shower: () => [],
    swing: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 1.2, 1.6, WOOD]],
    scooter: (p) => [[-p.w * 0.3, -p.d / 2, p.w * 0.3, p.d / 2, 0.5, 2.5, "#8f2f1d"], [-p.w / 2, p.d * 0.2, p.w / 2, p.d * 0.3, 2.5, 3.4, "#17181a"]],
    car: (p) => [[-p.w / 2, -p.d / 2, p.w / 2, p.d / 2, 0.7, 2.9, "#B4532A"], [-p.w / 2 + 0.35, -p.d * 0.24, p.w / 2 - 0.35, p.d * 0.18, 2.9, 4.6, "#38424F"]],
};
const COLOUR = { wardrobe: WOOD, nightstand: WOOD, tvunit: "#4C525C", coffee: WOOD, side: WOOD, fridge: "#B9BDC1", mandir: "#C8922E", shelf: WOOD, washer: "#F4F4F0", console: WOOD, dresser: WOOD };
const solidsOf = (p) => (SOLIDS[p.k] || whole(COLOUR[p.k] || WOOD))(p);

/* ───────────────────────────── the layouts ─────────────────────────────
 * w along the back wall, d out from it. add(kind, u, v, w, d, h, turn, keep):
 * centre at u along the wall and v out from it; turn 0 faces away from the back
 * wall, 180 toward it, 90 / 270 along it. keep: 3 = the room is not the room
 * without it, 2 = expected, 1 = a finishing touch (first to go).
 */
const IN = 0.42;                                   // the wall's inside face from the plan line
const LAYOUTS = {
    living(w, d, add, { slide }) {
        if (w < 6 || d < 6.5) return;
        const sw = Math.min(slide ? 6 : 7.4, w - 2 * IN - 0.6), c = w / 2 + slide * Math.max(0, (w - sw) / 2 - IN - 0.4);
        const sofaV = IN + 1.5 + 0.1;
        add("sofa", c, sofaV, sw, 3, 2.7, 0, 3);
        const deep = d > 9;
        if (deep) add("rug", c, Math.min(5.4, d / 2 + 0.4), Math.min(8.5, w - 2.4), 5.4, 0.05, 0, 2);
        if (d > 8) add("coffee", c, 5.3, Math.min(3.8, sw * 0.55), 2, 1.25, 0, 2);
        if (d > 9.4) add("tvunit", c, d - IN - 0.72, Math.min(6, w - 3), 1.35, 1.6, 180, 2);
        if (w > 11.5 && d > 9.5) add("armchair", w - IN - 1.6, 5.6, 2.5, 2.6, 2.7, 270, 1);
        if (w > 14.5 && d > 11) add("armchair", IN + 1.6, 5.6, 2.5, 2.6, 2.7, 90, 1);
        if ((w - sw) / 2 > 1.9) { add("plant", IN + 1, IN + 1, 1.7, 1.7, 4.6, 0, 1); add("side", w - IN - 0.9, IN + 1.1, 1.4, 1.4, 1.7, 0, 1); }
    },
    bedroom(w, d, add, { master, slide }) {
        const bw = Math.min(master ? 6 : 5, w - 2 * IN - 1), bl = Math.min(6.6, d - 2.4);
        if (bw < 3 || bl < 4.5) return;
        const side = (w - bw) / 2;
        // a narrow room pushes the bed off centre so one side stays a proper way through
        const gap = w - 2 * IN - bw, c = slide ? w / 2 + slide * Math.max(0, gap / 2 - (gap > 3.6 ? 1.6 : 0.1)) : w / 2;
        add("bed", c, IN + bl / 2 + 0.05, bw, bl, 3.6, 0, 3);
        const left = c - bw / 2 - IN, right = w - IN - (c + bw / 2);
        if (left >= 1.55) add("nightstand", c - bw / 2 - 0.82, IN + 0.75, 1.4, 1.3, 1.7, 0, 2);
        if (right >= 1.55) add("nightstand", c + bw / 2 + 0.82, IN + 0.75, 1.4, 1.3, 1.7, 0, 2);
        if (side > 1.4) add("rug", c, IN + bl * 0.72, Math.min(w - 1.6, bw + 2.6), 5, 0.05, 0, 1);
        if (d - bl > 5.2) add("wardrobe", w / 2, d - IN - 1, Math.min(6.5, w - 3.4), 2, 7, 180, 2);
        else if (right > 4.2) add("wardrobe", w - IN - 1, Math.min(d - 3.2, IN + bl * 0.72), Math.min(6, d - 3.4), 2, 7, 270, 2);
        else if (left > 4.2) add("wardrobe", IN + 1, Math.min(d - 3.2, IN + bl * 0.72), Math.min(6, d - 3.4), 2, 7, 90, 2);
        else if (d - bl > 3.9) add("tvunit", c, d - IN - 0.6, Math.min(4.5, w - 3.5), 1.1, 1.6, 180, 1);
    },
    dining(w, d, add, { slide }) {
        if (w < 6 || d < 5.5) return;
        if (slide > 0) {
            // a small room: the table against the wall, a chair at each end and two in front
            const tw = Math.min(4, w - 3.6), v = IN + 1.3;
            add("table", w / 2, v, tw, 2.4, 2.5, 0, 3);
            for (const q of [-1, 1]) { add("chair", w / 2 + q * tw * 0.25, v + 1.55, 1.45, 1.5, 3, 180, 2); add("chair", w / 2 + q * (tw / 2 + 0.45), v, 1.45, 1.5, 3, q < 0 ? 90 : 270, 2); }
            return;
        }
        const six = w >= 9.4 && !slide, c = w / 2, v = d / 2;
        const tw = six ? 5.6 : 3.8, td = d > 7.4 ? 3 : 2.6;
        add("rug", c, v, Math.min(w - 1.4, tw + 2.6), Math.min(d - 1.4, td + 3.4), 0.05, 0, 1);
        add("table", c, v, tw, td, 2.5, 0, 3);
        const seats = six ? [-1.75, 0, 1.75] : [-0.92, 0.92];
        for (const q of seats) { add("chair", c + q, v - td / 2 - 0.42, 1.45, 1.5, 3, 0, 2); add("chair", c + q, v + td / 2 + 0.42, 1.45, 1.5, 3, 180, 2); }
        if (w > 11) add("plant", IN + 1, IN + 1, 1.6, 1.6, 4.4, 0, 1);
    },
    kitchen(w, d, add) {
        if (w < 5 || d < 5) return;
        const lo = IN, hi = w - IN, dp = 2;
        const fridge = w > 8.4;
        const run = hi - lo - (fridge ? 2.5 : 0);
        add("counter", lo + run / 2, IN + dp / 2, run, dp, 2.85, 0, 3);
        add("uppers", lo + run / 2, IN + 0.58, run, 1.15, 7.1, 0, 2);
        if (fridge) add("fridge", hi - 1.2, IN + 1.15, 2.3, 2.3, 5.8, 0, 2);
        if (d > 7.4 && w > 6.4) { const L = d - IN - dp - 1.6; add("counter", lo + dp / 2, IN + dp + L / 2, L, dp, 2.85, 90, 2); }
    },
    bathroom(w, d, add) {
        if (w < 3.4 || d < 3.4) return;
        add("wc", w - IN - 0.95, IN + 1.2, 1.25, 2.2, 2.6, 0, 3);
        if (w > 5) add("basin", IN + 1.05, IN + 0.8, 2, 1.5, 2.75, 0, 2);
        else if (d > 5) add("basin", IN + 0.8, IN + 3.4, 1.8, 1.45, 2.75, 90, 2);
        if (w * d > 34 && d > 6.4) add("shower", w / 2, d - IN - 1.4, Math.min(3, w - 2.6), 2.6, 7, 180, 1);
    },
    pooja(w, d, add) { if (w > 2.6 && d > 2.4) add("mandir", w / 2, IN + 0.85, Math.min(2.6, w - 1), 1.5, 4.6, 0, 3); },
    study(w, d, add) {
        if (w < 5 || d < 5) return;
        add("desk", w / 2, IN + 1.1, Math.min(4.6, w - 1.4), 2.1, 2.5, 0, 3);
        add("chair", w / 2, IN + 2.7, 1.5, 1.6, 3, 180, 2);
        if (d > 7) add("shelf", w / 2, d - IN - 0.55, Math.min(5, w - 3), 1, 6.6, 180, 1);
    },
    utility(w, d, add) {
        if (w < 3 || d < 3) return;
        add("washer", IN + 1.1, IN + 1.1, 2, 2, 2.85, 0, 3);
        if (w > 6) add("counter", w - IN - 1.6, IN + 0.95, 3, 1.8, 2.85, 0, 1);
    },
    store(w, d, add) { if (w > 4 && d > 3.4) add("shelf", w / 2, IN + 0.6, Math.min(6, w - 1), 1.15, 6.6, 0, 2); },
    dress(w, d, add) {
        if (w < 3.6 || d < 3.6) return;
        add("wardrobe", w / 2, IN + 0.95, w - 2 * IN - 0.1, 1.9, 7.2, 0, 3);
    },
    passage(w, d, add) {
        if (w > 6.4 && d > 5.4) { add("console", w / 2, IN + 0.6, Math.min(3.6, w - 3), 1.1, 2.6, 0, 1); add("plant", IN + 0.9, IN + 0.9, 1.5, 1.5, 4.2, 0, 1); }
    },
    balcony(w, d, add) {
        const lo = w > 7 && d > 4.4;
        if (lo) { add("armchair", w / 2 - 1.7, d / 2 - 0.2, 2.3, 2.4, 2.7, 0, 1); add("side", w / 2, d / 2 - 0.4, 1.3, 1.3, 1.6, 0, 1); }
        if (w > 3.6 && d > 3) add("plant", w - IN - 0.85, IN + 0.85, 1.5, 1.5, 3.8, 0, 1);
        if (w > 7) add("plant", IN + 0.85, IN + 0.85, 1.5, 1.5, 3, 0, 1);
    },
    sitout(w, d, add) {
        // a wooden jhoola where there is room to swing
        if (w > 8 && d > 5.4) { add("swing", w / 2 - 1, d / 2, 4.6, 1.9, 7.6, 0, 1); add("plant", w - IN - 0.9, IN + 0.9, 1.6, 1.6, 4.4, 0, 1); } else LAYOUTS.balcony(w, d, add);
    },
    parking(w, d, add) {
        const cl = Math.min(13.2, Math.max(w, d) - 1.6), cw = 5.7;
        if (Math.min(w, d) < cw + 1 || cl < 10.5) return;
        if (d >= w) add("car", w / 2, d / 2, cw, cl, 4.9, 0, 3); else add("car", w / 2, d / 2, cw, cl, 4.9, 90, 3);
    },
};
LAYOUTS.master_bedroom = (w, d, add, o) => LAYOUTS.bedroom(w, d, add, { ...o, master: true });
LAYOUTS.toilet = LAYOUTS.bathroom;

/* ───────────────────────────── trying it against each wall ───────────────────────────── */
// o: which wall is the back one — 0 far from the road (faces the road), 1 the right wall, 2 the road side, 3 the left
const TURN = [0, 270, 180, 90];
function place(r, o, mirror, p) {
    const lw = o % 2 ? r.d : r.w;
    const u = mirror ? lw - p.u : p.u, v = p.v;
    const [x, z] = o === 0 ? [r.x + u, r.y + r.d - v] : o === 1 ? [r.x + r.w - v, r.y + r.d - u] : o === 2 ? [r.x + r.w - u, r.y + v] : [r.x + v, r.y + u];
    const turn = mirror ? (360 - p.turn) % 360 : p.turn;
    return { k: p.k, x: r2(x), z: r2(z), w: r2(p.w), d: r2(p.d), h: r2(p.h), r: (TURN[o] + turn) % 360, keep: p.keep, ...(mirror ? { m: 1 } : {}) };
}
/** The floor a piece covers, on the plan. */
function footprint(p) {
    const across = p.r % 180 === 0, hw = (across ? p.w : p.d) / 2, hd = (across ? p.d : p.w) / 2;
    return { x0: p.x - hw, x1: p.x + hw, z0: p.z - hd, z1: p.z + hd };
}
const hits = (a, b, m = 0) => a.x1 > b.x0 + m && a.x0 < b.x1 - m && a.z1 > b.z0 + m && a.z0 < b.z1 - m;
const flatPiece = (p) => p.k === "rug" || p.k === "uppers" || p.k === "shower";

/** Can you walk from every door of the room to every other, past this furniture? */
function clearWay(r, pieces, doors) {
    if (doors.length === 0) return true;
    const c = 0.5, nx = Math.max(1, Math.round(r.w / c)), nz = Math.max(1, Math.round(r.d / c)), body = 0.62;   // a shoulder, and the 6" grid the walker really uses
    const g = new Uint8Array(nx * nz);
    for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) if ((i + 0.5) * c < 0.8 || (k + 0.5) * c < 0.8 || (i + 0.5) * c > r.w - 0.8 || (k + 0.5) * c > r.d - 0.8) g[k * nx + i] = 1;
    // the doorway itself is open floor
    const at = doors.map((q) => {
        const mid = (q.a + q.b) / 2, [x, z] = q.o === "h" ? [mid, q.at] : [q.at, mid];
        const i = Math.max(1, Math.min(nx - 2, Math.floor((x - r.x) / c))), k = Math.max(1, Math.min(nz - 2, Math.floor((z - r.y) / c)));
        return [i, k];
    });
    for (const p of pieces) {
        if (flatPiece(p)) continue;
        const f = footprint(p);
        for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) {
            const x = r.x + (i + 0.5) * c, z = r.y + (k + 0.5) * c;
            if (x > f.x0 - body && x < f.x1 + body && z > f.z0 - body && z < f.z1 + body) g[k * nx + i] = 2;
        }
    }
    for (const [i, k] of at) if (g[k * nx + i] === 1) g[k * nx + i] = 0;
    const seen = new Uint8Array(nx * nz), q = [];
    const push = (i, k) => { const n = k * nx + i; if (i >= 0 && k >= 0 && i < nx && k < nz && !g[n] && !seen[n]) { seen[n] = 1; q.push([i, k]); } };
    // start at the first door's nearest open cell
    const near = ([i0, k0]) => { let b = null, bd = 3.2; for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) if (!g[k * nx + i]) { const dd = Math.hypot(i - i0, k - k0); if (dd < bd) { bd = dd; b = [i, k]; } } return b; };
    const spots = at.map(near);
    if (spots.some((s) => !s)) return false;
    push(...spots[0]);
    while (q.length) { const [i, k] = q.shift(); push(i + 1, k); push(i - 1, k); push(i, k + 1); push(i, k - 1); }
    let open = 0, reach = 0;
    for (let n = 0; n < g.length; n++) { if (!g[n]) open++; if (seen[n]) reach++; }
    // every door reached, and the room's open floor is mostly one piece
    return spots.every(([i, k]) => seen[k * nx + i]) && reach > open * 0.6;
}

const SLIDES = new Set(["living", "bedroom", "master_bedroom", "dining"]);
const TALL = new Set(["wardrobe", "shelf", "fridge", "mandir"]);
/**
 * One room, furnished. `zones` are the clear strips at doorways, `openings` the
 * floor's doors and windows ({kind, o, at, a, b}).
 */
function furnishRoom(r, zones, openings = []) {
    if (isStiltBay(r) || isTwoWheeler(r)) return vehicles(r).map((v) => ({ k: v.k, x: v.x, z: v.y, w: v.w, d: v.d, h: v.k === "car" ? 4.9 : 3.9, r: v.across ? 90 : 180, keep: 3 }));
    const layout = LAYOUTS[r.type];
    if (!layout) return [];
    const mine = zones.filter((q) => q.x1 > r.x && q.x0 < r.x + r.w && q.z1 > r.y && q.z0 < r.y + r.d);
    const onWall = (q) => (q.o === "h" ? (Math.abs(q.at - r.y) < 0.3 || Math.abs(q.at - r.y - r.d) < 0.3) && q.b > r.x + 0.3 && q.a < r.x + r.w - 0.3
        : (Math.abs(q.at - r.x) < 0.3 || Math.abs(q.at - r.x - r.w) < 0.3) && q.b > r.y + 0.3 && q.a < r.y + r.d - 0.3);
    const doors = openings.filter((q) => q.kind !== "window" && onWall(q)), windows = openings.filter((q) => q.kind === "window" && onWall(q));
    // the strip of floor right under a window
    const sills = windows.map((q) => (q.o === "h" ? { x0: q.a, x1: q.b, z0: q.at - 1.2, z1: q.at + 1.2 } : { x0: q.at - 1.2, x1: q.at + 1.2, z0: q.a, z1: q.b }));
    let best = null;
    for (const slide of [0, -1, 1]) for (let o = 0; o < 4; o++) for (const mirror of [false, true]) {
        if (best && best.cost < 0.25) break;                       // nothing left out and nothing awkward
        if (slide && (mirror || !SLIDES.has(r.type))) continue;
        const lw = o % 2 ? r.d : r.w, ld = o % 2 ? r.w : r.d;
        const list = [];
        layout(lw, ld, (k, u, v, w, d, h, turn = 0, keep = 2) => { if (w > 0.4 && d > 0.4) list.push(place(r, o, mirror, { k, u, v, w, d, h, turn, keep })); }, { slide });
        let cost = (o === 0 ? 0 : o === 2 ? 0.1 : 0.2) + (slide ? 0.5 : 0);             // as drawn on the plan, all else equal
        const kept = [];
        for (const p of list) {
            const f = footprint(p);
            if ((!flatPiece(p) || p.k === "shower") && mine.some((q) => hits(f, q, 0.05))) { cost += p.keep * p.keep; continue; }
            if (TALL.has(p.k) && sills.some((q) => hits(f, q, 0.2))) { cost += 4; if (p.keep < 3) continue; }
            if ((p.k === "tvunit" || p.k === "uppers") && sills.some((q) => hits(f, q, 0.2))) cost += p.k === "uppers" ? 1.2 : 0.9;
            if ((p.k === "bed" || p.k === "sofa") && sills.some((q) => hits(f, q, 0.2))) cost += 0.4;
            kept.push(p);
        }
        // what hangs over or belongs beside a piece goes with it
        const has = (k) => kept.some((p) => p.k === k);
        let set = kept.filter((p) => !((p.k === "nightstand" && !has("bed")) || (p.k === "chair" && !has("table") && !has("desk")) || (p.k === "uppers" && !has("counter")) || (p.k === "coffee" && !has("sofa"))));
        const anchored = () => set.some((p) => ["bed", "sofa", "table"].includes(p.k));
        // rather an empty corner than a blocked way
        const order = [...set].filter((p) => !flatPiece(p)).sort((a, b) => a.keep - b.keep || b.w * b.d - a.w * a.d);
        while (order.length && !clearWay(r, set, doors)) { const out = order.shift(); cost += out.keep * out.keep; set = set.filter((p) => p !== out); }
        if (!anchored()) set = set.filter((p) => !["rug", "nightstand", "coffee", "tvunit", "armchair", "side"].includes(p.k) || r.type === "balcony" || r.type === "sitout");
        if (!best || cost < best.cost - 1e-6) best = { cost, set };
    }
    const set = best.set;
    // what the sketch could not fit where it wanted, wherever the room does have a wall for it
    const has = (k) => set.some((p) => p.k === k);
    const fit = (k, w, d, h, { front = 1.8, tall = false } = {}) => {
        let win = null;
        for (let o = 0; o < 4; o++) {
            const lw = o % 2 ? r.d : r.w;
            for (let u = IN + w / 2 + 0.05; u <= lw - IN - w / 2 + 0.001; u += 0.5) {
                const p = place(r, o, false, { k, u, v: IN + d / 2 + 0.05, w, d, h, turn: 0, keep: 2 });
                const f = footprint(p), g = footprint(place(r, o, false, { k, u, v: IN + (d + front) / 2, w, d: d + front, h, turn: 0, keep: 2 }));
                if (mine.some((q) => hits(f, q, 0.05)) || (tall && sills.some((q) => hits(f, q, 0.2)))) continue;
                if (set.some((q) => !flatPiece(q) && hits(g, footprint(q), 0.1)) || !clearWay(r, [...set, p], doors)) continue;
                // into a corner first
                const c = Math.min(u - w / 2, lw - u - w / 2) + (sills.some((q) => hits(f, q, 0.2)) ? 1 : 0);
                if (!win || c < win.c) win = { c, p };
            }
        }
        if (win) set.push(win.p);
        return !!win;
    };
    if (r.type === "bedroom" || r.type === "master_bedroom") {
        if (!has("bed")) void (fit("bed", 5, 6.3, 3.6, { front: 1.2 }) || fit("bed", 3.4, 6.3, 3.6, { front: 0.5 }));
        if (!has("wardrobe")) void (fit("wardrobe", 5, 2, 7, { tall: true }) || fit("wardrobe", 3.6, 1.9, 7, { tall: true, front: 1.5 }));
        if (!has("nightstand") && has("bed") && r.w * r.d > 100) fit("plant", 1.5, 1.5, 4.2, { front: 0 });
    }
    if (r.type === "living") {
        if (!has("sofa")) void (fit("sofa", 6, 2.9, 2.7) || fit("sofa", 4.6, 2.8, 2.7, { front: 1.2 }));
        if (!has("sofa") && fit("armchair", 2.3, 2.4, 2.6, { front: 1.2 })) fit("armchair", 2.3, 2.4, 2.6, { front: 1.2 });
        if (!has("plant")) fit("plant", 1.5, 1.5, 4.4, { front: 0 });
        // a lounge that is all doorways stays open floor, with a rug to make a room of it
        if (!has("sofa") && !has("armchair") && !has("rug") && Math.min(r.w, r.d) > 6.5) set.push({ k: "rug", x: r2(r.x + r.w / 2), z: r2(r.y + r.d / 2), w: r2(Math.min(8, r.w - 2.6)), d: r2(Math.min(6, r.d - 2.6)), h: 0.05, r: 0, keep: 1 });
    }
    if (r.type === "bathroom" || r.type === "toilet") {
        if (!has("wc")) void (fit("wc", 1.25, 2, 2.6, { front: 1.2 }) || fit("wc", 1.2, 1.8, 2.6, { front: 0.6 }));
        if (!has("basin")) void (fit("basin", 1.8, 1.4, 2.75, { front: 1.2 }) || fit("basin", 1.35, 1.1, 2.75, { front: 0.8 }));
    }
    if (r.type === "dining" && !has("table") && fit("table", 6.4, 2.6, 2.5, { front: 1.6 })) {
        // against the wall, a chair at each end
        const t = set[set.length - 1], along = t.r % 180 === 0;
        t.w = 3.4;
        for (const s of [-1, 1]) set.push({ k: "chair", x: r2(t.x + (along ? s * 2.3 : 0)), z: r2(t.z + (along ? 0 : s * 2.3)), w: 1.5, d: 1.6, h: 3, r: along ? (s < 0 ? 90 : 270) : s < 0 ? 180 : 0, keep: 2 });
    }
    // a rug stops short of the walls
    for (const p of set) if (p.k === "rug") {
        const across = p.r % 180 === 0, [x0, x1, z0, z1] = [r.x + 0.5, r.x + r.w - 0.5, r.y + 0.5, r.y + r.d - 0.5];
        const f = footprint(p), a = Math.max(f.x0, x0), b = Math.min(f.x1, x1), c = Math.max(f.z0, z0), e = Math.min(f.z1, z1);
        p.x = r2((a + b) / 2); p.z = r2((c + e) / 2); p.w = r2(across ? b - a : e - c); p.d = r2(across ? e - c : b - a);
    }
    return set.map(({ keep, ...p }) => p);
}

/** Pieces → plain solids on the plan: [x0, y0, z0, x1, y1, z1, "f:#colour"]. */
function boxesOf(pieces, base) {
    const out = [];
    for (const p of pieces) {
        for (const [u0, v0, u1, v1, y0, y1, c] of solidsOf(p)) {
            const q = p.r === 0 ? [u0, -v1, u1, -v0] : p.r === 180 ? [-u1, v0, -u0, v1] : p.r === 90 ? [v0, u0, v1, u1] : [-v1, -u1, -v0, -u0];
            out.push([r2(p.x + q[0]), r2(base + y0), r2(p.z + q[1]), r2(p.x + q[2]), r2(base + y1), r2(p.z + q[3]), `f:${c}`]);
        }
    }
    return out;
}

module.exports = { furnishRoom, boxesOf, footprint, clearWay, LAYOUTS };
