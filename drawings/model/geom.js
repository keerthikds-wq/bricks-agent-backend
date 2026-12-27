/** Plain geometry on axis-aligned rectangles { x0, y0, x1, y1 }, in whole units. */
const box = (x0, y0, x1, y1) => ({ x0: Math.min(x0, x1), y0: Math.min(y0, y1), x1: Math.max(x0, x1), y1: Math.max(y0, y1) });
const area = (r) => Math.max(0, r.x1 - r.x0) * Math.max(0, r.y1 - r.y0);
const hits = (a, b, gap = 0) => a.x0 < b.x1 + gap && b.x0 < a.x1 + gap && a.y0 < b.y1 + gap && b.y0 < a.y1 + gap;
const cut = (a, b) => ({ x0: Math.max(a.x0, b.x0), y0: Math.max(a.y0, b.y0), x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1) });
const overlap = (a, b) => (hits(a, b) ? area(cut(a, b)) : 0);
const grow = (r, g) => ({ x0: r.x0 - g, y0: r.y0 - g, x1: r.x1 + g, y1: r.y1 + g });
const inside = (a, b) => a.x0 >= b.x0 && a.y0 >= b.y0 && a.x1 <= b.x1 && a.y1 <= b.y1;
const mid = (r) => [(r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2];
function gap(a, b) {
    const dx = Math.max(0, a.x0 - b.x1, b.x0 - a.x1), dy = Math.max(0, a.y0 - b.y1, b.y0 - a.y1);
    return Math.hypot(dx, dy);
}
const uniq = (l) => [...new Set(l)].sort((a, b) => a - b);

/** Rectangles minus holes, as a grid of filled cells: { xs, ys, on(i, j) }. */
function cells(rects, holes = []) {
    const xs = uniq([...rects, ...holes].flatMap((r) => [r.x0, r.x1])), ys = uniq([...rects, ...holes].flatMap((r) => [r.y0, r.y1]));
    const nx = xs.length - 1, ny = ys.length - 1, f = new Uint8Array(Math.max(0, nx * ny));
    const ix = new Map(xs.map((v, i) => [v, i])), iy = new Map(ys.map((v, i) => [v, i]));
    for (const [list, v] of [[rects, 1], [holes, 0]]) for (const r of list) {
        for (let j = iy.get(r.y0); j < iy.get(r.y1); j++) for (let i = ix.get(r.x0); i < ix.get(r.x1); i++) f[j * nx + i] = v;
    }
    return { xs, ys, nx, ny, on: (i, j) => i >= 0 && j >= 0 && i < nx && j < ny && f[j * nx + i] === 1 };
}
function unionArea(rects, holes) {
    const c = cells(rects, holes);
    let a = 0;
    for (let j = 0; j < c.ny; j++) for (let i = 0; i < c.nx; i++) if (c.on(i, j)) a += (c.xs[i + 1] - c.xs[i]) * (c.ys[j + 1] - c.ys[j]);
    return a;
}
/** The outline of rectangles minus holes, as closed loops [[x, y] …] (filled even-odd). */
function outline(rects, holes = []) {
    const c = cells(rects, holes), next = new Map();
    const add = (a, b) => { const k = a.join(); if (!next.has(k)) next.set(k, []); next.get(k).push(b); };
    for (let j = 0; j < c.ny; j++) for (let i = 0; i < c.nx; i++) {
        if (!c.on(i, j)) continue;
        const [x0, x1, y0, y1] = [c.xs[i], c.xs[i + 1], c.ys[j], c.ys[j + 1]];
        if (!c.on(i, j - 1)) add([x0, y0], [x1, y0]);
        if (!c.on(i + 1, j)) add([x1, y0], [x1, y1]);
        if (!c.on(i, j + 1)) add([x1, y1], [x0, y1]);
        if (!c.on(i - 1, j)) add([x0, y1], [x0, y0]);
    }
    const loops = [];
    for (const [k0] of next) {
        while (next.get(k0) && next.get(k0).length) {
            const start = k0.split(",").map(Number), loop = [start];
            let at = start, dir = null;
            for (;;) {
                const outs = next.get(at.join());
                // at a pinch point keep to the same body: turn left first
                let pick = 0;
                if (outs.length > 1 && dir) pick = Math.max(0, outs.findIndex((o) => dir[0] * (o[1] - at[1]) - dir[1] * (o[0] - at[0]) > 0));
                const to = outs.splice(pick, 1)[0];
                dir = [Math.sign(to[0] - at[0]), Math.sign(to[1] - at[1])];
                at = to;
                if (at[0] === start[0] && at[1] === start[1]) break;
                loop.push(at);
            }
            // drop points in the middle of a straight run
            const n = loop.length;
            loops.push(loop.filter((p, i) => { const a = loop[(i + n - 1) % n], b = loop[(i + 1) % n]; return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]); }));
        }
    }
    return loops;
}

module.exports = { box, area, hits, cut, overlap, grow, inside, mid, gap, uniq, cells, unionArea, outline };
