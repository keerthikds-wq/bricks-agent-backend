/**
 * Wall quantities from a plan: how much brickwork, plaster and paint the walls
 * of a building take — measured, not guessed.
 *
 * Input is the Wadi design built from our plan (Utils/planToWadi), so the
 * numbers come from the same walls, doors and windows the drawing and the 3D
 * model show. The method follows Wadi's own estimator (editor/src/estimate/
 * wallArea.ts, MIT, Ashutosh Bijoor), written fresh for our axis-aligned plans
 * so it needs no polygon library:
 *
 *   • every wall is a solid: its centreline ± half its thickness, to its height
 *     (a room side's own height — a railing — or the floor's wall height);
 *   • the solids are rasterised per floor on a 1-unit (1.2") grid, so where
 *     walls meet, cross or overlap they merge exactly, as in a real building;
 *   • every exposed edge of the solid is a wall FACE; a face is EXTERNAL
 *     (weather-facing: exterior plaster + paint) unless the point just beyond
 *     it lies inside a room on the same floor or above — Wadi's rule, so a
 *     verandah under a room above reads as inside, and a terrace parapet's
 *     inner face reads as outside;
 *   • a door, window or opening is deducted from BOTH faces it passes through,
 *     and its volume from the brickwork.
 *
 * Units: Wadi units (10 = 1 ft) in, sq ft / m³ out.
 */

const norms = require("./materialNorms");

const SQFT_PER_SQU = 1 / 100;          // 10 units = 1 ft → 100 sq units = 1 sq ft
const CUM_PER_CUBU = 0.3048 ** 3 / 1000; // 1 cubic unit = 0.001 cu ft

function wallsOfFloor(floor, defaults) {
    const T = defaults.wall_thickness;
    const H = floor.wall_height || defaults.wall_height;
    const walls = [];   // { x0, y0, x1, y1, h, horiz, openings: [{a, b, sill, top}] } — solid rect in units
    for (const o of floor.objects || []) {
        if (o.type === "room") {
            const sides = {
                north: { horiz: true, at: o.y, a: o.x, b: o.x + o.width },
                south: { horiz: true, at: o.y + o.length, a: o.x, b: o.x + o.width },
                west: { horiz: false, at: o.x, a: o.y, b: o.y + o.length },
                east: { horiz: false, at: o.x + o.width, a: o.y, b: o.y + o.length },
            };
            for (const [side, g] of Object.entries(sides)) {
                const w = (o.walls || {})[side];
                if (!w) continue;
                const h = w.height || o.height || H;
                const len = g.b - g.a;
                const span = len - T;   // openings are placed on the clear span, centred
                const openings = (w.openings || []).map((op) => {
                    const mid = g.a + len / 2 + (op.anchor === "center" ? op.offset : op.offset - (span - op.width) / 2);
                    const sill = op.sill_height || 0;
                    return { a: mid - op.width / 2, b: mid + op.width / 2, sill, top: Math.min(h, sill + op.height), kind: op.kind };
                });
                walls.push({ ...rectOf(g, T), h, horiz: g.horiz, at: g.at, openings });
            }
        } else if (o.type === "wall") {
            const horiz = o.start_y === o.end_y;
            const g = horiz
                ? { horiz, at: o.start_y, a: Math.min(o.start_x, o.end_x), b: Math.max(o.start_x, o.end_x) }
                : { horiz, at: o.start_x, a: Math.min(o.start_y, o.end_y), b: Math.max(o.start_y, o.end_y) };
            walls.push({ ...rectOf(g, o.thickness || T), h: o.height || H, horiz, at: g.at, openings: [] });
        }
    }
    return walls;

    // the solid of a centreline: ± half thickness, and half a thickness past
    // each end so corners close (overlaps merge in the raster)
    function rectOf(g, t) {
        return g.horiz
            ? { x0: g.a - t / 2, x1: g.b + t / 2, y0: g.at - t / 2, y1: g.at + t / 2 }
            : { x0: g.at - t / 2, x1: g.at + t / 2, y0: g.a - t / 2, y1: g.b + t / 2 };
    }
}

const roomRects = (floor) => (floor.objects || []).filter((o) => o.type === "room").map((o) => ({ x0: o.x, y0: o.y, x1: o.x + o.width, y1: o.y + o.length }));

/**
 * Quantities for one Wadi design.
 * @returns {{ floors: Array, totals: Object, materials: Array, method: string }}
 */
function wallQuantities(design) {
    const defaults = design.defaults || {};
    const T = defaults.wall_thickness || 8;
    const floors = design.floors || [];
    // a face is sheltered by a room on its own floor or any floor above
    const shelterFrom = floors.map((_, i) => floors.slice(i).flatMap(roomRects));
    const out = [];

    floors.forEach((floor, fi) => {
        const walls = wallsOfFloor(floor, defaults);
        if (!walls.length) return;
        const minX = Math.floor(Math.min(...walls.map((w) => w.x0))) - 2, maxX = Math.ceil(Math.max(...walls.map((w) => w.x1))) + 2;
        const minY = Math.floor(Math.min(...walls.map((w) => w.y0))) - 2, maxY = Math.ceil(Math.max(...walls.map((w) => w.y1))) + 2;
        const W = maxX - minX, Hh = maxY - minY;
        const height = new Float32Array(W * Hh);   // wall height at each 1-unit cell (0 = no wall)
        const idx = (x, y) => (y - minY) * W + (x - minX);
        for (const w of walls) {
            for (let y = Math.round(w.y0); y < Math.round(w.y1); y++) {
                for (let x = Math.round(w.x0); x < Math.round(w.x1); x++) {
                    const k = idx(x, y);
                    if (w.h > height[k]) height[k] = w.h;
                }
            }
        }
        const rooms = shelterFrom[fi];
        const inRoom = (px, py) => rooms.some((r) => px > r.x0 + 0.5 && px < r.x1 - 0.5 && py > r.y0 + 0.5 && py < r.y1 - 0.5);
        const probe = Math.max(3, T * 0.75);

        // faces: every cell edge where the wall is taller than its neighbour
        let ext = 0, int = 0, vol = 0;
        const N = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (let y = minY; y < maxY; y++) {
            for (let x = minX; x < maxX; x++) {
                const h = height[idx(x, y)];
                if (!h) continue;
                vol += h;
                for (const [dx, dy] of N) {
                    const nx = x + dx, ny = y + dy;
                    const hn = nx >= minX && nx < maxX && ny >= minY && ny < maxY ? height[idx(nx, ny)] : 0;
                    if (hn >= h) continue;
                    // probe beyond this face, past any lower wall it rests on
                    const px = x + 0.5 + dx * probe, py = y + 0.5 + dy * probe;
                    if (inRoom(px, py)) int += h - hn; else ext += h - hn;
                }
            }
        }

        // openings: their area off both faces they pass through, their volume off the brickwork
        let openExt = 0, openInt = 0, openVol = 0;
        const counts = { door: 0, window: 0, gap: 0 };
        for (const w of walls) {
            const t = w.horiz ? w.y1 - w.y0 : w.x1 - w.x0;
            for (const op of w.openings) {
                const area = Math.max(0, op.b - op.a) * Math.max(0, op.top - op.sill);
                const mid = (op.a + op.b) / 2;
                const faces = w.horiz
                    ? [[mid, w.at - t / 2 - probe], [mid, w.at + t / 2 + probe]]
                    : [[w.at - t / 2 - probe, mid], [w.at + t / 2 + probe, mid]];
                for (const [px, py] of faces) { if (inRoom(px, py)) openInt += area; else openExt += area; }
                openVol += area * t;
                counts[op.kind] = (counts[op.kind] || 0) + 1;
            }
        }

        const sq = (u) => Math.round(u * SQFT_PER_SQU);
        out.push({
            floor: floor.name,
            external_sqft: sq(ext - openExt),
            internal_sqft: sq(int - openInt),
            openings_sqft: sq(openExt / 2 + openInt / 2),
            brickwork_cum: +((vol - openVol) * CUM_PER_CUBU).toFixed(2),
            openings: counts,
        });
    });

    const totals = out.reduce((t, f) => ({
        external_sqft: t.external_sqft + f.external_sqft,
        internal_sqft: t.internal_sqft + f.internal_sqft,
        brickwork_cum: +(t.brickwork_cum + f.brickwork_cum).toFixed(2),
    }), { external_sqft: 0, internal_sqft: 0, brickwork_cum: 0 });

    const materials = [];
    if (totals.brickwork_cum > 0) materials.push({ work: "Brickwork (9\" walls)", ...norms.expectedFor({ type: "brickwork", volume_cum: totals.brickwork_cum }) });
    if (totals.internal_sqft > 0) materials.push({ work: "Inside plaster", ...norms.expectedFor({ type: "plaster", area_sqft: totals.internal_sqft, thickness_mm: 12, mix: "1:4" }) });
    if (totals.external_sqft > 0) materials.push({ work: "Outside plaster", ...norms.expectedFor({ type: "plaster", area_sqft: totals.external_sqft, thickness_mm: 20, mix: "1:6" }) });
    if (totals.internal_sqft > 0) materials.push({ work: "Inside paint", ...norms.expectedFor({ type: "paint", area_sqft: totals.internal_sqft }) });
    if (totals.external_sqft > 0) materials.push({ work: "Outside paint", ...norms.expectedFor({ type: "paint", area_sqft: totals.external_sqft }) });

    return {
        floors: out, totals, materials,
        method: "Walls measured face by face on a 1.2-inch grid from the drawn plan (Wadi's face rule: inside if a room is just beyond it); doors, windows and openings deducted from both faces. Brickwork includes parapets and railings.",
    };
}

module.exports = { wallQuantities };
