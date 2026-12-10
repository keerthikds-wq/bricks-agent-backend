/**
 * A drawn plan → a 3D "dollhouse" scene for the Bricks Agent viewer
 * (viewer3d/). Pure geometry: boxes and a few round shapes in FEET, grouped
 * so the viewer can animate them (build-up, cutaway, explode, walk inside).
 *
 * Built from exactly what the floor-plan tool draws (planDrawing.geometry per
 * floor — rooms, doors, windows), so the model shows the same house.
 *
 * Frame: X = plan x (left → right as seen from the road), Y = up,
 * Z = plan y (0 at the road side of the building, growing away from it).
 * Box: [x0, y0, z0, x1, y1, z1, material]. Materials are keys the viewer maps
 * to finishes: "ext" (outside plaster, the chosen colour), "int" (inside
 * walls), "slab", "plinth", "coping", "frame", "glass", "teak", "rail",
 * "tread", "shade" (window sunshade), "floor:<finish>", "f:#rrggbb"
 * (furniture), and site finishes ("grass", "road", "paver", "compound").
 *
 * The rules a builder would expect, and nothing invented:
 *   • walls are 9" (0.75 ft) on the plan's lines; a door is cut where the
 *     drawing has a door, a window where it has a window (sill 3', head 7';
 *     a bathroom gets a 2' ventilator at 5'), each outside window with a
 *     sunshade (chajja) above it;
 *   • a balcony / sit-out / open terrace has a 3'6" wall to the outside;
 *     a stair well opens to a living, dining or lounge beside it with a 3'
 *     railing, and is walled from bedrooms, kitchens and baths;
 *   • stairs are a dog-leg in the stair room, 190 mm max risers (NBC 2016);
 *   • floors are 10' floor to floor with a 6" slab; plinth 2'.
 */

const { designStair } = require("./stairDesign");

const FLOOR_H = 10, SLAB = 0.5, WALL_H = FLOOR_H - SLAB, T = 0.75, PLINTH = 2;
const PARAPET = 3.5, RAIL = 3.5, STAIR_RAIL = 3;
const DOOR_H = 7, WIN_SILL = 3, WIN_HEAD = 7, VENT_SILL = 5;
const MAX_RISER = 0.19 / 0.3048;
const EPS = 0.06;

const OPEN_PLAN = new Set(["living", "dining", "passage"]);
const OPEN_SIDED = new Set(["balcony", "sitout"]);
const WET = new Set(["bathroom", "toilet"]);
const FLOOR_FINISH = {
    living: "tile", dining: "tile", passage: "tile", study: "wood", master_bedroom: "wood", bedroom: "wood",
    kitchen: "kitchen", bathroom: "wet", toilet: "wet", utility: "wet", balcony: "terrace", sitout: "terrace",
    parking: "paver", stairs: "granite", pooja: "marble", store: "tile",
};

const near = (a, b) => Math.abs(a - b) < EPS;
const r2 = (v) => Math.round(v * 100) / 100;
const box = (x0, y0, z0, x1, y1, z1, m) => [r2(Math.min(x0, x1)), r2(Math.min(y0, y1)), r2(Math.min(z0, z1)), r2(Math.max(x0, x1)), r2(Math.max(y0, y1)), r2(Math.max(z0, z1)), m];

/* ─────────────────────────────── walls ──────────────────────────────── */

/**
 * Every wall line of a floor, split where the rooms either side change, each
 * piece knowing its rooms, its height and whether it faces outside.
 */
function wallPieces(g) {
    const W = g.width, D = g.depth;
    const lines = new Map();   // "h|y" or "v|x" → breakpoints along the line
    const key = (o, at) => `${o}|${Math.round(at * 100) / 100}`;
    const addLine = (o, at, a, b) => {
        const k = key(o, at);
        if (!lines.has(k)) lines.set(k, { o, at, cuts: new Set() });
        lines.get(k).cuts.add(r2(a)).add(r2(b));
    };
    for (const r of g.rooms) {
        addLine("h", r.y, r.x, r.x + r.w); addLine("h", r.y + r.d, r.x, r.x + r.w);
        addLine("v", r.x, r.y, r.y + r.d); addLine("v", r.x + r.w, r.y, r.y + r.d);
    }
    const roomAt = (px, pz) => g.rooms.find((r) => px > r.x + 0.01 && px < r.x + r.w - 0.01 && pz > r.y + 0.01 && pz < r.y + r.d - 0.01) || null;
    const pieces = [];
    for (const { o, at, cuts } of lines.values()) {
        const pts = [...cuts].sort((p, q) => p - q);
        for (let i = 0; i < pts.length - 1; i++) {
            const a = pts[i], b = pts[i + 1];
            if (b - a < 0.05) continue;
            const mid = (a + b) / 2;
            // the rooms on either side of this piece
            const [A, B] = o === "h" ? [roomAt(mid, at - 0.3), roomAt(mid, at + 0.3)] : [roomAt(at - 0.3, mid), roomAt(at + 0.3, mid)];
            if (!A && !B) continue;
            // the same room on both sides: this stretch only lines up with other rooms' walls —
            // it runs THROUGH a room (a hall, a lobby), and a wall there walls people in
            if (A && A === B) continue;
            const exterior = !A || !B;
            const inside = A || B;
            let height = WALL_H;
            if (exterior && OPEN_SIDED.has(inside.type)) height = RAIL;
            if (!exterior) {
                const s = A.type === "stairs" ? B : B.type === "stairs" ? A : null;
                if (s && OPEN_PLAN.has(s.type)) height = STAIR_RAIL;
                if (s && s.type === "stairs") height = WALL_H;
            }
            // which face of the building an outside wall is on
            const facade = !exterior ? null
                : o === "h" ? (near(at, 0) ? "front" : near(at, D) ? "back" : (A ? "back" : "front"))
                    : (near(at, 0) ? "left" : near(at, W) ? "right" : (A ? "right" : "left"));
            // the outward side: −1 when outside is toward smaller coordinates
            const outward = !exterior ? 0 : (A ? 1 : -1);
            pieces.push({ o, at, a, b, height, exterior, facade, outward, rooms: [A, B].filter(Boolean) });
        }
    }
    return pieces;
}

/**
 * The openings that cross a wall piece (plan feet along the line). An opening
 * is cut through EVERY piece it overlaps — a door can straddle the point where
 * the rooms on the far side change — and `own` marks the one piece that
 * carries its frame, glass and sunshade, so those are drawn once.
 */
function openingsOn(piece, g) {
    const out = [];
    // the stair bay's railing / wall opened where you step on and off (Utils/stairDesign)
    for (const c of g.cuts || []) {
        if (c.o !== piece.o || Math.abs(c.at - piece.at) > 0.2) continue;
        const a = Math.max(c.a, piece.a), b = Math.min(c.b, piece.b);
        if (b - a < 0.05) continue;
        out.push({ kind: "gap", a, b, full: [c.a, c.b], own: false, sill: 0, head: piece.height + 0.01, main: false });
    }
    const wet = piece.rooms.some((r) => WET.has(r.type));
    const take = (rec, kind) => {
        if (rec.o !== piece.o || Math.abs(rec.at - piece.at) > 0.2) return;
        let a0 = Math.min(rec.a, rec.b), b0 = Math.max(rec.a, rec.b);
        if (kind === "window" && wet) { const m = (a0 + b0) / 2; a0 = Math.max(a0, m - 1); b0 = Math.min(b0, m + 1); }  // a ventilator
        if (b0 - a0 < 1) return;
        const a = Math.max(a0, piece.a), b = Math.min(b0, piece.b);
        if (b - a < 0.05) return;                            // doesn't cross this piece
        const mid = (a0 + b0) / 2;
        const own = mid >= piece.a - EPS && mid < piece.b - EPS;
        if (kind === "window") {
            if (piece.height < WIN_HEAD) return;            // a railing is open above already
            out.push({ kind, a, b, full: [a0, b0], own, sill: wet ? VENT_SILL : WIN_SILL, head: WIN_HEAD, main: false });
        } else {
            if (piece.height < DOOR_H) return;              // nothing to cut in a railing
            out.push({ kind: rec.open ? "gap" : "door", a, b, full: [a0, b0], own, sill: 0, head: rec.open ? Math.min(piece.height, 8) : DOOR_H, main: !!rec.main });
        }
    };
    for (const d of g.doors) take(d, "door");
    for (const w of g.windows) take(w, "window");
    return out.sort((p, q) => p.a - q.a);
}

/**
 * A wall piece as boxes: solid between openings, sill + lintel at them; an
 * outside wall is two half-thickness skins (outside colour / inside white).
 */
function wallBoxes(piece, ops, base) {
    const solid = [], extra = [];
    const across = (s0, s1, y0, y1, m) => (piece.o === "h"
        ? box(s0, base + y0, piece.at + (m.t0), s1, base + y1, piece.at + (m.t1), m.k)
        : box(piece.at + (m.t0), base + y0, s0, piece.at + (m.t1), base + y1, s1, m.k));
    const skins = piece.exterior
        ? [{ k: "ext", t0: piece.outward < 0 ? -T / 2 : 0, t1: piece.outward < 0 ? 0 : T / 2 },
           { k: "int", t0: piece.outward < 0 ? 0 : -T / 2, t1: piece.outward < 0 ? T / 2 : 0 }]
        : [{ k: piece.height < WALL_H ? "rail" : "int", t0: -T / 2, t1: T / 2 }];
    // walls run half a thickness past their ends so corners close
    const a = piece.a - (piece.o === "h" ? T / 2 : 0), b = piece.b + (piece.o === "h" ? T / 2 : 0);
    let cur = a;
    for (const skin of skins) {
        cur = a;
        for (const op of ops) {
            if (op.a > cur) solid.push(across(cur, op.a, 0, piece.height, skin));
            if (op.sill > 0) solid.push(across(op.a, op.b, 0, op.sill, skin));
            if (op.head < piece.height) solid.push(across(op.a, op.b, op.head, piece.height, skin));
            cur = op.b;
        }
        if (b > cur) solid.push(across(cur, b, 0, piece.height, skin));
    }
    if (piece.height < WALL_H) {
        // a coping on top of railings and low walls
        extra.push(across(a, b, piece.height, piece.height + 0.15, { k: "coping", t0: -T / 2 - 0.08, t1: T / 2 + 0.08 }));
    }
    // frames, glass, sunshades, the main door — once per opening, over its full width
    for (const o of ops) {
        if (!o.own) continue;
        const op = { ...o, a: o.full[0], b: o.full[1] };
        const f = 0.25, ft = { t0: -T / 2 - 0.02, t1: T / 2 + 0.02 };
        if (op.kind === "gap") continue;
        const fr = { ...ft, k: "frame" };
        // jambs stand a hair proud of the wall's reveal, so the two faces never fight for the same plane
        const p = 0.015;
        extra.push(across(op.a - f, op.a + p, op.sill, op.head, fr), across(op.b - p, op.b + f, op.sill, op.head, fr), across(op.a - f, op.b + f, op.head - p, op.head + f, fr));
        if (op.kind === "window") {
            extra.push(across(op.a - f, op.b + f, op.sill - 0.15, op.sill, { ...ft, k: "frame" }));
            extra.push(across(op.a, op.b, op.sill, op.head, { k: "glass", t0: -0.04, t1: 0.04 }));
            const mid = (op.a + op.b) / 2;
            extra.push(across(mid - 0.06, mid + 0.06, op.sill, op.head, { k: "frame", t0: -0.06, t1: 0.06 }));
            if (piece.exterior) {
                // chajja: an RCC sunshade 1'6" out over every outside window
                const out0 = piece.outward < 0 ? -T / 2 - 1.5 : T / 2, out1 = piece.outward < 0 ? -T / 2 : T / 2 + 1.5;
                extra.push(across(op.a - 0.75, op.b + 0.75, op.head + 0.3, op.head + 0.6, { k: "shade", t0: out0, t1: out1 }));
            }
        } else if (op.main) {
            extra.push(across(op.a, op.b, 0, op.head, { k: "teak", t0: -0.08, t1: 0.08 }));
        }
    }
    return { solid, extra };
}

/* ─────────────────────────────── stairs ──────────────────────────────── */

/* ────────────────────────────── furniture ─────────────────────────────── */

const WOOD = "#9A6B45", FABRIC = "#7D8FA6", LINEN = "#F3EFE7", STONE = "#C9C3B8";

/**
 * A room's furniture that never stands in a doorway: the layout is tried as
 * drawn and mirrored (left–right, front–back, both), and the first that keeps
 * every door's 3' clear zone free wins; if none does, the fewest pieces that
 * block are left out rather than blocking the way.
 */
function furnishClear(r, base, zones) {
    const mine = zones.filter((z) => z.x1 > r.x && z.x0 < r.x + r.w && z.z1 > r.y && z.z0 < r.y + r.d);
    const blocks = (b) => b[4] > base + 0.5 && mine.some((z) => b[0] < z.x1 && b[3] > z.x0 && b[2] < z.z1 && b[5] > z.z0);
    const flip = (b, fx, fz) => {
        const [x0, y0, z0, x1, y1, z1, m] = b;
        const X0 = fx ? 2 * r.x + r.w - x1 : x0, X1 = fx ? 2 * r.x + r.w - x0 : x1;
        const Z0 = fz ? 2 * r.y + r.d - z1 : z0, Z1 = fz ? 2 * r.y + r.d - z0 : z1;
        return [r2(X0), y0, r2(Z0), r2(X1), y1, r2(Z1), m];
    };
    const plain = furnish(r, base);
    let best = null;
    for (const [fx, fz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const items = plain.map((b) => flip(b, fx, fz));
        const bad = items.filter(blocks).length;
        if (!best || bad < best.bad) best = { items, bad };
        if (!bad) break;
    }
    return best ? best.items.filter((b) => !blocks(b)) : [];
}

/** Simple massing sized to Indian norms — enough to read a room, not a catalogue. */
function furnish(r, base) {
    const out = [];
    const { x, y, w, d } = r;
    const cx = x + w / 2, m = 0.6;
    const put = (x0, z0, x1, z1, y0, y1, c) => { if (x1 - x0 > 0.3 && z1 - z0 > 0.3) out.push(box(x0, base + y0, z0, x1, base + y1, z1, `f:${c}`)); };
    switch (r.type) {
        case "master_bedroom": case "bedroom": {
            const bw = Math.min(r.type === "master_bedroom" ? 6 : 5, w - 2 * m), bl = Math.min(6.5, d - 2.5);
            if (bw < 3 || bl < 4) break;
            const z1 = y + d - m;
            put(cx - bw / 2, z1 - bl, cx + bw / 2, z1, 0, 1.0, WOOD);
            put(cx - bw / 2 + 0.1, z1 - bl + 0.1, cx + bw / 2 - 0.1, z1 - 0.1, 1.0, 1.6, LINEN);
            put(cx - bw / 2, z1 - 0.35, cx + bw / 2, z1, 0, 3.2, WOOD);
            put(cx - bw / 2 + 0.4, z1 - 1.6, cx + bw / 2 - 0.4, z1 - 0.5, 1.6, 2.0, "#E4DCCF");
            put(cx - bw / 2 + 0.1, z1 - bl + 0.1, cx + bw / 2 - 0.1, z1 - bl * 0.45, 1.6, 1.7, "#C9785A");
            if (w - bw > 5) put(x + m, y + d - m - 6, x + m + 2, y + d - m, 0, 6.5, WOOD);
            break;
        }
        case "living": {
            const sw = Math.min(7, w - 2 * m);
            if (sw < 4 || d < 7) break;
            const z1 = y + d - m;
            put(cx - sw / 2, z1 - 2.8, cx + sw / 2, z1, 0, 1.4, FABRIC);
            put(cx - sw / 2, z1 - 0.7, cx + sw / 2, z1, 1.4, 2.8, "#6A7B92");
            put(cx - 2.6, z1 - 7.4, cx + 2.6, z1 - 3.6, 0, 0.04, "#C9A27A");
            put(cx - 1.6, z1 - 6.2, cx + 1.6, z1 - 4.4, 0, 1.3, WOOD);
            if (d > 11) put(cx - 2.5, y + m, cx + 2.5, y + m + 1.4, 0, 1.8, "#4C525C");
            break;
        }
        case "dining": {
            if (w < 7 || d < 7) break;
            const tw = Math.min(5, w - 4), tl = 3, cz = y + d / 2;
            put(cx - tw / 2, cz - tl / 2, cx + tw / 2, cz + tl / 2, 0, 2.5, WOOD);
            for (const s of [-1, 1]) for (const k of [-0.25, 0.25]) {
                const chx = cx + k * tw, chz = cz + s * (tl / 2 + 0.9);
                put(chx - 0.7, chz - 0.7, chx + 0.7, chz + 0.7, 0, 1.5, "#B38A63");
                put(chx - 0.7, s > 0 ? chz + 0.55 : chz - 0.7, chx + 0.7, s > 0 ? chz + 0.7 : chz - 0.55, 1.5, 3.2, "#B38A63");
            }
            break;
        }
        case "kitchen": {
            const deep = 2;
            put(x + 0.4, y + d - deep - 0.4, x + w - 0.4, y + d - 0.4, 0, 2.8, STONE);
            put(x + 0.4, y + d - deep - 0.4, x + w - 0.4, y + d - 0.4, 2.8, 2.95, "#2F3540");
            if (d > 6) put(x + 0.4, y + 0.6, x + 0.4 + deep, y + d - deep - 0.4, 0, 2.8, STONE);
            put(x + w / 2 - 1, y + d - deep, x + w / 2 + 1, y + d - 0.6, 2.95, 3.05, "#1C1F24");
            put(x + 0.4, y + d - 1.6, x + w - 0.4, y + d - 0.4, 5, 7, "#E9E3D8");
            break;
        }
        case "bathroom": case "toilet": {
            if (w < 3 || d < 3) break;
            put(x + w - 2.3, y + d - 2.6, x + w - 0.6, y + d - 0.5, 0, 1.4, "#FAFAF7");
            put(x + 0.5, y + d - 1.7, x + 2.0, y + d - 0.5, 2.5, 2.9, "#FAFAF7");
            break;
        }
        case "pooja":
            put(cx - 1, y + d - 2, cx + 1, y + d - 0.5, 0, 3, "#C8922E");
            put(cx - 0.6, y + d - 1.6, cx + 0.6, y + d - 0.7, 3, 3.9, "#E0B14A");
            break;
        case "study":
            put(x + m, y + d - 2.4, x + Math.min(w - m, m + 4.5), y + d - m, 2.4, 2.55, WOOD);
            put(x + m, y + d - 2.4, x + m + 0.2, y + d - m, 0, 2.4, WOOD);
            break;
        case "utility":
            put(x + 0.5, y + d - 2.4, x + 2.4, y + d - 0.5, 0, 2.8, "#F4F4F0");
            break;
        case "parking": {
            const cw = Math.min(5.8, w - 1.6), cl = Math.min(13.5, d - 2);
            if (cw < 4.5 || cl < 9) break;
            const c0 = y + (d - cl) / 2;
            put(cx - cw / 2, c0, cx + cw / 2, c0 + cl, 0.7, 2.9, "#B4532A");
            put(cx - cw / 2 + 0.35, c0 + cl * 0.32, cx + cw / 2 - 0.35, c0 + cl * 0.74, 2.9, 4.5, "#38424F");
            for (const fz of [0.18, 0.78]) for (const sx of [-1, 1]) {
                const wx = cx + sx * (cw / 2 - 0.35), wz = c0 + cl * fz;
                put(wx - 0.35, wz - 0.9, wx + 0.35, wz + 0.9, 0, 1.4, "#1F2328");
            }
            break;
        }
        case "balcony": case "sitout":
            if (w > 4 && d > 3) put(x + 0.8, y + d - 1.6, x + 1.8, y + d - 0.6, 0, 1.2, "#5E8C5A");
            break;
        default:
    }
    return out;
}

/* ─────────────────────────────── the scene ─────────────────────────────── */

/**
 * @param floors  [{label, geometry}]   ground first, as drawn
 * @param opts    {name, kind, plot:{width,depth}, setbacks:{front,side,rear}}
 */
function dollhouse(floors, opts = {}) {
    if (!Array.isArray(floors) || !floors.length || !floors[0].geometry) throw new Error("dollhouse: no floor geometry");
    const g0 = floors[0].geometry;
    const W = g0.width, D = g0.depth;
    const flat = opts.kind === "flat";
    // a sloped roof (Kerala, Mangalorean, tropical…): no walkable terrace, so no flight up to one
    const terrace = !flat && opts.terrace !== false;
    const plinth = flat ? 0.5 : PLINTH;
    const baseOf = (i) => plinth + i * FLOOR_H;
    const stairsReport = [];

    const out = {
        version: 1, units: "ft", name: opts.name || "",
        footprint: { width: W, depth: D }, flat,
        heights: { floor: FLOOR_H, wall: WALL_H, slab: SLAB, plinth, eye: 5.25 },
        site: { boxes: [], shapes: [] }, floors: [], roof: { boxes: [], shapes: [], base: baseOf(floors.length) },
    };

    // ── the plot: ground, road, compound wall with a gate, a drive, trees ──
    const S = out.site;
    S.boxes.push(box(-0.25, 0, -0.25, W + 0.25, plinth, D + 0.25, "plinth"));
    if (!flat) {
        const sb = opts.setbacks || { front: 0, side: 0, rear: 0 };
        const PW = opts.plot?.width || W + 2 * (sb.side || 3), PD = opts.plot?.depth || D + (sb.front || 5) + (sb.rear || 3);
        const px0 = -(sb.side || 0), px1 = px0 + PW, pz0 = -(sb.front || 0), pz1 = pz0 + PD;
        S.boxes.push(box(px0, -0.1, pz0, px1, 0, pz1, "grass"));
        S.boxes.push(box(px0 - 6, -0.12, pz0 - 16, px1 + 6, -0.02, pz0 - 1, "road"));
        S.boxes.push(box(px0 - 6, -0.1, pz0 - 1, px1 + 6, 0.05, pz0, "paver"));
        // the gate faces the car parking, else the main door
        const park = g0.rooms.find((r) => r.type === "parking" && near(r.y, 0));
        const main = g0.doors.find((d) => d.main);
        const gx = park ? park.x + park.w / 2 : main ? (main.a + main.b) / 2 : W / 2;
        const gw = park ? Math.min(10, park.w + 2) : 5;
        const cw = 0.5, ch = 4;
        S.boxes.push(box(px0, 0, pz0, gx - gw / 2, ch, pz0 + cw, "compound"), box(gx + gw / 2, 0, pz0, px1, ch, pz0 + cw, "compound"));
        S.boxes.push(box(px0, 0, pz1 - cw, px1, ch, pz1, "compound"));
        S.boxes.push(box(px0, 0, pz0, px0 + cw, ch, pz1, "compound"), box(px1 - cw, 0, pz0, px1, ch, pz1, "compound"));
        for (const sx of [-1, 1]) S.boxes.push(box(gx + sx * gw / 2 - 0.6, 0, pz0 - 0.1, gx + sx * gw / 2 + 0.6, ch + 0.8, pz0 + 0.7, "coping"));
        if (sb.front > 0) S.boxes.push(box(gx - gw / 2 + 0.5, 0, pz0, gx + gw / 2 - 0.5, 0.06, 0, "paver"));
        // entry steps up the plinth at the main door
        if (main && main.o === "h" && near(main.at, 0)) {
            const mx0 = Math.min(main.a, main.b) - 0.5, mx1 = Math.max(main.a, main.b) + 0.5;
            for (let s = 0; s < 3; s++) S.boxes.push(box(mx0 - (2 - s) * 0.4, 0, -(3 - s) * 1.0, mx1 + (2 - s) * 0.4, ((s + 1) * plinth) / 3, 0, "plinth"));
        }
        // trees in the open corners of the setback
        for (const [tx, tz] of [[px0 + 2.5, pz0 + 2.5], [px1 - 2.5, pz0 + 2.5], [px0 + 2.5, pz1 - 2.5], [px1 - 2.5, pz1 - 2.5]]) {
            const clear = tx < -1.5 || tx > W + 1.5 || tz < -1.5 || tz > D + 1.5;
            if (!clear || Math.abs(tx - gx) < gw / 2 + 2) continue;
            S.shapes.push({ t: "cyl", x: tx, z: tz, r: 0.35, y0: 0, y1: 5, m: "trunk" });
            S.shapes.push({ t: "sph", x: tx, z: tz, r: 3.2, y: 7.2, m: "leaf" });
        }
    }

    // ── the stairs, designed first: each floor's wall cuts, slab well and arrival come from them ──
    const designs = [];
    floors.forEach((fl, i) => {
        const g = fl.geometry, sr = g.rooms.find((r) => r.type === "stairs");
        if (!sr || (i === floors.length - 1 && !terrace)) { designs.push(null); return; }
        const up = floors[i + 1] ? floors[i + 1].geometry.rooms : null;
        // each flight sits over the one below — never a flight under another's waist
        const prev = designs[i - 1], psr = i > 0 ? floors[i - 1].geometry.rooms.find((r) => r.type === "stairs") : null;
        const follow = prev && psr && Math.abs(psr.x - sr.x) < 0.2 && Math.abs(psr.y - sr.y) < 0.2 ? prev : null;
        const d = designStair(sr, baseOf(i), g.rooms, up, { H: FLOOR_H, slab: SLAB, footprint: { W, D }, toTerrace: !floors[i + 1], follow, common: g.rooms.some((r) => r.type === "passage" && /stair lobby|common lobby|landing/i.test(r.name)) });
        stairsReport.push({ floor: fl.label, to: floors[i + 1] ? floors[i + 1].label : "Terrace", ...d.report });
        designs.push(d.walk ? d : null);
    });

    // ── each storey ──
    floors.forEach((fl, i) => {
        const g = { ...fl.geometry, cuts: [...(designs[i]?.cuts.below || []), ...(designs[i - 1]?.cuts.above || [])] };
        const base = baseOf(i);
        const F = { index: i, label: fl.label, base, height: FLOOR_H, rooms: [], slab: [], floors: [], walls: { inside: [], front: [], back: [], left: [], right: [] }, detail: [], furniture: [], stairs: [], walk: null };
        // the deck below: the plinth for the ground floor, else a slab with the stair well open
        if (i > 0) {
            const well = designs[i - 1] ? designs[i - 1].well : null;
            for (const rc of slabMinus({ x: 0, y: 0, w: W, d: D }, well)) F.slab.push(box(rc.x, base - SLAB, rc.y, rc.x + rc.w, base, rc.y + rc.d, "slab"));
        }
        // a 3'-deep clear zone either side of every doorway: furniture keeps out
        const zones = g.doors.map((d) => {
            const a = Math.min(d.a, d.b), b = Math.max(d.a, d.b);
            return d.o === "h" ? { x0: a - 0.25, x1: b + 0.25, z0: d.at - 3, z1: d.at + 3 } : { x0: d.at - 3, x1: d.at + 3, z0: a - 0.25, z1: b + 0.25 };
        });
        for (const r of g.rooms) {
            F.rooms.push({ name: r.name, type: r.type, x: r2(r.x), z: r2(r.y), w: r2(r.w), d: r2(r.d), area: Math.round(r.w * r.d) });
            if (!(i > 0 && r.type === "stairs")) F.floors.push(box(r.x, base, r.y, r.x + r.w, base + 0.03, r.y + r.d, `floor:${FLOOR_FINISH[r.type] || "tile"}`));
            F.furniture.push(...furnishClear(r, base, zones));
        }
        for (const piece of wallPieces(g)) {
            const ops = openingsOn(piece, g);
            const { solid, extra } = wallBoxes(piece, ops, base);
            if (piece.exterior) {
                // the whole outside wall — both skins, its windows and sunshades —
                // belongs to its facade, so the dollhouse cutaway lowers it as one
                F.walls[piece.facade].push(...solid, ...extra);
            } else {
                F.walls.inside.push(...solid);
                F.detail.push(...extra);
            }
        }
        // a band at this floor's slab edge, the way Indian facades mark each level
        if (i > 0) {
            const out = T / 2 + 0.18, y0 = base - SLAB - 0.05, y1 = base + 0.1;
            F.walls.front.push(box(-out, y0, -out, W + out, y1, -T / 2 + 0.01, "band"));
            F.walls.back.push(box(-out, y0, D + T / 2 - 0.01, W + out, y1, D + out, "band"));
            F.walls.left.push(box(-out, y0, -out, -T / 2 + 0.01, y1, D + out, "band"));
            F.walls.right.push(box(W + T / 2 - 0.01, y0, -out, W + out, y1, D + out, "band"));
        }
        // stairs: this floor's flights up, and the arrival landing of the flight from below
        const sr = g.rooms.find((r) => r.type === "stairs");
        F.shapes = [];
        if (designs[i]) { F.stairs.push(...designs[i].boxes); F.shapes.push(...designs[i].shapes); }
        if (designs[i - 1]) F.stairs.push(...designs[i - 1].upper);
        // walking: the stair bay is the stairs' business — free only where you stand on a floor
        const bay = sr ? { x: sr.x + 0.2, z: sr.y + 0.2, w: sr.w - 0.4, d: sr.d - 0.4 } : null;
        F.walk = walkGrid(W, D, [...F.walls.inside, ...Object.entries(F.walls).filter(([k]) => k !== "inside").flatMap(([, v]) => v)], base, {
            soft: F.furniture,
            block: bay && (designs[i] || designs[i - 1]) ? [bay] : [],
            free: [...(designs[i]?.footArea || []), ...(designs[i - 1]?.arrivalArea || [])],
        });
        F.stairRoom = sr ? { x: r2(sr.x), z: r2(sr.y), w: r2(sr.w), d: r2(sr.d) } : null;
        // doors and windows as lines on the plan, for the Plan view's symbols (door swings, glass)
        F.openings = [
            ...g.doors.map((d) => ({ kind: d.open ? "gap" : "door", o: d.o, at: r2(d.at), a: r2(Math.min(d.a, d.b)), b: r2(Math.max(d.a, d.b)), main: !!d.main })),
            ...g.windows.map((w) => ({ kind: "window", o: w.o, at: r2(w.at), a: r2(Math.min(w.a, w.b)), b: r2(Math.max(w.a, w.b)) })),
        ];
        // the climb from this floor, for the walker (local frame + where to stand)
        F.stair = designs[i] ? { ...designs[i].walk, foot: designs[i].foot, head: designs[i].head, to: i + 1, report: stairsReport.find((x) => x.floor === fl.label) } : null;
        out.floors.push(F);
    });

    // ── the roof: terrace slab, parapet, stair cabin, water tank ──
    const R = out.roof, top = baseOf(floors.length);
    const lastStair = floors[floors.length - 1].geometry.rooms.find((r) => r.type === "stairs");
    const topDesign = terrace ? designs[floors.length - 1] : null;
    const roofWell = !terrace ? null : topDesign ? topDesign.well : lastStair;
    for (const rc of slabMinus({ x: 0, y: 0, w: W, d: D }, roofWell)) R.boxes.push(box(rc.x - 0.2, top - SLAB, rc.y - 0.2, rc.x + rc.w + 0.2, top, rc.y + rc.d + 0.2, "slab"));
    if (topDesign) R.boxes.push(...topDesign.upper);
    if (terrace) {
        const p = [[0, 0, W, 0], [0, D, W, D], [0, 0, 0, D], [W, 0, W, D]];
        for (const [x0, z0, x1, z1] of p) {
            const h = z0 === z1;
            R.boxes.push(h ? box(x0 - T / 2, top, z0 - T / 2, x1 + T / 2, top + PARAPET, z0 + T / 2, "ext") : box(x0 - T / 2, top, z0 - T / 2, x0 + T / 2, top + PARAPET, z1 + T / 2, "ext"));
            R.boxes.push(h ? box(x0 - T / 2 - 0.1, top + PARAPET, z0 - T / 2 - 0.1, x1 + T / 2 + 0.1, top + PARAPET + 0.2, z0 + T / 2 + 0.1, "coping") : box(x0 - T / 2 - 0.1, top + PARAPET, z0 - T / 2 - 0.1, x0 + T / 2 + 0.1, top + PARAPET + 0.2, z1 + T / 2 + 0.1, "coping"));
        }
        if (lastStair) {
            const s = lastStair;
            const cabin = { width: W, depth: D, rooms: [{ name: "Stair headroom", type: "stairs_cabin", x: s.x, y: s.y, w: s.w, d: s.d }], doors: [], windows: [] };
            // the cabin door is where the stair arrives — you step off the landing onto the terrace
            const stepOff = topDesign && topDesign.cuts.above[0];
            if (stepOff) {
                const wide = Math.max(stepOff.b - stepOff.a, 2.5), lo = Math.min(stepOff.a, (stepOff.o === "h" ? s.x + s.w : s.y + s.d) - wide);
                cabin.doors.push({ o: stepOff.o, at: stepOff.at, a: lo, b: lo + wide });
            } else {
                const doorSide = !near(s.y, 0) ? { o: "h", at: s.y } : !near(s.y + s.d, D) ? { o: "h", at: s.y + s.d } : !near(s.x, 0) ? { o: "v", at: s.x } : { o: "v", at: s.x + s.w };
                const mid = doorSide.o === "h" ? s.x + s.w / 2 : s.y + s.d / 2;
                cabin.doors.push({ ...doorSide, a: mid - 1.5, b: mid + 1.5 });
            }
            for (const piece of wallPieces(cabin)) {
                const { solid, extra } = wallBoxes({ ...piece, exterior: true, outward: piece.outward || 1, height: WALL_H }, openingsOn({ ...piece, height: WALL_H }, cabin), top);
                R.boxes.push(...solid, ...extra.filter((b) => b[6] !== "glass"));
            }
            R.boxes.push(box(s.x - 0.5, top + WALL_H, s.y - 0.5, s.x + s.w + 0.5, top + WALL_H + SLAB, s.y + s.d + 0.5, "slab"));
            // a 1000 L water tank on the cabin roof
            R.shapes.push({ t: "cyl", x: s.x + s.w / 2, z: s.y + s.d / 2, r: 1.8, y0: top + WALL_H + SLAB, y1: top + WALL_H + SLAB + 3.6, m: "tank" });
        }
        // the terrace is walkable: parapets and the cabin walls block, the arrival landing is open
        const bay = lastStair ? { x: lastStair.x + 0.2, z: lastStair.y + 0.2, w: lastStair.w - 0.4, d: lastStair.d - 0.4 } : null;
        R.walk = walkGrid(W, D, R.boxes.filter((b) => b[6] !== "slab" && b[6] !== "tread"), top, { block: bay ? [bay] : [], free: topDesign ? topDesign.arrivalArea : [] });
        R.rooms = [{ name: "Terrace", type: "terrace", x: 0, z: 0, w: r2(W), d: r2(D), area: Math.round(W * D) }];
        R.stairRoom = lastStair ? { x: r2(lastStair.x), z: r2(lastStair.y), w: r2(lastStair.w), d: r2(lastStair.d) } : null;
    }

    out.stairs = stairsReport;
    out.camera = { target: [W / 2, plinth + (floors.length * FLOOR_H) / 2, D / 2], radius: Math.max(W, D, floors.length * FLOOR_H) * 2.1 };
    return out;
}

/** A deck over `box`, minus a stair well, as ≤ 4 rectangles (plan feet). */
function slabMinus(b, hole) {
    if (!hole) return [b];
    const out = [];
    const hx0 = hole.x, hx1 = hole.x + hole.w, hy0 = hole.y, hy1 = hole.y + hole.d;
    if (hy0 > b.y + EPS) out.push({ x: b.x, y: b.y, w: b.w, d: hy0 - b.y });
    if (b.y + b.d > hy1 + EPS) out.push({ x: b.x, y: hy1, w: b.w, d: b.y + b.d - hy1 });
    if (hx0 > b.x + EPS) out.push({ x: b.x, y: hy0, w: hx0 - b.x, d: hole.d });
    if (b.x + b.w > hx1 + EPS) out.push({ x: hx1, y: hy0, w: b.x + b.w - hx1, d: hole.d });
    return out;
}

/**
 * Where a person can stand on this floor: a 0.5' grid, 1 = blocked by anything
 * between knee and head height (walls, railings, furniture taller than a rug).
 * Rows are strings, row 0 at the road side.
 */
/**
 * Where a person can stand on one level, on a 6" grid: "0" free, "1" a wall,
 * "2" furniture — you can't walk through a sofa, but you can see over it (the
 * viewer looks across "2" when it picks where to face).
 */
function walkGrid(W, D, boxes, base, { block = [], free = [], soft = [] } = {}) {
    const cell = 0.5, nx = Math.ceil(W / cell), nz = Math.ceil(D / cell);
    const g = Array.from({ length: nz }, () => new Uint8Array(nx));
    const body = 0.7;   // keep a shoulder's width off walls
    for (const b of boxes) {
        const [x0, y0, z0, x1, y1, z1, m] = b;
        if (m === "glass" || m === "shade") continue;
        if (y1 < base + 1 || y0 > base + 5.5) continue;
        const i0 = Math.max(0, Math.floor((x0 - body / 2) / cell)), i1 = Math.min(nx - 1, Math.floor((x1 + body / 2) / cell));
        const k0 = Math.max(0, Math.floor((z0 - body / 2) / cell)), k1 = Math.min(nz - 1, Math.floor((z1 + body / 2) / cell));
        for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) g[k][i] = 1;
    }
    for (const b of soft) {
        const [x0, y0, z0, x1, y1, z1] = b;
        if (y1 < base + 0.5 || y0 > base + 5.5) continue;
        const i0 = Math.max(0, Math.floor((x0 - body / 2) / cell)), i1 = Math.min(nx - 1, Math.floor((x1 + body / 2) / cell));
        const k0 = Math.max(0, Math.floor((z0 - body / 2) / cell)), k1 = Math.min(nz - 1, Math.floor((z1 + body / 2) / cell));
        for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) if (!g[k][i]) g[k][i] = 2;
    }
    const each = (r, v) => {
        const i0 = Math.max(0, Math.floor(r.x / cell)), i1 = Math.min(nx - 1, Math.floor((r.x + r.w - 0.01) / cell));
        const k0 = Math.max(0, Math.floor(r.z / cell)), k1 = Math.min(nz - 1, Math.floor((r.z + r.d - 0.01) / cell));
        for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) g[k][i] = v;
    };
    for (const r of block) each(r, 1);
    // a floor you can stand on inside the stair bay (foot area, arrival landing), clear of the bay walls
    for (const r of free) each({ x: r.x + 0.25, z: r.z + 0.25, w: r.w - 0.5, d: r.d - 0.5 }, 0);
    return { cell, nx, nz, rows: g.map((row) => Array.from(row).join("")) };
}

module.exports = { dollhouse, wallPieces, openingsOn, walkGrid, FLOOR_H, WALL_H, T, PLINTH };
