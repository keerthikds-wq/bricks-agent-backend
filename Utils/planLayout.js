/**
 * Floor layouts built around how you WALK through a house — the planner the
 * builders' bug report (Rajesh Villa, 24' × 30', G+1) asked for.
 *
 * The old planner packed rooms into rows and drew doors afterwards, so a
 * guest room could end up behind a store and a bedroom behind a bedroom. This
 * one starts from the circulation and hangs the rooms on it:
 *
 *   ground floor   Living across the front. Behind it a lobby SPINE (4' wide)
 *                  runs to the back wall and ends in the common toilet, so the
 *                  toilet opens off the lobby, never the dining. On each side
 *                  of the spine a column of rooms, one behind another — dining
 *                  then kitchen on one side; the stair (its first step off the
 *                  lobby) then bedrooms on the other — each room with its own
 *                  door onto the lobby, the way deep Indian plots are built.
 *   upper floors   A family LOUNGE over the lobby, the stair arriving into it
 *                  (same spot, same size as below). Bedrooms in front of and
 *                  behind the lounge, each touching it for its own door; on a
 *                  deep plot a passage carries on to the back, over the lobby,
 *                  and ends in a toilet over the one below. An attached bath +
 *                  dress only through the master; a balcony through one bedroom.
 *   rental floors  A common stair at a front corner behind its own lobby off
 *                  the road; each floor's unit opens off the landing.
 *
 * Sizes are exact feet (6" steps); rooms are never squeezed below the
 * minimums in Utils/planRules — a room that doesn't fit is left out and the
 * notes say so. Every candidate goes through Utils/planCheck and the best one
 * that passes wins (fewest warnings, then vastu, then proportion).
 *
 * Output rows are the planner's usual format ({ depth, cells: [{ width, rooms:
 * [{ name, type, depth }] }] }, row 0 on the road side), so the drawing, the
 * 3D views and the quantities work unchanged.
 */
const P = require("./planDrawing");
const { stairRunNeeded, T_WALL } = require("./stairDesign");
const { checkBuilding } = require("./planCheck");
const R = require("./planRules");
const V = require("./vastu");
const { makeVastuGround } = require("./planVastu");
const { makeNarrow, NARROW } = require("./planNarrow");
const { makeMixed } = require("./planMixed");
const { refine } = require("./planRefine");
const { withTopFloor } = require("./planTopFloor");
let _nr = null;
/** Homes for narrow plots (Utils/planNarrow), made once with this file's helpers. */
const narrow = () => (_nr = _nr || makeNarrow({ fitWidths, makeRow, rearRow, stairBay, cellOf, bathColumn, depthRange, TOILET_D }));
let _mx = null;
/** Buildings with a different use on every floor (Utils/planMixed), made once with this file's helpers. */
const mixed = () => (_mx = _mx || makeMixed({ makeRow, rearRow, cellOf, fitWidths, stairBay, mirrorRows, homeGroups, groundFloors, hubFloors, vastuFirst, narrow, NARROW, take, chain, uniqueNames, shapePenalty, spinePositions }));
let _vg = null;
/** The Vastu-first ground floors (Utils/planVastu), made once with this file's helpers. */
const vastuGround = (...a) => {
    if (!_vg) _vg = makeVastuGround({ fitWidths, makeRow, columnCell, columnSpec, spinePositions, depthRange, cellOf, bathColumn, LOBBY_W, TOILET_D });
    return _vg.vastuGround(...a);
};
/** Vastu-first candidates for each kind of bath (an attached bath first). */
function* vastuFirst(o, args, groups) {
    const hasBath = groups.some((g) => g.some((m) => m.bath));
    for (const withBath of hasBath ? [true, false] : [false]) {
        for (const g of vastuGround(o, { ...args, groups, withBath })) {
            yield { ...g, penalty: g.penalty + (hasBath && !withBath ? 120 : 0), notes: [...g.notes, ...(hasBath && !withBath ? ["The master bedroom shares the common toilet — an attached bath needs a bigger plot."] : [])] };
        }
    }
}

const H = 10;                 // floor to floor
const TOILET_D = 6.5;         // the common toilet, 4' × 6'6", ends the spine
const LOBBY_W = 4;
const SN = 0.5;
const snap = (v) => Math.round(v / SN + 1e-9) * SN;
const up = (v) => Math.ceil(v / SN - 1e-9) * SN;
const r2 = (v) => Math.round(v * 100) / 100;

/* ── sizes (feet): across a column, and along it ── */
const MINW = { bedroom: 9, master_bedroom: 10, kitchen: 8, dining: 8, toilet: 4, bathroom: 4.5, study: 7, pooja: 4, utility: 4, balcony: 4, parking: 9, living: 11, dress: 4.5 };
const PREFW = { bedroom: 10.5, master_bedroom: 11.5, kitchen: 9.5, dining: 10, toilet: 4.5, bathroom: 5, study: 8.5, pooja: 5, utility: 5, balcony: 4.5, parking: 10, living: 15, dress: 4.5 };
const MAXW = { bedroom: 16, master_bedroom: 16, kitchen: 14, dining: 16, toilet: 6, bathroom: 6, study: 13, pooja: 6, utility: 6, balcony: 6, dress: 6 };

/** How deep a room may be in a column of width w: [min, pref, max]. */
function depthRange(type, w) {
    switch (type) {
        case "bedroom": return [Math.max(9, 90 / w), 11, 15];
        case "master_bedroom": return [Math.max(10, 100 / w), 12, 16];
        case "kitchen": return [w >= 9 ? 8 : 9, 10, 13];
        case "dining": return [8, 9.5, 14];
        case "bathroom": case "toilet": return w >= 6.5 ? [4.5, 5.5, 8] : [6.5, 7, 8.5];
        case "study": return [7, 9, 12];
        case "pooja": return [4, 5, 7];
        case "utility": return [4, 5, 9];
        case "store": return [3.5, 5, 9];
        case "dress": return [4, 4.5, 7];
        default: return [4, 8, 30];
    }
}

const cellOf = (name, type, extra = {}) => ({ name, type, min: MINW[type] ?? 4, pref: PREFW[type] ?? 8, max: MAXW[type], ...extra });
const terrace = (name = "Open terrace") => ({ name, type: "balcony", min: 4, pref: 14, attached: true });   // soaks up spare width, not a bedroom

/** The bay length (along the run) a dog-leg needs across a band `across` deep. */
function stairBay(across, comfy = false) {
    const clear = across - T_WALL;
    return up(stairRunNeeded(clear, H, comfy ? { foot: 1, width: 3.5 } : {}) + T_WALL);
}

/**
 * Sizes along a line: fixed items keep theirs; the rest share what is left in
 * proportion to what they'd like, held between their min and max. Snapped to
 * 6"; the last flexible item takes the remainder. null if it can't be done.
 */
function fitWidths(items, total) {
    if (!items.length) return Math.abs(total) < 0.01 ? [] : null;
    const w = items.map((it) => it.fixed || 0);
    let room = total - w.reduce((a, v) => a + v, 0);
    let free = items.map((it, i) => (it.fixed ? -1 : i)).filter((i) => i >= 0);
    if (room < -0.01) return null;
    if (!free.length) return Math.abs(room) < 0.01 ? w : null;
    for (let guard = 0; guard < 12 && free.length; guard++) {
        const pref = free.reduce((a, i) => a + items[i].pref, 0);
        const pinned = [];
        for (const i of free) {
            const v = (room * items[i].pref) / pref;
            if (v < items[i].min - 1e-6) pinned.push([i, items[i].min]);
            else if (items[i].max && v > items[i].max + 1e-6) pinned.push([i, items[i].max]);
        }
        if (!pinned.length) { for (const i of free) w[i] = (room * items[i].pref) / pref; free = []; break; }
        for (const [i, v] of pinned) { w[i] = v; room -= v; }
        free = free.filter((i) => !pinned.some((p) => p[0] === i));
    }
    if (free.length) return null;
    if (Math.abs(w.reduce((a, v) => a + v, 0) - total) > 0.01) return null;
    const flexIdx = items.map((it, i) => (it.fixed ? -1 : i)).filter((i) => i >= 0);
    const last = flexIdx[flexIdx.length - 1];
    for (const i of flexIdx) if (i !== last) w[i] = Math.max(snap(w[i]), up(items[i].min - 0.01));
    w[last] = r2(total - w.reduce((a, v, i) => (i === last ? a : a + v), 0));
    for (const i of flexIdx) {
        if (w[i] < items[i].min - 0.01) return null;
        if (items[i].max && w[i] > items[i].max + 0.51) return null;
    }
    return w;
}

/**
 * Widths for a band of rooms around the lounge: every room that must open
 * onto the lounge overlaps it by at least 4' (a 3' door + jambs); attached
 * rooms (bath/dress, balcony, terrace) sit at an end beside their bedroom.
 */
function fitAround(items, W, { l0, l1 }) {
    const base = fitWidths(items, W);
    if (!base) return null;
    const xs = [0];
    for (const w of base) xs.push(xs[xs.length - 1] + w);
    const hub = items.map((it) => !it.attached);
    for (let i = 1; i < items.length; i++) {
        if (!(hub[i - 1] && hub[i])) continue;
        const lo = l0 + 4, hi = l1 - 4;
        if (lo > hi + 1e-6) return null;
        xs[i] = snap(Math.max(lo, Math.min(hi, xs[i])));
    }
    const widths = xs.slice(1).map((v, i) => r2(v - xs[i]));
    for (let i = 0; i < items.length; i++) {
        if (widths[i] < items[i].min - 0.01) return null;
        if (items[i].max && widths[i] > items[i].max + 0.51) return null;
        if (items[i].fixed && Math.abs(widths[i] - items[i].fixed) > 0.01) return null;
        if (hub[i] && Math.min(xs[i + 1], l1) - Math.max(xs[i], l0) < 4 - 1e-6) return null;
    }
    return widths;
}

/** A row of single-room cells (or fixed stacks). */
function makeRow(depth, items, widths) {
    const cells = [];
    for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it.stack) {
            const known = it.stack.reduce((a, m) => a + (m.depth || 0), 0);
            const rest = r2(depth - known);
            const hasRest = it.stack.some((m) => !m.depth);
            if (hasRest ? rest < 3.5 - 1e-6 : Math.abs(rest) > 0.01) return null;
            cells.push({ width: widths[i], rooms: it.stack.map((m) => ({ name: m.name, type: m.type, depth: m.depth || rest })) });
        } else cells.push({ width: widths[i], rooms: [{ name: it.name, type: it.type, depth }] });
    }
    return { depth, cells };
}

const mirrorRows = (rows) => rows.map((r) => ({ ...r, cells: r.cells.slice().reverse() }));

/** The master's attached bath (+ a dress when the band is deep enough), as a narrow column on the outer side. */
function bathColumn(depth, back) {
    const dress = depth - TOILET_D >= 4;
    const stack = dress
        ? (back ? [{ name: "Dress", type: "dress" }, { name: "Bath", type: "bathroom", depth: TOILET_D }]
            // the dress on the road, the bath behind it: no ventilator or down-pipe on the front of the house
            : [{ name: "Dress", type: "dress" }, { name: "Bath", type: "bathroom", depth: TOILET_D }])
        : [{ name: "Bath", type: "bathroom" }];
    return { name: "Bath", type: "bathroom", stack, attached: true, min: 4.5, pref: 5, max: 6 };
}

/* ───────────────────────────── columns ───────────────────────────── */

/**
 * A column of rooms, one behind another, `depth` deep and `width` wide.
 * Rooms: [{ name, type, fixedD? }]. Depths fitted to their ranges; null if not.
 */
function columnCell(rooms, width, depth) {
    // the rooms at their shallowest already run past the column: nothing to try
    let least = 0;
    for (const m of rooms) least += m.fixedD || depthRange(m.type, width)[0];
    if (least > depth + 0.05) return null;
    const fit = (list) => {
        const ds = fitWidths(list.map((m) => {
            if (m.fixedD) return { fixed: m.fixedD };
            const [min, pref, max] = depthRange(m.type, width);
            return { min, pref, max };
        }), depth);
        return ds && { width, rooms: list.map((m, i) => ({ name: m.name, type: m.type, depth: ds[i] })) };
    };
    const plain = fit(rooms);
    if (plain) return plain;
    // Rooms too few to fill the column: add a room that is reached the way it should
    // be — a utility behind the kitchen, a store behind the stair (still off the
    // lobby), a dress behind a bedroom (through it), else a store at the back.
    const fillers = (list) => {
        const out = [];
        const k = list.findIndex((m) => m.type === "kitchen");
        if (k >= 0 && !list.some((m) => m.type === "utility")) out.push([k + 1, { name: "Utility", type: "utility", filler: true }]);
        const st = list.findIndex((m) => m.type === "stairs");
        if (st >= 0 && !list.some((m) => m.type === "store")) out.push([st + 1, { name: "Store", type: "store", filler: true }]);
        list.forEach((m, i) => {
            if (/bedroom/.test(m.type) && !(list[i + 1] && ["bathroom", "dress"].includes(list[i + 1].type))) out.push([i + 1, { name: "Dress", type: "dress", filler: true }]);
        });
        if (!list.some((m) => m.type === "store")) out.push([list.length, { name: "Store", type: "store", filler: true }]);
        return out.map(([at, m]) => [...list.slice(0, at), m, ...list.slice(at)]);
    };
    for (const one of fillers(rooms)) { const c = fit(one); if (c) return c; }
    for (const one of fillers(rooms)) for (const two of fillers(one)) { const c = fit(two); if (c) return c; }
    return null;
}

/** Width limits of a column from its rooms (a bath or dress follows its bedroom's width). */
function columnSpec(rooms, stair) {
    if (stair) return { min: stair.wmin, max: stair.wmax, pref: stair.wmin };
    const main = rooms.filter((m) => !["bathroom", "dress", "utility", "pooja", "toilet", "store"].includes(m.type) || rooms.length === 1);
    const list = main.length ? main : rooms;
    return {
        min: Math.max(...list.map((m) => MINW[m.type] ?? 4)),
        pref: Math.max(...list.map((m) => PREFW[m.type] ?? 8)),
        max: Math.min(...list.map((m) => MAXW[m.type] ?? 15)),
    };
}

/**
 * The block behind the front: columns on the left (outer → spine), the
 * spine (lobby + the common toilet at the back), columns on the right
 * (spine → outer). Returns a row, or null.
 */
function rearRow({ W, depth, L, Rc, x, lobW, spineName, toilet }) {
    const specL = L.map((c) => columnSpec(c.rooms, c.stair)), specR = Rc.map((c) => columnSpec(c.rooms, c.stair));
    const wl = fitWidths(specL, x), wr = fitWidths(specR, r2(W - x - lobW));
    if (!wl || !wr) return null;
    const cells = [];
    for (let i = 0; i < L.length; i++) { const c = columnCell(L[i].rooms, wl[i], depth); if (!c) return null; cells.push(c); }
    const spine = toilet && depth - TOILET_D >= 3.5
        ? { width: lobW, rooms: [{ name: spineName, type: "passage", depth: r2(depth - TOILET_D) }, { name: toilet, type: "toilet", depth: TOILET_D }] }
        : { width: lobW, rooms: [{ name: spineName, type: "passage", depth }] };
    cells.push(spine);
    for (let i = 0; i < Rc.length; i++) { const c = columnCell(Rc[i].rooms, wr[i], depth); if (!c) return null; cells.push(c); }
    return { depth, cells };
}

/** Where the spine may go: the left columns about as wide as they'd like. */
function spinePositions(W, lobW, L, Rc) {
    const sum = (cols, k) => cols.reduce((a, c) => a + columnSpec(c.rooms, c.stair)[k], 0);
    const minL = sum(L, "min"), prefL = sum(L, "pref"), maxL = sum(L, "max");
    const minR = sum(Rc, "min"), maxR = Rc.length ? sum(Rc, "max") : 0;
    const lo = Math.max(minL, W - lobW - maxR), hi = Math.min(maxL, W - lobW - minR);
    const xs = [];
    if (lo > hi + 0.01) return xs;
    for (const dx of [0, -1, 1, -2, 2, -3, 3]) {
        const x = snap(Math.max(lo, Math.min(hi, prefL + dx)));
        if (x >= lo - 0.01 && x <= hi + 0.01 && !xs.includes(x)) xs.push(x);
    }
    return xs;
}

/* ───────────────────────────── search helpers ───────────────────────────── */

const permutations = (list) => (list.length <= 1 ? [list] : list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((p) => [x, ...p])));

/** Every way to put n groups into slots (each slot holds at most `cap`). */
function* placements(n, slots, limit = 8000) {
    const total = Math.pow(slots.length, n);
    for (let k = 0; k < Math.min(total, limit); k++) {
        const pick = [];
        let v = k;
        for (let i = 0; i < n; i++) { pick.push(v % slots.length); v = Math.floor(v / slots.length); }
        const load = new Array(slots.length).fill(0);
        if (pick.every((s) => ++load[s] <= slots[s].cap)) yield pick;
    }
}

function* chain(...gens) { for (const g of gens) yield* g; }
/** The orders worth trying down a column: the master at the back (quiet) or at the front; the rest as named. */
function orders(gs) {
    if (gs.length <= 1) return [gs];
    const m = gs.filter((g) => g.some((r) => r.bath || r.type === "master_bedroom")), rest = gs.filter((g) => !m.includes(g));
    const toilet = rest.filter((g) => g.some((r) => r.toilet)), beds = rest.filter((g) => !toilet.includes(g));
    const out = [[...beds, ...toilet, ...m], [...m, ...beds, ...toilet], [...beds, ...m, ...toilet], [...toilet, ...beds, ...m]];
    const seen = new Set();
    return out.filter((o) => { const k = o.map((g) => gs.indexOf(g)).join(); if (seen.has(k)) return false; seen.add(k); return true; });
}

function* take(gen, n) { let i = 0; for (const v of gen) { if (i++ >= n) return; yield v; } }

/* ───────────────────────────── scoring ───────────────────────────── */

const PER_MS = 1.6;           // layouts weighed per ms of the usual budget
/** Score candidates with the checker; keep the best. */
function best(gen, o, { budgetMs = 2500 } = {}) {
    // how much to look at is counted in layouts, so the same brief gets the same plan on a slow or
    // busy server; the clock is only the safety limit (5× the usual time)
    const most = Math.round(budgetMs * PER_MS);
    let top = null, n = 0, firstOk = -1;
    const t0 = Date.now();
    for (const cand of gen) {
        if (++n > Math.min(most, o.b.vastu ? 6000 : 2000)) break;
        if ((n & 15) === 0 && Date.now() - t0 > budgetMs * 5) break;
        // once a layout passes, look a little further for a better one, then stop
        if (firstOk >= 0 && n - firstOk > (o.b.vastu ? 4000 : 300)) break;
        uniqueNames(cand.floors);
        // one side built against the neighbour, and either will do: the side that leaves more rooms their windows
        let check = null, errors = 0, warnings = 0, party = [];
        for (const pt of o.partyWall === "either" ? [["left"], ["right"]] : [o.partyWall || []]) {
            const ck = checkBuilding(cand.floors, { W: o.W, D: o.D, flat: o.kind === "flat", facing: o.b.vastu ? o.facing : null, party: pt });
            const e = ck.findings.filter((f) => f.severity === "error").length, w = ck.findings.filter((f) => f.severity === "warning").length;
            if (!check || e * 1000 + w < errors * 1000 + warnings) { check = ck; errors = e; warnings = w; party = pt; }
        }
        const score = errors * 1000 + warnings * 25 + shapePenalty(cand.floors) + wetPenalty(cand.floors) + vastuPenalty(cand.floors, o) + (o.b.vastu ? 600 * vastuBreaches(cand.floors, o) : 0) + (cand.penalty || 0) + shortBay(cand.floors, o);
        cand.score = score;
        if (o.onCandidate) o.onCandidate(cand, { errors, warnings, score, vastu: vastuPenalty(cand.floors, o), check });
        if (!top || score < top.score) top = { ...cand, check, score, errors, party, tried: n };
        if (errors === 0 && firstOk < 0) firstOk = n;
    }
    if (top) top.tried = n;
    return top;
}

/** Two rooms of a floor never share a name (the drawing, 3D and quantities find rooms by name): "Store", "Store 2". */
function uniqueNames(floors) {
    for (const f of floors) {
        const seen = new Map();
        const once = (m) => {
            const n = (seen.get(m.name) || 0) + 1;
            seen.set(m.name, n);
            return n > 1 ? { ...m, name: `${m.name} ${n}` } : m;
        };
        f.rows = f.rows.map((row) => ({ ...row, cells: row.cells.map((c) => ({ ...c, rooms: c.rooms.map((m) => (m.split ? { ...m, split: m.split.map(once) } : once(m))) })) }));
    }
}

/** A bath over the kitchen or the pooja is close to a mistake; over the dining, a poor second. */
function wetPenalty(floors) {
    if (floors.length < 2) return 0;
    return R.wetOver(floors.map((f) => R.roomsOf(f.rows))).reduce((a, w) => a + (w.type === "dining" ? 80 : 250), 0);
}

/** Long thin rooms and oversized rooms read as mistakes on a plan. */
function shapePenalty(floors) {
    let p = 0;
    // the living is the room the house is judged by: about a sixth of the floor, up to a proper hall
    const g = R.roomsOf(floors[0].rows), hall = g.find((r) => r.type === "living" && !/lounge/i.test(r.name));
    const want = Math.min(240, 0.17 * g.reduce((s, r) => s + r.w * r.d, 0));
    if (hall && hall.w * hall.d < want) p += (want - hall.w * hall.d) * 1.2;
    for (const f of floors) {
        for (const r of R.roomsOf(f.rows)) {
            const a = Math.max(r.w, r.d) / Math.max(0.1, Math.min(r.w, r.d));
            if (/bedroom|living|dining|kitchen|study/.test(r.type) && a > 1.6) p += (a - 1.6) * 30;
            if (r.type === "kitchen" && r.w * r.d > 150) p += (r.w * r.d - 150) * 0.5;
            if (r.type === "dining" && r.w * r.d > 170) p += (r.w * r.d - 170) * 0.3;
            if ((r.type === "bathroom" || r.type === "toilet") && r.w * r.d > 50) p += (r.w * r.d - 50) * 0.6;
            if ((r.type === "bathroom" || r.type === "toilet") && a > 2) p += (a - 2) * 25;
            if (r.type === "store" && r.w * r.d > 50) p += (r.w * r.d - 50) * 0.5;
            if (r.type === "pooja" && a > 1.8) p += (a - 1.8) * 40;
            if (r.type === "passage" && !R.isCommon(r) && r.w * r.d > 100) p += (r.w * r.d - 100) * 0.4;
            if (r.type === "living" && /lounge/i.test(r.name) && r.w * r.d < 70) p += (70 - r.w * r.d) * 1.5;
            if (r.type === "living" && !/lounge/i.test(r.name) && r.w * r.d > 380) p += (r.w * r.d - 380) * 0.2;
            if (r.type === "balcony" && r.w * r.d > 120) p += (r.w * r.d - 120) * 0.2;
            if (/bedroom/.test(r.type)) p -= Math.min(140, r.w * r.d) * 0.05;   // bigger bedrooms, gently
            // a bedroom under its minimum is a last resort, not a trade for a better corner
            const least = r.type === "master_bedroom" ? 100 : r.type === "bedroom" ? 90 : 0;
            if (least && r.w * r.d < least - 0.5) p += 150 + (least - r.w * r.d) * 5;
        }
        // the master is the biggest bedroom on its floor
        const rs = R.roomsOf(f.rows);
        const master = rs.find((r) => r.type === "master_bedroom");
        const hasBath = (r) => rs.some((q) => q.type === "bathroom" && R.sharedWall(q, r));
        if (master && !hasBath(master) && rs.some((r) => r.type === "bedroom" && hasBath(r))) p += 90;
        if (master) for (const r of rs) if (r.type === "bedroom" && r.w * r.d > master.w * master.d + 1) p += 120 + (r.w * r.d - master.w * master.d) * 4;
    }
    return p;
}

const angleGap = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
/** Key Vastu rules broken (kitchen, master, pooja, toilets, stairs, main door in an avoid zone). */
function vastuBreaches(floors, o) {
    const facing = o.facing || "North";
    let n = 0;
    floors.forEach((f, i) => {
        const rooms = R.roomsOf(f.rows);
        const door = i === 0 && o.kind !== "flat" ? V.entryDoorFor(rooms, o.W, facing) : null;
        n += V.breaches(rooms, { W: o.W, D: o.D, facing, door, upper: i > 0 }).length;
    });
    return n;
}
/** Vastu (Utils/vastu): every room's zone of the nine, and the main door's half of the front wall. */
function vastuPenalty(floors, o) {
    const facing = o.facing || "North";
    let p = 0;
    floors.forEach((f, i) => {
        const rooms = R.roomsOf(f.rows);
        const door = i === 0 && o.kind !== "flat" ? V.entryDoorFor(rooms, o.W, facing) : null;
        p += V.penalty(rooms, { W: o.W, D: o.D, facing, door, upper: i > 0 }) * (i > 0 ? 0.6 : 1);
    });
    return p * (o.b.vastu ? 30 : 0.3);
}

/* ───────────────────────────── the rooms a brief asks for ───────────────────────────── */

/** The rooms that hang off the spine, as groups (a master carries its bath). */
function homeGroups(b, beds, { guestOnly = false, unit = false } = {}) {
    const groups = [];
    const notes = [];
    if (guestOnly) {
        if (beds >= 1) groups.push([{ name: "Guest bedroom", type: "bedroom" }]);
    } else if (beds >= 1) {
        groups.push([{ name: beds === 1 ? "Bedroom" : "Master bedroom", type: "master_bedroom", bath: true }]);
        for (let i = 2; i <= beds; i++) groups.push([{ name: `Bedroom ${i}`, type: "bedroom" }]);
    }
    if (b.study && !guestOnly && !unit) groups.push([{ name: "Study", type: "study" }]);
    if (b.sitout && !unit) notes.push("Sit-out: in the front setback, before the main door.");
    if (b.study && guestOnly) groups.push([{ name: "Study", type: "study" }]);
    return { groups, notes };
}

/**
 * Vastu puts the pooja in the north-east. On a north, east or north-east facing plot that is a
 * FRONT corner (beside the living); on any other it is at the back — then the pooja is a room
 * of its own at the end of a column, and the compass picks which.
 */
function poojaAtBack(o) {
    if (!o.b.pooja || !o.b.vastu) return false;
    return !["N", "E", "NE"].includes(V.DIR8[Math.round(V.facingDegrees(o.facing) / 45) % 8]);
}
const POOJA = [{ name: "Pooja", type: "pooja" }];

/** The living across the front, with a pooja / car bay at an end. */
function frontCells({ pooja, parking, lead = [] }) {
    const cells = [...lead, cellOf("Living", "living", { min: 11, pref: 16 })];
    if (pooja) cells.push(cellOf("Pooja", "pooja", { min: 4.5, pref: 5, max: 6 }));
    if (parking) cells.push({ name: "Car parking", type: "parking", fixed: 10 });
    return cells;
}

/** A group's rooms in a column: a master's bath right behind it. */
const expandGroup = (g, withBath) => g.flatMap((m) => (m.bath && withBath ? [m, { name: "Bath", type: "bathroom" }] : [m]));

/* ───────────────────────────── ground floors (and single floors) ───────────────────────────── */

/**
 * Hang rooms on the spine. Fixed pieces: dining at the head of the left
 * column with the kitchen behind it (or beside it, on the outer wall); the
 * stair at the head of the right column, on the outer wall, its first step off
 * the lobby. Every other group goes behind them, in an outer column, or in
 * the front row beside the living.
 * Yields { rows, x, lobW, mirror, penalty, notes }.
 */
function* groundFloors(o, { F, front, groups: groups0, stair, utility }) {
    const gens = ["spine", "column"].map((toiletAt) => groundFloorsWith(o, { F, front, groups: toiletAt === "spine" ? groups0 : [...groups0, [{ name: "Common toilet", type: "toilet", toilet: true }]], stair, utility, toiletAt }));
    // vastu: both side by side — a toilet in a column leaves the lobby open to the back wall, where a
    // north-east pooja at a column's end gets its door
    if (o.b.vastu) yield* interleave(gens); else for (const g of gens) yield* g;
}

/** Take from several generators in turn, so a search cut short by its budget has seen each. */
function* interleave(gens) {
    const live = gens.slice();
    while (live.length) {
        for (let i = 0; i < live.length; i++) {
            const r = live[i].next();
            if (r.done) { live.splice(i, 1); i--; } else yield r.value;
        }
    }
}

function* groundFloorsWith(o, { F, front, groups, stair, utility, toiletAt }) {
    const { W, D } = o;
    const Rd = r2(D - F);
    const lobW = LOBBY_W;
    const slots = [{ k: "Rin", cap: 4 }, { k: "Lin", cap: 3 }, { k: "front", cap: 1 }];
    const hasBath = groups.some((g) => g.some((m) => m.bath));
    const prefD = (m) => (m.fixedD || depthRange(m.type, 10)[1]);
    for (const withBath of hasBath ? [true, false] : [false]) {
        // vastu wants the kitchen in the south-east, which on a north or east facing plot is a
        // FRONT corner: then the kitchen sits in the front row, beside the living, the dining behind it
        // every kitchen position is tried side by side (not one after another), so a search
        // cut short by its budget still weighs each — that is what vastu turns on
        const kitchens = o.b.vastu ? ["behind", "front", "beside"] : ["behind", "beside"];
        const lists = kitchens.map((kitchenAt) => [...placements(groups.length, slots)].map((pick) => {
            let l = prefD({ type: "dining" }) + (kitchenAt === "behind" ? prefD({ type: "kitchen" }) : 0);
            let r = stair ? stair.depth : 0;
            groups.forEach((g, gi) => {
                const d = expandGroup(g, withBath).reduce((a, m) => a + prefD(m), 0);
                if (slots[pick[gi]].k === "Lin") l += d; else if (slots[pick[gi]].k === "Rin") r += d;
            });
            return { kitchenAt, pick, cost: Math.abs(l - Rd) + Math.abs(r - Rd) };
        }).sort((p, q) => p.cost - q.cost));
        const merged = [];
        for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i++) for (const l of lists) if (l[i]) merged.push(l[i]);
        {
            for (const { pick, kitchenAt } of merged) {
                if (o.deadline && Date.now() > o.deadline) return;
                const fr = kitchenAt === "front" ? [{ ...cellOf("Kitchen", "kitchen"), max: 12 }, ...front] : front.slice();
                let bad = false, hasFront = false;
                const inL = [], inR = [];
                const frontRooms = [];
                groups.forEach((g, gi) => {
                    const k = slots[pick[gi]].k;
                    if (k === "front") {
                        if (g.length > 1 || (g[0].bath && withBath) || g[0].toilet) bad = true;
                        else { frontRooms.push(cellOf(g[0].name, g[0].type)); hasFront = true; }
                    } else (k === "Lin" ? inL : inR).push(g);
                });
                if (bad) continue;
                // vastu: the front room may stand at the far end too (the master in the south-west with the kitchen behind, both on one side)
                for (const frontAt of hasFront && o.b.vastu ? ["end", "start"] : ["end"]) {
                const frs = frontAt === "end" ? [...fr, ...frontRooms] : [...frontRooms, ...fr];
                const fw = fitWidths(frs, W);
                if (!fw) continue;
                const frontRow = makeRow(F, frs, fw);
                if (!frontRow) continue;
                for (const ordR of orders(inR)) {
                    for (const ordL of orders(inL)) {
                        const Lin = [{ name: "Dining", type: "dining" }];
                        const Lout = [];
                        if (kitchenAt !== "front") (kitchenAt === "behind" ? Lin : Lout).push({ name: "Kitchen", type: "kitchen" }, ...(utility ? [{ name: "Utility", type: "utility" }] : []));
                        else if (utility) Lin.push({ name: "Utility", type: "utility" });
                        Lin.push(...ordL.flatMap((g) => expandGroup(g, withBath)));
                        const Rin = [...(stair ? [{ name: "Stairs", type: "stairs", fixedD: stair.depth }] : []), ...ordR.flatMap((g) => expandGroup(g, withBath))];
                        const L = [...(Lout.length ? [{ rooms: Lout }] : []), { rooms: Lin }];
                        const Rc = Rin.length ? [{ rooms: Rin, stair: stair ? { wmin: stair.wmin, wmax: stair.wmax } : null }] : [];
                        for (const x of spinePositions(W, lobW, L, Rc)) {
                            const rear = rearRow({ W, depth: Rd, L, Rc, x, lobW, spineName: "Lobby", toilet: toiletAt === "spine" ? "Common toilet" : null });
                            if (!rear) continue;
                            const rows = [frontRow, rear];
                            const notes = [];
                            if (hasBath && !withBath) notes.push("The master bedroom shares the common toilet — an attached bath needs a bigger plot.");
                            const penalty = (hasBath && !withBath ? 120 : 0) + (kitchenAt === "beside" ? 4 : kitchenAt === "front" ? 6 : 0) + (toiletAt === "column" ? 3 : 0);
                            for (const mirror of [false, true]) {
                                yield { rows: mirror ? mirrorRows(rows) : rows, x, lobW, mirror, penalty: penalty + (mirror ? 0.1 : 0), notes };
                            }
                        }
                    }
                }
                }
            }
        }
    }
}


/**
 * A narrow plot's floor: no room for a 4' spine beside two columns, so the
 * DINING is the hub — the kitchen beside it, every room behind it touching
 * it for its own door, and the common toilet behind a small lobby off the
 * dining (so it still never opens onto the dining itself).
 * Rows: front (living + one room through it), the hub band, the back band.
 */
function* hubFloors(o, { F, front, groups }) {
    const { W, D } = o;
    const hasBath = groups.some((g) => g.some((m) => m.bath));
    for (const M of [9.5, 9, 10, 10.5, 11]) {
        const B = r2(D - F - M);
        if (B < 9.5 || B > 14.5) continue;
        for (const k of [8, 8.5, 9, 9.5, 10]) {
            const dw = r2(W - k);
            if (dw < 8) continue;
            const hubRow = makeRow(M, [{ name: "Dining", type: "dining" }, { name: "Kitchen", type: "kitchen" }], [dw, k]);
            const hub = { l0: 0, l1: dw };
            for (const withBath of hasBath ? [true, false] : [false]) {
                const slots = [{ k: "back", cap: 3 }, { k: "front", cap: 1 }];
                for (const pick of placements(groups.length, slots)) {
                    if (o.deadline && Date.now() > o.deadline) return;
                    const fr = front.slice(), back = [];
                    let bad = false;
                    groups.forEach((g, gi) => {
                        if (slots[pick[gi]].k === "front") {
                            if (g.length > 1 || (g[0].bath && withBath)) bad = true;
                            else fr.push({ ...cellOf(g[0].name, g[0].type), attached: true });
                        } else back.push(g);
                    });
                    if (bad) continue;
                    const fw = fitWidths(fr, W);
                    const frontRow = fw && makeRow(F, fr, fw);
                    if (!frontRow) continue;
                    const toiletCell = { name: "Lobby", type: "passage", min: 4, pref: 4, max: 4.5, stack: [{ name: "Lobby", type: "passage" }, { name: "Common toilet", type: "toilet", depth: TOILET_D }] };
                    for (const order of permutations([...back, "TOILET"])) {
                        for (const flip of hasBath && withBath ? [false, true] : [false]) {
                            const cells = order.flatMap((g) => {
                                if (g === "TOILET") return [toiletCell];
                                const e = g.flatMap((m) => (m.bath && withBath ? [cellOf(m.name, m.type), bathColumn(B, true)] : [cellOf(m.name, m.type)]));
                                return flip ? e.slice().reverse() : e;
                            });
                            const ws = fitAround(cells, W, hub);
                            const backRow = ws && makeRow(B, cells, ws);
                            if (!backRow) continue;
                            const notes = hasBath && !withBath ? ["The master bedroom shares the common toilet — an attached bath needs a bigger plot."] : [];
                            const rows = [frontRow, hubRow, backRow];
                            for (const mirror of [false, true]) {
                                yield { rows: mirror ? mirrorRows(rows) : rows, mirror, penalty: (hasBath && !withBath ? 120 : 0) + 6 + (mirror ? 0.1 : 0), notes };
                            }
                        }
                    }
                }
            }
        }
    }
}

/** Front-row depths worth trying, likeliest first. */
const FRONTS = [12, 11.5, 12.5, 11, 13, 10.5, 13.5, 14, 10, 15];

/** A one-floor home: a house on one floor, or a flat. */
function* singleFloor(o, beds, isFlat) {
    const { b, W } = o;
    const { groups: g0, notes } = homeGroups(b, beds);
    const back = poojaAtBack(o);
    const groups = back ? [...g0, POOJA] : g0;
    const parking = b.parking && !isFlat && W >= 28 && o.frontOpen !== false;
    // every depth of front row in turn, so a search cut short has weighed each
    yield* interleave(FRONTS.map((F) => (function* () {
        const front = frontCells({ pooja: b.pooja && !back, parking });
        // a flat always has a balcony, off the living
        if (isFlat) front.push({ ...cellOf("Balcony", "balcony", { min: 4.5, pref: 5, max: 6 }), attached: true });
        const vf = o.b.vastu ? vastuFirst(o, { F, stair: null, utility: b.utility, pooja: b.pooja, parking, isFlat }, g0) : [];
        for (const g of chain(vf, groundFloors(o, { F, front, groups, stair: null, utility: b.utility }), hubFloors(o, { F, front, groups }))) {
            yield {
                floors: [{ label: isFlat ? "Flat" : "Ground floor", rows: g.rows, entrance: true }],
                notes: [...notes, ...g.notes, ...(b.parking && !parking && !isFlat ? [carNote(o)] : [])],
                penalty: g.penalty,
            };
        }
    })()));
}

/* ───────────────────────────── upper floors ───────────────────────────── */

/**
 * An upper family floor around a lounge (stair-on-the-right frame): the
 * lounge band holds [toilet] · lounge · stairs; bedrooms in front and behind,
 * each touching the lounge; on a deep plot a passage carries on behind the
 * lounge (over the lobby below) and ends in a toilet over the one below.
 */
function* upperFloors(o, { F, M, stair, spine, groups, needToilet }) {
    const { W, D } = o;
    const Rb = r2(D - F - M);
    const deep = Rb > 14.5;
    const toiletLeft = needToilet && !deep;
    const l0 = toiletLeft ? 4.5 : 0, l1 = stair.x;
    if (l1 - l0 < 7.5) return;
    const lounge = { l0, l1 };
    const hubCells = [];
    if (toiletLeft) hubCells.push({ name: "Toilet", type: "toilet", fixed: l0 });
    hubCells.push({ name: "Family lounge", type: "living", fixed: r2(l1 - l0) });
    hubCells.push({ name: "Stairs", type: "stairs", fixed: r2(W - l1) });
    const hubRow = makeRow(M, hubCells, hubCells.map((c) => c.fixed));

    // an "around" band: its rooms in some order, a balcony / terrace at an end
    const aroundVariants = (gs, depth, back) => {
        const out = [];
        for (const order of permutations(gs)) {
            for (const flip of [false, true]) {
                if (flip && !order.some((g) => g.some((m) => m.bath))) continue;
                const cells = order.flatMap((g) => {
                    const e = g.flatMap((m) => (m.bath ? [cellOf(m.name, m.type), bathColumn(depth, back)] : [cellOf(m.name, m.type)]));
                    return flip ? e.slice().reverse() : e;
                });
                for (const extra of back ? [null, "terrace-l", "terrace-r"] : [null, "balcony-l", "balcony-r", "terrace-l", "terrace-r"]) {
                    let c = cells;
                    if (extra) {
                        const left = extra.endsWith("-l");
                        const host = left ? c[0] : c[c.length - 1];
                        if (host && !/bedroom/.test(host.type)) continue;      // through a bedroom (or straight off the lounge)
                        const cell = extra.startsWith("balcony") ? { ...cellOf("Balcony", "balcony"), attached: true } : terrace(back ? "Back terrace" : "Front terrace");
                        c = left ? [cell, ...c] : [...c, cell];
                    }
                    if (!c.length) c = [{ ...terrace(back ? "Back terrace" : "Front terrace"), attached: false }];
                    out.push({ cells: c, penalty: extra && extra.startsWith("terrace") ? 3 : extra ? 0 : (back ? 0 : 6) });
                }
            }
        }
        return out;
    };

    const slots = deep ? [{ k: "front", cap: 2 }, { k: "Lin", cap: 2 }, { k: "Rin", cap: 2 }] : [{ k: "front", cap: 2 }, { k: "back", cap: 2 }];
    // the master's band first where the compass wants it (south-west for vastu; else the quiet back)
    const bearingOf = P.compass(o.facing || "North");
    const masterAt = (k) => {
        if (!o.b.vastu) return k === "front" ? 1 : 0;
        const y = k === "front" ? F / 2 : D - Rb / 2;
        return angleGap(bearingOf(0, y - D / 2), 225);
    };
    const mi = groups.findIndex((g) => g.some((m) => m.type === "master_bedroom"));
    const picks = [...placements(groups.length, slots)];
    if (mi >= 0) picks.sort((p, q) => masterAt(slots[p[mi]].k) - masterAt(slots[q[mi]].k));
    for (const pick of picks) {
        if (o.deadline && Date.now() > o.deadline) return;
        const by = { front: [], back: [], Lin: [], Rin: [] };
        groups.forEach((g, gi) => by[slots[pick[gi]].k].push(g));
        let rearRows;
        if (deep) {
            const col = (gs) => gs.flatMap((g) => expandGroup(g, true));
            const L = by.Lin.length ? [{ rooms: col(by.Lin) }] : [];
            const Rc = by.Rin.length ? [{ rooms: col(by.Rin) }] : [];
            if (!L.length || !Rc.length) {
                // an empty side becomes an open terrace off the passage
                if (!L.length) L.push({ rooms: [{ name: "Side terrace", type: "balcony" }] });
                if (!Rc.length) Rc.push({ rooms: [{ name: "Terrace", type: "balcony" }] });
            }
            const row = rearRow({ W, depth: Rb, L, Rc, x: spine.x, lobW: spine.lobW, spineName: "Passage", toilet: needToilet ? "Common toilet" : null });
            if (!row) continue;
            rearRows = [[row, 0]];
        } else {
            rearRows = aroundVariants(by.back, Rb, true).map((v) => {
                const ws = fitAround(v.cells, W, lounge);
                return ws ? [makeRow(Rb, v.cells, ws), v.penalty] : null;
            }).filter((r) => r && r[0]);
        }
        if (!rearRows.length) continue;
        for (const fv of aroundVariants(by.front, F, false)) {
            const ws = fitAround(fv.cells, W, lounge);
            const frontRow = ws && makeRow(F, fv.cells, ws);
            if (!frontRow) continue;
            for (const [rr, rp] of rearRows) {
                yield { rows: [frontRow, hubRow, rr], penalty: fv.penalty + rp };
            }
        }
    }
}

/** One home on two floors: a duplex, or a house whose bedrooms don't fit below. */
function* homeOverTwoWith(o, houseGroundBeds) {
    const { b, W, kind } = o;
    const guest = kind === "duplex" ? (b.bhk >= 3 ? 1 : 0) : 0;
    const groundBeds = kind === "duplex" ? guest : houseGroundBeds;
    const upstairs = kind === "duplex" ? b.bhk - guest : b.bhk - groundBeds;
    const withMaster = kind === "duplex";
    const names = [];
    if (withMaster) for (let i = 0; i < upstairs - 1; i++) names.push(`Bedroom ${i + 2}`);
    else for (let i = 0; i < upstairs; i++) names.push(`Bedroom ${groundBeds + 1 + i}`);
    const upNames = names.slice(0, withMaster ? 3 : 4);
    const notes = [];
    if (names.length > upNames.length) notes.push(`${names.length - upNames.length} more bedroom${names.length - upNames.length > 1 ? "s" : ""} would need a second floor.`);
    if (o.nFloors > 2) notes.push("Floors above the first are left as terrace in this drawing.");
    notes.push(kind === "duplex" ? "One home on two floors: living below, bedrooms above." : "Bedrooms that did not fit below are on the first floor.");
    const ground = homeGroups(b, groundBeds, { guestOnly: kind === "duplex" });
    const upGroups = [];
    if (withMaster) upGroups.push([{ name: "Master bedroom", type: "master_bedroom", bath: true }]);
    for (const n of upNames) upGroups.push([{ name: n, type: "bedroom" }]);
    const parking = b.parking && W >= 23 && o.frontOpen !== false;
    if (b.parking && !parking) notes.push(carNote(o));

    const uppers = new Map();

    // the stair: across the band (run along the width), or along it (run front to back)
    const stairs = [];
    for (const M of [8.5, 8, 9]) for (const comfy of [true, false]) stairs.push({ depth: M, wmin: stairBay(M, comfy), wmax: stairBay(M, comfy) + 1.5, penalty: comfy ? 0 : 3 });
    for (const across of [7.5, 8]) for (const comfy of [true, false]) stairs.push({ depth: stairBay(across, comfy), wmin: across, wmax: across, penalty: comfy ? 2 : 4 });
    yield* interleave(FRONTS.map((F) => (function* () {
        for (const stair of stairs) {
            if (stair.wmin + LOBBY_W + MINW.dining > W) continue;
            const back = poojaAtBack(o);
            const front = frontCells({ pooja: b.pooja && !back, parking });
            let k = 0;
            const vf = o.b.vastu ? take(vastuFirst(o, { F, stair, utility: b.utility, pooja: b.pooja, parking, isFlat: false }, ground.groups), 14) : [];
            for (const g of chain(vf, groundFloors(o, { F, front, groups: back ? [...ground.groups, POOJA] : ground.groups, stair, utility: b.utility }))) {
                if (g.mirror) continue;                       // the upper floor is mirrored with it, below
                if (!g.upSpine && ++k > (o.b.vastu ? 20 : 12)) break;
                const sx = g.stairX ?? r2(g.x + g.lobW);
                const stairRect = { x: sx, w: r2(W - sx) };
                // the upper floors that suit this stair: all of them with the first ground floor that
                // has it, then only the best few (best() leaves each candidate's score on it)
                const spine = g.upSpine || { x: g.x, lobW: g.lobW };
                const key = [F, stair.depth, stairRect.x, spine.x, spine.lobW].join();
                const known = uppers.get(key);
                const pairs = known
                    ? known.sort((p, q) => p.score - q.score).slice(0, 10)
                    : [...take(upperFloors(o, { F, M: stair.depth, stair: stairRect, spine, groups: upGroups, needToilet: upNames.length > 0 }), o.b.vastu ? 160 : 60)].flatMap((upper) => [{ upper, mirror: false }, { upper, mirror: true }]);
                if (!known) uppers.set(key, pairs);
                {
                    for (const pair of pairs) {
                        const { upper, mirror } = pair;
                        const gr = mirror ? mirrorRows(g.rows) : g.rows;
                        const ur = mirror ? mirrorRows(upper.rows) : upper.rows;
                        const cand = {
                            floors: [{ label: "Ground floor", rows: gr, entrance: true }, { label: "First floor", rows: ur, entrance: false }],
                            notes: [...ground.notes, ...g.notes, ...notes], penalty: g.penalty + upper.penalty + stair.penalty + (mirror ? 0.1 : 0),
                        };
                        yield cand;
                        if (!known) pair.score = cand.score ?? Infinity;
                    }
                }
            }
        }
    })()));
}

/**
 * A house with floors to let, or a rental building: a common stair at a
 * front corner behind its own lobby off the road; one unit per floor, its
 * front door off the landing.
 */
function* rentalStack(o, maxBeds) {
    const { b, kind, nFloors } = o;
    const ownerBeds = kind === "rental" ? Math.min(b.bhk, 2) : Math.min(b.bhk, maxBeds);
    const unitBeds = Math.min(kind === "rental" ? b.bhk : 2, 2, o.unitBeds || 2);
    const notes = [kind === "rental"
        ? `One ${unitBeds} BHK unit per floor; the common stair is at the front so tenants never pass through a home.`
        : `The owner's home is on the ground floor; the floors above are ${unitBeds} BHK units to let, with their own stair from the road. Say "duplex" for one home on two floors.`];
    const floorName = (i) => (i === 0 ? "Ground floor" : ["First", "Second", "Third", "Fourth"][i - 1] + " floor");
    const owner = homeGroups(b, ownerBeds, {});
    const unit = homeGroups(b, unitBeds, { unit: true });
    for (const [colW, comfy, lobbyD] of [[7.5, true, 4], [8, true, 4], [7.5, false, 4], [7.5, false, 3]]) {
        {
            const bay = stairBay(colW, comfy);
            const F = r2(lobbyD + bay);
            const stairCol = { name: "Stairs", type: "stairs", fixed: colW, stack: [{ name: "Stair lobby", type: "passage", depth: lobbyD }, { name: "Stairs", type: "stairs" }] };
            const front = [stairCol, cellOf("Living", "living", { min: 11, pref: 16 })];
            const units = [...take(groundFloors(o, { F, front, groups: unit.groups, stair: null, utility: false }), 40), ...take(hubFloors(o, { F, front, groups: unit.groups }), 40)];
            let k = 0;
            const vf = o.b.vastu ? take(vastuFirst(o, { F, stair: null, utility: b.utility, pooja: b.pooja, parking: false, isFlat: false, frontStair: stairCol }, owner.groups), 40) : [];
            for (const g of chain(vf, take(groundFloors(o, { F, front, groups: owner.groups, stair: null, utility: b.utility }), 40), hubFloors(o, { F, front, groups: owner.groups }))) {
                if (!g.upSpine && ++k > 80) break;
                for (const u of units) {
                    if (u.mirror !== g.mirror) continue;           // the stair at the same corner on every floor
                    const floors = [{ label: "Ground floor", rows: g.rows, entrance: true }];
                    for (let i = 1; i < nFloors; i++) floors.push({ label: `${floorName(i)} — ${unitBeds} BHK unit`, rows: u.rows, entrance: false });
                    yield { floors, notes: [...owner.notes, ...g.notes, ...notes], penalty: g.penalty + u.penalty + (comfy ? 0 : 2) };
                }
            }
        }
    }
}

/** A small car needs about 15' to stand in: the bay, plus the open space in front its nose may use. */
const CAR_L = 14.5;
const carLength = (depth, o) => depth + (o.frontGap ?? 5);
/** A bay too short for a car is no car bay. */
function shortBay(floors, o) {
    const bay = o.b.parking && R.roomsOf(floors[0].rows).find((r) => r.type === "parking");
    return bay && carLength(bay.d, o) < CAR_L ? 500 + (CAR_L - carLength(bay.d, o)) * 60 : 0;
}

/**
 * Where the car goes when there is no covered bay — said only if a car really fits there: a
 * small car needs about 8' × 15', parked nose-in or along the front.
 */
function carNote(o) {
    const f = o.frontGap ?? 5, w = o.plotWidth || o.W + 6;
    if (f >= 15 || (f >= 8 && w >= 18)) return `Car parking: in the ${f}' open space in front.`;
    return `Car parking: no room for a car inside this footprint, and the ${f}' in front only takes two-wheelers — a stilt floor or a deeper front setback would make space.`;
}

/* ───────────────────────────── the planner ───────────────────────────── */

/**
 * @param o { kind: house|duplex|rental|flat, b (readBrief), nFloors, W, D, facing }
 * @returns { floors: [{label, rows, entrance}], notes, check, errors } or null
 */
function planOnce(o0, budgetMs = 2500) {
    const o = { ...o0, deadline: Math.min(Date.now() + budgetMs * 5, o0.hardDeadline || Infinity) };
    const { kind, b, W, D } = o;
    const maxBeds = o.maxBeds || (D >= 40 && W >= 28 ? 4 : 3);
    if (kind === "flat") return best(singleFloor(o, Math.min(b.bhk, 3), true), o, { budgetMs });
    // a narrow plot has its own patterns; the wide ones are still tried where they can fit
    if (W < NARROW) {
        const N = narrow();
        const better = (p, q) => (!p ? q : !q ? p : q.score < p.score ? q : p);
        const withCar = (r) => { if (r && b.parking && !r.floors.some((f) => R.roomsOf(f.rows).some((x) => x.type === "parking"))) r.notes = [...r.notes, carNote(o)]; return r; };
        if (o.nFloors === 1 && kind !== "duplex" && kind !== "rental") {
            const beds = Math.min(b.bhk, 3);
            const p = best(N.oneFloor(o, beds), o, { budgetMs: budgetMs * 0.5 });
            const q = W >= 18 ? best(singleFloor(o, beds, false), o, { budgetMs: budgetMs * 0.6 }) : null;
            const r = better(p, q);
            return r === p ? withCar(r) : r;
        }
        if (kind === "rental" || (kind === "house" && (b.rent || o.unitsAbove))) return withCar(best(N.units(o, o.unitBeds ?? Math.min(b.bhk, 2)), o, { budgetMs }));
        let top = null;
        for (const gb of b.bhk >= 3 ? [1, 0] : [0]) top = better(top, best(N.home(o, { groundBeds: gb }), o, { budgetMs: budgetMs * 0.6 }));
        return withCar(top);
    }
    if (kind === "house" && o.nFloors === 1) return best(singleFloor(o, Math.min(b.bhk, maxBeds), false), o, { budgetMs });
    if (kind === "duplex") return best(homeOverTwoWith(o, 0), o, { budgetMs });
    if (kind === "house" && (b.bhk > maxBeds || o.homeUp)) {
        // bedrooms that don't fit below go up: the most below that passes
        let fallback = null;
        for (let gb = Math.min(maxBeds, b.bhk - 1); gb >= 1; gb--) {
            if (b.bhk - gb > 4) break;
            if (Date.now() > o.deadline) break;
            const r = best(homeOverTwoWith({ ...o, deadline: Math.min(o.deadline, Date.now() + budgetMs * 0.8) }, gb), o, { budgetMs: budgetMs / 2 });
            if (r && r.errors === 0) return r;
            if (r && (!fallback || r.score < fallback.score)) fallback = r;
        }
        return fallback;
    }
    return best(rentalStack(o, maxBeds), o, { budgetMs });
}

/**
 * When the brief doesn't fit, rooms are never shrunk below their minimums:
 * extras give way first (a pooja niche instead of a room, parking in the
 * setback, no study), then a bedroom at a time — each trade-off said in the notes.
 */
/** Roughly the floor area a brief needs (sq ft, all floors), to tell a big plot from a tight one. */
function areaNeeded(o) {
    const b = o.b, floors = o.kind === "flat" ? 1 : o.nFloors;
    let a = 250 + 90 + 100 + 35 + 60 + b.bhk * 130 + 45 + (b.pooja ? 30 : 0) + (b.study ? 80 : 0) + (b.parking ? 115 : 0);
    if (floors > 1) a += (o.kind === "rental" || (o.kind === "house" && !o.homeUp) ? (floors - 1) * (a - 60) : 0) + floors * 95 + 90 + 40;
    return a;
}

function* relaxations(o) {
    const roomy = (o.W * o.D * (o.kind === "flat" ? 1 : o.nFloors)) / areaNeeded(o) > 1.45;
    if (!roomy) yield { o, notes: [] };
    // a plot much bigger than the brief: a compact house near the size it needs, the rest left open.
    // Nearest to a comfortable size first, so a 50 × 80 site gets a proper house, not a stretched one.
    const steps = [];
    if (roomy) {
        const ideal = (areaNeeded(o) * 1.55) / (o.kind === "flat" ? 1 : o.nFloors);
        for (const dw of [0, 6, 10, 16, 22]) for (const dd of [0, 6, 12, 18, 24, 30, 36]) {
            const W = o.W - dw, D = o.D - dd;
            if ((!dw && !dd) || (dd && D < 34) || (dw && W < 26) || W * D < ideal * 0.82) continue;
            steps.push([dw, dd, Math.abs(Math.log((W * D) / ideal)) + Math.abs(W / D - 0.78) * 0.6 + (dw + dd) * 0.004]);
        }
        steps.sort((p, q) => p[2] - q[2]);
    }
    for (const [dw, dd] of steps.slice(0, 5)) {
        const W = o.W - dw, D = o.D - dd;
        yield { o: { ...o, W, D, shrunk: true }, notes: [`Built ${W}' × ${D}' of the ${o.W}' × ${o.D}' buildable area — the brief doesn't need it all; ${dd ? `the back ${dd}' stays open (a yard / utility court)` : ""}${dd && dw ? " and " : ""}${dw ? `a ${dw}' side strip stays open (a drive / side passage)` : ""}.`] };
    }
    if (roomy) yield { o, notes: [] };
    // what gives way first: the study, then the car bay, then the utility; the pooja room last
    let b = { ...o.b };
    const notes = [];
    const extras = [
        ["study", "No room for a separate study — add a desk in a bedroom."],
        ["parking", carNote(o)],
        ["utility", "Utility: a wash area outside the kitchen door, in the back setback."],
        ["pooja", "No room for a separate pooja room on this footprint — a pooja niche in the living or dining instead."],
    ];
    const gave = [];
    for (const [k, note] of extras) {
        if (!b[k]) continue;
        b = { ...b, [k]: false };
        notes.push(note);
        gave.push(k);
        yield { o: { ...o, b }, notes: notes.slice(), gave: gave.slice() };
    }
    const thin = o.W < NARROW;
    const rental = o.kind === "rental" || (o.kind === "house" && o.nFloors > 1 && (thin ? !!(o.b.rent || o.unitsAbove) : o.b.bhk <= (o.D >= 40 && o.W >= 28 ? 4 : 3)));
    if (thin && rental) {
        if (Math.min(b.bhk, 2) > 1) yield { less: true, o: { ...o, b, unitBeds: 1 }, notes: [...notes, "Each floor is drawn as a 1 BHK home — a 2 BHK on every floor needs a wider plot."] };
        yield { less: true, o: { ...o, b, unitBeds: 0 }, notes: notes.slice() };
        return;
    }
    if (rental && (o.kind === "house" || b.bhk > 1)) {
        yield { less: true, o: { ...o, b, unitBeds: 1 }, notes: [...notes, "Each rental floor is drawn as a 1 BHK unit — a 2 BHK unit per floor needs a bigger plot."] };
    }
    const asked = o.b.bhk;
    for (let bhk = asked - 1; bhk >= Math.max(1, asked - 3); bhk--) {
        const fewer = `Only ${bhk} bedroom${bhk > 1 ? "s" : ""} fit${bhk > 1 ? "" : "s"} on this footprint (you asked for ${asked}) — a bigger plot or another floor would take the rest.`;
        // with a bedroom less, the pooja (and the car bay) may fit after all
        if (o.b.pooja || o.b.parking) {
            const c = { ...b, bhk, pooja: o.b.pooja, parking: o.b.parking };
            const kept = notes.filter((n) => !/pooja/i.test(n) && !(o.b.parking && /^Car parking/.test(n)));
            yield { less: true, o: { ...o, b: c, unitBeds: rental ? 1 : undefined }, notes: [...kept, fewer] };
            if (o.b.pooja && o.b.parking) yield { less: true, o: { ...o, b: { ...c, parking: false }, unitBeds: rental ? 1 : undefined }, notes: [...kept, carNote(o), fewer] };
        }
        yield { less: true, o: { ...o, b: { ...b, bhk }, unitBeds: rental ? 1 : undefined }, notes: [...notes, fewer] };
    }
}

/** The winning layout with its stretched rooms tidied (Utils/planRefine), re-checked as a whole. */
function finish(r, o) {
    const run = (floors) => { uniqueNames(floors); return checkBuilding(floors, { W: o.W, D: o.D, flat: o.kind === "flat", facing: o.b.vastu ? o.facing : null, party: r.party || [] }); };
    const count = (ck, sev) => ck.findings.filter((f) => f.severity === sev).length;
    try {
        const out = refine(r.floors, (floors) => { const ck = run(floors); const drops = ck.findings.filter((f) => f.rule === "stacking").length;
            return { errors: count(ck, "error"), warnings: count(ck, "warning") - drops, drops, breaches: o.b.vastu ? vastuBreaches(floors, o) : 0 }; });
        if (out.changed) { const check = run(out.floors); return { ...r, floors: out.floors, check, errors: count(check, "error") }; }
    } catch (e) { console.error("planRefine (kept the plan as it was):", e.message); }
    return r;
}

/** One home on three floors: the second floor goes over a finished two-floor plan (Utils/planTopFloor). */
function top(r, o) {
    if (!(o.kind === "duplex" || (o.kind === "house" && o.homeUp)) || o.nFloors < 3) return r;
    return withTopFloor(r, o.b, o.nFloors, {
        roomsOf: R.roomsOf,
        check: (floors) => { uniqueNames(floors); const check = checkBuilding(floors, { W: o.W, D: o.D, flat: false, facing: o.b.vastu ? o.facing : null, party: r.party || [] }); return { check, errors: check.findings.filter((f) => f.severity === "error").length }; },
    });
}

/** How long to keep looking for a plan without a key room in a wrong corner, once a sound one is found. */
const VASTU_MS = 8000;
/** What going without an extra counts for, against a key Vastu rule broken (600 each, see best()). */
const GIVE_UP = { study: 200, parking: 350, utility: 100 };
const VASTU_LEFT_OUT = {
    study: "Study: left out — with it, a key room lands in a wrong Vastu corner. A desk fits in a bedroom. Say \"no vastu\" to have it drawn.",
    parking: "Car parking: a covered bay fits only by putting a key room in a wrong Vastu corner, so it is left out. Say \"no vastu\" to have it drawn.",
    utility: "Utility: a wash area outside the kitchen door instead — inside, it pushes a key room into a wrong Vastu corner.",
};

/**
 * @param o { kind: house|duplex|rental|flat, b (readBrief), nFloors, W, D, facing }
 * @returns { floors: [{label, rows, entrance}], notes, check, errors } or null
 */
function planLayout(o0, { maxMs = 30000, onStep = null } = {}) {
    if (o0.kind === "mixed") return mixed()(o0, { maxMs });
    const t0 = Date.now();
    const maxBeds = o0.D >= 40 && o0.W >= 28 ? 4 : 3;
    const o = { ...o0, maxBeds, unitsAbove: false, homeUp: o0.kind === "house" && o0.nFloors > 1 && o0.b.bhk > maxBeds, hardDeadline: t0 + maxMs };
    let fallback = null, sound = null;
    for (const t of relaxations(o)) {
        // a sound plan that puts a key room in a wrong corner: see whether another size, or going
        // without the study / car bay / utility, does better — but never drop a bedroom or the pooja for it
        if (sound && (t.less || (t.gave || []).includes("pooja") || Date.now() - t0 > VASTU_MS)) break;
        // a version that can't fit by area gets a short look, so the time goes to the ones that can
        const tight = (t.o.W * t.o.D * (t.o.kind === "flat" ? 1 : t.o.nFloors)) / areaNeeded(t.o) < 1;
        const s0 = Date.now();
        const r = planOnce(t.o, tight ? 1200 : 2500);
        if (onStep) onStep(`${Date.now() - s0} ms · ${t.o.W}×${t.o.D} · ${t.o.b.bhk} BHK${["study", "parking", "utility", "pooja"].filter((k) => t.o.b[k]).map((k) => ` +${k}`).join("")}${tight ? " (tight)" : ""} → ${r ? `${r.errors} errors, ${r.tried} tried, score ${Math.round(r.score)}` : "nothing"}`);
        if (r) { r.notes = [...t.notes, ...(r.notes || [])]; r.W = t.o.W; r.D = t.o.D; }
        const bay = r && R.roomsOf(r.floors[0].rows).find((x) => x.type === "parking");
        if (bay && carLength(bay.d, t.o) < CAR_L) continue;      // a car would not fit: the next version goes without
        if (bay && bay.d < CAR_L) r.notes.push(`Car bay: ${bay.d}' under cover and the car's nose in the open space in front — keep that space clear.`);
        if (r && r.errors === 0) {
            const wrong = o.b.vastu ? vastuBreaches(r.floors, t.o) : 0;
            const total = r.score + (t.gave || []).reduce((acc, k) => acc + (GIVE_UP[k] || 0), 0);
            if (!sound || total < sound.total) sound = { r, o: t.o, total, wrong, gave: t.gave || [], over: sound };
            if (!wrong) break;
        } else if (r && (!fallback || r.score < fallback.score)) fallback = r;
        // nothing sound yet: keep looking (up to maxMs) — never hand over a plan with broken
        // rules because the machine was busy
        if (Date.now() - t0 > maxMs) break;
    }
    if (sound) {
        // left out for the compass, not for want of room: say so
        const first = (function root(x) { return x.over ? root(x.over) : x; })(sound);
        for (const k of sound.gave.filter((g) => !first.gave.includes(g))) {
            const at = sound.r.notes.findIndex((n) => (k === "parking" ? /^Car parking: no room/ : k === "study" ? /separate study/ : /^Utility:/).test(n));
            if (at >= 0) sound.r.notes[at] = VASTU_LEFT_OUT[k];
        }
        return top(finish(sound.r, sound.o), sound.o);
    }
    return fallback;
}

module.exports = { vastuFirst, hubFloors, groundFloors, upperFloors, homeGroups, frontCells, planLayout, stairBay, fitWidths, fitAround, columnCell, rearRow };
