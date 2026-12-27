/**
 * Doors drawn for thin walls and no columns may hit a column once both are real. Hang such a door
 * on its other side, open it the other way, or slide it a little along its wall, whichever moves
 * it least. A door that is fine is never touched.
 */
const { inch } = require("./units");
const { hits, overlap, grow } = require("./geom");
const { swingOf } = require("../sheets/plan");
const { columnsOf } = require("../analysis/structure");
const IN = (v) => inch(v);

function tidyDoors(md) {
    const cols = columnsOf(md);
    md.floors.forEach((fl) => {
        const room = (d) => fl.walls.filter((w) => hits(w, d)), cost = (d) => {
            const s = swingOf(d); if (!s) return cols.some((c) => overlap(c, d) > 1) ? 1e3 : 0;
            const leaf = grow(s.b, -IN(1)); let t = 0;
            for (const c of cols) { if (overlap(c, d) > 1) t += 1e3; if (hits(c, leaf) && overlap(c, leaf) > IN(3) * IN(3)) t += 100; }
            for (const w of fl.walls) if (!hits(w, d) && hits(w, leaf) && overlap(w, leaf) > IN(3) * IN(3)) t += 100;
            for (const q of fl.doors) if (q !== d && q.mark !== d.id) { const o = swingOf(q); if (o && q !== d.was && overlap(o.b, s.b) > IN(12) * IN(12)) t += 20; }
            return t;
        };
        fl.doors.forEach((d, i) => {
            const now = cost(d); if (now < 100) return;
            const x = d.along === "x", a = x ? "x" : "y", host = room(d).sort((p, q) => overlap(q, d) - overlap(p, d))[0]; if (!host) return;
            let best = { t: now, d };
            for (const mv of [0, 2, -2, 4, -4, 6, -6, 9, -9, 12, -12, 15, -15, 18, -18, 24, -24]) for (const [h, sw] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
                if ((h || sw) && !swingOf(d)) continue;
                const n = { ...d, was: d, [`${a}0`]: d[`${a}0`] + IN(mv), [`${a}1`]: d[`${a}1`] + IN(mv) };
                if (h) n.hinge = d.hinge ? 0 : 1; if (sw) n.swing = d.swing === "+" ? "-" : "+";
                if (n[`${a}0`] < host[`${a}0`] || n[`${a}1`] > host[`${a}1`]) continue;
                if (mv && (fl.walls.some((w) => w !== host && !hits(w, d) && hits(w, n)) || [...fl.doors, ...fl.windows].some((q) => q !== d && hits(grow(q, IN(3)), n)))) continue;
                // the same two rooms must stay on its two sides
                const side = (q) => fl.rooms.map((r, k) => (overlap(r, grow(q, IN(6))) > IN(4) * IN(12) ? k : -1)).filter((k) => k >= 0).join();
                if (mv && side(n) !== side(d)) continue;
                const t = cost(n) + Math.abs(mv) * 0.5 + h * 1 + sw * 4;
                if (t < best.t) best = { t, d: n };
            }
            if (best.d !== d) { const { was, ...n } = best.d; fl.doors[i] = n; }
        });
    });
    return md;
}
module.exports = { tidyDoors };
