/**
 * A dog-leg staircase the way a good site builds one, for the 3D dollhouse.
 *
 * An Indian RCC dog-leg in a stair bay: two flights side by side with a
 * 100 mm well gap, a mid landing as deep as a flight is wide, steps cast on
 * a 150 mm inclined waist slab, granite treads with a 25 mm nosing over
 * plastered risers, an MS railing (balusters + a sloped handrail at 900 mm)
 * along the well, and a guard rail where the upper floor opens over the well.
 *
 * It is laid out so it WORKS, not just so it fits:
 *   • a foot area to step onto the first flight from the hall below;
 *   • the upper floor's slab carried over an arrival landing at the top, the
 *     flight turned so that you arrive facing the hall (the side of the bay
 *     that opens to a living / dining / lounge, or the terrace for the cabin),
 *     and the railing cut exactly where you step on and step off;
 *   • every rule checked and reported with its value (NBC 2016 Part 3/4):
 *     riser ≤ 178 mm (7", the builder's rule; NBC allows 190), tread ≥ 250 mm, width ≥ 900 mm, ≤ 15 risers a flight,
 *     landing depth ≥ flight width, headroom ≥ 2.2 m, and the comfort rule
 *     2R + T between 550 and 700 mm.
 *
 * Geometry is worked in a local frame — u ACROSS the bay (0 … A), v along
 * the RUN (0 … L, v = 0 at the end you step on and off) — then mapped to
 * plan feet, so one design serves every orientation of bay.
 */

const MM = 304.8;
const T = 0.75;                 // 9" walls around the bay
const WAIST = 0.5;              // 150 mm waist slab
const TREAD_SLAB = 0.13;        // 40 mm granite
const NOSING = 0.08;            // 25 mm
const GAP = 0.33;               // 100 mm well between the flights
const RAIL_H = 3;               // 900 mm handrail above the nosing line
// riser: 7" (178 mm) — the builder's rule for homes, inside NBC 2016's 190 mm
// tread: 10" (254 mm) — the builder's rule, inside NBC's 250 mm
const MAX_RISER = 7 / 12, MIN_TREAD = 10 / 12, MAX_TREAD = 0.3 / 0.3048;
const MIN_WIDTH = 3;            // 3'0" (914 mm) — the builder's rule, over NBC's 900 mm
const MAX_FLIGHT = 3.5;         // 1.07 m flights; a wider bay widens the well, not the landing
const MIN_HEADROOM = 2.2 / 0.3048;
const FOOT = 1.25;              // the least foot area before the first step

const OPEN = new Set(["living", "dining", "passage"]);
const r2 = (v) => Math.round(v * 100) / 100;

/** The room just outside one side of the bay, if any (probing along that side). */
function beyond(sr, side, rooms) {
    const pts = [];
    for (const f of [0.25, 0.5, 0.75]) {
        if (side === "xmin") pts.push([sr.x - 0.6, sr.y + sr.d * f]);
        if (side === "xmax") pts.push([sr.x + sr.w + 0.6, sr.y + sr.d * f]);
        if (side === "zmin") pts.push([sr.x + sr.w * f, sr.y - 0.6]);
        if (side === "zmax") pts.push([sr.x + sr.w * f, sr.y + sr.d + 0.6]);
    }
    for (const [px, pz] of pts) {
        const r = rooms.find((q) => q.type !== "stairs" && px > q.x && px < q.x + q.w && pz > q.y && pz < q.y + q.d);
        if (r) return r;
    }
    return null;
}

/**
 * @param sr     the stair room (plan feet)
 * @param base   the floor level the stair starts from
 * @param below  the floor's rooms (where you step on)
 * @param above  the upper floor's rooms (where you arrive), or null for the terrace
 * @param opts   { H, slab, footprint:{W,D}, toTerrace, common, follow }   common: a shared stair (opens only onto
 *               its lobby); follow: the design of the flight below, which this one must sit over
 */
function designStair(sr, base, below, above, opts) {
    const H = opts.H, SLAB = opts.slab;
    const x0 = sr.x + T / 2, x1 = sr.x + sr.w - T / 2, z0 = sr.y + T / 2, z1 = sr.y + sr.d - T / 2;
    const alongZ = z1 - z0 >= x1 - x0;
    const A = alongZ ? x1 - x0 : z1 - z0, L = alongZ ? z1 - z0 : x1 - x0;
    const longSides = alongZ ? ["xmin", "xmax"] : ["zmin", "zmax"];
    const shortSides = alongZ ? ["zmin", "zmax"] : ["xmin", "xmax"];
    const W = opts.footprint.W, D = opts.footprint.D;
    const onEdge = (s) => (s === "xmin" && sr.x < 0.05) || (s === "xmax" && sr.x + sr.w > W - 0.05) || (s === "zmin" && sr.y < 0.05) || (s === "zmax" && sr.y + sr.d > D - 0.05);
    // where can you step off at the top? a side opening to a hall (or the terrace, for the cabin)
    // a common stair (rental floors) opens only onto its own lobby, never into a home
    const open = opts.common ? (r) => r.type === "passage" && /stair lobby|common lobby|landing/i.test(r.name) : (r) => OPEN.has(r.type);
    const arrivalOpen = (s) => (opts.toTerrace ? !onEdge(s) : !!(beyond(sr, s, above || []) && open(beyond(sr, s, above))));
    const entryOpen = (s) => !!(beyond(sr, s, below) && open(beyond(sr, s, below)));

    // Arrive facing the hall: the top flight runs along the open long side;
    // otherwise step off over the open short end.
    let exit = "none", S = null, run0 = shortSides[0];
    const openLong = longSides.find((s) => arrivalOpen(s) && entryOpen(s)) || longSides.find(arrivalOpen);
    const openShort = shortSides.find(arrivalOpen);
    if (openLong) {
        exit = "side"; S = openLong;
        run0 = shortSides.find(entryOpen) || shortSides.find(arrivalOpen) || shortSides[0];
    } else if (openShort) {
        exit = "front"; S = openShort; run0 = openShort;
    }
    const isMax = (s) => s === "xmax" || s === "zmax";
    // A flight over another must sit exactly over it — flight over flight, landing over
    // landing — or the upper flight's waist cuts into the head of anyone near the top of
    // the lower one. So a stair that continues a stair below keeps its lanes and ends.
    const f0 = opts.follow && opts.follow.walk && opts.follow.walk.frame;
    if (f0 && f0.alongZ === alongZ) {
        run0 = shortSides.find((s) => isMax(s) === f0.flipV);
        const lane2Side = longSides.find((s) => isMax(s) === !f0.flipU);
        // step off the same way as below where you can (you arrive up here the same way)
        const prevSide = opts.follow.report && opts.follow.report.exit === "side";
        if (prevSide && arrivalOpen(lane2Side)) { exit = "side"; S = lane2Side; }
        else if (arrivalOpen(run0)) { exit = "front"; S = run0; }
        else if (arrivalOpen(lane2Side)) { exit = "side"; S = lane2Side; }
        else { exit = "none"; S = null; }
    }
    const flipV = isMax(run0);
    // lane 2 (the top flight) along the open long side
    const flipU = exit === "side" ? !isMax(S) : false;

    // Local (u across, v along the run) → plan (x, z)
    const P = (u, v) => {
        const uu = flipU ? A - u : u, vv = flipV ? L - v : v;
        return alongZ ? [x0 + uu, z0 + vv] : [x0 + vv, z0 + uu];
    };
    const box = (u0, u1, v0, v1, y0, y1, m) => {
        const [ax, az] = P(u0, v0), [bx, bz] = P(u1, v1);
        return [r2(Math.min(ax, bx)), r2(y0), r2(Math.min(az, bz)), r2(Math.max(ax, bx)), r2(y1), r2(Math.max(az, bz)), m];
    };
    // an inclined slab between two cross-sections (v, top, bottom) — 8 corners in plan
    const hex = (u0, u1, a, b, m) => {
        const pts = [];
        for (const [v, top, bot] of [a, b]) for (const y of [bot, top]) for (const u of [u0, u1]) { const [x, z] = P(u, v); pts.push([r2(x), r2(y), r2(z)]); }
        return { t: "hex", p: pts, m };
    };

    // ── the design ──
    const n = Math.ceil(H / MAX_RISER - 1e-9), r = H / n;
    const n1 = Math.ceil(n / 2), n2 = n - n1;          // risers in each flight
    const t1 = n1 - 1, t2 = n2 - 1;                     // treads (the last riser lands on the landing / floor)
    // flights as wide as the bay allows (to 3'6"), narrowed towards 3' when the run is
    // short, so the landing (as deep as a flight is wide) still leaves room for the treads
    const wMax = Math.min(MAX_FLIGHT, (A - GAP) / 2);
    const wRun = L - t1 * MIN_TREAD - 1;             // leaves a 1' foot area
    const w = Math.max(Math.min(wMax, wRun), Math.min(wMax, MIN_WIDTH));
    const gap = A - 2 * w;
    const Ld = w;                                        // landing as deep as a flight is wide
    const t = Math.max(MIN_TREAD, Math.min(MAX_TREAD, (L - Ld - FOOT) / t1));
    const arr0 = L - Ld - t1 * t;                        // foot area before the first step
    const va = L - Ld - t2 * t;                          // arrival landing depth at the top
    const yL = base + n1 * r;
    const slope = r / t, cosA = Math.cos(Math.atan(slope));
    // NBC fixes no foot area: a first step at the end wall, entered from the side, is legal
    // (and common) — so a short one is advice, not a failure
    const fits = arr0 >= -1e-6 && w >= MIN_WIDTH - 1e-6;

    const checks = [];
    const chk = (rule, value, limit, ok, unit = "mm", advice = false) => checks.push({ rule, value, limit, unit, ok, ...(advice ? { advice: true } : {}) });
    chk("Riser height", Math.round(r * MM), "≤ 178 (7 in)", r <= MAX_RISER + 1e-9);
    chk("Tread (going)", Math.round(t * MM), "≥ 254 (10 in)", t >= MIN_TREAD - 1e-9);
    chk("Flight width", Math.round(w * MM), "≥ 914 (3 ft)", w >= MIN_WIDTH - 1e-9);
    chk("Risers in a flight", Math.max(n1, n2), "≤ 15", Math.max(n1, n2) <= 15, "");
    chk("Comfort 2R + T", Math.round((2 * r + t) * MM), "550–700", 2 * r + t >= 0.55 / 0.3048 && 2 * r + t <= 0.7 / 0.3048);
    chk("Mid-landing depth", Math.round(Ld * MM), "≥ flight width", Ld >= w - 1e-9);
    // headroom: under the upper floor's arrival slab over the first steps, and under the
    // same stair one floor up (waist + riser), measured from the line of nosings
    const underSlab = H - SLAB - (va - arr0) * slope - r;
    const underFlight = opts.toTerrace ? Infinity : H - WAIST / cosA - r;
    const headroom = Math.min(underSlab, underFlight);
    chk("Headroom", Math.round(headroom * MM), "≥ 2200", headroom >= MIN_HEADROOM);
    chk("Foot area before the first step", Math.round(arr0 * MM), "≥ 300 advised", arr0 >= 1, "mm", true);

    const report = {
        ok: fits && checks.every((c) => c.ok || c.advice),
        kind: "dog-leg", risers: n, riser_mm: Math.round(r * MM), tread_mm: Math.round(t * MM),
        width_mm: Math.round(w * MM), headroom_mm: Math.round(headroom * MM),
        flights: [n1, n2], exit,
        arrives_into: exit === "none" ? null : (opts.toTerrace ? "the terrace" : (beyond(sr, S, above || []) || {}).name || null),
        checks,
    };
    if (exit === "none") report.issue = "The stair bay opens to no hall on the upper floor — give it an opening to arrive into.";
    // a short foot area only matters when you step on from the side; from the end, the hall is the landing
    const sideEntry = exit === "side" && entryOpen(S);
    if (!sideEntry) { const c = checks[checks.length - 1]; c.ok = true; c.limit = "the hall in front is the landing"; }
    if (arr0 < 1 && fits && sideEntry) report.advice = `Tight start: ${Math.round(arr0 * MM)} mm before the first step — you step on from the side. A bay about ${Math.ceil((1 - arr0) * 12)}" deeper gives a comfortable foot area.`;
    if (!fits) { report.ok = false; report.issue = `The stair bay is too short for a code dog-leg (needs about ${Math.ceil((Ld + t1 * MIN_TREAD + T) * 10) / 10}' of bay depth).`; return { report, boxes: [], shapes: [], upper: [], walk: null, cuts: { below: [], above: [] }, well: null, footArea: [], arrivalArea: [] }; }

    const boxes = [], shapes = [], upper = [];   // upper: parts that belong to the floor above
    const lane1 = [0, w], lane2 = [w + gap, A];
    // flight 1 — lane 1, rising away from the step-on end
    for (let k = 0; k < t1; k++) {
        const v0 = arr0 + k * t, top = base + (k + 1) * r;
        // the solid under a tread, stepped once so its back corner stays inside the sloping slab
        boxes.push(box(lane1[0], lane1[1], v0, v0 + t / 2, top - r - 0.05, top - TREAD_SLAB, "riser"));
        boxes.push(box(lane1[0], lane1[1], v0 + t / 2, v0 + t, top - r / 2 - 0.05, top - TREAD_SLAB, "riser"));
        boxes.push(box(lane1[0], lane1[1], v0 - NOSING, v0 + t, top - TREAD_SLAB, top, "tread"));
    }
    shapes.push(hex(lane1[0], lane1[1], [arr0, base, base], [arr0 + t1 * t, yL - r, yL - r - WAIST / cosA], "waist"));
    // the mid landing across both lanes and the well
    boxes.push(box(0, A, L - Ld, L, yL - WAIST, yL - TREAD_SLAB, "riser"));
    boxes.push(box(0, A, L - Ld - NOSING, L, yL - TREAD_SLAB, yL, "tread"));
    // flight 2 — lane 2, rising back towards the step-off end
    for (let k = 0; k < t2; k++) {
        const v1 = L - Ld - k * t, top = yL + (k + 1) * r;
        boxes.push(box(lane2[0], lane2[1], v1 - t / 2, v1, top - r - 0.05, top - TREAD_SLAB, "riser"));
        boxes.push(box(lane2[0], lane2[1], v1 - t, v1 - t / 2, top - r / 2 - 0.05, top - TREAD_SLAB, "riser"));
        boxes.push(box(lane2[0], lane2[1], v1 - t, v1 + NOSING, top - TREAD_SLAB, top, "tread"));
    }
    shapes.push(hex(lane2[0], lane2[1], [L - Ld, yL - TREAD_SLAB, yL - WAIST], [va, base + H - r, base + H - r - WAIST / cosA], "waist"));
    // the arrival landing: the upper floor's slab carried into the bay
    upper.push(box(0, A, 0, va, base + H - SLAB, base + H - TREAD_SLAB, "slab"));
    upper.push(box(0, A, 0, va + NOSING, base + H - TREAD_SLAB, base + H, "tread"));

    // MS railing along the well: balusters ~4" apart, a sloped handrail at 900 mm over the nosings
    const um = w + gap / 2;
    const rail = (vFrom, vTo, yAt) => {
        const len = Math.abs(vTo - vFrom), nb = Math.max(2, Math.round(len / 0.45));
        for (let i = 0; i <= nb; i++) {
            const v = vFrom + ((vTo - vFrom) * i) / nb, y = yAt(v);
            boxes.push(box(um - 0.04, um + 0.04, v - 0.04, v + 0.04, y, y + RAIL_H, "steel"));
        }
        const a = yAt(vFrom) + RAIL_H, b = yAt(vTo) + RAIL_H;
        shapes.push(hex(um - 0.08, um + 0.08, [vFrom, a + 0.12, a - 0.04], [vTo, b + 0.12, b - 0.04], "handrail"));
    };
    rail(arr0, L - Ld, (v) => base + (v - arr0) * slope + r);
    rail(L - Ld, va, (v) => yL + (L - Ld - v) * slope + r);
    // guard rail where the upper floor opens over flight 1 (lane 2 is the way down)
    {
        const y = base + H, v = va;
        const nb = Math.max(2, Math.round(w / 0.45));
        for (let i = 0; i <= nb; i++) {
            const u = (w * i) / nb;
            upper.push(box(u - 0.04, u + 0.04, v - 0.04, v + 0.04, y, y + RAIL_H, "steel"));
        }
        upper.push(box(0, w + gap, v - 0.08, v + 0.08, y + RAIL_H - 0.04, y + RAIL_H + 0.12, "handrail"));
    }

    // where the railing / wall of the bay opens: to step on below, and off above
    const cut = (s, v0, v1, u0 = 0, u1 = A) => {
        if (!s) return null;
        if (s === "xmin" || s === "xmax") {
            const at = s === "xmin" ? sr.x : sr.x + sr.w;
            const [, za] = P(u0, v0), [, zb] = P(u1, v1);
            return { o: "v", at, a: Math.min(za, zb), b: Math.max(za, zb) };
        }
        const at = s === "zmin" ? sr.y : sr.y + sr.d;
        const [xa] = P(u0, v0), [xb] = P(u1, v1);
        return { o: "h", at, a: Math.min(xa, xb), b: Math.max(xa, xb) };
    };
    const belowCuts = [], aboveCuts = [];
    if (exit === "side") {
        if (entryOpen(S)) belowCuts.push(cut(S, 0, va, A, A));
        else if (entryOpen(run0)) belowCuts.push(cut(run0, 0, 0));
        aboveCuts.push(cut(S, 0, va, A, A));
    } else if (exit === "front") {
        belowCuts.push(cut(run0, 0, 0));
        aboveCuts.push(cut(run0, 0, 0));
    }
    // a flight over another is stepped onto where the one below arrives: the same opening
    if (f0 && f0.alongZ === alongZ && opts.follow.cuts) belowCuts.splice(0, belowCuts.length, ...opts.follow.cuts.above.map((c) => ({ ...c })));
    // a cut along a long side spans v ∈ [0, va]; fix its extent from the local frame
    for (const c of [...belowCuts, ...aboveCuts]) {
        if (!c) continue;
        if (exit === "side" && (c.o === "v") === alongZ) {
            const [ax, az] = P(A, 0), [bx, bz] = P(A, va);
            if (c.o === "v") { c.a = Math.min(az, bz); c.b = Math.max(az, bz); } else { c.a = Math.min(ax, bx); c.b = Math.max(ax, bx); }
        }
        c.a = r2(c.a); c.b = r2(c.b); c.at = r2(c.at);
    }

    // walking: the client climbs on these, in the local frame
    const walk = {
        frame: { alongZ, flipU, flipV, x0: r2(x0), z0: r2(z0), A: r2(A), L: r2(L) },
        w: r2(w), gap: r2(gap), t: r2(t), r: r2(r), n1, n2, arr0: r2(arr0), va: r2(va), Ld: r2(Ld), base, H,
        exit,   // where you step off at the top: "side" (through the bay's long side, lane 2 side) or "front" (over the step-on end)
    };
    // where you stand at the foot (floor below) and at the head (floor above), in plan
    const foot = P(w / 2, arr0 * 0.5), head = P((w + gap + A) / 2, va * 0.5);
    return {
        report, boxes, shapes, upper, walk,
        cuts: { below: belowCuts.filter(Boolean), above: aboveCuts.filter(Boolean) },
        // the floor above is open over the well only (the bay beyond the arrival landing)
        well: (() => { const [ax, az] = P(-T / 2, va), [bx, bz] = P(A + T / 2, L + T / 2); return { x: r2(Math.min(ax, bx)), y: r2(Math.min(az, bz)), w: r2(Math.abs(bx - ax)), d: r2(Math.abs(bz - az)) }; })(),
        // rooms-frame rectangles for the walk grids: the foot area below, the arrival landing above
        footArea: [rect(P, 0, w, 0, arr0), rect(P, w, A, 0, va)],
        arrivalArea: [rect(P, 0, A, 0, va)],
        foot: foot.map(r2), head: head.map(r2),
    };
}

/** A local (u, v) rectangle → a plan rectangle {x, z, w, d}. */
function rect(P, u0, u1, v0, v1) {
    const [ax, az] = P(u0, v0), [bx, bz] = P(u1, v1);
    return { x: r2(Math.min(ax, bx)), z: r2(Math.min(az, bz)), w: r2(Math.abs(bx - ax)), d: r2(Math.abs(bz - az)) };
}

/**
 * The clear run (feet, inside the bay walls) a code dog-leg needs for a floor
 * height, given the bay's clear width across: landing + the longer flight's
 * treads + a foot area to step on.
 */
function stairRunNeeded(across, H = 10, { foot = 0, width = MIN_WIDTH } = {}) {
    const n = Math.ceil(H / MAX_RISER - 1e-9), t1 = Math.ceil(n / 2) - 1;
    const w = Math.min(width, MAX_FLIGHT, (across - GAP) / 2);
    return w + t1 * MIN_TREAD + foot;
}

module.exports = { designStair, beyond, stairRunNeeded, T_WALL: T, MAX_FLIGHT };
