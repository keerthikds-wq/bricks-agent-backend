/**
 * The rules a floor plan must keep before anyone builds from it — checked on
 * the plan's real geometry, the same feet the drawing and the 3D model use.
 *
 * Written from a builder's bug report on a real plan (Rajesh Villa, 24' × 30',
 * G+1): stairs walled in on four sides, a guest bedroom reached through a
 * store, a common toilet opening into the dining, a bedroom reached through
 * another bedroom, a stair arriving against a toilet wall. Each of those is a
 * rule here, and the planner keeps a layout only when it passes them.
 *
 *   planDoors      every room gets its door(s) from a room it may be reached
 *                  through — never invented through a bedroom, toilet, store,
 *                  kitchen or stair (except an attached bath / dress through
 *                  its own bedroom, a balcony through one bedroom, a store or
 *                  utility through the kitchen); doors sit on a wall the two
 *                  rooms really share, 2'6" off corners where the wall allows,
 *                  swing into the room they serve, with a 3' × 3' clear floor
 *                  in front; open-plan rooms join with openings, not doors
 *   validate…      access (BFS from the entry), doors, stairs, minimum sizes,
 *                  daylight/ventilation, wet-area stacking — each finding says
 *                  what is wrong, where, and whether it blocks the plan
 *
 * Frame: feet, x from the left (seen from the road), y back from the road.
 */

const EPS = 0.06;
const CIRC = new Set(["living", "dining", "passage", "lounge", "sitout"]);
const WET = new Set(["bathroom", "toilet"]);
const BED = /bedroom|study/;
const MIN = {
    bedroom: [9, 9, 90], master_bedroom: [10, 10, 100], toilet: [4, 6.5, 26], bathroom: [4, 6.5, 26],
    kitchen: [8, 9, 72], passage: [3, 3, 0], lounge: [4, 4, 0],
};
const DOOR = { main: 3.5, room: 3, wet: 2.5 };
const CORNER = 2.5;     // keep doors 2'6" off corners where the wall allows
const CLEAR = 3;        // a 3' × 3' clear floor in front of every door

const near = (a, b) => Math.abs(a - b) < EPS;
const r2 = (v) => Math.round(v * 100) / 100;

/** Rooms of one floor in feet, from the planner's rows (row 0 on the road side). */
function roomsOf(rows) {
    const out = [];
    let y = 0;
    rows.forEach((row, ri) => {
        let x = 0;
        row.cells.forEach((cell, ci) => {
            let yy = y;
            cell.rooms.forEach((m, k) => {
                // a band of a column may hold two rooms side by side (split: [{ name, type, width }])
                let xx = x;
                for (const p of m.split || [{ name: m.name, type: m.type, width: cell.width }]) {
                    out.push({ id: out.length, name: p.name, type: p.type, x: r2(xx), y: r2(yy), w: r2(p.width), d: r2(m.depth), row: ri, col: ci, stack: k, stackCount: cell.rooms.length });
                    xx += p.width;
                }
                yy += m.depth;
            });
            x += cell.width;
        });
        y += row.depth;
    });
    return out;
}

/** The wall two rooms share: orientation, line, and the span along it (or null). */
function sharedWall(a, b) {
    // horizontal walls (y = const): one room's back is the other's front
    for (const [lo, hi] of [[a, b], [b, a]]) {
        if (near(lo.y + lo.d, hi.y)) {
            const s0 = Math.max(lo.x, hi.x), s1 = Math.min(lo.x + lo.w, hi.x + hi.w);
            if (s1 - s0 > EPS) return { o: "h", at: hi.y, s0, s1, len: s1 - s0 };
        }
    }
    for (const [l, r] of [[a, b], [b, a]]) {
        if (near(l.x + l.w, r.x)) {
            const s0 = Math.max(l.y, r.y), s1 = Math.min(l.y + l.d, r.y + r.d);
            if (s1 - s0 > EPS) return { o: "v", at: r.x, s0, s1, len: s1 - s0 };
        }
    }
    return null;
}

/** Which outside walls a room touches. */
function outsideWalls(r, W, D) {
    return { left: near(r.x, 0), right: near(r.x + r.w, W), front: near(r.y, 0), back: near(r.y + r.d, D) };
}
/** party: sides built against a neighbour ("left" / "right") — no window or ventilator there. */
const touchesOutside = (r, W, D, party = []) => Object.entries(outsideWalls(r, W, D)).some(([side, on]) => on && !party.includes(side));

/** A room's role: a living room called a lounge is the upper floor's hub. */
const roleOf = (r) => (r.type === "living" && /lounge/i.test(r.name) ? "lounge" : r.type);
const isCirc = (r) => CIRC.has(roleOf(r));
/** The lobby of a common stair (rental floors): shared by every unit, part of no home. */
const isCommon = (r) => r.type === "passage" && /stair lobby|common lobby|landing/i.test(r.name);
/** Cars under the building: people walk through it to the stair, the toilet and a home behind. */
const isStilt = (r) => r.type === "parking" && /stilt|two-wheeler/i.test(r.name);
const label = (r) => r.name;

/**
 * Who may a room be entered from, best first. Circulation always; the
 * exceptions (attached bath/dress, balcony, kitchen store) by name.
 */
function hostsFor(u, rooms) {
    const t = roleOf(u);
    const R = (r) => roleOf(r);
    const circ = (r) => isCirc(r) && r.type !== "sitout";
    if (t === "bathroom" || t === "dress") return [(r) => /bedroom/.test(r.type), (r) => R(r) === "passage" || R(r) === "lounge"];
    if (t === "toilet") return [(r) => (R(r) === "passage" && !isCommon(r)) || R(r) === "lounge", isStilt, isCommon];
    if (t === "kitchen") return [(r) => r.type === "dining", (r) => r.type === "living" || R(r) === "passage" || R(r) === "lounge"];
    if (t === "store" || t === "utility") return [(r) => r.type === "kitchen" || r.type === "utility", (r) => R(r) === "passage" || R(r) === "dining" || R(r) === "lounge", isStilt];
    if (t === "balcony") return [(r) => R(r) === "lounge" || R(r) === "living" || R(r) === "passage", (r) => /bedroom/.test(r.type)];
    if (t === "parking") return [(r) => R(r) === "living" || R(r) === "passage"];
    if (t === "pooja") return [(r) => r.type === "living" || r.type === "dining" || R(r) === "passage" || R(r) === "lounge"];
    if (BED.test(t)) return [(r) => R(r) === "passage" || R(r) === "lounge", (r) => R(r) === "living" || R(r) === "dining"];
    return [circ];
}

/**
 * Place every door and opening of one floor.
 * @param rooms   roomsOf(...)
 * @param opts    { W, D, entry: true|false, stairOpenings: [{o, at, a, b}] }
 * @returns { doors: [{o, at, a, b, from, to, kind: "door"|"opening"|"main"|"gap", swing}], unplaced: [room names] }
 */
function planDoors(rooms, { W, D, entry = true, stairOpenings = [], facing = null, party = [] } = {}) {
    const doors = [];
    const unplaced = [];
    const byId = (id) => rooms[id];
    const used = new Map();   // room id → doors on its walls (to keep swings apart)
    const claim = (r, d) => { if (!used.has(r.id)) used.set(r.id, []); used.get(r.id).push(d); };

    // 1. the main door: on the road side of the living room (or the largest front room)
    let entryRoom = null;
    if (entry) {
        const front = rooms.filter((r) => near(r.y, 0) && r.type !== "parking");
        entryRoom = front.find((r) => r.type === "living") || front.find((r) => r.type === "sitout") || front.sort((a, b) => b.w * b.d - a.w * a.d)[0] || null;
        // cars across the front: a home behind them has its door off the parking; with no home, the way in is the stair lobby
        const behind = rooms.some(isStilt) ? require("./vastu").stiltDoor(rooms, facing) : null;
        if (behind) {
            entryRoom = behind.room;
            const dd = { o: "h", at: r2(behind.at), a: r2(behind.a), b: r2(behind.b), from: behind.from.id, to: entryRoom.id, kind: "main", swing: entryRoom.id };
            doors.push(dd); claim(entryRoom, dd);
        } else if (entryRoom && !(isCommon(entryRoom) && rooms.some(isStilt))) {
            const dw = Math.min(DOOR.main, entryRoom.w - 2);
            // vastu: the door in the half of the front wall towards the auspicious corner — right up
            // to the living's end when that end is an inside wall (not the building's corner)
            const side = facing ? require("./vastu").doorSide(facing) : 0;
            const inner = side > 0 ? entryRoom.x + entryRoom.w < W - 0.05 : side < 0 ? entryRoom.x > 0.05 : false;
            const off = inner ? 1 : Math.max(1, Math.min(CORNER, (entryRoom.w - dw) / 2));
            const a = side > 0 ? entryRoom.x + entryRoom.w - off - dw : entryRoom.x + off;
            const dd = { o: "h", at: 0, a: r2(a), b: r2(a + dw), from: null, to: entryRoom.id, kind: "main", swing: entryRoom.id };
            doors.push(dd); claim(entryRoom, dd);
        }
        for (const p of rooms.filter((r) => r.type === "parking" && near(r.y, 0))) {
            const gw = p.w * 0.8;
            doors.push({ o: "h", at: 0, a: r2(p.x + (p.w - gw) / 2), b: r2(p.x + (p.w + gw) / 2), from: null, to: p.id, kind: "gap", swing: null });
        }
        // a common stair's lobby opens straight off the road
        for (const p of rooms.filter((r) => isCommon(r) && near(r.y, 0))) {
            const gw = Math.min(p.w - 1, 4);
            doors.push({ o: "h", at: 0, a: r2(p.x + (p.w - gw) / 2), b: r2(p.x + (p.w + gw) / 2), from: null, to: p.id, kind: "gap", swing: null });
        }
    }

    // a stilt floor is open: the car bays join each other and the stair lobby
    if (entry) for (const p of rooms.filter(isStilt)) {
        // on its open sides it stands on pillars, not walls: wide open; its columns carry it
        for (const [side, on, o, at, lo, len] of [["left", near(p.x, 0), "v", 0, p.y, p.d], ["right", near(p.x + p.w, W), "v", W, p.y, p.d], ["back", near(p.y + p.d, D), "h", D, p.x, p.w]]) {
            if (!on || party.includes(side)) continue;
            doors.push({ o, at: r2(at), a: r2(lo + 0.5), b: r2(lo + len - 0.5), from: null, to: p.id, kind: "gap", swing: null });
        }
        for (const q of rooms) {
            if (q === p || !(isCommon(q) || (isStilt(q) && q.id > p.id))) continue;
            const w = sharedWall(p, q);
            if (!w || w.len < 3) continue;
            const open = isCommon(q) ? Math.min(w.len - 0.5, 3.5) : w.len - 0.6, mid = (w.s0 + w.s1) / 2;
            doors.push({ o: w.o, at: r2(w.at), a: r2(mid - open / 2), b: r2(mid + open / 2), from: p.id, to: q.id, kind: "opening", swing: null });
        }
    }

    // 2. open-plan joins: circulation spaces that share a wall open into each other
    const circ = rooms.filter((r) => isCirc(r) && r.type !== "sitout");
    for (let i = 0; i < circ.length; i++) {
        for (let j = i + 1; j < circ.length; j++) {
            const w = sharedWall(circ[i], circ[j]);
            if (!w || w.len < 3) continue;
            // a common stair lobby: the unit's own front door off the landing upstairs; nothing on the ground floor
            if (isCommon(circ[i]) || isCommon(circ[j])) {
                if (entry) continue;
                const unit = isCommon(circ[i]) ? circ[j] : circ[i];
                const dw = Math.min(DOOR.main, w.len - 0.5), mid = (w.s0 + w.s1) / 2;
                const dd = { o: w.o, at: r2(w.at), a: r2(mid - dw / 2), b: r2(mid + dw / 2), from: (isCommon(circ[i]) ? circ[i] : circ[j]).id, to: unit.id, kind: "main", swing: unit.id };
                doors.push(dd); claim(unit, dd);
                continue;
            }
            const open = Math.min(w.len - 0.5, Math.max(3.5, w.len * 0.6));
            const mid = (w.s0 + w.s1) / 2;
            doors.push({ o: w.o, at: r2(w.at), a: r2(mid - open / 2), b: r2(mid + open / 2), from: circ[i].id, to: circ[j].id, kind: "opening", swing: null });
        }
    }

    // 3. the stairs open where you step on and off (Utils/stairDesign decides where)
    for (const c of stairOpenings) {
        const mid = (c.a + c.b) / 2;
        const probe = (dx, dy) => rooms.find((r) => { const px = (c.o === "h" ? mid : c.at) + dx, py = (c.o === "h" ? c.at : mid) + dy; return px > r.x && px < r.x + r.w && py > r.y && py < r.y + r.d; });
        const [p, q] = c.o === "h" ? [probe(0, -0.4), probe(0, 0.4)] : [probe(-0.4, 0), probe(0.4, 0)];
        const st = [p, q].find((r) => r && r.type === "stairs"), other = [p, q].find((r) => r && r.type !== "stairs");
        doors.push({ o: c.o, at: c.at, a: c.a, b: c.b, from: st ? st.id : null, to: other ? other.id : null, kind: "opening", swing: null, stair: true });
    }

    // 4. every other room: one door from the best room it may be reached through
    // (a sit-out too: you step out to it from the hall, through a door)
    const order = rooms.filter((r) => (!isCirc(r) || r.type === "sitout") && r.type !== "stairs" && r.type !== "parking")
        // the rooms with fewest choices first, so they get the walls they need
        .map((u) => ({ u, n: rooms.filter((h) => h !== u && sharedWall(h, u)).length }))
        .sort((p, q) => p.n - q.n).map((p) => p.u);
    const placed = new Set();
    // an attached bath (or dressing room) waits for its bedroom's door rather than open onto the passage
    let progress = true, wait = true;
    while (progress || wait) {
        if (!progress) wait = false;
        progress = false;
        for (const u of order) {
            if (placed.has(u.id)) continue;
            const prefs = hostsFor(u, rooms);
            const roomFor = (h) => { const w = sharedWall(h, u); return !!w && w.len >= (u.type === "dress" ? DOOR.room : DOOR.wet) + 0.5; };
            if (wait && (u.type === "bathroom" || u.type === "dress") && rooms.some((h) => /bedroom/.test(h.type) && !placed.has(h.id) && roomFor(h))) continue;
            let best = null;
            prefs.forEach((ok, rank) => {
                for (const h of rooms) {
                    if (h === u || !ok(h)) continue;
                    // a non-circulation host (bedroom, kitchen) must itself already have its door
                    if (!isCirc(h) && !isStilt(h) && !placed.has(h.id)) continue;
                    const w = sharedWall(h, u);
                    if (!w) continue;
                    const dw = WET.has(u.type) ? DOOR.wet : DOOR.room;
                    if (w.len < dw + 0.5) continue;
                    const pos = doorOnWall(w, dw, u, h, used);
                    if (!pos) continue;
                    // one bath to a bedroom before a second for the same one
                    const has = u.type === "bathroom" && doors.some((d) => d.from === h.id && d.to != null && rooms[d.to].type === "bathroom");
                    const score = rank * 100 - w.len - (pos.atCorner ? 5 : 0) * -1 + (has ? 50 : 0);
                    if (!best || score < best.score) best = { score, h, w, pos, dw };
                }
            });
            if (best) {
                const d = { o: best.w.o, at: r2(best.w.at), a: r2(best.pos.a), b: r2(best.pos.a + best.dw), from: best.h.id, to: u.id, kind: "door", swing: u.id };
                doors.push(d); claim(u, d); claim(best.h, d);
                placed.add(u.id);
                progress = true;
            }
        }
    }
    for (const u of order) if (!placed.has(u.id)) unplaced.push(label(u));
    return { doors, unplaced, entry: entryRoom ? entryRoom.id : null };
}

/**
 * Where on a shared wall a door goes: 2'6" off the corners where the wall
 * allows (else centred), clear of the other doors on both rooms' walls, with
 * a 3' × 3' clear floor in front of it on the side you approach from.
 */
function doorOnWall(w, dw, served, host, used) {
    const len = w.s1 - w.s0;
    const margin = Math.min(CORNER, Math.max(0.35, (len - dw) / 2));
    const candidates = [];
    for (let a = w.s0 + margin; a <= w.s1 - margin - dw + 1e-6; a += 0.25) candidates.push(a);
    if (!candidates.length) candidates.push(w.s0 + (len - dw) / 2);
    // the approach side must have room for a person: 3' deep, door-wide
    const deep = w.o === "h"
        ? (host.y + host.d <= w.at + EPS ? host.d : host.d)
        : host.w;
    if (deep < Math.min(CLEAR, 3) - EPS) return null;
    const others = [...(used.get(served.id) || []), ...(used.get(host.id) || [])].filter((d) => d.o === w.o && near(d.at, w.at));
    // prefer the spot nearest a corner of the served room (furniture gets the long wall)
    for (const a of candidates) {
        const clash = others.some((d) => a < d.b + 0.5 && a + dw > d.a - 0.5);
        if (!clash) return { a, atCorner: Math.abs(a - w.s0) < margin + 0.3 };
    }
    return null;
}

/* ─────────────────────────────── checks ─────────────────────────────── */

const finding = (rule, severity, message, rooms = []) => ({ rule, severity, message, rooms });

/**
 * Every room reachable from the entry (or, upstairs, from the stair arrival)
 * through circulation only — except the named exceptions.
 */
function validateAccess(rooms, doors, { start }) {
    const out = [];
    if (start == null) return [finding("access", "error", "No way in: the floor has no entry and no stair arrival.")];
    const adj = new Map(rooms.map((r) => [r.id, []]));
    for (const d of doors) {
        if (d.from == null || d.to == null) continue;
        adj.get(d.from).push(d.to); adj.get(d.to).push(d.from);
    }
    // the way in, plus any room with its own opening to the outside (a car bay, a stair lobby)
    const outside = doors.filter((d) => d.from == null && d.to != null).map((d) => d.to);
    const reached = new Set([start, ...outside]);
    const queue = [...reached];
    while (queue.length) {
        const id = queue.shift();
        const r = rooms[id];
        // you walk THROUGH only circulation (and the stair, which is where you arrive)
        const through = isCirc(r) || r.type === "stairs" || isStilt(r);
        for (const n of adj.get(id)) {
            if (reached.has(n)) continue;
            const m = rooms[n];
            if (!through) {
                // the allowed exceptions: attached bath/dress via its bedroom, balcony via a bedroom, store/utility via kitchen
                const ok = (/bedroom/.test(r.type) && ["bathroom", "dress", "balcony"].includes(m.type))
                    || (r.type === "kitchen" && ["store", "utility"].includes(m.type))
                    || (r.type === "utility" && m.type === "store");
                if (!ok) continue;
            }
            reached.add(n);
            queue.push(n);
        }
    }
    for (const r of rooms) {
        if (reached.has(r.id)) continue;
        const via = adj.get(r.id).map((n) => rooms[n]);
        const msg = via.length
            ? `${r.name} is reached only through ${via.map((v) => v.name).join(" / ")} — it needs its own door off a hall, lobby or lounge.`
            : `${r.name} has no door at all.`;
        out.push(finding("access", "error", msg, [r.name]));
    }
    // a common toilet must open onto a lobby, passage or lounge
    for (const d of doors) {
        if (d.kind !== "door") continue;
        const u = rooms[d.to], h = d.from != null ? rooms[d.from] : null;
        if (u && u.type === "toilet" && h && !["passage", "lounge"].includes(roleOf(h)) && !isStilt(h)) {
            out.push(finding("toilet_access", "error", `The common toilet opens into ${h.name} — it should open onto a lobby or passage.`, [u.name, h.name]));
        }
        if (u && u.type === "kitchen" && h && !["dining", "living", "passage", "lounge"].includes(roleOf(h))) {
            out.push(finding("kitchen_access", "error", `The kitchen opens off ${h.name} — it should open from the dining or living.`, [u.name]));
        }
    }
    return out;
}

/** Doors on real shared walls; swings that don't collide; clear floor in front. */
function validateDoors(rooms, doors) {
    const out = [];
    for (const d of doors) {
        if (d.kind !== "door" || d.from == null) continue;
        const a = rooms[d.from], b = rooms[d.to];
        const w = sharedWall(a, b);
        if (!w || w.o !== d.o || !near(w.at, d.at) || d.a < w.s0 - EPS || d.b > w.s1 + EPS) {
            out.push(finding("door_wall", "error", `The door between ${a.name} and ${b.name} isn't on a wall they share.`, [a.name, b.name]));
        }
    }
    // two doors swinging into the same room must not sweep the same floor
    const swings = doors.filter((d) => d.kind === "door" && d.swing != null).map((d) => ({ d, box: swingBox(d, rooms[d.swing]) }));
    for (let i = 0; i < swings.length; i++) {
        for (let j = i + 1; j < swings.length; j++) {
            const p = swings[i], q = swings[j];
            if (p.d.swing !== q.d.swing) continue;
            if (overlap(p.box, q.box) > 0.25) {
                out.push(finding("door_swing", "warning", `Two doors in ${rooms[p.d.swing].name} swing into each other.`, [rooms[p.d.swing].name]));
            }
        }
    }
    return out;
}

/** The floor a door leaf sweeps (a square as wide as the door, inside the room it serves). */
function swingBox(d, r) {
    const w = d.b - d.a;
    if (d.o === "h") {
        const into = r.y + r.d / 2 > d.at ? 1 : -1;
        return { x0: d.a, x1: d.b, y0: into > 0 ? d.at : d.at - w, y1: into > 0 ? d.at + w : d.at };
    }
    const into = r.x + r.w / 2 > d.at ? 1 : -1;
    return { x0: into > 0 ? d.at : d.at - w, x1: into > 0 ? d.at + w : d.at, y0: d.a, y1: d.b };
}
const overlap = (p, q) => Math.max(0, Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0)) * Math.max(0, Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0));

/** Minimum sizes, flagged — never quietly shrunk below. */
function validateSizes(rooms) {
    const out = [];
    for (const r of rooms) {
        const m = MIN[r.type];
        if (!m) continue;
        const short = Math.min(r.w, r.d), long = Math.max(r.w, r.d);
        const [a, b, area] = m;
        if (short < Math.min(a, b) - 0.05 || long < Math.max(a, b) - 0.05 || r.w * r.d < area - 0.5) {
            out.push(finding("size", roleOf(r) === "passage" || roleOf(r) === "lounge" ? "error" : "warning",
                `${r.name} is ${fi(r.w)} × ${fi(r.d)} — below the ${fi(a)} × ${fi(b)} minimum${area ? ` (${area} sq ft)` : ""}.`, [r.name]));
        }
    }
    return out;
}

/** Daylight and air: toilets and kitchens on an outside wall; every bedroom with a window. */
function validateVentilation(rooms, W, D, party = []) {
    const out = [];
    for (const r of rooms) {
        if ((WET.has(r.type) || r.type === "kitchen" || /bedroom/.test(r.type)) && !touchesOutside(r, W, D, party)) {
            out.push(finding("ventilation", /bedroom/.test(r.type) || r.type === "kitchen" ? "error" : "warning",
                WET.has(r.type) ? `${r.name} has no open outside wall — give it an exhaust fan into a 1' × 1' duct up to the terrace.` : `${r.name} has no outside wall — no window possible.`, [r.name]));
        }
    }
    return out;
}

/** Wet areas stacked over wet areas, so the plumbing runs straight down. */
function validateStacking(floorsRooms) {
    const out = [];
    for (let i = 1; i < floorsRooms.length; i++) {
        if (floorsRooms[i - 1].some(isStilt)) continue;      // over parking the pipes run under the slab, in the open
        const below = floorsRooms[i - 1].filter((r) => WET.has(r.type) || r.type === "kitchen");
        for (const r of floorsRooms[i].filter((q) => WET.has(q.type))) {
            const over = below.some((b) => overlap({ x0: r.x, x1: r.x + r.w, y0: r.y, y1: r.y + r.d }, { x0: b.x, x1: b.x + b.w, y0: b.y, y1: b.y + b.d }) > 4);
            if (!over) out.push(finding("stacking", "warning", `${r.name} on floor ${i} isn't over a wet area below — the plumbing needs its own drop.`, [r.name]));
        }
    }
    return out;
}

/**
 * A bath or toilet standing over a kitchen, a pooja or a dining table: a leak through the sunken
 * slab lands on the food or the lamp. No builder draws it if another layout will do.
 */
function wetOver(floorsRooms) {
    const out = [];
    for (let i = 1; i < floorsRooms.length; i++) {
        for (const r of floorsRooms[i]) {
            if (!WET.has(r.type)) continue;
            for (const b of floorsRooms[i - 1]) {
                if (!["kitchen", "pooja", "dining"].includes(b.type)) continue;
                const area = overlap({ x0: r.x, x1: r.x + r.w, y0: r.y, y1: r.y + r.d }, { x0: b.x, x1: b.x + b.w, y0: b.y, y1: b.y + b.d });
                if (area > 4) out.push({ floor: i, room: r.name, over: b.name, type: b.type, area });
            }
        }
    }
    return out;
}

const fi = (f) => { const i = Math.round(f * 12); return `${Math.floor(i / 12)}'-${i % 12}"`; };

module.exports = { isCommon, isStilt, roleOf, roomsOf, sharedWall, planDoors, validateAccess, validateDoors, validateSizes, validateVentilation, validateStacking, wetOver, swingBox, touchesOutside, isCirc, MIN, CIRC };
