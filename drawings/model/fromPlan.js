/**
 * A drawn house plan (Utils/planBuilding: rooms, doors, windows and the stair of each floor,
 * in feet) → the building model the engine draws from.
 *
 * Nothing is re-planned. What is added is what a drawing for site needs: real wall
 * thicknesses, standard window sizes, the column grid, levels. A door or window that a column
 * would block is slid along its own wall, and every such move is listed.
 */
const U = require("./units");
const { feet, inch } = U;
const { box, hits } = require("./geom");
const { placeGrid, reaches } = require("./grid");
const { Refused } = require("./errors");

const T9 = inch(9), T4 = inch(4.5);
const RAILED = new Set(["balcony", "sitout"]), OPEN = new Set(["balcony", "sitout", "parking"]);
const WET = new Set(["bathroom", "toilet"]);
const STD_W = [2, 2.5, 3, 4, 5, 6, 8].map(feet);
const near = (a, b) => Math.abs(a - b) <= inch(1);
const snap = (v, s = inch(0.5)) => Math.round(v / s) * s;

/** The walls of one floor, piece by piece: what is on each side decides what stands there. */
function wallsOf(rooms, W, D, ground) {
    const at = { h: new Set([0, D]), v: new Set([0, W]) };
    for (const r of rooms) { at.h.add(r.y0).add(r.y1); at.v.add(r.x0).add(r.x1); }
    const room = (x, y) => rooms.find((r) => x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1) || null;
    const segs = [];
    for (const o of ["h", "v"]) for (const a of [...at[o]].sort((p, q) => p - q)) {
        const cross = [...at[o === "h" ? "v" : "h"]].sort((p, q) => p - q);
        let cur = null;
        for (let i = 1; i < cross.length; i++) {
            const m = (cross[i - 1] + cross[i]) / 2, e = inch(3);
            const [A, B] = o === "h" ? [room(m, a - e), room(m, a + e)] : [room(a - e, m), room(a + e, m)];
            const outer = a === 0 || a === (o === "h" ? D : W);
            let k = null;
            if (A !== B) {
                const open = [A, B].map((r) => !r || OPEN.has(r.type));
                const lobby = [A, B].find((r) => r && /stair lobby/i.test(r.name)), stairs = [A, B].find((r) => r && r.type === "stairs");
                // a common stair's lobby is open to its stair, and to the air behind a railing
                if (lobby && stairs) k = null;
                else if (lobby && [A, B].some((r) => r && r.type === "parking" && /stilt/i.test(r.name))) k = null;   // off the parking you walk straight in
                else if (lobby && ground && o === "h" && a === 0) k = null; // the way in from the road
                else if (lobby && outer) k = { kind: "rail", t: T4 };
                else if (open[0] && open[1]) k = [A, B].some((r) => r && RAILED.has(r.type)) && !(A && B && A.type === "parking" && B.type === "parking") ? { kind: "rail", t: T4 } : null;
                else if (outer || open[0] || open[1]) k = { kind: "ext", t: T9 };
                else if (A.type === "stairs" || B.type === "stairs") k = { kind: "stair", t: T9 };
                else k = { kind: "int", t: T4 };
            }
            if (cur && k && cur.kind === k.kind && cur.b === cross[i - 1]) cur.b = cross[i];
            else { if (cur) segs.push(cur); cur = k ? { o, at: a, a: cross[i - 1], b: cross[i], outer, ...k } : null; }
            if (!k && cur) { segs.push(cur); cur = null; }
        }
        if (cur) segs.push(cur);
    }
    return segs;
}
/** Where columns run straight up through these floors, or null if they can't. Rooms in feet ({ x, y, w, d }), ground first. → [{ x, y, b, d }] */
function standsUp(floors, width, depth) {
    const W = feet(width), D = feet(depth);
    const fs = floors.map((list, nth) => { const rooms = list.map((r) => ({ name: r.name, type: r.type, ...box(feet(r.x), feet(r.y), feet(r.x + r.w), feet(r.y + r.d)) })); return { rooms, segs: wallsOf(rooms, W, D, nth === 0), ops: [] }; });
    try { return placeGrid({ W, D, floors: fs, stair: fs[0].rooms.find((r) => r.type === "stairs"), lift: null, b: inch(12), d: inch(18) }).slice(0, 1).flatMap((g) => g.x.flatMap((x) => g.y.filter((y) => !g.omit.includes(x.id + y.id)).map((y) => ({ x: U.toFeet(x.at), y: U.toFeet(y.at), b: 1, d: 1.5 })))); } catch (e) { if (e.code) return null; throw e; }
}
/** A wall piece as a rectangle: outside walls stand inside the building line, others on their line. */
function rectOf(s, W, D, segs) {
    const size = s.o === "h" ? D : W;
    const lo = s.outer ? (s.at === 0 ? 0 : size - s.t) : s.at - s.t / 2, hi = lo + s.t;
    // reach to the far face of the wall it meets, so corners close
    const reach = (p) => Math.max(0, ...segs.filter((q) => q.o !== s.o && Math.abs(q.at - p) < 1 && s.at >= q.a - 1 && s.at <= q.b + 1).map((q) => (q.outer ? 0 : q.t / 2)));
    const a = s.a - reach(s.a), b = s.b + reach(s.b);
    return s.o === "h" ? box(a, lo, b, hi) : box(lo, a, hi, b);
}

/** The whole model for one column size. plan = { floors: [{ label, geometry }], opts } as saved. */
function modelOf(plan, o) {
    if (o.grid) return build(plan, o);
    let first = null, some = null, grids = null;
    const blocked = [];
    const attempt = (pick) => {
        try {
            const m = build(plan, o, pick);
            // a grid that costs a room its window is the last resort
            if (!m.notes.some((t) => /was left out/.test(t))) return m;
            some = some || m;
        } catch (e) { if (!e.retry) throw e; first = first || e; if (e.grid) blocked.push(e); }
        return null;
    };
    for (let i = 0; i < (grids ? Math.min(grids.length, 60) : 1); i++) {
        const m = attempt((find) => (grids = grids || find())[i]);
        if (m) return m;
    }
    // or leave out the column in the way, when it is inside the house and the beams still reach
    for (const { grid, cols } of blocked.slice()) {   // (a try here may add to the list)
        const omit = [...new Set([...grid.omit, ...cols])];
        const g = { ...grid, omit };
        const ok = !cols.some((c) => [grid.x[0].id, grid.x[grid.x.length - 1].id].includes(c[0]) || [grid.y[0].id, grid.y[grid.y.length - 1].id].includes(c.slice(1))) && reaches(g);
        const m = ok && attempt(() => g);
        if (m) return m;
    }
    if (some) return some;
    throw first;
}
function build(plan, o, pick) {
    const g0 = plan.floors[0].geometry, W = feet(g0.width), D = feet(g0.depth);
    const notes = [];
    const colB = o.column.b, colD = o.column.d;
    const floors = plan.floors.map(({ label, geometry: g }, nth) => {
        const rooms = g.rooms.map((r) => ({ name: r.name, type: r.type, ...box(feet(r.x), feet(r.y), feet(r.x + r.w), feet(r.y + r.d)) }));
        const segs = wallsOf(rooms, W, D, nth === 0);
        const ops = [];
        const take = (p, kind, extra) => {
            const at = snap(feet(p.at)), s = segs.find((q) => q.o === p.o && near(q.at, at) && feet(p.a) >= q.a - inch(2) && feet(p.b) <= q.b + inch(2));
            const car = kind === "gap" && at === 0;
            if (!s || s.kind === "rail") { if (car) ops.push({ o: p.o, at: 0, a: feet(p.a), b: feet(p.b), car: true, ghost: true }); return; }
            ops.push({ o: p.o, at: s.at, a: snap(feet(Math.min(p.a, p.b))), b: snap(feet(Math.max(p.a, p.b))), kind, seg: s, ...extra });
        };
        for (const d of g.doors || []) take(d, d.main ? "main" : d.open ? "gap" : "door", { into: d.into || 1 });
        for (const w of g.windows || []) {
            const sides = rooms.filter((r) => (w.o === "h" ? near(r.y0, feet(w.at)) || near(r.y1, feet(w.at)) : near(r.x0, feet(w.at)) || near(r.x1, feet(w.at))) && (w.o === "h" ? feet(w.a) >= r.x0 && feet(w.b) <= r.x1 : feet(w.a) >= r.y0 && feet(w.b) <= r.y1));
            const wide = feet(w.b - w.a), std = [...STD_W].reverse().find((v) => v <= wide + inch(2)) || STD_W[0], c = snap(feet((w.a + w.b) / 2));
            const wet = sides.some((r) => WET.has(r.type)), sill = wet ? feet(5) : snap(feet(w.sill), inch(6)), head = wet ? feet(7) : Math.min(feet(7), snap(feet(w.head), inch(6)));
            take({ o: w.o, at: w.at, a: (c - std / 2) / feet(1), b: (c + std / 2) / feet(1) }, w.stair ? "stair" : wet ? "vent" : "window", { sill: w.stair ? feet(3) : sill, h: w.stair ? feet(4) : Math.max(feet(2), head - sill) });
        }
        return { label, rooms, segs, ops };
    });

    // the stair bay, clear inside its walls
    const st = g0.stair && g0.stair.walk ? g0.stair : null;
    let stair = null;
    if (st) {
        const f = st.walk.frame, w = snap(feet(st.walk.w)), A = snap(feet(f.A)), Lr = snap(feet(f.L)), x0 = snap(feet(f.x0), inch(1.5)), y0 = snap(feet(f.z0), inch(1.5));
        const tread = inch(10), n1 = st.walk.n1, n2 = st.walk.n2;
        stair = { ...box(x0, y0, x0 + (f.alongZ ? A : Lr), y0 + (f.alongZ ? Lr : A)), along: f.alongZ ? "y" : "x", flipU: !!f.flipU, flipV: !!f.flipV, flight: w, well: A - 2 * w, tread, risers: [n1, n2], toTerrace: !!(plan.floors[plan.floors.length - 1].geometry.stair || {}).toTerrace };
        stair.landing = Math.max(w, Math.min(Lr - Math.max(n1, n2) * tread + tread, feet(4)));
        const room = floors[0].rooms.find((r) => r.type === "stairs");
        if (room) stair.bay = box(room.x0, room.y0, room.x1, room.y1);
    }
    const grid = o.grid || pick(() => placeGrid({ W, D, floors, stair: stair && (stair.bay || stair), lift: null, b: colB, d: colD }));

    // the columns, and every opening clear of them
    const cols = grid.x.flatMap((x) => grid.y.filter((y) => !grid.omit.includes(x.id + y.id)).map((y) => ({ id: x.id + y.id, ...box(x.at - colB / 2, y.at - colD / 2, x.at + colB / 2, y.at + colD / 2) })));
    for (const f of floors) {
        for (const s of f.segs) s.r = rectOf(s, W, D, f.segs);
        const placed = [];
        const order = { main: 0, door: 1, gap: 2, stair: 3, vent: 3, window: 4 };
        for (const op of f.ops.filter((q) => !q.ghost).sort((p, q) => order[p.kind] - order[q.kind])) {
            const s = op.seg, h = op.o === "h", want = op.b - op.a;
            // it stays on the wall of the same rooms
            const eps = inch(3), mid0 = (op.a + op.b) / 2;
            const of = (dx) => f.rooms.find((r) => { const [px, py] = h ? [mid0, op.at + dx] : [op.at + dx, mid0]; return px > r.x0 && px < r.x1 && py > r.y0 && py < r.y1; });
            const near2 = [of(-eps), of(eps)].filter(Boolean);
            let lo = Math.max(s.a, ...near2.map((r) => (h ? r.x0 : r.y0))), hi = Math.min(s.b, ...near2.map((r) => (h ? r.x1 : r.y1)));
            const thick = (p) => Math.max(0, ...f.segs.filter((q) => q.o !== s.o && Math.abs(q.at - p) < 1 && s.at >= q.a - 1 && s.at <= q.b + 1).map((q) => (q.outer ? q.t : q.t / 2)));
            lo += thick(lo); hi -= thick(hi);
            const strip = h ? { x0: lo, x1: hi, y0: s.r.y0, y1: s.r.y1 } : { x0: s.r.x0, x1: s.r.x1, y0: lo, y1: hi };
            let runs = [[lo, hi]];
            const block = (a, b2) => { runs = runs.flatMap(([p, q]) => (b2 <= p || a >= q ? [[p, q]] : [[p, Math.min(q, a)], [Math.max(p, b2), q]].filter(([u, v]) => v - u > inch(12)))); };
            for (const c of cols) if (hits(c, strip)) block((h ? c.x0 : c.y0) - inch(1), (h ? c.x1 : c.y1) + inch(1));
            for (const q of placed) if (q.o === op.o && Math.abs(q.at - op.at) < 1) block(q.a - inch(6), q.b + inch(6));
            const least = { main: Math.min(want, feet(2.5)), door: Math.min(want, near2.some((r) => ["sitout", "store", "utility", "dress"].includes(r.type)) ? feet(2.25) : feet(2.5)), gap: feet(2.5), stair: feet(2), vent: feet(1.5), window: feet(2) }[op.kind];
            let bestRun = null;
            for (const w of [want, ...STD_W.slice().reverse().filter((v) => v < want && v >= least), least]) {
                for (const [p, q] of runs) {
                    if (q - p < w) continue;
                    const a = Math.min(q - w, Math.max(p, snap((op.a + op.b - w) / 2))), off = Math.abs(a + w / 2 - (op.a + op.b) / 2);
                    if (!bestRun || off < bestRun.off) bestRun = { a: Math.ceil(a), b: Math.ceil(a) + w, off, w };
                }
                if (bestRun) break;
            }
            const where = near2.map((r) => r.name).join(" / ") || "outside wall";
            if (!bestRun) {
                if (op.kind !== "window" && op.kind !== "vent" && op.kind !== "stair") throw new Refused("DOOR", `${f.label}: the ${op.kind === "gap" ? "opening" : "door"} at ${where} has only ${U.ft(Math.max(0, ...runs.map(([p, q]) => Math.floor(q - p))))} of clear wall once the walls${cols.some((c) => hits(c, strip)) ? " and a column" : ""} are drawn at their real thickness. Make that space a little deeper and draw the plan again.`, { retry: true, grid, cols: cols.filter((c) => hits(c, strip)).map((c) => c.id) });
                notes.push(`${f.label}: the window at ${where} was left out: a column stands there and the wall has no other space.`);
                op.gone = true; continue;
            }
            if (Math.abs(bestRun.off) >= inch(1) || bestRun.w !== want) notes.push(`${f.label}: the ${{ main: "main door", door: "door", gap: "opening" }[op.kind] || "window"} at ${where} ${bestRun.w !== want ? `is ${U.ft(bestRun.w)} wide` : `moved ${U.ft(snap(bestRun.off))}`} to clear a column.`);
            op.a = bestRun.a; op.b = bestRun.b; placed.push(op);
        }
        f.ops = placed;
    }

    // marks: one mark for each size, biggest first
    const openings = {}, key = {};
    const ALL = floors.flatMap((f) => f.ops);
    const mark = (pre, ops, name) => {
        const sizes = [...new Set(ops.map((p) => [p.b - p.a, p.h || feet(7), p.sill || 0].join()))].map((s) => s.split(",").map(Number)).sort((a, b) => b[0] - a[0] || b[1] - a[1] || a[2] - b[2]);
        sizes.forEach(([w, h, sill], i) => { const id = pre + (i + 1); openings[id] = { name: name(w), w, h, sill }; for (const p of ops) if (p.b - p.a === w && (p.h || feet(7)) === h && (p.sill || 0) === sill) p.mark = id; });
    };
    mark("MD", ALL.filter((p) => p.kind === "main"), () => "Main door, teak frame and shutter");
    mark("D", ALL.filter((p) => p.kind === "door"), (w) => (w >= feet(3) ? "Flush door, painted" : "Flush door, water-resistant"));
    mark("O", ALL.filter((p) => p.kind === "gap"), () => "Cased opening, no shutter");
    mark("W", ALL.filter((p) => p.kind === "window" || p.kind === "stair"), (w) => `${w >= feet(5) ? "3" : "2"}-track sliding window with mesh`);
    mark("V", ALL.filter((p) => p.kind === "vent"), () => "Ventilator, louvred");

    const ground = floors[0].rooms, beds = plan.floors.flatMap((f) => f.geometry.rooms).filter((r) => /bedroom/.test(r.type)).length;
    const sb = plan.opts.setbacks || {}, side = sb.side || 0;
    const setbacks = { front: snap(feet(sb.front || 0)), rear: 0, left: snap(feet(sb.left ?? side)), right: 0 };
    const PW = feet(plan.opts.plot.width), PD = feet(plan.opts.plot.depth);
    setbacks.right = PW - W - setbacks.left; setbacks.rear = PD - D - setbacks.front;
    if (setbacks.right < 0 || setbacks.rear < 0) throw new Refused("PLOT", "The building is bigger than the plot after the open space around it. Check the plot size and the setbacks, and draw the plan again.");
    return {
        schema: 1,
        project: { siteId: o.siteId || "", name: o.name || "Residence", client: o.client || "", address: o.address || "", drawingNo: o.drawingNo || "", date: o.date, revisions: o.revisions || [{ rev: "R0", date: o.date, note: "First issue for review" }] },
        plot: { width: PW, depth: PD, facing: o.facing || g0.facing || "North", roadWidth: null, setbacks },
        building: { width: W, depth: D },
        // on stilts the ground floor is a kerb above the drive: cars roll in, people walk in
        levels: { plinth: ground.some((r) => r.type === "parking" && /stilt/i.test(r.name)) ? feet(0.5) : feet(2), storey: feet(10), headroom: feet(8), parapet: feet(3.5), slab: 0 },
        grid, columns: { b: colB, d: colD, byLine: {} },
        openings,
        floors: floors.map((f) => ({
            label: f.label, rooms: f.rooms,
            walls: f.segs.map((s) => ({ ...s.r, kind: s.kind })),
            doors: f.ops.filter((p) => ["main", "door", "gap"].includes(p.kind)).map((p) => {
                const r = p.o === "h" ? box(p.a, p.seg.r.y0, p.b, p.seg.r.y1) : box(p.seg.r.x0, p.a, p.seg.r.x1, p.b);
                // hinged at the end nearer a corner, so it opens against a wall
                const hinge = p.a - p.seg.a <= p.seg.b - p.b ? 0 : 1;
                return { mark: p.mark, ...r, along: p.o === "h" ? "x" : "y", swing: p.kind === "gap" ? "open" : p.into < 0 ? "-" : "+", hinge };
            }),
            windows: f.ops.filter((p) => ["window", "stair", "vent"].includes(p.kind)).map((p) => ({ mark: p.mark, ...(p.o === "h" ? box(p.a, p.seg.r.y0, p.b, p.seg.r.y1) : box(p.seg.r.x0, p.a, p.seg.r.x1, p.b)), along: p.o === "h" ? "x" : "y" })),
        })),
        stair: stair && (plan.floors.length > 1 || stair.toTerrace) ? stair : null, lift: null,
        tanks: null,
        basis: { fck: 25, fy: 500, sbc: 150, soil: "assumed", founding: feet(6), exposure: "moderate", zone: "III", wind: 47, floorsDesigned: plan.floors.length, tankLitres: 2000, openGround: ground.some((r) => r.type === "parking"), people: Math.max(4, beds * 2), ...(o.basis || {}) },
        firm: o.firm || { name: "", address: "", phone: "" },
        units: o.units || "imperial",
        notes,
    };
}

module.exports = { standsUp, modelOf, wallsOf };
