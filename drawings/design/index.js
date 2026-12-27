/**
 * The whole structure, designed: starts from sensible sizes, and when a member can't carry its
 * load the next size up is tried and the reason kept. If nothing within the limits works it
 * stops and says so. A member that fails is never passed on.
 */
const U = require("../model/units");
const { analyse } = require("../analysis/structure");
const M = require("./members");
const { designFootings } = require("./footings");
const { placeTanks } = require("./tanks");
const { Refused } = require("../model/errors");
const { val } = require("../codes");
const IN = (v) => U.inch(v);

const NEXT = { main: [15, 18, 21, 24, 27], sec: [12, 15, 18, 21, 24], plinth: [12, 15, 18, 21], slab: [5, 6, 7] };
function design(md) {
    const xs = md.grid.x, ys = md.grid.y, spans = [xs, ys].flatMap((l) => l.slice(1).map((q, i) => q.at - l[i].at)), long = U.toInch(Math.max(...spans));
    const first = (list, v) => list.find((q) => q >= v) || list[list.length - 1];
    const d = { main: first(NEXT.main, long / 12), sec: 15, plinth: 15, slab: 5 }, tried = [];
    for (let i = 0; i < 16; i++) {
        d.sec = Math.min(d.sec, d.main);
        const sizes = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, IN(v)]));
        const a = analyse(md, sizes);
        try {
            const slabs = M.designSlabs(a), beams = M.designBeams(a), columns = M.designColumns(a, beams.marks);
            if (a.info.drift > val("drift")) throw new M.TooSmall("main", `the building would lean ${(a.info.drift * 1000).toFixed(1)} mm per metre of height in an earthquake`);
            const stair = M.designStair(a), foot = designFootings(a), t = placeTanks(a, foot);
            const tanks = Object.fromEntries(Object.entries(t.tanks).map(([k, v]) => [k, M.designTank(a, v, k === "sump" ? "Water sump" : "Septic tank")]));
            return { a, sizes, slabs, beams, columns, stair, foot, tanks, notes: t.notes, tried, info: a.info };
        } catch (e) {
            if (!(e instanceof M.TooSmall)) throw e;
            const list = NEXT[e.need], next = list && list.find((q) => q > d[e.need]);
            tried.push(`${e.message[0].toUpperCase()}${e.message.slice(1)}${next ? `, so ${{ main: "main beams", sec: "secondary beams", plinth: "plinth beams", slab: "slabs" }[e.need]} went from ${d[e.need]}" to ${next}"` : ""}.`);
            if (e.need === "sec" && next > d.main) { const up = NEXT.main.find((q) => q > d.main); if (!up) throw new Refused("BEAMS", `No allowed beam size works: ${e.message}.`, { tried }); d.main = up; d.sec = next; continue; }
            if (!next) throw new Refused(e.need === "column" ? "COLUMN_SIZE" : "NO_SIZE", e.need === "column" ? `The columns are too small: ${e.message}.` : `No allowed size works: ${e.message}. Shorten the longest span or add a wall line.`, { tried });
            d[e.need] = next;
        }
    }
    throw new Refused("NO_SIZE", "No set of beam and column sizes within the limits carries this building.", { tried });
}
module.exports = { design };
