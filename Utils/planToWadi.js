/**
 * Our drawn plan → a Wadi design (`HouseConfig`, wadi_version 2), so the Wadi
 * engine (MIT, github.com/bijoor/wadi, forked at keerthikds-wq/wadi) can show
 * it as a real 3D model with dimensioned plans, elevations and roof drawings.
 *
 * The input is exactly what the floor-plan tool already draws and the 3D views
 * already read: one `geometry` per floor from planDrawing.floorPlanSvg —
 *   rooms   {name, type, x, y, w, d}        feet; x from the left, y back from the road
 *   doors   {o:'h'|'v', at, a, b, main?, open?}   a wall line and the span cut in it
 *   windows {o, at, a, b}
 * so the model shows the same rooms, doors and windows as the drawing. Nothing
 * is re-planned here and nothing is guessed: what doesn't fit is reported.
 *
 * Wadi's frame: 10 units = 1 ft, X east, Y DOWN, Z up; "center" convention
 * (a room's x/y/width/length are wall centrelines, so rooms simply abut — which
 * is exactly our plan, whose room edges ARE the wall lines). The road side is
 * put at the bottom (largest Y).
 *
 * Shared walls: Wadi unions coincident walls into one solid, so every room
 * keeps all four sides. A door through a shared wall is a real door on the
 * room it serves and a frameless `gap` on the room behind it — the hole is
 * clean however the engine cuts it, and only one leaf is drawn.
 *
 * Staircases are checked against the builder's rule inside NBC 2016 (riser ≤ 7",
 * tread ≥ 10") before one is placed; a stair room too small for a code
 * stair is left as an open well and named in `issues`, never squeezed.
 */

const U = 10;                 // wadi units per foot
// Whole units (1.2"). Snapping matters, not just tidiness: Wadi unions wall
// rectangles with @flatten-js, whose boolean fails on walls that NEARLY
// coincide (146.479 vs 146.48). Equal plan values round to equal units, so
// walls that meet on paper meet exactly in the model.
const FT = (v) => Math.round(v * U);
const EPS = 0.06;             // feet; plan coordinates are drawn, not typed

// Indian residential defaults (feet)
const FLOOR_H = 10;           // floor to floor
const WALL_H = 9.5;           // floor to ceiling
const SLAB_T = 0.5;           // 6" RCC
const WALL_T = 0.75;          // 9" brick
const PLINTH_H = 2;
const PARAPET_H = 3.5;        // terrace parapet (≥ 1 m)
const DOOR_H = 7, MAIN_DOOR_H = 7.5;
const WIN_H = 4, WIN_SILL = 3;
const VENT_H = 2, VENT_SILL = 5;   // bathroom ventilator
const RAIL_H = 3.5;           // balcony / sit-out wall

// The builder's rule, inside NBC 2016 Part 4 (riser ≤ 190 mm, tread ≥ 250 mm):
// riser ≤ 7" (178 mm), tread ≥ 10" (254 mm), flights 3'0"–3'6" wide — the same
// rule Utils/stairDesign builds the 3D stair to, so the two never disagree.
const MAX_RISER = 7 / 12, MIN_TREAD = 10 / 12;
const MIN_FLIGHT = 3, MAX_FLIGHT = 3.5;
const MIN_COMMON_FLIGHT = 3;

const PRIVATE = new Set(["bedroom", "master_bedroom", "bathroom", "toilet", "kitchen", "pooja", "store", "study", "utility"]);
const WET = new Set(["bathroom", "toilet"]);
const OPEN_SIDED = new Set(["balcony", "sitout"]);
const ROOM_TYPE = { master_bedroom: "bedroom", sitout: "verandah", stairs: "staircase" };

const near = (a, b) => Math.abs(a - b) < EPS;
const slug = (s) => String(s || "Room").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "") || "Room";

/**
 * Will a code staircase fit in this box (feet)? Returns the layout or why not.
 * Dog-leg first (two flights side by side across the short side, landing at
 * the far end), then a single straight flight along the long side. A flight
 * of n risers has n − 1 treads: its last riser lands on the landing or floor.
 */
function stairFit(boxW, boxL, rise, { common = false } = {}) {
    const steps = Math.ceil(rise / MAX_RISER - 1e-9);
    const minFlight = common ? MIN_COMMON_FLIGHT : MIN_FLIGHT;
    const dogLegRun = (Math.ceil(steps / 2) - 1) * MIN_TREAD;   // the longer flight
    const across = Math.min(boxW, boxL), along = Math.max(boxW, boxL);
    // flights to 3'6" (a wider bay widens the well), narrowed towards 3' when the run is short
    const flight = Math.min(across / 2, MAX_FLIGHT, Math.max(minFlight, along - dogLegRun));
    if (flight >= minFlight && dogLegRun + flight <= along + 1e-9) {
        return { ok: true, kind: "dog-leg", steps, riser: rise / steps, tread: MIN_TREAD, flight };
    }
    if (across >= minFlight && (steps - 1) * MIN_TREAD <= along + 1e-9) {
        return { ok: true, kind: "straight", steps, riser: rise / steps, tread: MIN_TREAD, flight: across };
    }
    // the smallest box that would hold a dog-leg, for an actionable message
    const needAcross = 2 * minFlight;
    const needAlong = dogLegRun + minFlight;
    return { ok: false, steps, need: { across: needAcross, along: needAlong } };
}

/**
 * How many flights Wadi's box model will split this stair into (mirrors
 * expandStaircaseBox): the fewest whose run plus a landing at BOTH ends fits
 * the box. Our dog-leg check lets the approach be the hall outside the box,
 * so a bay that is a 2-flight dog-leg on site can draw as a compact 4-flight
 * switchback in the model — reported, not hidden.
 */
function wadiFlights(boxW, boxL, steps, tread) {
    const across = boxL >= boxW ? boxW : boxL, along = Math.max(boxW, boxL);
    const landing = Math.max(0.1, across / 2);
    for (let nf = 1; nf <= steps; nf++) {
        if (nf >= 2 && Math.ceil(steps / nf) < 2) break;
        if ((Math.ceil(steps / nf) - 1) * tread + 2 * landing <= along + 1e-6) return nf;
    }
    return null;
}

const ftIn = (f) => { const i = Math.round(f * 12); return `${Math.floor(i / 12)}'${i % 12 ? `${i % 12}"` : ""}`; };

/**
 * @param floors   [{label, geometry}]  ground first, as drawn
 * @param opts     {name, plot:{width,depth}, setbacks:{front,side,rear}, kind}
 * @returns        {config, issues, stairs, skipped}
 */
function planToWadi(floors, opts = {}) {
    if (!Array.isArray(floors) || !floors.length || !floors[0].geometry) throw new Error("planToWadi: no floor geometry");
    const g0 = floors[0].geometry;
    const W = g0.width, D = g0.depth;
    const flat = opts.kind === "flat";
    const issues = [];
    const stairs = [];
    const skipped = [];   // openings deliberately not placed, with why

    // Plan feet → wadi units. Wadi's FRONT elevation is its north face (top of
    // its plan, Y = 0), so the road side goes to the top — our plan turned
    // 180° (a rotation, not a mirror): wadi x = W − x, wadi y = y. Sizes are
    // edge minus edge, so neighbours that touch on paper touch in the model.
    const X = (x) => FT(W - x);
    const Y = (y) => FT(y);
    const rectOf = (r) => {
        const x0 = X(r.x + r.w), x1 = X(r.x), y0 = Y(r.y), y1 = Y(r.y + r.d);
        return { x: x0, y: y0, width: x1 - x0, length: y1 - y0 };
    };

    const out = {
        wadi_version: 2,
        coord_convention: "center",
        defaults: { floor_height: FT(FLOOR_H), wall_height: FT(WALL_H), slab_thickness: FT(SLAB_T), wall_thickness: FT(WALL_T) },
        units: { system: "feet_inches", per_unit: U },
        template: { title: opts.name || "Bricks Agent plan", blurb: "Drawn by Bricks Agent from the builder's brief." },
        floors: [],
    };

    // ── the plot (required by Wadi), then the plinth floor ──
    const sb = flat ? { front: 0, side: 0, rear: 0 } : (opts.setbacks || { front: 0, side: 0, rear: 0 });
    const PW = flat ? W : (opts.plot?.width || W), PD = flat ? D : (opts.plot?.depth || D);
    // The plot's corner in the building's frame: the road (front setback) is
    // at the top; our left side (setback `side`, at x = 0) is wadi's east, so
    // the plot reaches west by whatever is left of its width.
    const westGap = Math.max(0, PW - W - sb.side);
    out.site = { reference_x: FT(-westGap), reference_y: FT(-sb.front), plot_width: FT(PW), plot_length: FT(PD) };

    const plinthObjs = [];
    if (!flat) {
        plinthObjs.push({ type: "ground", name: "Plot", layer: "ground", x: FT(-westGap), y: FT(-sb.front), width: FT(PW), length: FT(PD) });
        plinthObjs.push({ type: "plinth", name: "Plinth", layer: "plinth", x: 0, y: 0, width: FT(W), length: FT(D), height: FT(PLINTH_H) });
    }
    out.floors.push({ floor_number: 0, name: flat ? "Base" : "Plinth", height: flat ? 1 : FT(PLINTH_H), objects: plinthObjs });

    // stair rooms per floor (our planner stacks them on the same spot)
    const stairRoom = (g) => g.rooms.find((r) => r.type === "stairs") || null;
    const hasUpper = (i) => i < floors.length - 1;
    const terraceStair = !flat && floors.length > 1 && stairRoom(floors[floors.length - 1].geometry);

    floors.forEach((fl, i) => {
        const g = fl.geometry;
        const objs = [];

        // the floor's own deck, with the well of the stair that arrives from below
        const below = i > 0 ? stairRoom(floors[i - 1].geometry) : null;
        objs.push(...slabMinus({ x: 0, y: 0, w: W, d: D }, below, `${slug(fl.label)}_slab`));

        // rooms with all four walls; openings attached below
        const rooms = g.rooms.map((r) => {
            const o = { type: "room", name: uniqueName(slug(r.name), objs), room_type: ROOM_TYPE[r.type] || r.type, ...rectOf(r), walls: { north: {}, south: {}, east: {}, west: {} } };
            objs.push(o);
            return { r, o };
        });

        // sides on the building edge, and low walls for open-sided rooms
        for (const { r, o } of rooms) {
            // turned 180°: the road edge (plan y = 0) is north, our left (x = 0) is east
            const ext = { north: near(r.y, 0), south: near(r.y + r.d, D), west: near(r.x + r.w, W), east: near(r.x, 0) };
            if (OPEN_SIDED.has(r.type)) for (const s of Object.keys(ext)) if (ext[s]) o.walls[s].height = FT(RAIL_H);
            if (r.type === "stairs") {
                // a stairwell is open to the landing it serves: no walls toward rooms
                for (const s of Object.keys(ext)) if (!ext[s]) o.walls[s] = { height: FT(RAIL_H) };
            }
        }

        // doors (an open front, like parking, is a frameless gap)
        for (const d of g.doors) {
            const hosts = hostsOf(rooms, d);
            if (!hosts.length) { issues.push(`${fl.label}: a door at ${ftIn(d.at)} doesn't sit on any room wall — left out.`); continue; }
            // Wadi cuts one opening through every coincident wall, so a door
            // lives on ONE room: the one it serves (the private side), and a
            // second opening on the room behind would collide with it (rule C6).
            // A railing-height wall (stair well, balcony) is already open above.
            const height = FT(d.main ? MAIN_DOOR_H : DOOR_H);
            const tall = hosts.filter((h) => !(h.o.walls[h.side].height && h.o.walls[h.side].height < height));
            if (!tall.length) { skipped.push({ floor: fl.label, what: "door", room: hosts[0].r.name, why: "its wall is a railing — already open" }); continue; }
            const h = tall.find((x) => PRIVATE.has(x.r.type)) || tall[0];
            const kind = d.open ? "gap" : "door";
            const wall = h.o.walls[h.side];
            wall.openings = [...(wall.openings || []), {
                kind, name: nextName(h.o, d.main ? "Main_Door" : kind === "gap" ? "Opening" : "Door"),
                anchor: "center", ...clearSpan(h, d.b - d.a), height,
            }];
        }

        // windows (exterior walls only, so one room each); bathrooms get ventilators
        for (const w of g.windows) {
            const hosts = hostsOf(rooms, w);
            if (!hosts.length) { issues.push(`${fl.label}: a window at ${ftIn(w.at)} doesn't sit on any room wall — left out.`); continue; }
            const h = hosts[0];
            const vent = WET.has(h.r.type);
            const wallSide = h.o.walls[h.side];
            if (wallSide.height && wallSide.height < FT(WIN_SILL + WIN_H)) {
                skipped.push({ floor: fl.label, what: "window", room: h.r.name, why: `its wall is a ${ftIn(wallSide.height / U)} railing — open above` });
                continue;
            }
            wallSide.openings = [...(wallSide.openings || []), {
                kind: "window", name: nextName(h.o, vent ? "Ventilator" : "Window"),
                anchor: "center", ...clearSpan(h, Math.min(w.b - w.a, vent ? 2 : 99)),
                height: FT(w.head != null ? w.head - w.sill : vent ? VENT_H : WIN_H), sill_height: FT(w.sill != null ? w.sill : vent ? VENT_SILL : WIN_SILL),
            }];
        }

        // the staircase up from this floor (to the floor above, or to the terrace)
        const sr = stairRoom(g);
        if (sr && (hasUpper(i) || (i === floors.length - 1 && terraceStair))) {
            const st = staircaseIn(sr, `${fl.label}`, opts.kind === "rental");
            if (st.object) objs.push(st.object);
            stairs.push({ floor: fl.label, size: `${ftIn(sr.w)} × ${ftIn(sr.d)}`, ...st.report });
            if (!st.report.ok) issues.push(st.report.message);
        }

        out.floors.push({ floor_number: i + 1, name: fl.label, objects: objs });
    });

    // ── terrace: deck, parapet, and a headroom cabin over the stair ──
    if (!flat) {
        const top = floors[floors.length - 1].geometry;
        const sr = stairRoom(top);
        const objs = [...slabMinus({ x: 0, y: 0, w: W, d: D }, sr, "Terrace_slab")];
        const P = FT(PARAPET_H);
        const [x0, y0, x1, y1] = [0, 0, FT(W), FT(D)];   // y0 = the road side
        objs.push(
            { type: "wall", name: "Parapet_road_side", start_x: x0, start_y: y0, end_x: x1, end_y: y0, height: P },
            { type: "wall", name: "Parapet_rear", start_x: x0, start_y: y1, end_x: x1, end_y: y1, height: P },
            { type: "wall", name: "Parapet_west", start_x: x0, start_y: y0, end_x: x0, end_y: y1, height: P },
            { type: "wall", name: "Parapet_east", start_x: x1, start_y: y0, end_x: x1, end_y: y1, height: P },
        );
        if (sr) {
            const cabin = { type: "room", name: "Stair_headroom", room_type: "staircase", ...rectOf(sr), walls: { north: {}, south: {}, east: {}, west: {} } };
            // its door opens onto the terrace: a side that isn't on the building edge
            const side = !near(sr.y, 0) ? "north" : !near(sr.y + sr.d, D) ? "south" : !near(sr.x + sr.w, W) ? "west" : "east";
            const along = side === "north" || side === "south" ? sr.w : sr.d;
            cabin.walls[side].openings = [{ kind: "door", name: "Terrace_Door", anchor: "center", offset: 0, width: FT(Math.min(3, along - 1.5)), height: FT(DOOR_H) }];
            objs.push(cabin);
        }
        out.floors.push({ floor_number: floors.length + 1, name: "Terrace", objects: objs });
        if (sr) {
            // a flat RCC roof over the stair cabin, on its own floor (Wadi's roof convention)
            const r = rectOf(sr);
            const alongX = r.width >= r.length;
            const cx = r.x + r.width / 2, cy = r.y + r.length / 2;
            out.floors.push({ floor_number: floors.length + 2, name: "Headroom roof", objects: [{
                type: "roof", roof_type: "flat", name: "Headroom_roof", min_overhang: FT(0.5),
                segments: [{ id: "seg0",
                    start: alongX ? [r.x, cy] : [cx, r.y], end: alongX ? [r.x + r.width, cy] : [cx, r.y + r.length],
                    width: alongX ? r.length : r.width }],
            }] });
        }
    }

    return { config: out, issues, stairs, skipped };

    // ── helpers that need the plan frame ──

    /**
     * An opening's width and centred offset, kept inside the wall's CLEAR span.
     * Our drawing measures to wall centrelines (it doesn't deduct thickness),
     * so a door hugging a corner would reach ~1" into the crossing wall; it is
     * slid in by that much, and narrowed only if the wall is shorter than it.
     */
    function clearSpan(h, widthFt) {
        const len = h.side === "north" || h.side === "south" ? h.o.width : h.o.length;
        const span = len - FT(WALL_T);
        const width = Math.max(1, Math.min(FT(widthFt), span));
        const room = (span - width) / 2;
        const offset = Math.max(-room, Math.min(room, FT(h.shift)));
        return { offset: offset < 0 ? Math.ceil(offset) : Math.floor(offset), width };
    }

    /** Rooms whose wall carries this opening, with the opening's shift from that wall's middle (feet). */
    function hostsOf(rooms, op) {
        const lo = Math.min(op.a, op.b), hi = Math.max(op.a, op.b);
        const hosts = [];
        for (const it of rooms) {
            const { r } = it;
            // Turned 180°: the road edge (small plan y) is north and our x runs
            // east → west. A shift is + toward the wall's END, which Wadi puts
            // at larger X (N/S walls) or larger Y (E/W walls).
            if (op.o === "h") {
                if (!(r.x - EPS <= lo && hi <= r.x + r.w + EPS)) continue;
                const side = near(r.y, op.at) ? "north" : near(r.y + r.d, op.at) ? "south" : null;
                if (!side) continue;
                hosts.push({ ...it, side, shift: (r.x + r.w / 2) - (lo + hi) / 2 });   // larger wadi X = smaller plan x
            } else {
                if (!(r.y - EPS <= lo && hi <= r.y + r.d + EPS)) continue;
                const side = near(r.x + r.w, op.at) ? "west" : near(r.x, op.at) ? "east" : null;
                if (!side) continue;
                hosts.push({ ...it, side, shift: (lo + hi) / 2 - (r.y + r.d / 2) });   // larger wadi Y = larger plan y
            }
        }
        return hosts;
    }

    /** A deck over `box`, minus the stair well `hole` (both plan feet), as ≤ 4 rectangles. */
    function slabMinus(box, hole, name) {
        const rects = [];
        if (!hole) rects.push(box);
        else {
            const hx0 = hole.x, hx1 = hole.x + hole.w, hy0 = hole.y, hy1 = hole.y + hole.d;
            if (hy0 > box.y + EPS) rects.push({ x: box.x, y: box.y, w: box.w, d: hy0 - box.y });
            if (box.y + box.d > hy1 + EPS) rects.push({ x: box.x, y: hy1, w: box.w, d: box.y + box.d - hy1 });
            if (hx0 > box.x + EPS) rects.push({ x: box.x, y: hy0, w: hx0 - box.x, d: hole.d });
            if (box.x + box.w > hx1 + EPS) rects.push({ x: hx1, y: hy0, w: box.x + box.w - hx1, d: hole.d });
        }
        return rects.map((r, k) => ({ type: "floor_slab", name: rects.length > 1 ? `${name}_${k + 1}` : name, ...rectOf(r) }));
    }

    /** A box-model staircase inside the stair room, or the reason there isn't one. */
    function staircaseIn(sr, label, common) {
        // the clear box inside the walls
        const bw = sr.w - WALL_T, bl = sr.d - WALL_T;
        const fit = stairFit(bw, bl, FLOOR_H, { common });
        if (!fit.ok) {
            return { object: null, report: { ok: false, message:
                `${label}: the stair room is ${ftIn(sr.w)} × ${ftIn(sr.d)} — too small for a code staircase ` +
                `(${fit.steps} risers of at most 7" (178 mm) need about ${ftIn(fit.need.across + WALL_T)} × ${ftIn(fit.need.along + WALL_T)} for a dog-leg). ` +
                `Left as an open well — widen the stair bay.` } };
        }
        const r = rectOf(sr);
        const runsAlongY = bl >= bw;   // the run goes along the longer side
        const object = {
            type: "staircase", name: `${slug(label)}_stairs`, climb: "up",
            start_x: r.x + FT(WALL_T / 2), start_y: r.y + FT(WALL_T / 2),
            width: FT(bw), length: FT(bl),
            direction: runsAlongY ? "north" : "east",
            step_rise: FT(fit.riser), step_tread: FT(fit.tread),
        };
        const flights = wadiFlights(bw, bl, fit.steps, fit.tread);
        return { object, report: { ok: true, kind: fit.kind, flights, risers: fit.steps, riser_mm: Math.round(fit.riser * 304.8), tread_mm: Math.round(fit.tread * 304.8), flight_ft: +fit.flight.toFixed(2) } };
    }
}

/** "Bedroom_2_Window_3": numbered across ALL of a room's walls, so every name is unique (Wadi labels and dimensions by name). */
function nextName(room, kind) {
    const used = new Set(Object.values(room.walls).flatMap((w) => (w.openings || []).map((o) => o.name)));
    for (let k = 1; ; k++) if (!used.has(`${room.name}_${kind}_${k}`)) return `${room.name}_${kind}_${k}`;
}

function uniqueName(base, objs) {
    const taken = new Set(objs.map((o) => o.name));
    if (!taken.has(base)) return base;
    for (let k = 2; ; k++) if (!taken.has(`${base}_${k}`)) return `${base}_${k}`;
}

module.exports = { planToWadi, stairFit, U };
