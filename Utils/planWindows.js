/**
 * Where a house has its windows, and how big each one is.
 *
 * One rule for the drawing, the painted sheets, the quantities and the 3D, worked
 * out from the rooms and the doors alone — so a plan saved long ago gets the same
 * windows everywhere as one drawn today.
 *
 *   • the road is the best light and the best view: a living room or a bedroom on
 *     it gets a wide window, low enough to see out of from a chair, tall to 8';
 *   • the room the main door opens into gets one beside the door;
 *   • a room beside a balcony or a terrace gets glass next to its door;
 *   • a bath takes a ventilator, on a side wall when it has one — not on the front;
 *   • the staircase is never dark: a tall slit in its outside wall;
 *   • nothing in a wall shared with a neighbour, nothing across a door.
 *
 * A window: { o, at, a, b, sill, head } in plan feet, sill and head from the floor.
 */
const WET = new Set(["bathroom", "toilet"]);
const OPEN = new Set(["balcony", "sitout"]);
const NONE = new Set(["passage", "parking"]);
const SOFT = new Set(["living", "dining", "bedroom", "master_bedroom", "study"]);
const near = (a, b) => Math.abs(a - b) < 0.06;
const r2 = (v) => Math.round(v * 100) / 100;

/** The free stretches of a wall [lo, hi], clear of `gap` round every door on it. */
function clear(doors, o, at, lo, hi, gap) {
    let runs = [[lo, hi]];
    for (const d of doors) {
        if (d.o !== o || Math.abs(d.at - at) > 0.2) continue;
        const a = Math.min(d.a, d.b) - gap, b = Math.max(d.a, d.b) + gap;
        runs = runs.flatMap(([p, q]) => (b <= p || a >= q ? [[p, q]] : [[p, Math.min(q, a)], [Math.max(p, b), q]].filter(([s, e]) => e - s > 0.1)));
    }
    return runs.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0]));
}

function windowsFor(g, party = g.party || []) {
    const { width: W, depth: D, rooms, doors = [] } = g, out = [];
    const add = (o, at, a, b, sill, head, more) => out.push({ o, at: r2(at), a: r2(a), b: r2(b), sill, head, ...more });
    for (const r of rooms) {
        if (NONE.has(r.type)) continue;
        const sides = [
            { k: "front", o: "h", at: r.y, on: near(r.y, 0), lo: r.x, hi: r.x + r.w },
            { k: "back", o: "h", at: r.y + r.d, on: near(r.y + r.d, D), lo: r.x, hi: r.x + r.w },
            { k: "left", o: "v", at: r.x, on: near(r.x, 0) && !party.includes("left"), lo: r.y, hi: r.y + r.d },
            { k: "right", o: "v", at: r.x + r.w, on: near(r.x + r.w, W) && !party.includes("right"), lo: r.y, hi: r.y + r.d },
        ].filter((s) => s.on);
        const middle = (s, len, sill, head, gap = 0.9, more = null) => {
            const run = clear(doors, s.o, s.at, s.lo + 0.9, s.hi - 0.9, gap)[0];
            if (!run || run[1] - run[0] < 1.6) return false;
            const w = Math.min(len, run[1] - run[0]);
            // in the middle of the room when the wall allows it, else in the middle of the clear stretch
            const mid = (s.lo + s.hi) / 2, c = Math.min(run[1] - w / 2, Math.max(run[0] + w / 2, mid));
            add(s.o, s.at, c - w / 2, c + w / 2, sill, head, more);
            return true;
        };
        if (OPEN.has(r.type)) continue;                       // it has no wall to put one in
        if (r.type === "stairs") {
            // the end wall lights the landing; a long wall will do
            const long = r.w >= r.d ? "h" : "v";
            const s = sides.find((q) => q.o !== long) || sides[0];
            if (s) middle(s, 2.4, 3.5, 9, 0.9, { stair: true });
            continue;
        }
        if (WET.has(r.type)) {
            const s = sides.find((q) => q.k !== "front") || sides[0];
            if (s) middle(s, 2, 5, 7);
            continue;
        }
        for (const s of sides) {
            const L = s.hi - s.lo;
            if (s.k === "front") {
                if (r.type === "living") middle(s, Math.min(11, L * 0.62), 0.8, 8, 1.1);
                else if (/bedroom|study|dining/.test(r.type)) middle(s, Math.min(8, L * 0.6), 1.8, 8);
                else if (r.type === "kitchen") middle(s, Math.min(5, L * 0.5), 3.5, 7.5);
                else middle(s, Math.min(2.4, L * 0.4), 3, 7.5);
            } else if (SOFT.has(r.type)) middle(s, Math.min(r.type === "living" || r.type === "dining" ? 6 : 5, L * 0.45), 2.5, 7.5);
            else middle(s, Math.min(4, L * 0.4), r.type === "kitchen" ? 3.5 : 3, 7);
        }
        // glass beside the door out to a balcony or terrace
        if (SOFT.has(r.type)) for (const q of rooms) {
            if (!OPEN.has(q.type)) continue;
            const h = near(r.y, q.y + q.d) ? r.y : near(r.y + r.d, q.y) ? q.y : null, v = near(r.x, q.x + q.w) ? r.x : near(r.x + r.w, q.x) ? q.x : null;
            const o = h != null ? "h" : v != null ? "v" : null;
            if (!o) continue;
            const lo = o === "h" ? Math.max(r.x, q.x) : Math.max(r.y, q.y), hi = o === "h" ? Math.min(r.x + r.w, q.x + q.w) : Math.min(r.y + r.d, q.y + q.d);
            if (hi - lo < 4) continue;
            const run = clear(doors, o, h ?? v, lo + 0.7, hi - 0.7, 0.55)[0];
            if (!run || run[1] - run[0] < 2) continue;
            const w = Math.min(7, run[1] - run[0]), c = (run[0] + run[1]) / 2;
            add(o, h ?? v, c - w / 2, c + w / 2, 0.5, 7, { inner: true });
        }
    }
    return out;
}

/** A floor's geometry with its windows by the rule above. */
const withWindows = (g) => (g && Array.isArray(g.rooms) ? { ...g, windows: windowsFor(g) } : g);

module.exports = { windowsFor, withWindows };
