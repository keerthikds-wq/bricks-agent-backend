/**
 * An owner's building where every floor is used differently: parking below, a home to let on
 * one floor, guest rooms on the next, the owner's own home on top.
 *
 *   uses, ground first, one a floor:
 *     parking        cars under the building (a stilt floor), a toilet and a store by the stair
 *     parking_home1  cars in front, a small home behind them
 *     rk             one room with a kitchen and a toilet (1 RK)
 *     home1 … home3  one 1, 2 or 3 BHK home
 *     rooms          rooms with their own baths off a corridor, and a lounge (homestay, PG)
 *
 * What makes it one building is the stair: a common one at a front corner behind its own lobby
 * off the road, at the same spot on every floor, so nobody passes through anyone's home. So the
 * search goes stair by stair: every use is drawn around that stair many ways, each way is checked
 * alone, then the floors are chosen together: baths over baths and never over a kitchen, and one
 * long wall (the corridor's) at the same place on every floor, because the columns stand in it. A floor that can't hold its use gets the nearest that fits, and the notes say so.
 */
const { checkBuilding } = require("./planCheck");
const R = require("./planRules");
const V = require("./vastu");
const { standsUp } = require("../drawings/model/fromPlan");
const { vehicles } = require("./parkingBays");

const USES = ["parking", "parking_home1", "rk", "home1", "home2", "home3", "rooms"];
const GROUND_ONLY = ["parking", "parking_home1"];
const FLOOR = ["Ground floor", "First floor", "Second floor", "Third floor"];
/** What a floor becomes when its use does not fit, nearest first. */
const LADDER = { parking: [], parking_home1: ["parking"], home3: ["home2", "home1", "rk"], home2: ["home1", "rk"], home1: ["rk"], rk: [], rooms: ["home2", "home1", "rk"] };
const SAY = { parking: "parking", parking_home1: "parking and a 1 BHK home", rk: "1 RK home", home1: "1 BHK home", home2: "2 BHK home", home3: "3 BHK home", rooms: "guest rooms" };
const KEEP = 6;               // the best few of each floor, to choose from together
const LOOK = 30;              // how many of the likeliest are put through the full check, a wall line
const LINES = 8;              // how many shared wall lines are tried, a stair corner
const r2 = (v) => Math.round(v * 100) / 100;

/** The floors asked for, made sensible: known uses, parking on the ground only, one to four floors. */
function readUses(list) {
    const uses = (Array.isArray(list) ? list : []).map((u) => String(u));
    if (!uses.length || uses.length > 4 || uses.some((u) => !USES.includes(u))) return null;
    return uses.some((u, i) => i && GROUND_ONLY.includes(u)) ? null : uses;
}

function makeMixed(H) {
    const { makeRow, rearRow, cellOf, fitWidths, stairBay, mirrorRows, homeGroups, groundFloors, hubFloors, vastuFirst, narrow, NARROW, take, chain, uniqueNames, shapePenalty, spinePositions } = H;

    /* ── one floor, many ways: each yields { rows, penalty } ── */

    /** Rooms with their own baths on both sides of a corridor; the lounge and one more room in front. */
    function* roomsFloor(o, S) {
        const { W, D } = o, Rd = r2(D - S.F);
        const room = { name: "Room", type: "bedroom" }, bath = { name: "Bath", type: "bathroom" }, pantry = { name: "Pantry", type: "kitchen" };
        // baths back to back, one shaft for two; no bath ever touches two rooms
        const columns = [[room, bath], [bath, room], [room, bath, pantry], [bath, room, pantry], [pantry, room, bath], [room, bath, bath, room], [bath, room, room, bath], [room, bath, bath, room, room, bath], [room, bath, bath, room, room, bath, bath, room]].filter((c) => c.filter((m) => m === room).length * 13 <= Rd + 1);
        const fronts = [
            [cellOf("Lounge", "living", { min: 6.5, pref: 8, max: 12 }), { name: "Room", type: "bedroom", min: 9.5, pref: 10.5, max: 14, stack: [{ name: "Room", type: "bedroom" }, { name: "Bath", type: "bathroom", depth: 5 }] }],
            [cellOf("Lounge", "living", { min: 8, pref: 11, max: 20 }), cellOf("Pantry", "kitchen", { min: 8, pref: 8, max: 10 })],
            [cellOf("Lounge", "living", { min: 9, pref: 16, max: 24 })],
        ];
        for (const [fi, f] of fronts.entries()) {
            const items = [S.stair, ...f], ws = fitWidths(items, W), front = ws && makeRow(S.F, items, ws);
            if (!front) continue;
            for (const lobW of [4, 5, 4.5]) for (const L of [null, ...columns]) for (const C of [null, ...columns]) {
                if (!L && !C) continue;
                const l = L ? [{ rooms: L }] : [], c = C ? [{ rooms: C }] : [];
                for (const x of l.length ? (c.length ? spinePositions(W, lobW, l, c) : [r2(W - lobW)]) : [0]) {
                    const rear = rearRow({ W, depth: Rd, L: l, Rc: c, x, lobW, spineName: "Corridor", toilet: null });
                    if (rear) yield { rows: [front, rear], penalty: fi * 4 + (lobW - 4) * 6 };
                }
            }
        }
    }

    /** One home of so many bedrooms, its front door off the landing. */
    function* homeFloor(o, S, beds, own) {
        const b = own ? o.b : { ...o.b, pooja: false, utility: false, study: false }, q = { ...o, b };
        const { groups } = homeGroups({ ...b, sitout: false }, beds, { unit: true });
        const front = [S.stair, cellOf("Living", "living", { min: 11, pref: 16 })];
        if (b.pooja) front.push(cellOf("Pooja", "pooja", { min: 4.5, pref: 5, max: 6 }));
        const gens = [];
        if (o.W < NARROW || !beds) gens.push((function* () { for (const c of narrow().units({ ...q, nFloors: 1 }, beds)) yield { rows: c.floors[0].rows, penalty: c.penalty }; })());
        if (o.W >= 18 && beds) {
            if (o.b.vastu) gens.push(take(vastuFirst(q, { F: S.F, stair: null, utility: b.utility, pooja: b.pooja, parking: false, isFlat: false, frontStair: S.stair }, groups), 260));
            gens.push(take(groundFloors(q, { F: S.F, front, groups, stair: null, utility: b.utility }), 260), take(hubFloors(q, { F: S.F, front, groups }), 160));
        }
        yield* chain(...gens);
    }

    /** What stands behind the stair on a parking floor: a meter room, a toilet, a store, then two-wheelers. */
    function behindStair(depth) {
        if (depth < 4.5) return null;
        const list = [];
        let left = depth;
        const put = (name, type, d) => { list.push({ name, type, depth: r2(d) }); left = r2(left - d); };
        if (left >= 9.5) put("Toilet", "toilet", 5);
        if (left <= 10) put("Store and meters", "store", left);
        else { put("Store and meters", "store", 8); if (left >= 5) put("Two-wheeler parking", "parking", left); else list[list.length - 1].depth = r2(8 + left); }
        return list;
    }
    function* parkingFloor(o, S) {
        const back = behindStair(r2(o.D - S.F));
        if (!back) return;
        yield { rows: [{ depth: o.D, cells: [{ width: S.cw, rooms: [...S.stack.map((m) => ({ ...m, depth: m.depth || S.bay })), ...back] }, { width: r2(o.W - S.cw), rooms: [{ name: "Stilt parking", type: "parking", depth: o.D }] }] }], penalty: 0 };
    }

    /** Cars in front beside the stair, a small home behind them with its door off the parking. */
    function* parkingHome(o, S, beds) {
        const Rd = r2(o.D - S.F), W = o.W;
        const front = { depth: S.F, cells: [{ width: S.cw, rooms: S.stack.map((m) => ({ ...m, depth: m.depth || S.bay })) }, { width: r2(W - S.cw), rooms: [{ name: "Stilt parking", type: "parking", depth: S.F }] }] };
        if (Rd < 14) return;
        // a shallow piece of land behind: living and kitchen, a short passage, the bedroom
        const bed = [{ name: "Bedroom", type: "master_bedroom" }], attached = [...bed, { name: "Bath", type: "bathroom" }];
        for (const lobW of [4, 4.5]) for (const B of [bed, attached]) for (const kd of [8, 9, 7.5]) for (const w of [10, 11, 12, 13, 14]) {
            if (Rd - kd < 7.5 || Rd - kd > 16 || W - w - lobW < 10) continue;
            const rear = rearRow({ W, depth: Rd, L: [], Rc: [{ rooms: B }], x: 0, lobW: r2(lobW), spineName: "Passage", toilet: "Common toilet" });
            const c = rear && rear.cells, bw = r2(W - w - lobW);
            if (!c || bw > 16) continue;
            const cells = [{ width: w, rooms: [{ name: "Living", type: "living", depth: r2(Rd - kd) }, { name: "Kitchen", type: "kitchen", depth: kd }] }, { ...c[0], width: lobW }, { ...c[1], width: bw }];
            for (const cs of [cells, cells.slice().reverse()]) yield { rows: [front, { depth: Rd, cells: cs }], penalty: B === attached ? 0 : 6 };
        }
        // deeper: the same homes as anywhere, on the land behind the cars
        const q = { ...o, D: Rd, b: { ...o.b, pooja: false, utility: false, study: false, parking: false } };
        const { groups } = homeGroups({ ...q.b, sitout: false }, beds, { unit: true });
        for (const F of [11, 12, 10, 13]) {
            if (Rd - F < 9.5) continue;
            for (const g of chain(take(groundFloors(q, { F, front: [cellOf("Living", "living", { min: 11, pref: 16 })], groups, stair: null, utility: false }), 60), take(hubFloors(q, { F, front: [cellOf("Living", "living", { min: 11, pref: 16 })], groups }), 40))) {
                yield { rows: [front, ...g.rows], penalty: g.penalty };
            }
        }
    }

    const make = (o, S, use, own) => (use === "parking" ? parkingFloor(o, S) : use === "parking_home1" ? parkingHome(o, S, 1) : use === "rooms" ? roomsFloor(o, S) : homeFloor(o, S, use === "rk" ? 0 : Number(use.slice(4)), own));

    /* ── how good one way is, by itself ── */

    const vastuOf = (rooms, o, i, use) => {
        if (use === "parking") return 0;
        const door = i === 0 ? V.entryDoorFor(rooms, o.W, o.facing) : null, at = { W: o.W, D: o.D, facing: o.facing, door, upper: i > 0 };
        // six baths can't all keep out of every corner: on a floor of guest rooms Vastu guides, it doesn't rule
        return V.penalty(rooms, at) * (o.b.vastu ? 30 : 0.3) * (i ? 0.6 : 1) + (o.b.vastu ? (use === "rooms" ? 120 : 600) * V.breaches(rooms, at).length : 0);
    };
    /** What can be told without the full check: shape, compass, and a guest floor by its rooms. */
    function glance(c, o, i, use) {
        const rooms = R.roomsOf(c.rows), beds = use === "rooms" ? rooms.filter((r) => r.type === "bedroom").length : 0;
        // each room with exactly its own bath, and never a guest floor of one room
        const lone = use === "rooms" ? Math.abs(beds - rooms.filter((r) => r.type === "bathroom").length) || (beds < 2 ? 1 : 0) : 0;
        return { rows: c.rows, rooms, lone, score: shapePenalty([{ rows: c.rows }]) + vastuOf(rooms, o, i, use) + (c.penalty || 0) - beds * 350 + (use === "rooms" ? 40 * rooms.filter((r) => r.type === "store").length + 200 * Math.max(0, rooms.filter((r) => r.type === "kitchen").length - 1) : 0) };
    }
    /** The full check of one way; null when it breaks a rule. */
    function weigh(c, o, party, i, use) {
        const two = [{ label: "G", rows: c.rows }, { label: "U", rows: c.rows }];
        uniqueNames(two);
        const ck = checkBuilding(two, { W: o.W, D: o.D, facing: o.b.vastu ? o.facing : null, party });
        const found = ck.findings.filter((f) => f.floor === (i ? "U" : "G") && f.rule !== "wet_over");
        if (found.some((f) => f.severity === "error")) return null;
        if (use === "rooms" && !bathsOf(ck.floors[i ? 1 : 0])) return null;
        return { rows: use === "rooms" ? number(two[0].rows, bathsOf(ck.floors[i ? 1 : 0])) : two[0].rows, rooms: R.roomsOf(two[0].rows), score: c.score + found.length * 25 };
    }
    /** Where a wall runs straight from the front rooms to the back of the house, side to side, as text. */
    function longWalls(rooms, F, D) {
        const at = new Map();
        for (const r of rooms) if (r.y >= F - 0.05 && r.x > 0.05) at.set(r.x.toFixed(1), (at.get(r.x.toFixed(1)) || 0) + r.d);
        return [...at].filter(([, len]) => len >= D - F - 0.6).map(([x]) => x);
    }
    const stairKey = (rows) => { const s = R.roomsOf(rows).find((r) => r.type === "stairs"); return s ? [s.x, s.y, s.w, s.d].map((v) => v.toFixed(1)).join() : ""; };
    const between = (a, b) => R.validateStacking([a.rooms, b.rooms]).length * 25 + R.wetOver([a.rooms, b.rooms]).reduce((t, w) => t + (w.type === "dining" ? 80 : 250), 0);

    /** The floors chosen together: the cheapest way up through each floor's best few. */
    function climb(lists) {
        let at = lists[0].map((c) => ({ total: c.score, path: [c] }));
        for (const next of lists.slice(1)) {
            at = next.map((c) => at.reduce((best, p) => { const total = p.total + c.score + between(p.path[p.path.length - 1], c); return !best || total < best.total ? { total, path: [...p.path, c] } : best; }, null));
        }
        return at.reduce((a, b) => (b.total < a.total ? b : a));
    }

    /** The vehicles that fit under the building, between its columns. */
    const bays = ({ path, columns }) => path[0].rooms.filter(R.isStilt).flatMap((r) => vehicles(r, columns || []));

    /** The best building on this footprint around each stair, or null. */
    function onFootprint(o, uses, until) {
        const own = uses.reduce((best, u, i) => (/^home/.test(u) && (best < 0 || u > uses[best]) ? i : best), -1);
        let top = null;
        for (const [cw, lob, comfy] of [[7.5, 4, true], [7.5, 4, false], [7.5, 3.5, false], [7.5, 3, false], ...(o.W < NARROW ? [[7.25, 3, false]] : [])]) {
            if (top && !top.less && top.draws) break;      // the easier stair already holds everything asked for
            const bay = stairBay(cw, comfy), F = r2(lob + bay), stack = [{ name: "Stair lobby", type: "passage", depth: lob }, { name: "Stairs", type: "stairs" }];
            const S = { cw, bay, F, stack, stair: { name: "Stairs", type: "stairs", fixed: cw, stack } };
            if (o.D - F < 9 || o.W - cw < 8.5) continue;
            for (const party of o.partyWall === "either" ? [["left"], ["right"]] : [o.partyWall || []]) {
                const drawn = new Map(), checked = new Map();
                /** Every way of one use, by which corner its stair stands in and where its long walls run. */
                const ways = (use, i) => {
                    const mine = i === own, k = `${use}|${i ? "up" : "ground"}|${mine}`;
                    if (!drawn.has(k)) {
                        const by = {}, sigs = new Set();
                        for (const c of make(o, S, use, mine)) {
                            if (Date.now() > until) break;
                            for (const rows of [c.rows, mirrorRows(c.rows)]) {
                                const sig = JSON.stringify(rows);
                                if (sigs.has(sig)) continue;
                                sigs.add(sig);
                                const g = glance({ ...c, rows }, o, i, use);
                                if (g.lone) continue;
                                const at = (by[stairKey(rows)] = by[stairKey(rows)] || { any: [] });
                                for (const line of ["any", ...longWalls(g.rooms, F, o.D)]) (at[line] = at[line] || []).push(g);
                            }
                        }
                        for (const at of Object.values(by)) for (const list of Object.values(at)) list.sort((x, y) => x.score - y.score);
                        drawn.set(k, by);
                    }
                    return drawn.get(k);
                };
                /** The best few of a use on one line that pass the full check. */
                const good = (use, i, corner, line) => {
                    const k = [use, i ? "up" : "ground", i === own, corner, line].join("|");
                    if (!checked.has(k)) {
                        const at = ways(use, i)[corner] || {}, list = (use === "parking" ? at.any : at[line]) || [], out = [];
                        for (let n = 0; n < list.length && out.length < KEEP && !(out.length && n >= LOOK) && Date.now() < until; n++) {
                            const g = list[n];
                            if (g.full === undefined) g.full = weigh(g, o, party, i, use);
                            if (g.full) out.push(g.full);
                        }
                        checked.set(k, out.sort((x, y) => x.score - y.score));
                    }
                    return checked.get(k);
                };
                // the first floor says which corners a stair can stand in; a lesser use is looked at only when needed
                const corners = new Set([uses[0], ...LADDER[uses[0]]].flatMap((x) => Object.keys(ways(x, 0))));
                for (const corner of corners) {
                    const got = uses.map((u, i) => [u, ...LADDER[u]].find((x) => good(x, i, corner, "any").length));
                    if (got.some((g) => !g)) continue;
                    const less = uses.reduce((n, u, i) => n + [u, ...LADDER[u]].indexOf(got[i]), 0) * 3000 + (comfy ? 0 : 2);
                    // the long walls every floor can have, the likeliest first
                    const each = got.map((u, i) => (u === "parking" ? null : ways(u, i)[corner])).filter(Boolean);
                    const lines = each.length ? Object.keys(each[0]).filter((l) => l !== "any" && each.every((at) => at[l])).map((l) => [l, each.reduce((t, at) => t + at[l][0].score, 0)]).sort((p, q) => p[1] - q[1]).slice(0, LINES).map((p) => p[0]) : [];
                    const paths = [];
                    for (const line of [...lines, "any"]) {
                        const lists = got.map((u, i) => good(u, i, corner, line));
                        if (lists.every((l) => l.length)) paths.push(climb(lists));
                    }
                    paths.sort((p, q) => p.total - q.total);
                    const tall = paths.filter((p) => (p.columns = standsUp(p.path.map((c) => c.rooms), o.W, o.D)));
                    // a car more under the building is worth a slightly plainer floor above
                    for (const p of tall) p.total -= 220 * bays(p).filter((v) => v.k === "car").length;
                    tall.sort((p, q) => p.total - q.total);
                    // of those, one whose doors and openings keep their width once the columns are in
                    const up = tall.slice(0, 5).find((p) => o.draws(p.path, o, party)) , pick = up || tall[0] || paths[0];
                    const score = pick.total + less + (up ? 0 : tall.length ? 700 : 1500);
                    if (!top || score < top.score) top = { score, less: Math.floor(less / 3000), stands: tall.length > 0, draws: !!up, got, party, path: pick.path, columns: pick.columns || null };
                }
            }
        }
        return top;
    }

    /** Sizes worth building on a plot much bigger than any of these floors need: whole first, then smaller. */
    function sizes(o) {
        const out = [];
        for (const dw of [0, 4, 8, 12, 16, 22, 28]) for (const dd of [0, 4, 8, 12, 18, 24, 32]) {
            const W = r2(o.W - dw), D = r2(o.D - dd);
            if ((dw && W < 26) || (dd && D < 32)) continue;
            // past about 34 × 46 a single home on a floor only gets corridors
            out.push([W, D, Math.max(0, W - 34) * 3 + Math.max(0, D - 46) * 3 + dw + dd]);
        }
        return out.sort((a, b) => a[2] - b[2]).slice(0, 6);
    }

    /**
     * @param o { uses, b (readBrief), W, D, facing, partyWall, frontGap, draws(path, o, party): can working drawings be made of it? }
     * @returns { floors, notes, check, errors, W, D, party } or null
     */
    return function planMixed(o0, { maxMs = 30000 } = {}) {
        const until = Date.now() + maxMs, uses = o0.uses;
        let best = null;
        for (const [W, D] of sizes(o0)) {
            if (best && best.r.less && W * D <= best.o.W * best.o.D) continue;      // what did not fit there fits even less here
            const o = { ...o0, W, D, nFloors: uses.length, kind: "rental", deadline: until }, r = onFootprint(o, uses, until);
            if (r && (!best || r.less < best.r.less || (r.less === best.r.less && r.draws && !best.r.draws))) best = { r, o };
            if ((best && !best.r.less && best.r.draws) || Date.now() > until) break;
        }
        if (!best) return null;
        const { r, o } = best, notes = [];
        const floors = r.path.map((c, i) => {
            const n = c.rooms.filter((q) => q.type === "bedroom").length;
            const what = r.got[i] === "rooms" ? `${n} guest room${n === 1 ? "" : "s"}` : SAY[r.got[i]];
            return { label: `${FLOOR[i]} — ${what}`, rows: c.rows, entrance: i === 0 };
        });
        uniqueNames(floors);
        const check = checkBuilding(floors, { W: o.W, D: o.D, facing: o.b.vastu ? o.facing : null, party: r.party });
        uses.forEach((u, i) => { if (r.got[i] !== u) notes.push(`${FLOOR[i]}: ${SAY[u]} ${u === "rooms" ? "do" : "does"} not fit on this footprint, so it is drawn as ${SAY[r.got[i]]}.`); });
        if (!r.stands) notes.push("The walls of these floors do not stand over one another, so an engineer has to place the columns before working drawings can be made. Floors with the same kind of home line up best.");
        if (floors.length > 1) notes.push("One common stair at the front, off the road, serves every floor, so nobody passes through another home.");
        if (r.path[0].rooms.some(R.isStilt)) {
            const cars = bays(r).filter((v) => v.k === "car"), n = cars.length;
            notes.push(n ? `Parking for about ${n} small car${n > 1 ? "s" : ""}${new Set(cars.map((v) => v.y)).size > 1 ? "; the ones at the back come out after the ones in front" : ""}.` : "The parking takes two-wheelers only; a car needs a wider plot.");
        }
        if (o.b.vastu && r.got.some((u, i) => u === "rooms" && V.breaches(r.path[i].rooms, { W: o.W, D: o.D, facing: o.facing, door: null, upper: true }).length)) notes.push("Vastu: with this many guest rooms, a bath stands in a corner Vastu avoids. The homes on the other floors come first; fewer guest rooms would clear it.");
        if (r.got.includes("rooms")) notes.push("Guest rooms: each has its own bath. A homestay or PG needs the town's licence and fire safety; ask at the municipal office.");
        if (o.W < o0.W || o.D < o0.D) notes.push(`Built ${o.W}' × ${o.D}' of the ${o0.W}' × ${o0.D}' that can be built on; the rest stays open.`);
        return { floors, notes, check, errors: check.findings.filter((f) => f.severity === "error").length, W: o.W, D: o.D, party: r.party, uses: r.got, stands: r.stands, draws: r.draws, columns: r.columns };
    };

    /** Which bath opens off which room, bedroom id → bath id; null unless every room has exactly its own. */
    function bathsOf({ rooms, doors }) {
        const own = new Map();
        for (const q of rooms.filter((r) => r.type === "bathroom")) {
            const d = doors.find((x) => x.to === q.id), bed = d && d.from != null && rooms[d.from];
            if (!bed || bed.type !== "bedroom" || own.has(bed.id)) return null;
            own.set(bed.id, q.id);
        }
        return rooms.every((r) => r.type !== "bedroom" || own.has(r.id)) ? own : null;
    }
    /** Room 1 with Bath 1, and so on, the way they'd be written on the doors. */
    function number(rows, own) {
        const name = new Map();
        [...own].sort((a, b) => a[0] - b[0]).forEach(([bed, bath], i) => { name.set(bed, `Room ${i + 1}`); name.set(bath, `Bath ${i + 1}`); });
        let id = 0;
        return rows.map((row) => ({ ...row, cells: row.cells.map((c) => ({ ...c, rooms: c.rooms.map((m) => { const n = name.get(id++); return n ? { ...m, name: n } : { ...m }; }) })) }));
    }
}

module.exports = { makeMixed, readUses, USES, GROUND_ONLY };
