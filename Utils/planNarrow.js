/**
 * Homes for narrow plots — 14 to 22 feet of building width, the 20 × 30, 20 × 40 and
 * 25 × 40 sites most Indian towns are cut into. Two columns of rooms with a lobby between
 * them (Utils/planLayout) don't fit there, so these are laid out the way such houses are
 * really built: a small HALL beside the stair, a 4' passage down one side, and the rooms
 * one behind another down the other side, each with its own door.
 *
 *   mid stair    living · hall + stair · passage + rooms, the common toilet closing the
 *                passage at the back (deep plots)
 *   rear stair   living · passage + rooms · hall + stair at the back; upstairs every
 *                bedroom has its own bath (short plots, and two bedrooms on a floor)
 *   units        a common stair at a front corner behind its own lobby off the road;
 *                each floor a home of its own: living, passage, kitchen, bedroom, toilet
 *   one floor    living · passage + rooms, the toilet closing the passage
 *
 * The stair runs across the plot, so on every floor you step on and off it from the hall.
 * The passage is on the left in this file's frame; every layout is also offered mirrored.
 * Candidates only: Utils/planLayout checks each against the rules and keeps the best.
 */
const r2 = (v) => Math.round(v * 100) / 100;
const NARROW = 23;          // building width (ft) under which these are tried
const LIVING_MIN = 9;

/** @param H helpers of Utils/planLayout */
function makeNarrow(H) {
    const { fitWidths, makeRow, rearRow, stairBay, cellOf, bathColumn, depthRange, TOILET_D } = H;
    const bed = (name, type = "bedroom") => ({ name, type });
    const spineWidths = (W) => [4, 4.5, 5, 5.5, 6, 7].filter((s) => W - s <= 15.5 && W - s >= 8);

    /** The front row: the living, with a pooja / car bay beside it when there is width. The living starts within reach of the hall. */
    function* fronts(o, F, { pooja, parking, reach, kitchen = false }) {
        const { W } = o;
        // the kitchen beside the living, on the outer wall: the whole back is left for bedrooms
        if (kitchen) {
            const items = [cellOf("Living", "living", { min: LIVING_MIN, pref: 12 }), { ...cellOf("Kitchen", "kitchen"), max: 9 }];
            const ws = fitWidths(items, W);
            const row = ws && Math.min(ws[0], reach) >= 3.2 && makeRow(F, items, ws);
            if (row) yield row;
            return;
        }
        const living = cellOf("Living", "living", { min: LIVING_MIN, pref: 16 });
        const P = cellOf("Pooja", "pooja", { min: 4.5, pref: 5, max: 6 });
        const C = { name: "Car parking", type: "parking", fixed: 9.5 };
        const tries = [];
        const extra = [...(pooja ? [P] : []), ...(parking ? [C] : [])];
        tries.push([living, ...extra]);
        if (pooja) tries.push([P, living, ...(parking ? [C] : [])]);
        for (const items of tries) {
            const ws = fitWidths(items, W);
            if (!ws) continue;
            const at = items.indexOf(living), x0 = ws.slice(0, at).reduce((a, v) => a + v, 0);
            if (Math.min(x0 + ws[at], reach) - x0 < 3.2) continue;      // must open into the hall / passage behind it
            const row = makeRow(F, items, ws);
            if (row) yield row;
        }
    }

    /** Bands down the room column: each { min, pref, max, make(width, depth) → a stacked entry }, fitted to `depth`. */
    function bandColumn(bands, width, depth) {
        const ds = fitWidths(bands.map((b) => ({ min: b.min, pref: b.pref, max: b.max })), depth);
        if (!ds) return null;
        const rooms = bands.map((b, i) => b.make(width, ds[i]));
        return rooms.some((m) => !m) ? null : { width, rooms };
    }
    /** Two rooms side by side in one band: the inner one next to the passage. */
    const pair = (inner, wi, outer) => (width, depth) => {
        const wo = r2(width - wi);
        return { depth, split: [{ ...inner, width: wi }, { ...outer, width: wo }] };
    };
    const whole = (m) => (width, depth) => ({ ...m, depth });

    /** The living-floor rooms behind a short plot's living: toilet beside the passage, kitchen on the outer wall, a bedroom behind. */
    function serviceBands(width, { utility, beds }) {
        const kw = Math.max(8, Math.min(12, width - 4.5)), tw = r2(width - kw);
        if (tw < 4 - 1e-6) return null;
        const bands = [{ min: 7, pref: 8.5, max: 10.5, make: pair({ name: "Common toilet", type: "toilet" }, Math.min(tw, 5), { name: "Kitchen", type: "kitchen" }) }];
        if (utility) bands.push({ min: 4, pref: 4.5, max: 5.5, make: whole({ name: "Utility", type: "utility" }) });
        for (const b of beds) bands.push({ min: 9, pref: 10.5, max: 14, make: whole(b) });
        return bands;
    }
    /** A bedroom beside the passage with its bath on the outer wall (or the bedroom alone when there isn't the width). */
    function suiteBand(b, width) {
        const need = b.type === "master_bedroom" ? 10 : 9;
        const bw = Math.min(5, r2(width - need));
        const depthMin = b.type === "master_bedroom" ? 10 : Math.max(9, 90 / (width - Math.max(bw, 0)));
        if (bw < 4 - 1e-6) return { min: Math.max(9, Math.ceil((need * need * 2) / width) / 2), pref: 10.5, max: 14, bare: true, make: whole(b) };
        return { min: Math.min(10, Math.ceil(depthMin * 2) / 2), pref: 10.5, max: 14, make: pair(b, r2(width - bw), { name: "Bath", type: "bathroom" }) };
    }

    /** Which rooms go upstairs, floor by floor: `cap` a floor, lower floors first. */
    const share = (list, floors, cap) => {
        const out = Array.from({ length: floors }, () => []);
        let k = 0;
        for (const r of list) { while (k < floors && out[k].length >= cap) k++; if (k >= floors) return null; out[k].push(r); }
        return out;
    };

    const FLOOR = ["Ground floor", "First floor", "Second floor", "Third floor", "Fourth floor"];

    /** A kitchen far bigger than a home this size needs reads as a mistake. */
    const bigKitchen = (rear) => rear.cells.flatMap((c) => c.rooms.map((m) => (m.type === "kitchen" ? Math.max(0, c.width * m.depth - 115) * 0.6 : 0))).reduce((a, v) => a + v, 0);

    /** One home over two or more floors. */
    function* home(o, { groundBeds = 0 } = {}) {
        const { b, W, D } = o;
        const up = o.nFloors - 1;
        const upper = [];
        for (let i = groundBeds + 1; i <= b.bhk; i++) upper.push(i === groundBeds + 1 ? bed("Master bedroom", "master_bedroom") : bed(`Bedroom ${i}`));
        if (!upper.length) return;
        if (b.study) upper.push({ name: "Study", type: "study" });
        const gbeds = groundBeds ? [bed("Guest bedroom")] : [];
        const notes = ["One home over the floors: living below, bedrooms above."];
        if (b.sitout) notes.push("Sit-out: in the front setback, before the main door.");
        const parking = b.parking && W >= 19.5 && o.frontOpen !== false;
        for (const M of [7.5, 8, 8.5, 7.25]) {
            const bay = stairBay(M, false);
            for (const extra of [0, 0.5, 1, 1.5]) {
                const hw = r2(W - bay - extra);
                if (hw < 3.5) continue;
                const st = r2(W - hw);
                const hub = (name, type) => makeRow(M, [{ name, type }, { name: "Stairs", type: "stairs" }], [hw, st]);
                const below = hub(hw >= 6.5 ? "Dining" : "Lobby", hw >= 6.5 ? "dining" : "passage");
                const above = hub(hw >= 6 ? "Family lounge" : "Landing hall", hw >= 6 ? "living" : "passage");
                yield* midStair({ M, hw, below, above, parking, upper, gbeds, up, notes, penalty: extra * 2 });
                yield* rearStair({ M, hw, below, above, parking, upper, gbeds, up, notes, penalty: extra * 2 });
            }
        }

        function* emit(grounds, uppers, penalty) {
            for (const g of grounds) {
                for (const list of uppers) {
                    const floors = [{ label: FLOOR[0], rows: g.rows, entrance: true }, ...list.map((rows, i) => ({ label: FLOOR[i + 1], rows, entrance: false }))];
                    const n = list.length < up ? [...notes, `The ${FLOOR[list.length + 1].toLowerCase()} isn't needed for this brief — left as an open terrace.`] : notes;
                    yield* both({ floors, notes: n, penalty: penalty + g.penalty });
                }
            }
        }

        /** living · hall + stair · passage + rooms */
        function* midStair({ M, hw, below, above, parking, upper, gbeds, up, notes, penalty }) {
            for (const F of [11, 10.5, 10, 11.5, 12, 12.5, 13, 14]) {
                const Rb = r2(D - F - M);
                if (Rb < TOILET_D + 3.5) continue;
                const grounds = [];
                const kitchen = { name: "Kitchen", type: "kitchen" };
                const svc = [kitchen, ...(b.utility ? [{ name: "Utility", type: "utility" }] : [])];
                const POOJA = { name: "Pooja", type: "pooja" };
                const cols = [[...svc, ...gbeds], ...(b.utility || gbeds.length ? [] : [[kitchen, { name: "Utility", type: "utility" }]]), ...(gbeds.length ? [[...gbeds, ...svc]] : []), ...(b.pooja ? [[...svc, POOJA, ...gbeds], [...gbeds, ...svc, POOJA], [POOJA, ...svc, ...gbeds]] : [])];
                for (const sw of spineWidths(W)) {
                    for (const rooms of cols) {
                        const rear = rearRow({ W, depth: Rb, L: [], Rc: [{ rooms }], x: 0, lobW: sw, spineName: "Passage", toilet: "Common toilet" });
                        if (!rear) continue;
                        for (const fr of fronts(o, F, { pooja: b.pooja && !rooms.includes(POOJA), parking, reach: hw })) grounds.push({ rows: [fr, below, rear], penalty: (rooms.includes(POOJA) ? 2 : 0) + bigKitchen(rear) });
                    }
                    if (!gbeds.length || parking) continue;
                    for (const rooms of b.pooja ? [[...gbeds, POOJA], [POOJA, ...gbeds]] : [gbeds]) {
                        const rear = rearRow({ W, depth: Rb, L: [], Rc: [{ rooms: b.utility ? [{ name: "Utility", type: "utility" }, ...rooms] : rooms }], x: 0, lobW: sw, spineName: "Passage", toilet: "Common toilet" });
                        if (rear) for (const fr of fronts(o, F, { reach: hw, kitchen: true })) grounds.push({ rows: [fr, below, rear], penalty: 8 });
                    }
                }
                if (!grounds.length) continue;
                const cap = Rb >= 18.5 ? 3 : 2;
                const plan = share(upper, up, cap);
                if (!plan) continue;
                const perFloor = plan.filter((l) => l.length).map((l) => [...uppersMid(l, F, Rb, hw, above)]);
                if (perFloor.some((l) => !l.length)) continue;
                yield* emit(grounds.slice(0, 40), combos(perFloor), penalty);
            }
        }
        function* uppersMid(list, F, Rb, hw, above) {
            const fronts = list.filter((m) => m.type !== "study");
            for (const f of fronts.length ? fronts : [null]) {
                const rest = list.filter((m) => m !== f);
                // in front: a bedroom touching the hall, its bath on the outer side
                const row = f ? frontSuite(f, F, hw) : makeRow(F, [{ name: "Front terrace", type: "balcony" }], [W]);
                if (!row) continue;
                if (!rest.length) { yield [row, above, makeRow(Rb, [{ name: "Back terrace", type: "balcony" }], [W])]; continue; }
                if (rest.length === 1 && rest[0].type !== "study" && Rb <= 16.5) {
                    const back = frontSuite(rest[0], Rb, hw, true);
                    if (back) yield [row, above, back];
                }
                for (const sw of spineWidths(W)) {
                    for (const order of rest.length > 1 ? [rest, rest.slice().reverse()] : [rest]) {
                        for (const withBath of [true, false]) {
                            const mi = order.findIndex((m) => m.type === "master_bedroom");
                            if (withBath && mi < 0) continue;
                            const rooms = withBath ? order.flatMap((m) => (m.type === "master_bedroom" ? [m, { name: "Bath", type: "bathroom" }] : [m])) : order;
                            const rear = rearRow({ W, depth: Rb, L: [], Rc: [{ rooms }], x: 0, lobW: sw, spineName: "Passage", toilet: "Common toilet" });
                            if (rear) yield [row, above, rear];
                        }
                    }
                }
            }
        }

        /** living · passage + rooms · hall + stair at the back */
        function* rearStair({ M, hw, below, above, parking, upper, gbeds, up, notes, penalty }) {
            const A = r2(D - M);
            const reach = 4;
            const grounds = [];
            for (const F of [11, 10.5, 10, 9.5, 9, 8.5, 11.5, 12, 13, 14]) {
                const K = r2(A - F);
                if (K < 7) continue;
                for (const sw of [4, 4.5, 5]) {
                    if (Math.min(sw, hw) < 3.2) continue;
                    const bands = serviceBands(r2(W - sw), { utility: b.utility, beds: gbeds });
                    const col = bands && bandColumn(bands, r2(W - sw), K);
                    if (!col) continue;
                    const mid = { depth: K, cells: [{ width: sw, rooms: [{ name: "Passage", type: "passage", depth: K }] }, col] };
                    for (const fr of fronts(o, F, { pooja: b.pooja, parking, reach })) grounds.push({ rows: [fr, mid, below], penalty: 0 });
                }
            }
            if (!grounds.length) return;
            const cap = A >= 28.5 ? 3 : A >= 19 ? 2 : 1;
            const plan = share(upper, up, cap);
            if (!plan) return;
            const perFloor = plan.filter((l) => l.length).map((l) => [...uppersRear(l, A, hw, above)]);
            if (perFloor.some((l) => !l.length)) return;
            yield* emit(grounds.slice(0, 40), combos(perFloor), penalty);
        }
        function* uppersRear(list, A, hw, above) {
            const cand = list.filter((m) => m.type !== "study");
            for (const f of cand.length ? cand : []) {
                const rest = list.filter((m) => m !== f);
                for (const F of [10, 10.5, 11, 11.5, 12, 12.5, 13, 14]) {
                    const K = r2(A - F);
                    if (K < 0) break;
                    const row = frontSuite(f, F, 4);
                    if (!row) continue;
                    if (K < 0.01) { if (!rest.length && hw >= 3.5) yield [row, above]; continue; }
                    for (const sw of [4, 4.5]) {
                        if (Math.min(sw, hw) < 3.2) continue;
                        const width = r2(W - sw);
                        let bands = rest.map((m) => (m.type === "study" ? { min: 7, pref: 8.5, max: 11, make: whole(m) } : suiteBand(m, width)));
                        if (bands.some((x) => x.bare)) bands.push({ min: TOILET_D, pref: 7, max: 8, make: pair({ name: "Common toilet", type: "toilet" }, 4.5, { name: "Store", type: "store" }) });
                        // nothing more to put here: an open terrace off the passage
                        if (!rest.length) bands = [{ min: 3.5, pref: 6, max: 20, make: whole({ name: "Side terrace", type: "balcony" }) }];
                        const col = bandColumn(bands, width, K);
                        if (!col) continue;
                        yield [row, { depth: K, cells: [{ width: sw, rooms: [{ name: "Passage", type: "passage", depth: K }] }, col] }, above];
                    }
                }
            }
        }

        /** The front of an upper floor: a bedroom starting at the hall's side, its bath (+ dress) on the outer wall. */
        function frontSuite(m, F, reach, back = false) {
            const main = cellOf(m.name, m.type);
            const items = [main, { ...bathColumn(F, back), min: 4, pref: 4.5, max: 5 }];
            const ws = fitWidths(items, W);
            if (ws && ws[0] >= (main.min || 9) && Math.min(ws[0], reach) >= 3.5) { const row = makeRow(F, items, ws); if (row) return row; }
            return null;
        }
        /** One layout for every upper floor, matched floor by floor (the first few of each). */
        function combos(perFloor) {
            const n = Math.min(60, Math.max(...perFloor.map((l) => l.length)));
            return Array.from({ length: n }, (_, i) => perFloor.map((l) => l[i % l.length]));
        }
    }

    /** A home on one floor. */
    function* oneFloor(o, beds) {
        const { b, W, D } = o;
        const rooms = [];
        for (let i = 1; i <= beds; i++) rooms.push(i === 1 ? bed(beds === 1 ? "Bedroom" : "Master bedroom", "master_bedroom") : bed(`Bedroom ${i}`));
        if (b.study) rooms.push({ name: "Study", type: "study" });
        const svc = [{ name: "Kitchen", type: "kitchen" }, ...(b.utility ? [{ name: "Utility", type: "utility" }] : [])];
        const parking = b.parking && W >= 19.5 && o.frontOpen !== false;
        for (const F of [11, 10.5, 12, 10, 11.5, 13, 14, 15, 9.5]) {
            const Rd = r2(D - F);
            if (Rd >= 13.5 && !parking) for (const sw of spineWidths(W)) {
                // the kitchen beside the living, bedrooms behind
                for (const list of orderings([], rooms)) {
                    for (const col of b.pooja ? [[...list, { name: "Pooja", type: "pooja" }], [{ name: "Pooja", type: "pooja" }, ...list]] : [list]) {
                        const rear = rearRow({ W, depth: Rd, L: [], Rc: [{ rooms: b.utility ? [{ name: "Utility", type: "utility" }, ...col] : col }], x: 0, lobW: sw, spineName: "Passage", toilet: "Common toilet" });
                        if (!rear) continue;
                        const bath = col.some((m) => m.type === "bathroom");
                        for (const fr of fronts(o, F, { reach: sw + 6, kitchen: true })) {
                            yield* both({ floors: [{ label: "Ground floor", rows: [fr, rear], entrance: true }], notes: bath ? [] : ["The common toilet serves the bedrooms — an attached bath needs a deeper plot."], penalty: 8 + (bath ? 0 : 30) });
                        }
                    }
                }
            }
            if (Rd < 16) continue;
            for (const sw of spineWidths(W)) {
                for (const list of orderings(svc, rooms)) {
                    const rear = rearRow({ W, depth: Rd, L: [], Rc: [{ rooms: list }], x: 0, lobW: sw, spineName: "Passage", toilet: "Common toilet" });
                    if (!rear) continue;
                    const bath = list.some((m) => m.type === "bathroom");
                    for (const fr of fronts(o, F, { pooja: b.pooja, parking, reach: sw + 6 })) {
                        yield* both({ floors: [{ label: "Ground floor", rows: [fr, rear], entrance: true }], notes: bath ? [] : ["The common toilet serves the bedrooms — an attached bath needs a deeper plot."], penalty: bath ? 0 : 30 });
                    }
                }
            }
        }
    }
    /** Kitchen first (by the living) or last; the master with and without its own bath. */
    function orderings(svc, rooms) {
        const withBath = rooms.flatMap((m) => (m.type === "master_bedroom" ? [m, { name: "Bath", type: "bathroom" }] : [m]));
        const out = [];
        for (const rs of [withBath, rooms]) {
            out.push([...svc, ...rs], [...rs, ...svc]);
            if (rooms.length > 1) { const [m, ...rest] = rooms; const mm = rs === withBath ? [m, { name: "Bath", type: "bathroom" }] : [m]; out.push([...svc, ...rest, ...mm], [...rest, ...svc, ...mm], [...mm, ...svc, ...rest]); }
        }
        return out;
    }

    /** One home a floor, a common stair at a front corner. */
    function* units(o, beds) {
        const { b, W, D, nFloors } = o;
        const what = beds ? `${beds} BHK` : "1 RK";
        const notes = [`One ${what} home per floor; the common stair is at the front, off the road, so nobody passes through another home.`,
            ...(beds ? [] : ["1 RK: a living room to sleep in, a kitchen and a toilet — a bedroom needs a deeper plot."])];
        const rooms = [];
        for (let i = 1; i <= beds; i++) rooms.push(i === 1 ? bed(beds === 1 ? "Bedroom" : "Master bedroom", "master_bedroom") : bed(`Bedroom ${i}`));
        for (const [cw, lob, comfy] of [[7.5, 4, true], [7.5, 4, false], [7.5, 3, false], [7.25, 3, false]]) {
            const F = r2(lob + stairBay(cw, comfy));
            const Rd = r2(D - F);
            if (Rd < (beds ? 16 : 10) || W - cw < LIVING_MIN) continue;
            const stairCol = { name: "Stairs", type: "stairs", fixed: cw, stack: [{ name: "Stair lobby", type: "passage", depth: lob }, { name: "Stairs", type: "stairs" }] };
            const items = [cellOf("Living", "living", { min: LIVING_MIN, pref: 12 }), stairCol];
            const ws = fitWidths(items, W);
            const fr = ws && makeRow(F, items, ws);
            if (!fr) continue;
            for (const sw of spineWidths(W)) {
                for (const list of beds ? orderings([{ name: "Kitchen", type: "kitchen" }], rooms) : [[{ name: "Kitchen", type: "kitchen" }]]) {
                    const rear = rearRow({ W, depth: Rd, L: [], Rc: [{ rooms: list }], x: 0, lobW: sw, spineName: "Passage", toilet: "Common toilet" });
                    if (!rear) continue;
                    const bath = !beds || list.some((m) => m.type === "bathroom");
                    const floors = Array.from({ length: nFloors }, (_, i) => ({ label: i ? `${FLOOR[i]} — ${what} unit` : FLOOR[0], rows: [fr, rear], entrance: i === 0 }));
                    yield* both({ floors, notes, penalty: (bath ? 0 : 20) + (comfy ? 0 : 2) });
                }
            }
        }
    }

    /** A layout and its mirror image. */
    function* both(c) {
        yield clone(c, false);
        yield clone(c, true);
    }
    function clone(c, mirror) {
        const flip = (m) => (m.split ? { ...m, split: m.split.slice().reverse().map((x) => ({ ...x })) } : { ...m });
        return {
            ...c, mirror, penalty: c.penalty + (mirror ? 0.1 : 0),
            floors: c.floors.map((f) => ({ ...f, rows: f.rows.map((r) => {
                const cells = r.cells.map((x) => ({ ...x, rooms: x.rooms.map(mirror ? flip : (m) => ({ ...m, ...(m.split ? { split: m.split.map((y) => ({ ...y })) } : {}) })) }));
                return { ...r, cells: mirror ? cells.reverse() : cells };
            }) })),
        };
    }

    return { home, oneFloor, units };
}

module.exports = { makeNarrow, NARROW };
