/**
 * The top floor of a one-home villa (G+2): set back behind an open terrace.
 *
 * It stands exactly on the floor below, so nothing has to be carried across: the same
 * stair, the same lounge outside it, the same walls behind, every bath over a bath. The
 * front band is left open to the sky, full width, off the lounge — which is what makes
 * a three-storey house step back from the road instead of standing up like a box.
 *
 * Behind, the rooms are what the brief still needs (bedrooms that did not fit below),
 * then what it asked for (home theatre, gym, study), then a guest suite.
 */
const BED = /bedroom/;

function wants(b, floors, roomsOf) {
    const drawn = floors.flatMap((f) => roomsOf(f.rows)), beds = drawn.filter((r) => BED.test(r.type)).length, list = [];
    for (let i = beds + 1; i <= b.bhk; i++) list.push({ name: `Bedroom ${i}`, type: "bedroom" });
    if (b.theatre) list.push({ name: "Home theatre", type: "living" });
    if (b.gym) list.push({ name: "Gym", type: "study" });
    if (b.study && !drawn.some((r) => r.type === "study")) list.push({ name: "Study", type: "study" });
    return list;
}

/** A bedroom that becomes a shared room takes in the dressing strip and bath behind it: one bigger room, the same outer walls. */
function open(rows, m) {
    const strip = (x) => x && (x.split || [x]).every((q) => ["dress", "bathroom"].includes(q.type));
    for (const r of rows) for (const c of r.cells) {
        const i = c.rooms.indexOf(m);
        if (i < 0) continue;
        for (const j of [i + 1, i - 1]) if (strip(c.rooms[j])) { m.depth = Math.round((m.depth + c.rooms[j].depth) * 100) / 100; c.rooms.splice(j, 1); return; }
    }
}

/** The second floor over `first`, or null when the plan below has no band to give to the terrace. */
function over(first, need, extra) {
    const hub = first.rows.findIndex((r) => r.cells.some((c) => c.rooms.some((m) => m.type === "stairs")));
    if (hub < 1) return null;
    const rows = JSON.parse(JSON.stringify(first.rows));
    const depth = Math.round(rows.slice(0, hub).reduce((a, r) => a + r.depth, 0) * 100) / 100;
    const W = Math.round(rows[hub].cells.reduce((a, c) => a + c.width, 0) * 100) / 100;
    const rest = rows.slice(hub);
    // a bedroom with its bath beside it stays a bedroom; one whose bath is behind it can open into it and be a shared room
    const beds = [];
    for (const r of rest) r.cells.forEach((c, i) => c.rooms.forEach((m) => {
        if (BED.test(m.type)) beds.push({ m, own: [r.cells[i - 1], r.cells[i + 1]].some((q) => q && !q.rooms.some((x) => BED.test(x.type)) && q.rooms.some((x) => x.type === "bathroom")) });
    }));
    // the bedrooms asked for, then shared rooms: whoever asks for four bedrooms is not given seven
    const queue = [...need, ...extra], sleep = queue.filter((q) => q.type === "bedroom"), share = queue.filter((q) => q.type !== "bedroom");
    for (const { m, own } of beds.sort((p, q) => q.own - p.own)) {
        const next = own ? sleep.shift() || (beds.length > 1 && { name: "Guest suite", type: "bedroom" }) || share.shift() || { name: "Guest suite", type: "bedroom" } : share.shift() || sleep.shift() || { name: "Guest bedroom", type: "bedroom" };
        m.name = next.name; m.type = next.type;
        if (!BED.test(m.type)) open(rest, m);
    }
    for (const r of rest) for (const c of r.cells) for (const m of c.rooms) if (/family lounge/i.test(m.name)) m.name = "Upper lounge";
    return { label: "Second floor", rows: [{ depth, cells: [{ width: W, rooms: [{ name: "Open terrace", type: "balcony", depth }] }] }, ...rest], entrance: false };
}

/**
 * @param r      a sound two-floor plan { floors, notes, check, errors }
 * @param check  (floors) → { errors, check }
 * @returns the plan with its second floor, or as it was
 */
function withTopFloor(r, b, nFloors, { check, roomsOf }) {
    if (!r || r.floors.length !== 2 || nFloors < 3) return r;
    const need = wants(b, r.floors, roomsOf), theatre = { name: "Home theatre", type: "living" }, family = { name: "Family room", type: "living" };
    for (const extra of [need.some((q) => q.type !== "bedroom") ? [family] : [theatre, family], [family], []]) {
        const top = over(r.floors[1], need, extra);
        if (!top) break;
        const floors = [...r.floors, top], c = check(floors);
        if (c.errors > r.errors) continue;
        const got = roomsOf(top.rows).filter((m) => BED.test(m.type) || ["study"].includes(m.type) || /theatre|family room/i.test(m.name)).map((m) => m.name.toLowerCase());
        const notes = r.notes.filter((n) => !/left as terrace in this drawing|left as an open terrace|would need a second floor/.test(n)).map((n) => n.replace("One home on two floors: living below, bedrooms above.", "One home on three floors: living below, bedrooms above."));
        notes.push(`Second floor: set back behind an open terrace${got.length ? `, with the ${got.join(" and the ")} behind it` : ""}. It stands on the walls below, so no beam has to carry a wall.`);
        if (nFloors > 3) notes.push("A third floor above this can repeat the first floor; ask an engineer to size the columns for it.");
        return { ...r, floors, notes, check: c.check, errors: c.errors };
    }
    return r;
}

module.exports = { withTopFloor };
