/**
 * The last pass over a finished layout: rooms that stretched to fill their column are cut
 * down to the size a person would draw, and the spare floor becomes something useful.
 *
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
 * @param check   (floors) → { errors, warnings, breaches }
 * @returns { floors, changed }
 */
function refine(floors, check) {
    let cur = floors, now = check(cur), changed = 0;
    const attempt = (variants) => {
        for (const f of variants) {
            const c = check(f);
            if (c.errors <= now.errors && c.warnings <= now.warnings && c.breaches <= now.breaches) { cur = f; now = c; changed++; return true; }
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
                    if (m.type === "bathroom" && W >= 9.5) {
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
