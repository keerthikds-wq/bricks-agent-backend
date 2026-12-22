/**
 * The Vastu-first planner: rooms are placed by the nine zones FIRST, and the circulation
 * is built around them — the way an Indian architect lays out a Vastu home.
 *
 *   front row     the living across the middle of the front (the main door at its
 *                 auspicious end), a room in either front corner if the compass wants one
 *                 there — the pooja in a north-east front corner, the kitchen in a
 *                 south-east front corner, the car bay in the north-west or south-east
 *   behind it     a column of rooms down each side, and between them the centre: an open
 *                 DINING HALL that keeps the Brahmasthan free of walls (on a plot wide
 *                 enough), or a 4' lobby. Every side room opens onto the centre; the
 *                 common toilet may close the end of the centre
 *
 * Each room has a slot cost from Utils/vastu (its zone's verdict times how much the rule
 * matters). A branch-and-bound search finds the cheapest ways to put every room in a slot;
 * each is then sized (front depth, centre width and position, every room within its
 * minimum and maximum) and handed to the planner, which checks doors, access, sizes and
 * light (Utils/planCheck) and keeps the best.
 *
 * For a two-floor home the stair heads the right-hand column (the planner mirrors the pair
 * for the left), so the floor above lines up with it exactly.
 */
const V = require("./vastu");

const r2 = (v) => Math.round(v * 100) / 100;

/**
 * @param H  the planner's own helpers (Utils/planLayout): fitWidths, makeRow, columnCell,
 *           columnSpec, spinePositions, depthRange, cellOf, LOBBY_W, TOILET_D
 */
function makeVastuGround(H) {
    const { fitWidths, makeRow, columnCell, columnSpec, spinePositions, depthRange, cellOf, bathColumn, LOBBY_W, TOILET_D } = H;

    /** The planner's weight for a room type (what owners check first counts most). */
    const weightOf = (type) => ({ kitchen: 4, master_bedroom: 4, pooja: 4, toilet: 3, stairs: 2.5, bathroom: 1.5 }[type] ?? ((V.RULES[type] && V.RULES[type].weight * 0.7) || 0));
    const COST = { ideal: 0, ok: 0.35, neutral: 0.6, avoid: 1.6 };
    const cellZone = (o, col, row) => V.zoneOf(((col + 0.5) * o.W) / 3, ((row + 0.5) * o.D) / 3, o.W, o.D, o.facing);
    const costAt = (o, type, zone) => (V.RULES[type] ? weightOf(type) * COST[V.verdict(type, zone)] : 0);
    const groupCost = (o, g, zone) => g.rooms.reduce((a, m) => a + costAt(o, m.type, zone), 0);
    /** The row (0 front, 1 middle, 2 back) of the i-th of n rooms down a column behind a front row F deep. */
    const rowOf = (o, F, i, n) => Math.max(1, Math.min(2, Math.floor((3 * (F + ((i + 0.5) * (o.D - F)) / n)) / o.D)));

    /**
     * Every way to put the groups into slots, cheapest first (by zone cost).
     * Slots: fL / fR (front corners, one single room each), L / R (columns, front → back),
     * Cb (the end of the centre: a toilet, utility, store).
     */
    function assignments(o, { groups, F, stairRight, hall = false, limit = 60, stair = null, frontFixed = 0, isFlat = false }) {
        // can these slots be built on this width at all? (columns + centre, and the front row)
        const fits = (sl) => {
            const rooms = (list) => list.flatMap((gi) => groups[gi].rooms);
            const Lr = rooms(sl.L), Rr = [...(stair ? [{ name: "Stairs", type: "stairs", fixedD: stair.depth }] : []), ...rooms(sl.R)];
            if (!Lr.length || !Rr.length) return false;
            const a = columnSpec(Lr, null), b = columnSpec(Rr, stair ? { wmin: stair.wmin, wmax: stair.wmax } : null);
            const sw = hall ? 8.5 : LOBBY_W, swMax = hall ? 12 : LOBBY_W;
            // and can the rooms stand one behind another in the depth there is?
            const Rd = o.D - F, shortest = (list) => list.reduce((acc, m) => acc + (m.fixedD || depthRange(m.type, 16)[0]), 0);
            if (shortest(Lr) > Rd + 0.01 || shortest(Rr) > Rd + 0.01) return false;
            if (a.min + b.min + sw > o.W + 0.01 || a.max + b.max + swMax < o.W - 0.01 || a.min > a.max + 0.01 || b.min > b.max + 0.01) return false;
            const fmin = (gi) => { const g = groups[gi], t = g.rooms[0].type; return t === "parking" ? 10 : (cellOf(g.rooms[0].name, t).min || 4) + (g.rooms.length > 1 ? 4.5 : 0); };
            const front = [...sl.fL, ...sl.fR].reduce((acc, gi) => acc + fmin(gi), 11 + (isFlat ? 4.5 : 0) + frontFixed);
            return front <= o.W + 0.01;
        };
        const order = groups.map((g, i) => i).sort((a, b) => groupWeight(groups[b]) - groupWeight(groups[a]));
        function groupWeight(g) { return g.rooms.reduce((a, m) => a + weightOf(m.type), 0); }
        const best = [];   // [{ cost, slots }]
        const kth = () => (best.length < limit * 3 ? Infinity : best[best.length - 1].cost);
        const cap = { fL: 1, fR: 1, L: 4, R: stairRight ? 3 : 4, Cb: 1 };
        const used = { fL: [], fR: [], L: [], R: [], Cb: [] };
        // a lower bound for a group in a column: its best row there
        // each group's cost in each of the nine cells, once
        const cell = new Map(groups.map((g) => [g, [0, 1, 2].map((c) => [0, 1, 2].map((r) => groupCost(o, g, cellZone(o, c, r))))]));
        const colBound = (g, col) => Math.min(cell.get(g)[col][1], cell.get(g)[col][2]);
        const bounds = new Map(groups.map((g) => [g, { fL: cell.get(g)[0][0], fR: cell.get(g)[2][0], Cb: cell.get(g)[1][2], L: colBound(g, 0), R: colBound(g, 2) }]));
        const slotBound = (g, s) => bounds.get(g)[s];
        const allowed = (g, s) => {
            if (used[s].length >= cap[s]) return false;
            if (s === "fL" || s === "fR") return !!g.front;
            if (s === "Cb") return !!g.cb;
            return !g.frontOnly;
        };
        const _rem = [];
        const remainingBound = (k) => (_rem[k] ??= remaining(k));
        const remaining = (k) => {
            let b = 0;
            for (let j = k; j < order.length; j++) {
                const g = groups[order[j]];
                b += Math.min(...["fL", "fR", "L", "R", "Cb"].filter((s) => (s === "fL" || s === "fR" ? g.front : s === "Cb" ? g.cb : !g.frontOnly)).map((s) => slotBound(g, s)));
            }
            return b;
        };
        const dfs = (k, cost) => {
            if (cost + remainingBound(k) >= kth()) return;
            if (k === order.length) {
                // a room closing the centre needs a deep room down each side to reach past it
                const DEEP = ["bedroom", "master_bedroom", "kitchen", "study", "dining"];
                if (used.Cb.length && (!used.L.some((gi) => DEEP.includes(groups[gi].type)) || !(used.R.some((gi) => DEEP.includes(groups[gi].type)) || (stairRight && !used.R.length)))) return;
                if (!used.L.length || (!used.R.length && !stairRight)) return;   // both sides hold rooms
                if (!fits(used)) return;
                best.push({ cost, slots: { fL: used.fL.slice(), fR: used.fR.slice(), L: used.L.slice(), R: used.R.slice(), Cb: used.Cb.slice() } });
                best.sort((a, b) => a.cost - b.cost);
                if (best.length > limit * 3) best.pop();
                return;
            }
            const gi = order[k], g = groups[gi];
            for (const s of ["fL", "fR", "L", "R", "Cb"]) {
                if (!allowed(g, s)) continue;
                used[s].push(gi);
                dfs(k + 1, cost + slotBound(g, s));
                used[s].pop();
            }
        };
        dfs(0, 0);
        // each slot assignment, with every order down its columns, priced exactly by row
        const out = [];
        const perms = (list) => (list.length <= 1 ? [list] : list.flatMap((x, i) => perms([...list.slice(0, i), ...list.slice(i + 1)]).map((p) => [x, ...p])));
        for (const a of best) {
            // with a room closing the centre, the last room down each side must reach past it to the
            // passage for its door (a deep room), or be the master's own bath (through the master)
            const reachesPast = (col) => {
                if (!a.slots.Cb.length || !col.length) return true;
                const g = groups[col[col.length - 1]];
                return ["bedroom", "master_bedroom", "kitchen", "study", "dining"].includes(g.type);
            };
            // beside an open dining hall a toilet would open onto the dining: only last down a side, on the passage
            const toiletLast = (col) => !hall || col.every((gi, i) => groups[gi].type !== "toilet" || i === col.length - 1);
            for (const L of perms(a.slots.L)) {
                if (!reachesPast(L) || !toiletLast(L)) continue;
                for (const R of perms(a.slots.R)) {
                    if ((!reachesPast(R) && !(stairRight && !R.length)) || !toiletLast(R)) continue;
                    let c = 0;
                    const nL = L.length, nR = R.length + (stairRight ? 1 : 0);
                    L.forEach((gi, i) => { c += cell.get(groups[gi])[0][rowOf(o, F, i, nL)]; });
                    R.forEach((gi, i) => { c += cell.get(groups[gi])[2][rowOf(o, F, i + (stairRight ? 1 : 0), nR)]; });
                    for (const gi of a.slots.fL) c += cell.get(groups[gi])[0][0];
                    for (const gi of a.slots.fR) c += cell.get(groups[gi])[2][0];
                    for (const gi of a.slots.Cb) c += cell.get(groups[gi])[1][2];
                    // the kitchen beside the dining; the pooja never beside a toilet
                    const near = (col, t1, t2) => col.some((gi, i) => i > 0 && ((groups[gi].type === t1 && groups[col[i - 1]].type === t2) || (groups[gi].type === t2 && groups[col[i - 1]].type === t1)));
                    if (near(L, "pooja", "toilet") || near(R, "pooja", "toilet")) c += 3;
                    if (near(L, "kitchen", "dining") || near(R, "kitchen", "dining")) c -= 0.5;
                    out.push({ cost: c, fL: a.slots.fL, fR: a.slots.fR, L, R, Cb: a.slots.Cb });
                }
            }
        }
        out.sort((p, q) => p.cost - q.cost);
        const seen = new Set();
        return out.filter((x) => { const k = JSON.stringify([x.fL, x.fR, x.L, x.R, x.Cb]); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, limit);
    }

    /**
     * A store the planner added to fill a column never takes its last spot (the corner, where
     * the compass put a pooja, a kitchen, a master): it moves one place towards the front.
     */
    function storeNotLast(cell, asked) {
        if (!cell || cell.rooms.length < 2) return cell;
        const last = cell.rooms[cell.rooms.length - 1];
        if (last.type !== "store" || asked.some((m) => m.type === "store")) return cell;
        const prev = cell.rooms[cell.rooms.length - 2];
        if (["bathroom", "dress", "stairs"].includes(prev.type)) return cell;   // reached through the room before it; the stair stays where the floor above has it
        const rooms = [...cell.rooms.slice(0, -2), last, prev];
        return { ...cell, rooms };
    }

    /** The centre of the rear block, front → back: a hall (dining) or a lobby, maybe a toilet at its end. */
    function spineCell(kind, width, depth, end, centreAt, wcBeside = false) {
        const rooms = [];
        const snapH = (v) => Math.round(v * 2) / 2;
        if (kind === "hall") {
            // the dining hall as big as it may be, its middle on the Brahmasthan; short passages before / after
            const [dmin, , dmax] = depthRange("dining", width);
            const endD = end ? (end.type === "toilet" ? TOILET_D : Math.max(4.5, depthRange(end.type, width)[1])) : 0;
            const avail = r2(depth - endD);
            let dining = Math.min(dmax, avail);
            if (dining < dmin - 0.01) return null;
            let before = snapH(Math.max(0, centreAt - dining / 2));
            if (before < 3.5) before = 0;
            let after = r2(avail - before - dining);
            if (after < 0) { before = r2(Math.max(0, before + after)); after = 0; if (before < 3.5) { dining = r2(avail); before = 0; } }
            // a passage too short to walk is folded into the dining; with a room at the end one is needed
            // (a toilet, at the end or last down a side, always needs it: it never opens onto the dining)
            const wc = wcBeside || (end && end.type === "toilet");
            if (after < 4 && (after > 0 || wc)) { if (end || wc) { const take = r2(4 - after); if (dining - take < dmin - 0.01) return null; dining = r2(dining - take); after = 4; } else { dining = r2(dining + after); after = 0; } }
            if (before) rooms.push({ name: "Lobby", type: "passage", depth: before });
            rooms.push({ name: "Dining", type: "dining", depth: r2(dining) });
            if (after > 0.01) rooms.push({ name: "Passage", type: "passage", depth: r2(after) });
            if (end) rooms.push({ name: end.name, type: end.type, depth: r2(endD) });
        } else {
            const endD = end ? (end.type === "toilet" ? TOILET_D : Math.max(4.5, depthRange(end.type, width)[1])) : 0;
            if (depth - endD < 6) return null;
            rooms.push({ name: "Lobby", type: "passage", depth: r2(depth - endD) });
            if (end) rooms.push({ name: end.name, type: end.type, depth: r2(endD) });
        }
        const sum = rooms.reduce((a, m) => a + m.depth, 0);
        if (Math.abs(sum - depth) > 0.02) return null;
        return { width, rooms };
    }

    /**
     * Ground floors (or a single floor / a flat), Vastu first.
     * @param o      { W, D, facing, b }
     * @param args   { F, groups (homeGroups), withBath, stair (or null), utility, pooja, parking, isFlat,
     *                 frontStair: a fixed stair column for the front row (a rental's common stair), tried at either corner }
     * Yields { rows, x, lobW, mirror: false, penalty, notes, stairX, upSpine }.
     */
    function* vastuGround(o, { F, groups: homeGroups, withBath, stair, utility, pooja, parking, isFlat, frontStair = null }) {
        const { W, D } = o;
        const Rd = r2(D - F);
        if (Rd < 12) return;
        for (const kind of W >= 26 ? ["hall", "lobby"] : ["lobby"]) {
            // the groups to place
            const G = [];
            G.push({ type: "kitchen", rooms: [{ name: "Kitchen", type: "kitchen" }], front: true });
            for (const g of homeGroups) {
                const rooms = g.flatMap((m) => (m.bath && withBath ? [m, { name: "Bath", type: "bathroom" }] : [m]));
                G.push({ type: g[0].type, rooms, front: (rooms.length === 1 || (g[0].type === "master_bedroom" && F >= 10.5)) && !isFlat });
            }
            if (pooja) G.push({ type: "pooja", rooms: [{ name: "Pooja", type: "pooja" }], front: true, cb: true });
            G.push({ type: "toilet", rooms: [{ name: "Common toilet", type: "toilet" }], cb: true });
            if (utility) G.push({ type: "utility", rooms: [{ name: "Utility", type: "utility" }], cb: true });
            if (parking) G.push({ type: "parking", rooms: [{ name: "Car parking", type: "parking" }], front: true, frontOnly: true });
            if (kind === "lobby") G.push({ type: "dining", rooms: [{ name: "Dining", type: "dining" }], front: true });
            const stairRight = !!stair;
            for (const a of assignments(o, { groups: G, F, stairRight, hall: kind === "hall", stair, frontFixed: frontStair ? frontStair.fixed : 0, isFlat })) {
                if (o.deadline && Date.now() > o.deadline) return;
                // the front row: [corner] living [balcony] [corner]
                // a corner room; the master suite brings its bath + dress on the outer side
                const corner = (gi, side) => {
                    const g = G[gi], m = g.rooms[0];
                    if (m.type === "parking") return [{ name: m.name, type: m.type, fixed: 10 }];
                    if (m.type === "kitchen") return [{ ...cellOf("Kitchen", "kitchen"), max: 12 }];
                    if (g.rooms.length > 1) { const bc = bathColumn(F, false); return side === "L" ? [bc, cellOf(m.name, m.type)] : [cellOf(m.name, m.type), bc]; }
                    return [cellOf(m.name, m.type)];
                };
                const living = cellOf("Living", "living", { min: 11, pref: 16 });
                const mid = isFlat ? [living, { ...cellOf("Balcony", "balcony", { min: 4.5, pref: 5, max: 6 }), attached: true }] : [living];
                for (const stairAt of frontStair ? ["left", "right"] : [null]) {
                const lead = [...(stairAt === "left" ? [frontStair] : []), ...a.fL.flatMap((gi) => corner(gi, "L"))];
                const frontItems = [...lead, ...mid, ...a.fR.flatMap((gi) => corner(gi, "R")), ...(stairAt === "right" ? [frontStair] : [])];
                const fw = fitWidths(frontItems, W);
                if (!fw) continue;
                const frontRow = makeRow(F, frontItems, fw);
                if (!frontRow) continue;
                const col = (list) => list.flatMap((gi) => G[gi].rooms);
                const Lrooms = col(a.L);
                const Rrooms = [...(stair ? [{ name: "Stairs", type: "stairs", fixedD: stair.depth }] : []), ...col(a.R)];
                if (!Lrooms.length || !Rrooms.length) continue;   // a side with nothing on it
                const Lc = [{ rooms: Lrooms }], Rc = [{ rooms: Rrooms, stair: stair ? { wmin: stair.wmin, wmax: stair.wmax } : null }];
                const end = a.Cb.length ? G[a.Cb[0]].rooms[0] : null;
                for (const sw of kind === "hall" ? [10, 9, 11, 8.5, 12] : [LOBBY_W]) {
                    const sL = columnSpec(Lrooms, null), sR = columnSpec(Rrooms, stair ? { wmin: stair.wmin, wmax: stair.wmax } : null);
                    if (sL.min + sR.min + sw > W + 0.01) continue;
                    for (const x of spinePositions(W, sw, Lc, Rc)) {
                        const wR = r2(W - x - sw);
                        if (wR < sR.min - 0.01 || (sR.max && wR > sR.max + 0.51)) continue;
                        const cl = storeNotLast(columnCell(Lrooms, x, Rd), Lrooms), cr = storeNotLast(columnCell(Rrooms, wR, Rd), Rrooms), cs = spineCell(kind, sw, Rd, end, D / 2 - F, [cl, cr].some((c) => c && c.rooms[c.rooms.length - 1].type === "toilet"));
                        if (!cl || !cr || !cs) continue;
                        const passArea = cs.rooms.filter((m) => m.type === "passage").reduce((acc, m) => acc + m.depth * sw, 0);
                        const passCost = kind === "hall" ? Math.max(0, passArea - 70) * 0.6 : 0;
                        // the living must meet the centre for a wide opening
                        const lx0 = fw.slice(0, lead.length).reduce((s, v) => s + v, 0), lx1 = lx0 + fw[lead.length];
                        if (Math.min(lx1, x + sw) - Math.max(lx0, x) < 3.5) continue;
                        const rear = { depth: Rd, cells: [cl, cs, cr] };
                        const notes = kind === "hall" ? ["Vastu: an open dining hall at the centre keeps the Brahmasthan free of walls."] : [];
                        yield {
                            rows: [frontRow, rear], x, lobW: sw, mirror: stairAt === "right", notes,
                            penalty: a.cost * 4 + (kind === "lobby" && W >= 26 ? 4 : 0) + passCost,
                            stairX: r2(x + sw),
                            upSpine: kind === "hall" ? { x: r2(x + (sw - LOBBY_W) / 2), lobW: LOBBY_W } : { x, lobW: sw },
                        };
                    }
                }
                }
            }
        }
    }

    return { vastuGround, assignments };
}

module.exports = { makeVastuGround };
