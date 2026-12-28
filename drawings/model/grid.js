/**
 * Where the columns stand.
 *
 * A column has to run straight from its footing to the roof, so it may only stand where there
 * is a wall (or the edge of the building) on EVERY floor — never in a room, a car bay or a
 * stair. On a floor of stilt parking it may also stand in the open, between the vehicles. Every set of wall lines that keeps the spans within reach is tried and scored:
 * spans near 10'–15', few columns, few beams showing across a ceiling, few doors to shift.
 * Where two lines cross inside a room the column is left out and the beams carry across.
 */
const U = require("./units");
const { Refused } = require("./errors");
const { vehicles, isStiltBay, isTwoWheeler } = require("../../Utils/parkingBays");

const MAX_SPAN = U.fromMm(6000), TOL = U.inch(4);
const ftOf = U.toFeet;

/** Every ordered choice of lines from `cand` between the two ends with spans that can work. */
function choices(ends, cand, stairSpans) {
    const out = [], least = U.feet(5.5);
    const bad = (v) => stairSpans.some(([a, b]) => v > a + U.inch(6) && v < b - U.inch(6));
    const c = cand.filter((v) => v - ends[0] >= least && ends[1] - v >= least && !bad(v));
    const walk = (list, i) => {
        const last = list[list.length - 1];
        if (ends[1] - last <= MAX_SPAN) out.push([...list, ends[1]]);
        for (let k = i; k < c.length; k++) {
            if (c[k] - last < least) continue;
            if (c[k] - last > MAX_SPAN) break;
            walk([...list, c[k]], k + 1);
        }
    };
    walk([ends[0]], 0);
    const cost = (l) => l.slice(1).reduce((a, v, i) => { const s = ftOf(v - l[i]); return a + Math.max(0, s - 15) ** 2 + 1.5 * Math.max(0, 9 - s) ** 2; }, 0) + 3 * l.length;
    return out.map((l) => ({ l, cost: cost(l) })).sort((a, b) => a.cost - b.cost).slice(0, 160);
}

/**
 * floors: [{ segs: [{ o, at, a, b, t, kind }], rooms, ops: [{ o, at, a, b }] }]
 * → the best grids first: [{ x: [{ id, at }], y: [...], omit: ["B2"] }]
 */
function placeGrid({ W, D, floors, stair, lift, b, d }) {
    const lines = (o) => {
        const all = floors.flatMap((f) => f.segs.filter((s) => s.o === o && s.kind !== "rail" && s.at > 0 && s.at < (o === "v" ? W : D)).map((s) => s.at));
        return [...new Set(all)].sort((p, q) => p - q);
    };
    const wells = [stair, lift].filter(Boolean);
    const xs = choices([0, W], lines("v"), wells.map((r) => [r.x0, r.x1])), ys = choices([0, D], lines("h"), wells.map((r) => [r.y0, r.y1]));
    if (!xs.length || !ys.length) {
        throw new Refused("SPAN", `Columns can't be placed: ${!xs.length ? "from side to side" : "from front to back"} there is no wall line that keeps every beam within 6 m (19'-8"). Add a wall or make the biggest room smaller, and draw the plan again.`);
    }
    const onWall = (f, x, y) => f.segs.some((s) => s.kind !== "rail" && (s.o === "h" ? Math.abs(s.at - y) <= TOL && x >= s.a - TOL && x <= s.b + TOL : Math.abs(s.at - x) <= TOL && y >= s.a - TOL && y <= s.b + TOL));
    // under a building on stilts the columns stand among the cars, best where no car is meant to be
    const open = floors.map((f) => f.rooms.filter((r) => isStiltBay(r) || isTwoWheeler(r)));
    const amongCars = (i, x, y) => open[i].some((r) => x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1);
    const memo = new Map();
    /** 0 = a wall on every floor; 100 = it would stand in a room. */
    const badness = (x, y) => {
        const k = `${x},${y}`;
        if (memo.has(k)) return memo.get(k);
        let v = 0;
        if (x > 0 && x < W && y > 0 && y < D) {
            v = floors.every((f, i) => onWall(f, x, y) || amongCars(i, x, y)) ? 0 : 100;
        }
        else {
            // on the outside wall: a door or window there has to shift; a car can't
            for (const f of floors) for (const op of f.ops) {
                const [at, along] = op.o === "h" ? [y, x] : [x, y];
                if (op.at === at && along > op.a - b / 2 && along < op.b + b / 2) v += op.car ? 40 : 2;
            }
        }
        memo.set(k, v);
        return v;
    };
    /** How much of a beam line shows across a room's ceiling, averaged over the floors, feet. */
    const shows = new Map();
    const showing = (o, at) => {
        const k = o + at;
        if (shows.has(k)) return shows.get(k);
        let v = 0;
        if (at > 0 && at < (o === "v" ? W : D)) for (const f of floors) for (const r of f.rooms) {
            const [p0, p1, q0, q1] = o === "v" ? [r.x0, r.x1, r.y0, r.y1] : [r.y0, r.y1, r.x0, r.x1];
            if (at > p0 + TOL && at < p1 - TOL && !["parking", "passage", "store", "utility", "dress"].includes(r.type)) v += ftOf(q1 - q0);
        }
        v /= floors.length;
        shows.set(k, v);
        return v;
    };
    // the best few, so the next one can be tried when a door has no room beside a column
    const KEEP = 60, found = [];
    const worst = () => (found.length < KEEP ? Infinity : found[found.length - 1].cost);
    for (const X of xs) for (const Y of ys) {
        let cost = X.cost + Y.cost;
        if (cost >= worst()) continue;
        cost += 0.45 * (X.l.reduce((a, v) => a + showing("v", v), 0) + Y.l.reduce((a, v) => a + showing("h", v), 0));
        const omit = new Set();
        for (const x of X.l) for (const y of Y.l) {
            const v = badness(x, y);
            if (v >= 50) { omit.add(`${x},${y}`); cost += 9; } else cost += v + 1;
        }
        if (cost >= worst()) continue;
        // with columns left out, each beam line still has to reach from column to column
        const far = (vals, has) => { let last = null; for (const v of vals) if (has(v)) { if (last != null && v - last > MAX_SPAN) return true; last = v; } return false; };
        if (X.l.some((x) => far(Y.l, (y) => !omit.has(`${x},${y}`))) || Y.l.some((y) => far(X.l, (x) => !omit.has(`${x},${y}`)))) continue;
        found.push({ cost, X: X.l, Y: Y.l, omit });
        found.sort((p, q) => p.cost - q.cost);
        if (found.length > KEEP) found.pop();
    }
    if (!found.length) throw new Refused("COLUMNS", "Columns can't be placed without one standing in a room or a beam reaching further than 6 m (19'-8\"). Walls that stand one above another on every floor fix this: draw the plan again with fewer or smaller rooms.");
    // the outer lines run through the columns' middles, so the columns sit flush with the outside walls
    // the columns decide how many cars still fit below: a grid that keeps a car more is worth a longer beam
    if (open[0].length) {
        const at = (v, size, half) => Math.min(size - half, Math.max(half, v));
        for (const f of found) {
            const cols = f.X.flatMap((x) => f.Y.filter((y) => !f.omit.has(`${x},${y}`)).map((y) => ({ x: ftOf(at(x, W, b / 2)), y: ftOf(at(y, D, d / 2)), b: ftOf(b), d: ftOf(d) })));
            f.cars = open[0].reduce((n, r) => n + vehicles({ name: r.name, type: r.type, x: ftOf(r.x0), y: ftOf(r.y0), w: ftOf(r.x1 - r.x0), d: ftOf(r.y1 - r.y0) }, cols).filter((v) => v.k === "car").length, 0);
        }
        found.sort((p, q) => p.cost - 40 * p.cars - (q.cost - 40 * q.cars));
    }
    const place = (l, half, size) => l.map((v, i) => (i === 0 ? half : i === l.length - 1 ? size - half : v));
    return found.map((best) => {
    const x = place(best.X, b / 2, W).map((at, i) => ({ id: String.fromCharCode(65 + i + (i >= 8 ? 1 : 0)), at })), y = place(best.Y, d / 2, D).map((at, i) => ({ id: String(i + 1), at }));
    const omit = [];
    best.X.forEach((px, i) => best.Y.forEach((py, j) => { if (best.omit.has(`${px},${py}`)) omit.push(x[i].id + y[j].id); }));
    return { x, y, omit };
    });
}

/** Does every beam line still reach from column to column with these left out? */
function reaches({ x, y, omit }) {
    const ok = (A, B, nm) => A.every((l) => { let last = null; return B.every((q) => { if (omit.includes(nm(l, q))) return true; const fits = last == null || q.at - last <= MAX_SPAN; last = q.at; return fits; }); });
    return ok(x, y, (l, q) => l.id + q.id) && ok(y, x, (l, q) => q.id + l.id);
}

module.exports = { placeGrid, reaches, MAX_SPAN };
