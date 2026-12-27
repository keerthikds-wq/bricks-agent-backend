/** The water sump and the septic tank: how big, and a place clear of every footing and beam. */
const U = require("../model/units");
const { box, hits, grow, inside, gap } = require("../model/geom");
const { val } = require("../codes");
const IN = (v) => U.inch(v), WALL = IN(6);

/** Clear inside sizes for the people who will live here. */
function sizes(people, depthLimit) {
    const row = val("septic").find(([n]) => people <= n) || val("septic").slice(-1)[0];
    const up = (metres, step) => Math.ceil(U.fromMm(metres * 1000) / step) * step;
    let liq = up(row[3], IN(3)), L = up(row[1], IN(3)), W = Math.max(IN(30), up(row[2], IN(3)));
    const free = IN(12), roofs = IN(6), most = depthLimit - WALL - free - roofs;
    if (liq > most) { L = Math.ceil((L * liq) / most / IN(3)) * IN(3); liq = most; }      // shallower and longer, the same volume
    const litres = Math.max(3000, val("waterPerPerson") * people * 1.5), sl = Math.min(IN(60), most), A = (litres / 1000 / U.m(sl)) / U.m(1) ** 2;
    const sw = IN(60), sL = Math.max(IN(60), Math.ceil(A / sw / IN(3)) * IN(3));
    // the same volume in narrower shapes too, for a side yard or between two footings
    const vary = (w, l, liquid) => [w, IN(54), IN(48), IN(42), IN(36), IN(30)].filter((v, i) => !i || v < w).map((v) => ({ w: v, l: Math.max(v, Math.ceil((w * l) / v / IN(3)) * IN(3)), liquid, depth: liquid + free + WALL })).filter((v, i) => !i || v.l <= IN(180));
    const less = Math.max(IN(42), Math.ceil((2000 / 1000 / U.m(sl)) / U.m(1) ** 2 / sw / IN(3)) * IN(3));
    // where the full size has no place, a smaller sump that still holds more than a day's water
    return { sump: [...vary(sw, sL, sl), ...(less < sL && val("waterPerPerson") * people < 2000 ? vary(sw, less, sl) : [])], septic: vary(W, L, liq) };
}

function placeTanks(a, foot) {
    const md = a.md, B = md.basis, out = {}, notes = [], limit = B.founding - IN(6), want = sizes(B.people, limit);
    const blocks = [...foot.placed.map((f) => grow(f.r, foot.bed + IN(3))), ...a.beams.filter((b) => b.level === "plinth").map((b) => grow(b.o === "h" ? box(b.a, b.at - b.bw / 2, b.b, b.at + b.bw / 2) : box(b.at - b.bw / 2, b.a, b.at + b.bw / 2, b.b), IN(3)))];
    // under the open: the yard round the house, or a car bay or sit-out, never under a room
    const rooms = md.floors[0].rooms.filter((r) => !["parking", "sitout", "balcony"].includes(r.type)), land = grow(foot.plot, -IN(3));
    for (const k of ["septic", "sump"]) {
        const t = md.tanks && md.tanks[k];
        if (t) { out[k] = { ...t }; blocks.push(grow(t, WALL + IN(3))); continue; }
        const [s] = want[k];
        let best = null;
        for (const z of want[k]) { if (best) break; for (const [w, l] of [[z.w, z.l], [z.l, z.w]]) for (let x = land.x0 + WALL; x + w + WALL <= land.x1; x += IN(3)) for (let y = land.y0 + WALL; y + l + WALL <= land.y1; y += IN(3)) {
            const o = box(x - WALL, y - WALL, x + w + WALL, y + l + WALL);
            if (!inside(o, land) || blocks.some((b) => hits(b, o)) || rooms.some((r) => hits(r, o))) continue;
            // the two well apart; the sump by the road, where the water comes in
            const far = out.septic ? gap(o, out.septic) : 0, score = k === "sump" ? y - 2.5 * Math.min(far, U.feet(10)) : Math.abs(y - foot.plot.y0) * 0.2;
            if (!best || score < best.score) best = { ...box(x, y, x + w, y + l), depth: z.depth, liquid: z.liquid, score };
        } }
        if (best) { delete best.score; out[k] = { ...best }; blocks.push(grow(best, WALL + IN(6))); }
        else notes.push(`No clear place was found on this plot for the ${k === "sump" ? "water sump" : "septic tank"} (${U.ft(s.w)} x ${U.ft(s.l)} inside), clear of the columns. Decide its place with the engineer, or connect to the town ${k === "sump" ? "supply with an overhead tank" : "sewer"}.`);
    }
    return { tanks: out, notes };
}
module.exports = { placeTanks, WALL };
