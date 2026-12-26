/**
 * The front of a modern Indian house, composed from the rooms behind it.
 *
 * A front is not a box with things stuck on. Each part here answers something in
 * the plan, and is a thing a mason or a fabricator makes on site:
 *
 *   the bay      the best bedroom on a floor pushes out in a deep RCC frame that
 *                shades its wide window; the wall inside the frame is lined;
 *   the wall     one stone (or brick, or panelled) wall by the front door climbs
 *                past the roof: it says where the house begins;
 *   the canopy   one thin slab runs from the car porch across to the door, so you
 *                step out of the car and walk in dry;
 *   the screen   bath and dressing windows on the front go behind upright louvres;
 *   the slab     a balcony's floor reads as a clean edge, its railing light;
 *   the pergola  over the terrace outside the lounge, or by the stair headroom.
 *
 * Nothing crosses a window or a door, and nothing stands out further than the front
 * yard allows. Everything is boxes in the scene's own materials (Utils/dollhouse).
 */
const T = 0.75, FLOOR_H = 10, SLAB = 0.5, PARAPET = 3.5;
const WET = new Set(["bathroom", "toilet", "dress", "store", "utility"]);
const OPEN = new Set(["balcony", "sitout"]);
const near = (a, b) => Math.abs(a - b) < 0.08;
const hit = (a0, a1, b0, b1, m = 0) => a0 < b1 + m && a1 > b0 - m;

/** The rooms along the road on one floor, with the glass each has on the front. */
function frontRooms(F) {
    const glass = F.walls.front.filter((b) => b[6] === "glass").map((b) => ({ a0: b[0], a1: b[3], sill: b[1], head: b[4] }));
    return F.rooms.filter((r) => near(r.z, 0)).sort((p, q) => p.x - q.x).map((r) => ({ ...r, a0: r.x, a1: r.x + r.w, glass: glass.filter((g) => (g.a0 + g.a1) / 2 > r.x && (g.a0 + g.a1) / 2 < r.x + r.w) }));
}

/** Everything on a floor's front a solid part must keep clear of: glass, the door, balconies, the porch. */
function openRanges(F) {
    const out = F.walls.front.filter((b) => b[6] === "glass" || b[6] === "teak").map((b) => [b[0] - 0.3, b[3] + 0.3]);
    for (const r of F.rooms) if (near(r.z, 0) && (OPEN.has(r.type) || r.type === "parking")) out.push([r.x - 0.1, r.x + r.w + 0.1]);
    return out;
}
const free = (ranges, a0, a1) => {
    let runs = [[a0, a1]];
    for (const [p, q] of ranges) runs = runs.flatMap(([a, b]) => (q <= a || p >= b ? [[a, b]] : [[a, p], [q, b]].filter(([x, y]) => y - x > 0.05)));
    return runs;
};

/**
 * @param scene  a dollhouse scene
 * @param c      { bay:{m,line,all}, wall, canopy, screen, slab, pergola, soffit }  materials by part, any may be absent
 * @param opts   { setbacks }
 * @param frame  Utils/elevation facadeFrame("front")
 */
function compose(scene, c, opts, f) {
    const W = scene.footprint.width, floors = scene.floors, top = scene.roof.base, yard = opts.setbacks?.front ?? 6;
    const G = floors[0], add = (F, ...b) => F.walls.front.push(f.box(...b));
    const lo = -T / 2, hi = W + T / 2;
    const reach = (d) => Math.max(0.6, Math.min(d, yard - 1.2));
    // a top floor set back behind its terrace leaves the front to the floors below
    const setBack = (F) => F.index > 0 && F.rooms.some((r) => near(r.z, 0) && r.type === "balcony" && r.w > W * 0.8);
    const face = floors.filter((F) => !setBack(F)), crown = face[face.length - 1], roofed = crown === floors[floors.length - 1], faceTop = crown.base + FLOOR_H;
    const taken = floors.map(() => []);                          // ranges a bay already fills, floor by floor
    const edgeOf = (r) => [near(r.a0, 0) ? lo : r.a0, near(r.a1, W) ? hi : r.a1];

    /* ── the bays ── */
    let before = null;
    if (c.bay) floors.forEach((F, i) => {
        if (i === 0 && floors.length > 1) return;
        const rooms = frontRooms(F).filter((r) => !OPEN.has(r.type) && !WET.has(r.type) && r.type !== "stairs" && r.type !== "parking" && r.glass.length && r.w >= 7.5);
        if (!rooms.length) return;
        // the widest room; on a third storey, the one that isn't straight above the last bay if there is a choice
        const score = (r) => r.w + (before && hit(r.a0, r.a1, before[0], before[1], -1) ? -4 : 0) + (r.type === "master_bedroom" ? 2 : 0);
        const pick = c.bay.all ? rooms : [rooms.slice().sort((p, q) => score(q) - score(p))[0]];
        for (const r of pick) {
            const [a0, a1] = edgeOf(r), t = 0.5, out = reach(2.4), y0 = F.base - SLAB - 0.15, y1 = F.base + FLOOR_H + (F === crown ? 0.55 : -0.2);
            add(F, a0, a1, y1 - t, y1, 0, out, c.bay.m); add(F, a0, a1, y0, y0 + t, 0, out, c.bay.m);
            add(F, a0, a0 + t, y0 + t, y1 - t, 0, out, c.bay.m); add(F, a1 - t, a1, y0 + t, y1 - t, 0, out, c.bay.m);
            if (c.bay.line) {
                // the back of the frame, lined round the glass (and the front door, on a single-storey house)
                const b0 = a0 + t, b1 = a1 - t, z = [0.02, 0.13], q = 0.27, m = c.bay.line; let at = b0;
                for (const g of F.walls.front.filter((b) => (b[6] === "glass" || b[6] === "teak") && b[0] > b0 && b[3] < b1).sort((p, s) => p[0] - s[0])) {
                    if (g[0] - q > at) add(F, at, g[0] - q, y0 + t, y1 - t, ...z, m);
                    if (g[1] - q * 0.6 > y0 + t + 0.3) add(F, g[0] - q, g[3] + q, y0 + t, g[1] - q * 0.6, ...z, m);
                    add(F, g[0] - q, g[3] + q, g[4] + q, y1 - t, ...z, m); at = g[3] + q;
                }
                if (b1 > at) add(F, at, b1, y0 + t, y1 - t, ...z, m);
            }
            if (c.soffit) { add(F, a0 + t, a1 - t, y1 - t - 0.05, y1 - t, 0.1, out - 0.06, c.soffit); lights(F, a0 + t, a1 - t, y1 - t - 0.05, out * 0.55); }
            taken[i].push([a0, a1]); before = [a0, a1];
        }
        F.walls.front = F.walls.front.filter((b) => b[6] !== "shade" || !taken[i].some(([p, q]) => b[0] < q && b[3] > p));
    });
    function lights(F, a0, a1, y, d) {
        const n = Math.max(1, Math.round((a1 - a0) / 4.5));
        for (let k = 0; k < n; k++) { const x = a0 + ((a1 - a0) * (k + 0.5)) / n; add(F, x - 0.13, x + 0.13, y - 0.03, y, d - 0.13, d + 0.13, "lamp"); }
    }

    /* ── the screens: small windows on the front go behind louvres ── */
    if (c.screen) floors.forEach((F, i) => {
        const rooms = frontRooms(F).filter((r) => i > 0 && (WET.has(r.type) || r.type === "stairs") && !hitAny(taken[i], r.a0 + 0.2, r.a1 - 0.2));
        // side by side, they share one screen
        const runs = [];
        for (const r of rooms) { const [a0, a1] = edgeOf(r), l = runs[runs.length - 1]; if (l && near(l[1], a0)) l[1] = a1; else runs.push([a0, a1]); }
        for (const [a0, a1] of runs) {
            const y0 = F.base - 0.3, y1 = F.base + FLOOR_H - 0.45, n = Math.max(3, Math.round((a1 - a0) / 0.62));
            if (c.screen === "jaali") add(F, a0 + 0.1, a1 - 0.1, y0, y1, 0.42, 0.56, "jaali");
            else for (let k = 0; k <= n; k++) { const x = a0 + 0.1 + ((a1 - a0 - 0.2) * k) / n; add(F, x - 0.08, x + 0.08, y0, y1, 0.28, 0.82, c.screen); }
            add(F, a0, a1, y1, y1 + 0.22, 0, 0.95, c.slab || "ext"); add(F, a0, a1, y0 - 0.22, y0, 0, 0.95, c.slab || "ext");
            taken[i].push([a0, a1]);
        }
        F.walls.front = F.walls.front.filter((b) => b[6] !== "shade" || !runs.some(([p, q]) => b[0] < q && b[3] > p));
    });

    /* ── a balcony's floor: a clean slab edge under its railing ── */
    if (c.slab) floors.forEach((F, i) => {
        if (!i) return;
        for (const r of frontRooms(F)) if (OPEN.has(r.type)) { const [a0, a1] = edgeOf(r); add(F, a0, a1, F.base - SLAB - 0.1, F.base + 0.12, 0, 0.32, c.slab); }
    });

    /* ── the wall by the door ── */
    const door = G.walls.front.find((b) => b[6] === "teak"), dm = door ? (door[0] + door[3]) / 2 : W / 2;
    if (c.wall) {
        let runs = [[lo, hi]];
        face.forEach((F, i) => { runs = runs.flatMap(([a, b]) => free([...openRanges(F), ...taken[i].map(([p, q]) => [p, q])], a, b)); });
        const best = runs.map(([a, b]) => ({ a, b, w: Math.min(4.2, b - a) })).filter((r) => r.w >= 1.3).map((r) => {
            // against the door's side of the run, or against the corner of the house
            const right = r.a > dm, a = near(r.a, lo) ? r.a : near(r.b, hi) ? r.b - r.w : right ? r.a : r.b - r.w;
            return { a0: a, a1: a + r.w, s: r.w * 1.2 - Math.abs(a + r.w / 2 - dm) * 0.25 };
        }).sort((p, q) => q.s - p.s)[0];
        const tall = !!best;
        // no stretch is clear on every floor: beside the door on the ground floor, up to the slab
        const g0 = best || free([...openRanges(G)], lo, hi).map(([a, b]) => ({ a0: a, a1: b, w: b - a, s: -Math.abs((a + b) / 2 - dm) })).filter((r) => r.w > 1.6).sort((p, q) => q.s - p.s)[0];
        if (g0) {
            const { a0, a1 } = g0, yTop = tall ? faceTop + (!roofed || scene.roof.cabin ? PARAPET + 1.6 : 0.4) : G.base + FLOOR_H - SLAB - 0.1, out = tall ? 0.85 : 0.3;
            // at a corner of the house it turns the corner by the thickness of its facing
            const s0 = near(a0, lo) ? a0 - 0.03 : a0, s1 = near(a1, hi) ? a1 + 0.03 : a1;
            add(G, s0, s1, 0, yTop, 0.02, out, c.wall);
            if (tall && (!roofed || scene.roof.cabin)) (roofed ? scene.roof.boxes : floors[crown.index + 1].walls.front).push(f.box(s0, s1, faceTop + 0.02, yTop, -T - 0.1, 0.02, c.wall));
            // a line of light up its edge, seen after dark
            if (tall) { const s = a0 > dm ? a0 - 0.09 : a1 + 0.03; if (face.every((F) => !openRanges(F).some(([p, q]) => s + 0.06 > p && s < q))) add(G, s, s + 0.06, G.base + 1, faceTop - 0.4, 0.02, out * 0.5, "lamp"); }
            scene.floors[0].feature = { a0, a1 };
        }
    }

    /* ── the canopy ── */
    if (c.canopy && door && !hitAny(taken[0], dm, dm)) {
        const park = G.rooms.find((r) => r.type === "parking" && near(r.z, 0));
        let a0 = door[0] - 1.7, a1 = door[3] + 1.7;
        const g = frontRooms(G).find((r) => dm > r.a0 && dm < r.a1);
        for (const w of g ? g.glass : []) { a0 = Math.min(a0, w.a0 - 0.6); a1 = Math.max(a1, w.a1 + 0.6); }
        if (park) { a0 = Math.min(a0, near(park.x, 0) ? lo : park.x); a1 = Math.max(a1, near(park.x + park.w, W) ? hi : park.x + park.w); }
        a0 = Math.max(lo, a0); a1 = Math.min(hi, a1);
        const y = G.base + 8.45, out = reach(3.6);
        const stop = scene.floors[0].feature, runs = stop && hit(a0, a1, stop.a0, stop.a1) ? free([[stop.a0, stop.a1]], a0, a1) : [[a0, a1]];
        for (const [p, q] of runs) {
            if (q - p < 1) continue;
            add(G, p, q, y, y + 0.42, 0, out, c.canopy);
            if (c.soffit) { add(G, p + 0.12, q - 0.12, y - 0.05, y, 0.05, out - 0.12, c.soffit); lights(G, p, q, y - 0.05, out * 0.5); }
        }
        G.walls.front = G.walls.front.filter((b) => b[6] !== "shade" || b[0] > a1 || b[3] < a0);
    }

    /* ── the pergola ── */
    if (c.pergola) pergola(scene, c.pergola);
}
const hitAny = (list, a0, a1) => list.some(([p, q]) => hit(a0, a1, p, q));

/** Beams over the terrace outside the lounge, or outside the stair headroom on the roof. */
function pergola(scene, m) {
    const last = scene.floors[scene.floors.length - 1], R = scene.roof, r2 = (v) => Math.round(v * 100) / 100;
    const put = (list, x0, y0, z0, x1, y1, z1) => list.push([r2(x0), r2(y0), r2(z0), r2(x1), r2(y1), r2(z1), m]);
    const over = (list, x0, z0, x1, z1, y, posts) => {
        const h = 0.6, w = 0.3;
        put(list, x0, y, z0, x1, y + h, z0 + w); put(list, x0, y, z1 - w, x1, y + h, z1);
        const n = Math.max(2, Math.round((x1 - x0) / 1.7));
        for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0 - 0.2) * i) / n; put(list, x, y + 0.12, z0 - 0.5, x + 0.2, y + h - 0.02, z1 + (posts.back ? 0.5 : 0)); }
        for (const [px, pz] of posts.at) put(list, px, posts.y, pz, px + 0.4, y, pz + 0.4);
    };
    const t = last.rooms.filter((r) => r.type === "balcony" && /terrace/i.test(r.name) && r.w >= 9 && r.d >= 7).sort((p, q) => q.w * q.d - p.w * p.d)[0];
    if (t && near(t.z, 0)) {
        const w = Math.min(t.w - 1, Math.max(10, t.w * 0.55)), left = t.w - w > 2 && scene.floors[0].feature && scene.floors[0].feature.a0 > t.x + t.w / 2, x0 = left ? t.x + 0.4 : t.x + t.w - w - 0.4, y = last.base + 8.3;
        over(last.walls.front, x0, t.z + 0.6, x0 + w, t.z + t.d - T / 2, y, { y: last.base + 0.03, at: [[x0 + 0.1, t.z + 0.55], [x0 + w - 0.5, t.z + 0.55]] });
        return;
    }
    const c = R.cabin; if (!c) return;
    // on the roof: out from the headroom's front, short of the parapet
    const z1 = c.z - T / 2 - 0.1, z0 = Math.max(R.main.y + 1.2, z1 - 10), w = Math.min(12, R.main.w * 0.5);
    if (z1 - z0 < 5) return;
    const right = c.x + c.w / 2 > R.main.x + R.main.w / 2, x0 = right ? R.main.x + R.main.w - w - 0.9 : R.main.x + 0.9;
    over(R.boxes, x0, z0, x0 + w, z1, R.base + 7.9, { back: false, y: R.base, at: [[x0 + 0.1, z0], [x0 + w - 0.5, z0]] });
}

module.exports = { compose, frontRooms, openRanges };
