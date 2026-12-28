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
 *   • a balcony / sit-out / open terrace has a railing to the outside, in the
 *     style's own material, and a terrace on the top floor is open to the sky:
 *     the roof stops at the rooms;
 *   • a car porch stands open on its outside faces — a beam on columns, at the
 *     level of the drive, not a room with a hole in it;
 *     a stair well opens to a living, dining or lounge beside it with a 3'
 *     railing, and is walled from bedrooms, kitchens and baths;
 *   • stairs are a dog-leg in the stair room, 190 mm max risers (NBC 2016);
 *   • floors are 10' floor to floor with a 6" slab; plinth 2'.
 */

const { designStair } = require("./stairDesign");
const { furnishRoom, boxesOf } = require("./furnish");
const { itemsFor } = require("./decor");

const FLOOR_H = 10, SLAB = 0.5, WALL_H = FLOOR_H - SLAB, T = 0.75, PLINTH = 2;
const PARAPET = 3.5, RAIL = 3.5, STAIR_RAIL = 3;
const DOOR_H = 7, MAIN_DOOR_H = 8, WIN_SILL = 3, WIN_HEAD = 7, VENT_SILL = 5;
const EPS = 0.06;

const OPEN_PLAN = new Set(["living", "dining", "passage"]);
const OPEN_SIDED = new Set(["balcony", "sitout"]);
const WET = new Set(["bathroom", "toilet"]);
/** A terrace is open to the sky; a balcony has the floor above (or the roof) over it. */
const isTerrace = (r) => r.type === "balcony" && /terrace/i.test(r.name || "");
const PORCH_BEAM = 8.4;   // the beam over an open car porch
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
    const lo = Math.min(...g.rooms.map((r) => r.x)), hi = Math.max(...g.rooms.map((r) => r.x + r.w)), pieces = [];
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
            // a wall between a room and a balcony or the porch is out in the weather on that side
            const wet = (r) => r && (OPEN_SIDED.has(r.type) || r.type === "parking");
            const weather = exterior ? 0 : wet(A) && !wet(B) ? -1 : wet(B) && !wet(A) ? 1 : 0;
            pieces.push({ lo, hi, o, at, a, b, height, exterior, facade, outward, weather, porch: exterior && inside.type === "parking", rail: exterior && OPEN_SIDED.has(inside.type), rooms: [A, B].filter(Boolean) });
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
            if (piece.height < WIN_HEAD || piece.porch) return;   // a railing is open above already, a porch altogether
            out.push({ kind, a, b, full: [a0, b0], own, sill: rec.sill ?? (wet ? VENT_SILL : WIN_SILL), head: rec.head ?? WIN_HEAD, main: false });
        } else {
            if (piece.height < DOOR_H || piece.porch) return;
            out.push({ kind: rec.open ? "gap" : "door", a, b, full: [a0, b0], own, sill: 0, head: rec.open ? Math.min(piece.height, 8) : rec.main ? MAIN_DOOR_H : DOOR_H, main: !!rec.main });
        }
    };
    for (const d of g.doors) take(d, "door");
    for (const w of g.windows) take(w, "window");
    return out.sort((p, q) => p.a - q.a);
}

/**
 * A railing along a run, as boxes: a kerb that keeps the rain in, then the style's own
 * infill to 3'5" (NBC asks 1.0 m). `put(s0, s1, y0, y1, t0, t1, material)` places a box
 * along the run; a, b are its ends.
 */
function railing(put, a, b, y, kind) {
    if (b - a < 0.1) return;
    const bars = (step, w, y0, y1, m) => {
        const n = Math.max(1, Math.round((b - a) / step));
        for (let i = 0; i <= n; i++) { const c = a + w / 2 + ((b - a - w) * i) / n; put(c - w / 2, c + w / 2, y + y0, y + y1, -w / 2, w / 2, m); }
    };
    const kerb = (h) => { put(a, b, y, y + h, -T / 2, T / 2, "ext"); };
    if (kind === "solid") { kerb(3.1); put(a, b, y + 3.1, y + 3.28, -T / 2 - 0.06, T / 2 + 0.06, "coping"); }
    else if (kind === "ms") { kerb(0.4); bars(0.4, 0.06, 0.4, 3.3, "steel"); put(a, b, y + 3.3, y + 3.45, -0.1, 0.1, "handrail"); }
    else if (kind === "slats") { kerb(0.4); bars(4.2, 0.16, 0.4, 3.4, "steel"); for (let k = 0; k < 5; k++) put(a, b, y + 0.75 + k * 0.52, y + 0.93 + k * 0.52, -0.05, 0.05, "steel"); put(a, b, y + 3.32, y + 3.45, -0.12, 0.12, "handrail"); }
    else if (kind === "jaali") { kerb(0.6); put(a, b, y + 0.6, y + 3, -0.12, 0.12, "jaali"); put(a, b, y + 3, y + 3.25, -T / 2, T / 2, "coping"); }
    else if (kind === "balustrade") { kerb(0.6); put(a, b, y + 0.6, y + 0.75, -T / 2 - 0.05, T / 2 + 0.05, "trim"); bars(0.62, 0.27, 0.75, 2.85, "column"); put(a, b, y + 2.85, y + 3.2, -T / 2 - 0.06, T / 2 + 0.06, "trim"); }
    else { kerb(0.45); put(a, b, y + 0.45, y + 3.3, -0.035, 0.035, "glassrail"); put(a, b, y + 3.3, y + 3.42, -0.09, 0.09, "steel"); }
}

/**
 * A wall piece as boxes: solid between openings, sill + lintel at them; an
 * outside wall is two half-thickness skins (outside colour / inside white).
 */
function wallBoxes(piece, ops, base, rail = "glass") {
    const solid = [], extra = [];
    const across = (s0, s1, y0, y1, m) => (piece.o === "h"
        ? box(s0, base + y0, piece.at + (m.t0), s1, base + y1, piece.at + (m.t1), m.k)
        : box(piece.at + (m.t0), base + y0, s0, piece.at + (m.t1), base + y1, s1, m.k));
    const lay = (list) => (s0, s1, y0, y1, t0, t1, k) => list.push(across(s0, s1, y0, y1, { k, t0, t1 }));
    // walls run half a thickness past their ends so corners close
    const a = piece.a - (piece.o === "h" ? T / 2 : 0), b = piece.b + (piece.o === "h" ? T / 2 : 0);
    if (piece.rail) { railing(lay(solid), a, b, 0, rail); return { solid, extra }; }
    // the stair's side towards a hall: bars and a timber handrail, open where you step on and off
    if (piece.height < WALL_H && !piece.capped) {
        // between the faces of the walls it meets, not into them
        const end = piece.b - T / 2; let cur = piece.a + T / 2;
        const run = (s0, s1) => {
            if (s1 - s0 < 0.3) return;
            const n = Math.max(1, Math.round((s1 - s0) / 0.42));
            for (let i = 0; i <= n; i++) { const c = s0 + 0.05 + ((s1 - s0 - 0.1) * i) / n; solid.push(across(c - 0.035, c + 0.035, 0, piece.height, { k: "steel", t0: -0.035, t1: 0.035 })); }
            extra.push(across(s0, s1, piece.height, piece.height + 0.14, { k: "handrail", t0: -0.1, t1: 0.1 }));
        };
        for (const op of ops) { run(cur, op.a); cur = Math.max(cur, op.b); }
        run(cur, end);
        return { solid, extra };
    }
    const half = (side) => (side < 0 ? { t0: -T / 2, t1: 0 } : { t0: 0, t1: T / 2 });
    const outer = piece.exterior ? piece.outward : piece.weather;
    const skins = outer
        ? [{ k: "ext", ...half(outer) }, { k: piece.porch ? "ext" : "int", ...half(-outer) }]
        : [{ k: "int", t0: -T / 2, t1: T / 2 }];
    // up to the floor above, so no line of daylight is left at the edge of the slab
    const top = piece.capped ? piece.height : FLOOR_H;
    for (const skin of skins) {
        // inside plaster stops at the middle of the outside wall: it must never show on the outside face
        const c0 = skin.k === "int" && piece.o === "h" ? Math.max(a, piece.lo) : a, c1 = skin.k === "int" && piece.o === "h" ? Math.min(b, piece.hi) : b;
        if (piece.porch) { solid.push(across(c0, c1, PORCH_BEAM, top, skin)); continue; }
        let cur = c0;
        for (const op of ops) {
            if (op.a > cur) solid.push(across(cur, op.a, 0, top, skin));
            if (op.sill > 0) solid.push(across(op.a, op.b, 0, op.sill, skin));
            if (op.head < top) solid.push(across(op.a, op.b, op.head, top, skin));
            cur = op.b;
        }
        if (c1 > cur) solid.push(across(cur, c1, 0, top, skin));
    }
    if (piece.porch) return { solid, extra };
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
            // sashes about 3' wide, and a transom over a tall window
            const n = Math.max(2, Math.round((op.b - op.a) / 3)), bar = (s0, s1, y0, y1) => extra.push(across(s0, s1, y0, y1, { k: "frame", t0: -0.07, t1: 0.07 }));
            if (op.b - op.a > 2.6) for (let i = 1; i < n; i++) { const c = op.a + ((op.b - op.a) * i) / n; bar(c - 0.06, c + 0.06, op.sill, op.head); }
            if (op.head - op.sill > 5.5) bar(op.a, op.b, op.head - 1.35, op.head - 1.23);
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
    const stilt = !flat && floors[0].geometry.rooms.some((r) => r.type === "parking" && /stilt/i.test(r.name));
    // on stilts the whole ground floor is a kerb above the drive, so cars roll in and people walk through
    const plinth = flat || stilt ? 0.5 : PLINTH;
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
    // a car porch is at the level of the drive; the rest of the house stands on its plinth
    const bays = stilt ? [] : g0.rooms.filter((r) => r.type === "parking" && near(r.y, 0));
    const hole = bays[0] && { x: near(bays[0].x, 0) ? -0.25 : bays[0].x + T / 2, y: -0.25, w: 0, d: 0 };
    if (hole) { const r = bays[0]; hole.w = (near(r.x + r.w, W) ? W + 0.25 : r.x + r.w - T / 2) - hole.x; hole.d = r.y + r.d - T / 2 - hole.y; }
    for (const rc of slabMinus({ x: -0.25, y: -0.25, w: W + 0.5, d: D + 0.5 }, flat ? null : hole)) S.boxes.push(box(rc.x, 0, rc.y, rc.x + rc.w, plinth, rc.y + rc.d, "plinth"));
    if (!flat) siteBoxes(S, { W, D, g0, plinth, opts, park: bays[0] || (stilt && g0.rooms.find((r) => r.type === "parking" && near(r.y, 0))) || null });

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
        const F = { index: i, label: fl.label, base, height: FLOOR_H, rooms: [], slab: [], floors: [], walls: { inside: [], front: [], back: [], left: [], right: [] }, detail: [], furniture: [], items: [], stairs: [], walk: null };
        // the deck below: the plinth for the ground floor, else a slab with the stair well open
        if (i > 0) {
            const well = designs[i - 1] ? designs[i - 1].well : null;
            for (const rc of slabMinus({ x: 0, y: 0, w: W, d: D }, well)) F.slab.push(box(rc.x, base - SLAB, rc.y, rc.x + rc.w, base, rc.y + rc.d, "slab"));
        }
        // a clear strip either side of every doorway (2'6": a person and the swinging leaf): furniture keeps out
        const zones = g.doors.map((d) => {
            const a = Math.min(d.a, d.b), b = Math.max(d.a, d.b);
            return d.o === "h" ? { x0: a - 0.25, x1: b + 0.25, z0: d.at - 2.9, z1: d.at + 2.9 } : { x0: d.at - 2.9, x1: d.at + 2.9, z0: a - 0.25, z1: b + 0.25 };
        });
        // …and where you step on and off the stair
        const steps = g.cuts.map((c) => ({ kind: "gap", o: c.o, at: c.at, a: Math.min(c.a, c.b), b: Math.max(c.a, c.b) }));
        for (const c of steps) zones.push(c.o === "h" ? { x0: c.a, x1: c.b, z0: c.at - 2.6, z1: c.at + 2.6 } : { x0: c.at - 2.6, x1: c.at + 2.6, z0: c.a, z1: c.b });
        // doors and windows as lines on the plan, for the Plan view's symbols and for dressing the rooms
        F.openings = [
            ...g.doors.map((d) => ({ kind: d.open ? "gap" : "door", o: d.o, at: r2(d.at), a: r2(Math.min(d.a, d.b)), b: r2(Math.max(d.a, d.b)), main: !!d.main })),
            ...g.windows.map((w) => ({ kind: "window", o: w.o, at: r2(w.at), a: r2(Math.min(w.a, w.b)), b: r2(Math.max(w.a, w.b)), sill: w.sill ?? WIN_SILL, head: w.head ?? WIN_HEAD })),
        ];
        g.rooms.forEach((r, ri) => {
            F.rooms.push({ name: r.name, type: r.type, x: r2(r.x), z: r2(r.y), w: r2(r.w), d: r2(r.d), area: Math.round(r.w * r.d) });
            if (i === 0 && r === bays[0] && !flat) F.floors.push(box(hole.x, 0, hole.y, hole.x + hole.w, PORCH_Y, hole.y + hole.d, "floor:paver"));
            else if (!(i > 0 && r.type === "stairs")) F.floors.push(box(r.x, base, r.y, r.x + r.w, base + 0.03, r.y + r.d, `floor:${FLOOR_FINISH[r.type] || "tile"}`));
            // real pieces for the viewer to model, and the same pieces as solids (walk grid, light, plan)
            const porch = i === 0 && r === bays[0] && !flat;
            const own = porch ? null : itemsFor(opts.decor, i, r), ours = porch ? carInPorch(r, W, opts.setbacks?.front || 0) : furnishRoom(r, zones, [...F.openings, ...steps]), pieces = own || ours;
            // the planner's furniture, for a room furnished by hand to go back to
            if (own) (F.asPlanned = F.asPlanned || {})[ri] = ours.map((p) => ({ ...p, room: ri }));
            F.items.push(...pieces.map((p) => ({ ...p, room: ri })));
            F.furniture.push(...boxesOf(pieces, porch ? PORCH_Y - 0.03 : base));
        });
        const stops = [];       // what a walker is stopped by: a railing stops you the same whatever it is made of
        for (const piece of wallPieces(g)) {
            const ops = openingsOn(piece, g);
            const { solid, extra } = wallBoxes(piece, ops, base, opts.rail);
            stops.push(...(piece.rail ? [piece.o === "h" ? box(piece.a, base, piece.at - 0.2, piece.b, base + 3.4, piece.at + 0.2, "rail") : box(piece.at - 0.2, base, piece.a, piece.at + 0.2, base + 3.4, piece.b, "rail")] : piece.exterior ? [...solid, ...extra] : solid));
            // …and glass down to the floor is still a window, not a way out
            for (const op of ops) if (op.kind === "window") stops.push(piece.o === "h" ? box(op.a, base, piece.at - T / 2, op.b, base + 5, piece.at + T / 2, "pane") : box(piece.at - T / 2, base, op.a, piece.at + T / 2, base + 5, op.b, "pane"));
            if (piece.exterior) {
                // the whole outside wall — both skins, its windows and sunshades —
                // belongs to its facade, so the dollhouse cutaway lowers it as one
                F.walls[piece.facade].push(...solid, ...extra);
            } else {
                F.walls.inside.push(...solid);
                F.detail.push(...extra);
            }
        }
        // on stilts: the building's columns, each on its own face of the house, the inner ones among the cars
        if (i === 0) for (const c of new Map(g.rooms.flatMap((r) => r.columns || []).map((q) => [`${q.x},${q.y}`, q])).values()) {
            const x0 = c.x < 1 ? -T / 2 : c.x > W - 1 ? W + T / 2 - c.b : c.x - c.b / 2, z0 = c.y < 1 ? -T / 2 : c.y > D - 1 ? D + T / 2 - c.d : c.y - c.d / 2;
            const face = c.y < 1 ? F.walls.front : c.y > D - 1 ? F.walls.back : c.x < 1 ? F.walls.left : c.x > W - 1 ? F.walls.right : F.walls.inside;
            const col = box(x0, 0, z0, x0 + c.b, base + FLOOR_H - SLAB, z0 + c.d, "ext");
            face.push(col); stops.push(col);
        }
        // the porch's columns, at the corners of the house it holds up
        if (i === 0 && bays[0] && !flat) {
            const r = bays[0], c = 1.15, z0 = -T / 2;
            for (const [on, x0] of [[near(r.x, 0), -T / 2], [near(r.x + r.w, W), W + T / 2 - c]]) if (on) F.walls.front.push(box(x0, 0, z0, x0 + c, base + PORCH_BEAM, z0 + c, "ext"));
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
        // the guard over the well gives way where the next flight starts: that flight covers the well
        if (designs[i - 1]) F.stairs.push(...designs[i - 1].upper.filter((b) => !(designs[i] && (b[6] === "steel" || b[6] === "handrail"))));
        // walking: the stair bay is the stairs' business — free only where you stand on a floor
        const bay = sr ? { x: sr.x + 0.2, z: sr.y + 0.2, w: sr.w - 0.4, d: sr.d - 0.4 } : null;
        F.walk = walkGrid(W, D, stops, base, {
            soft: F.furniture,
            block: [...(bay && (designs[i] || designs[i - 1]) ? [bay] : []), ...(i === 0 && bays[0] && !flat ? [{ x: bays[0].x, z: bays[0].y, w: bays[0].w, d: bays[0].d }] : [])],
            // …and through the opening itself, from the hall onto the stair
            free: [...(designs[i]?.footArea || []), ...(designs[i - 1]?.arrivalArea || []), ...throughCuts(g.cuts)],
        });
        F.stairRoom = sr ? { x: r2(sr.x), z: r2(sr.y), w: r2(sr.w), d: r2(sr.d) } : null;
        // the climb from this floor, for the walker (local frame + where to stand)
        F.stair = designs[i] ? { ...designs[i].walk, foot: designs[i].foot, head: designs[i].head, to: i + 1, report: stairsReport.find((x) => x.floor === fl.label) } : null;
        out.floors.push(F);
    });

    // ── the roof: over the rooms, never over a terrace; its slab, parapet and stair headroom ──
    const R = out.roof, top = baseOf(floors.length), last = floors[floors.length - 1].geometry;
    const lastStair = last.rooms.find((r) => r.type === "stairs");
    const topDesign = terrace ? designs[floors.length - 1] : null;
    const roofWell = !terrace ? null : topDesign ? topDesign.well : lastStair;
    const under = last.rooms.filter((r) => flat || !isTerrace(r));
    const shape = roofShape(under.length ? under : [{ x: 0, y: 0, w: W, d: D }]);
    R.edges = shape.edges; R.main = shape.main;
    for (const rc of shape.rects.flatMap((q) => slabMinus(q, roofWell && overlap(q, roofWell)))) R.boxes.push(box(rc.x, top - SLAB, rc.y, rc.x + rc.w, top, rc.y + rc.d, "slab"));
    if (topDesign) R.boxes.push(...topDesign.upper);
    if (terrace) {
        const s = lastStair, HEAD = 8.2;
        R.boxes.push(...parapet(shape.edges, top, opts.parapet || "plain", s));
        if (s) {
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
            // light on the last flight: a strip in the wall across from the door
            const d = cabin.doors[0], far = d.o === "h" ? (near(d.at, s.y) ? s.y + s.d : s.y) : (near(d.at, s.x) ? s.x + s.w : s.x), c = d.o === "h" ? s.x + s.w / 2 : s.y + s.d / 2;
            cabin.windows.push({ o: d.o, at: far, a: c - 1.5, b: c + 1.5, sill: 4.5, head: 6.5 });
            for (const piece of wallPieces(cabin)) {
                const p = { ...piece, exterior: true, outward: piece.outward || 1, height: HEAD, capped: true };
                const { solid, extra } = wallBoxes(p, openingsOn(p, cabin), top);
                R.boxes.push(...solid, ...extra.filter((b) => b[6] !== "shade"));
            }
            // a thin flat roof that shades the door; the water tank sits below its line, out of sight
            R.boxes.push(box(s.x - 1.1, top + HEAD, s.y - 1.1, s.x + s.w + 1.1, top + HEAD + 0.4, s.y + s.d + 1.1, "slab"));
            R.cabin = { x: r2(s.x), z: r2(s.y), w: r2(s.w), d: r2(s.d), top: r2(top + HEAD + 0.4), door: { o: d.o, at: r2(d.at), a: r2(d.a), b: r2(d.b) } };
        }
        // the terrace is walkable: parapets and the cabin walls block, the arrival landing is open
        const bay = s ? { x: s.x + 0.2, z: s.y + 0.2, w: s.w - 0.4, d: s.d - 0.4 } : null;
        const m = shape.main;
        R.walk = walkGrid(W, D, R.boxes.filter((b) => b[6] !== "slab" && b[6] !== "tread"), top, { block: [...(bay ? [bay] : []), ...shape.gaps.map((q) => ({ x: q.x, z: q.y, w: q.w, d: q.d }))], free: topDesign ? [...topDesign.arrivalArea, ...throughCuts(topDesign.cuts.above)] : [] });
        R.rooms = [{ name: "Terrace", type: "terrace", x: r2(m.x), z: r2(m.y), w: r2(m.w), d: r2(m.d), area: Math.round(shape.area) }];
        R.stairRoom = s ? { x: r2(s.x), z: r2(s.y), w: r2(s.w), d: r2(s.d) } : null;
    }

    out.stairs = stairsReport;
    out.camera = { target: [W / 2, plinth + (floors.length * FLOOR_H) / 2, D / 2], radius: Math.max(W, D, floors.length * FLOOR_H) * 2.1 };
    return out;
}

/** The part of a hole that lies in a rectangle, or null. */
function overlap(q, h) {
    const x = Math.max(q.x, h.x), y = Math.max(q.y, h.y), w = Math.min(q.x + q.w, h.x + h.w) - x, d = Math.min(q.y + q.d, h.y + h.d) - y;
    return w > EPS && d > EPS ? { x, y, w, d } : null;
}

/**
 * The outline of some rooms taken together: { rects } that tile them, { gaps } the
 * rest of their bounding box, { edges } along the outside [{o, at, a, b, out}] with
 * `out` −1 / +1 the way the open side lies, and { main } the biggest rectangle inside.
 */
function roofShape(rooms) {
    const snap = (v) => Math.round(v * 20) / 20, cuts = (list) => [...new Set(list.map(snap))].sort((a, b) => a - b);
    const xs = cuts(rooms.flatMap((r) => [r.x, r.x + r.w])), ys = cuts(rooms.flatMap((r) => [r.y, r.y + r.d]));
    const nx = xs.length - 1, ny = ys.length - 1;
    const inn = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => { const x = (xs[i] + xs[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2; return rooms.some((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.d); }));
    // slivers left between rooms by rounding belong to the roof
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (!inn[j][i] && (xs[i + 1] - xs[i] < 0.3 || ys[j + 1] - ys[j] < 0.3)) inn[j][i] = !!((inn[j][i - 1] && inn[j][i + 1]) || (inn[j - 1] && inn[j + 1] && inn[j - 1][i] && inn[j + 1][i]));
    const at = (i, j) => i >= 0 && j >= 0 && i < nx && j < ny && inn[j][i];
    const tile = (want) => {
        const done = inn.map((row) => row.map(() => false)), out = [];
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
            if (done[j][i] || at(i, j) !== want) continue;
            let e = i; while (e + 1 < nx && !done[j][e + 1] && at(e + 1, j) === want) e++;
            let f = j; while (f + 1 < ny && Array.from({ length: e - i + 1 }, (_, k) => i + k).every((k) => !done[f + 1][k] && at(k, f + 1) === want)) f++;
            for (let y = j; y <= f; y++) for (let x = i; x <= e; x++) done[y][x] = true;
            out.push({ x: xs[i], y: ys[j], w: xs[e + 1] - xs[i], d: ys[f + 1] - ys[j] });
        }
        return out;
    };
    const edges = [];
    const add = (o, line, a, b, out) => { const l = edges[edges.length - 1]; if (l && l.o === o && l.at === line && l.out === out && near(l.b, a)) l.b = b; else edges.push({ o, at: line, a, b, out }); };
    for (let j = 0; j <= ny; j++) for (const s of [-1, 1]) for (let i = 0; i < nx; i++) if (at(i, s < 0 ? j : j - 1) && !at(i, s < 0 ? j - 1 : j)) add("h", ys[j], xs[i], xs[i + 1], s);
    for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) for (let j = 0; j < ny; j++) if (at(s < 0 ? i : i - 1, j) && !at(s < 0 ? i - 1 : i, j)) add("v", xs[i], ys[j], ys[j + 1], s);
    let main = null;
    for (let i = 0; i < nx; i++) for (let e = i; e < nx; e++) for (let j = 0; j < ny; j++) for (let f = j; f < ny; f++) {
        const w = xs[e + 1] - xs[i], d = ys[f + 1] - ys[j];
        if (main && w * d <= main.w * main.d) continue;
        let all = true; for (let y = j; y <= f && all; y++) for (let x = i; x <= e && all; x++) all = inn[y][x];
        if (all) main = { x: xs[i], y: ys[j], w, d };
    }
    const rects = tile(true);
    return { rects, gaps: tile(false), edges, main, area: rects.reduce((n, q) => n + q.w * q.d, 0) };
}

/** The wall or railing round a flat roof, along its real outline; the stair headroom takes its place where it stands on the edge. */
function parapet(edges, top, kind, cabin = null) {
    const out = [];
    for (const e of edges) {
        // "front-glass": that railing towards the road, plain walls round the rest
        const look = String(kind).startsWith("front-") ? (e.o === "h" && e.out < 0 ? kind.slice(6) : "plain") : kind;
        let runs = [[e.a - T / 2, e.b + T / 2]];
        if (cabin) {
            const [c0, c1, l0, l1] = e.o === "h" ? [cabin.x, cabin.x + cabin.w, cabin.y, cabin.y + cabin.d] : [cabin.y, cabin.y + cabin.d, cabin.x, cabin.x + cabin.w];
            if (near(e.at, l0) || near(e.at, l1)) runs = runs.flatMap(([a, b]) => [[a, Math.min(b, c0 - T / 2)], [Math.max(a, c1 + T / 2), b]].filter(([p, q]) => q - p > 0.4));
        }
        const put = (s0, s1, y0, y1, t0, t1, m) => out.push(e.o === "h" ? box(s0, y0, e.at + t0, s1, y1, e.at + t1, m) : box(e.at + t0, y0, s0, e.at + t1, y1, s1, m));
        for (const [a, b] of runs) {
            if (look === "plain") { put(a, b, top, top + PARAPET, -T / 2, T / 2, "ext"); put(a - 0.05, b + 0.05, top + PARAPET, top + PARAPET + 0.16, -T / 2 - 0.05, T / 2 + 0.05, "coping"); }
            else if (look === "merlon") {
                put(a, b, top, top + 2.6, -T / 2, T / 2, "ext"); put(a, b, top + 2.6, top + 2.8, -T / 2 - 0.08, T / 2 + 0.08, "trim");
                for (let c = a + 0.3; c < b - 0.8; c += 1.7) put(c, c + 0.85, top + 2.8, top + 3.9, -T / 2, T / 2, "ext");
            } else railing(put, a, b, top, look);
        }
    }
    return out;
}

const PORCH_Y = 0.35;      // the porch floor: a kerb's height over the drive

/** The floor right under each stair opening, wall line and all (walkGrid keeps a quarter foot off its edges). */
const throughCuts = (cuts) => (cuts || []).map((c) => { const a = Math.min(c.a, c.b) + 0.35, w = Math.abs(c.b - c.a) - 0.7; return c.o === "h" ? { x: a, z: c.at - 1, w, d: 2 } : { x: c.at - 1, z: a, w: 2, d: w }; }).filter((q) => q.w > 0.6 && q.d > 0.6);

/** The family's hatchback, backed in: its nose may stand out over the drive, never past the gate. */
function carInPorch(r, W, yard) {
    const w = 5.7, back = r.y + r.d - 1.5, d = Math.min(12, back + Math.max(0, yard - 2.2));
    if (r.w < w + 1.6 || d < 10.8) return [];
    const x = r.x + r.w / 2 + (near(r.x, 0) ? -0.4 : near(r.x + r.w, W) ? 0.4 : 0);
    return [{ k: "car", x: r2(x), z: r2(back - d / 2), w, d: r2(d), h: 4.9, r: 0, y: PORCH_Y }];
}

/**
 * The plot the way it is finished in a layout: a low compound wall with a metal
 * screen over it on the road side, plain walls on the other three, a sliding gate
 * run back on its track, a paved drive to the porch, a path across to wide granite
 * steps at the main door, planting beds left open for the garden.
 */
function siteBoxes(S, { W, D, g0, plinth, opts, park }) {
    const sb = opts.setbacks || { front: 0, side: 0, rear: 0 }, put = (...b) => S.boxes.push(box(...b));
    const PW = opts.plot?.width || W + 2 * (sb.side || 3), PD = opts.plot?.depth || D + (sb.front || 5) + (sb.rear || 3);
    const px0 = -(sb.side || 0), px1 = px0 + PW, pz0 = -(sb.front || 0), pz1 = pz0 + PD;
    put(px0, -0.1, pz0, px1, 0, pz1, "grass");
    put(px0 - 6, -0.12, pz0 - 16, px1 + 6, -0.02, pz0 - 1, "road");
    put(px0 - 6, -0.1, pz0 - 1, px1 + 6, 0.05, pz0, "paver");
    const main = g0.doors.find((d) => d.main && d.o === "h" && near(d.at, 0)), md = main ? (main.a + main.b) / 2 : null;
    const gx = park ? park.x + park.w / 2 : md ?? W / 2, gw = park ? Math.min(11, park.w + 0.5) : 6, g0x = gx - gw / 2, g1x = gx + gw / 2;
    const roomy = sb.front > 2.5;
    // three plain sides
    const cw = 0.5, ch = 5;
    put(px0, 0, pz1 - cw, px1, ch, pz1, "compound"); put(px0, 0, pz0 + cw, px0 + cw, ch, pz1 - cw, "compound"); put(px1 - cw, 0, pz0 + cw, px1, ch, pz1 - cw, "compound");
    // the road side: a low wall, piers, and flat bars across between them
    for (const [a, b] of [[px0, g0x - 1.3], [g1x + 1.3, px1]]) {
        if (b - a < 0.6) continue;
        put(a, 0, pz0, b, 2.3, pz0 + cw, "compound"); put(a, 2.3, pz0 - 0.06, b, 2.42, pz0 + cw + 0.06, "coping");
        const n = Math.max(1, Math.round((b - a) / 7));
        for (let i = 0; i <= n; i++) { const c = Math.min(b - 0.12, Math.max(a + 0.12, a + ((b - a) * i) / n)); put(c - 0.12, 2.42, pz0 + 0.13, c + 0.12, 5, pz0 + 0.37, "steel"); }
        for (let k = 0; k < 5; k++) put(a, 2.72 + k * 0.48, pz0 + 0.21, b, 2.95 + k * 0.48, pz0 + 0.27, "steel");
    }
    for (const x of [g0x - 1.3, g1x]) { put(x, 0, pz0 - 0.25, x + 1.3, 5.9, pz0 + 1.05, "gatepier"); put(x + 0.4, 4.3, pz0 - 0.33, x + 0.9, 5.2, pz0 - 0.25, "lamp"); }
    // the gate, run back along the longer stretch of wall and left most of the way open
    if (gw > 7 && roomy) {
        const right = px1 - g1x > g0x - px0, open = Math.min(gw * 0.72, (right ? px1 - g1x : g0x - px0) - 0.6), x0 = right ? g0x + open : g0x - open, x1 = x0 + gw, z = pz0 + 1.2;
        put(x0, 0.15, z, x1, 0.4, z + 0.16, "steel"); put(x0, 5.2, z, x1, 5.45, z + 0.16, "steel");
        for (const x of [x0, (x0 + x1) / 2 - 0.1, x1 - 0.2]) put(x, 0.15, z, x + 0.2, 5.45, z + 0.16, "steel");
        for (let k = 0; k < 9; k++) put(x0 + 0.2, 0.55 + k * 0.51, z + 0.04, x1 - 0.2, 0.95 + k * 0.51, z + 0.12, "slat");
    }
    if (sb.front > 0) put(g0x + 0.4, 0, pz0, g1x - 0.4, 0.06, 0, "paver");
    if (main && opts.steps !== false) {
        // a landing at the door and wide steps down, as deep as the front yard lets them be
        const room = Math.max(2.4, sb.front - 1.4), land = Math.min(3.6, room - 1.8), n = 4, run = Math.min(1.05, (room - land) / (n - 1)), w0 = main.a - 1.4, w1 = main.b + 1.4;
        for (let k = 0; k < n; k++) {
            const y = (plinth * (n - k)) / n, z = land + k * run;
            put(w0, 0, k ? -(z) : -land, w1, y - 0.12, k ? -(z - run) : 0, "plinth"); put(w0 - 0.06, y - 0.12, -(z) - 0.08, w1 + 0.06, y, k ? -(z - run) : 0, "tread");
        }
        // the path from the drive to the steps
        const far = land + (n - 1) * run, z1 = -far, z0 = Math.max(pz0 + 1.4, z1 - 3.2);
        if (z1 - z0 > 1 && (md < g0x || md > g1x)) put(Math.min(gx, w0), 0, z0, Math.max(gx, w1), 0.055, z1, "paver");
    }
    // a small tree in one front corner, away from the gate and the door, and bigger ones behind
    const cx = (gx + (md ?? gx)) / 2 > (px0 + px1) / 2 ? px0 + 2.4 : px1 - 2.4;
    for (const [tx, tz] of [[cx, pz0 + 2.6], [px0 + 2.5, pz1 - 2.5], [px1 - 2.5, pz1 - 2.5]]) {
        const clearOf = tx < -1.5 || tx > W + 1.5 || tz < -1.5 || tz > D + 1.5;
        if (!clearOf || (tz < 0 && (Math.abs(tx - gx) < gw / 2 + 2 || (md != null && Math.abs(tx - md) < 5)))) continue;
        S.shapes.push({ t: "cyl", x: tx, z: tz, r: tz < 0 ? 0.2 : 0.35, y0: 0, y1: tz < 0 ? 3 : 5, m: "trunk" }, { t: "sph", x: tx, z: tz, r: 3.2, y: 7.2, m: "leaf" });
    }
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

module.exports = { dollhouse, wallPieces, openingsOn, walkGrid, railing, parapet, PARAPET, FLOOR_H, WALL_H, T, PLINTH };
