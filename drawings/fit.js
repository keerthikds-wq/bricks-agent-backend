/**
 * From a drawn house plan to a building model whose structure works: tries column sizes from
 * the smallest up and keeps the one that needs no unusually deep beams.
 */
const U = require("./model/units");
const { modelOf } = require("./model/fromPlan");
const { validate } = require("./model/validate");
const { tidyDoors } = require("./model/doors");
const { design } = require("./design");
const SIZES = [[12, 15], [12, 18], [12, 21], [12, 24], [15, 24], [18, 24], [18, 30]];

function fit(plan, o = {}) {
    let best = null, last = null;
    for (const [b, d] of o.column ? [[U.toInch(o.column.b), U.toInch(o.column.d)]] : SIZES) {
        try {
            const model = tidyDoors(validate(modelOf(plan, { ...o, column: { b: U.inch(b), d: U.inch(d) } }))), r = design(model), deep = U.toInch(r.sizes.main) + 0.6 * U.toInch(r.sizes.sec) + (b * d) / 72;
            if (!best || deep < best.deep - 1) best = { model, design: r, deep };
            if (U.toInch(r.sizes.main) <= 18) break;
        } catch (e) {
            if (!e.code) throw e;
            // a reason to do with the plan or the soil stays the same at any column size
            if (last && !/COLUMN_SIZE|NO_SIZE/.test(last.code) && last.code === e.code && !best) break;
            last = e;
            if (best || !/COLUMN_SIZE|NO_SIZE|DOOR|SPAN|COLUMNS/.test(e.code)) break;
        }
    }
    if (!best) throw last;
    return best;
}
module.exports = { fit };
