/**
 * The last pass over a finished layout: rooms that stretched to fill their column are cut
 * down to the size a person would draw, and the spare floor becomes something useful.
 *
 *   a dressing strip behind  → that bedroom's own bath on the outer wall + the dress: nobody
 *   a bedroom with no bath     gives a room 80 sq ft of wardrobe and sends it down the passage to bathe
 *   a pooja as deep as the hall → a pooja you can sit in + a sit-out before it on the road side
 *   a wide bath              → the bath on the outer wall + a dressing room
 *   a wide common toilet     → a toilet by the passage + a wardrobe / utility / store
 *                              for the room in front of it (only at the back of the house,
 *                              where the toilet keeps its ventilator)
 *   a kitchen over 145 sq ft → the kitchen + a utility off it
 *   a very long living       → the living + a sit-out (a balcony upstairs)
 *
 * Every change is checked with the whole building (Utils/planCheck): it stays only if it
 * breaks no rule and adds no warning.
 */
const r2 = (v) => Math.round(v * 100) / 100;
const half = (v) => Math.round(v * 2) / 2;

/**
 * @param floors  the planner's floors
 * @param check   (floors) → { errors, warnings, drops, breaches } — drops: baths needing a down-pipe of their own
 * @returns { floors, changed }
 */
function refine(floors, check) {
    let cur = floors, now = check(cur), changed = 0;
    const attempt = (variants, drops = 0) => {
        for (const f of variants) {
            const c = check(f);
            if (c.errors <= now.errors && c.warnings <= now.warnings && (c.drops || 0) <= (now.drops || 0) + drops && c.breaches <= now.breaches) { cur = f; now = c; changed++; return true; }
        }
        return false;
    };
    // the same edit on every floor that holds the same room at the same spot, so units above stay alike
    const edit = (fi, ri, ci, ki, make) => cur.map((f, i) => (i !== fi ? f : { ...f, rows: f.rows.map((r, a) => (a !== ri ? r : { ...r, cells: r.cells.flatMap((c, b) => (b !== ci ? [c] : make(c, ki))) })) }));
    const split = (c, k, parts) => [{ ...c, rooms: c.rooms.map((m, i) => (i === k ? { depth: m.depth, split: parts } : m)) }];

    for (let fi = 0; fi < cur.length; fi++) {
        for (let ri = 0; ri < cur[fi].rows.length; ri++) {
            for (let ci = 0; ci < cur[fi].rows[ri].cells.length; ci++) {
                const row = cur[fi].rows[ri], cell = row.cells[ci], W = cell.width;
                for (let k = 0; k < cell.rooms.length; k++) {
                    const m = cur[fi].rows[ri].cells[ci] && cur[fi].rows[ri].cells[ci].rooms[k];
                    if (!m || m.split) continue;
                    const area = W * m.depth, before = cell.rooms[k - 1], after = cell.rooms[k + 1];
                    const two = (a, wa, b) => [[{ ...a, width: wa }, { ...b, width: r2(W - wa) }], [{ ...b, width: r2(W - wa) }, { ...a, width: wa }]];
                    if (m.type === "dress" && W >= 6.5 && m.depth >= 4.5) {
                        const bed = [before, after].find((x) => x && !x.split && /bedroom/.test(x.type));
                        const own = (x) => x && (x.type === "bathroom" || (x.split || []).some((q) => q.type === "bathroom"));
                        const beside = [row.cells[ci - 1], row.cells[ci + 1]].some((c) => c && c.rooms.some(own) && !c.rooms.some((x) => /bedroom/.test(x.type)));
                        if (!bed || cell.rooms.some(own) || beside) continue;
                        const w = Math.max(5, Math.min(8, half(40 / m.depth)));
                        // on an outside wall it takes one down-pipe of its own, down the face of the house
                        if (W - w >= 4) attempt(two({ name: "Bath", type: "bathroom" }, w, { name: m.name, type: m.type }).map((p) => edit(fi, ri, ci, k, (c) => split(c, k, p))), 1);
                        else if (W * m.depth <= 62) attempt([edit(fi, ri, ci, k, (c) => [{ ...c, rooms: c.rooms.map((x, i) => (i === k ? { ...x, name: "Bath", type: "bathroom" } : x)) }])], 1);
                    } else if (m.type === "pooja" && fi === 0 && ri === 0 && cell.rooms.length === 1 && W >= 4 && m.depth >= Math.max(9.5, W * 1.8)) {
                        const deep = Math.max(5, Math.min(6.5, half(W * 1.25)));
                        attempt([edit(fi, ri, ci, k, (c) => [{ ...c, rooms: [{ name: "Sit-out", type: "sitout", depth: r2(m.depth - deep) }, { ...m, depth: deep }] }])]);
                    } else if (m.type === "bathroom" && W >= 9.5) {
                        const w = Math.max(6, Math.min(8, half(44 / m.depth)));
                        if (W - w >= 4) attempt(two({ name: m.name, type: m.type }, w, { name: "Dress", type: "dress" }).map((p) => edit(fi, ri, ci, k, (c) => split(c, k, p))));
                    } else if (m.type === "toilet" && W >= 9.5) {
                        const w = Math.max(5, Math.min(7, half(36 / m.depth)));
                        const next = [before, after].find((x) => x && !x.split && /bedroom|kitchen|dining/.test(x.type));
                        const spare = !next ? null : /bedroom/.test(next.type) ? { name: "Dress", type: "dress" } : next.type === "kitchen" ? { name: "Utility", type: "utility" } : { name: "Store", type: "store" };
                        if (spare && W - w >= 4) attempt(two({ name: m.name, type: m.type }, w, spare).map((p) => edit(fi, ri, ci, k, (c) => split(c, k, p))));
                    } else if (m.type === "kitchen" && area > 145 && W >= 12.5 && !cur[fi].rows.some((r) => r.cells.some((c) => c.rooms.some((x) => x.type === "utility")))) {
                        const w = Math.max(8.5, Math.min(W - 4, half(115 / m.depth)));
                        attempt(two({ name: m.name, type: m.type }, w, { name: "Utility", type: "utility" }).map((p) => edit(fi, ri, ci, k, (c) => split(c, k, p))));
                    } else if (m.type === "living" && !/lounge/i.test(m.name) && cell.rooms.length === 1 && ri === 0 && W >= 21 && W / m.depth > 1.7) {
                        const w = Math.max(16, half(m.depth * 1.5));
                        const spare = fi === 0 ? { name: "Sit-out", type: "sitout" } : { name: "Balcony", type: "balcony" };
                        const cells = (first) => () => { const a = { width: w, rooms: [{ ...m }] }, b = { width: r2(W - w), rooms: [{ ...spare, depth: m.depth }] }; return first ? [a, b] : [b, a]; };
                        if (W - w >= 5) attempt([edit(fi, ri, ci, k, cells(true)), edit(fi, ri, ci, k, cells(false))]);
                    }
                }
            }
        }
    }
    return { floors: cur, changed };
}

module.exports = { refine };
