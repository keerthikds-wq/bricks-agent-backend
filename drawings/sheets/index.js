/** The drawing set, in order. A sheet that has nothing to show is left out, and the numbers stay in step. */
const H = require("./house");
const T = require("./structure");
const P = require("./papers");
const { finish, sheet } = require("./frame");

function build(md, r, q) {
    const rest = [H.site(md, r), ...H.floors(md), H.terrace(md, r), H.section(md, r), H.elevation(md, r), H.openings(md),
        T.grid(md, r), T.footingPlan(md, r), T.footingDetails(md, r), T.columnDetails(md, r), T.plinth(md, r), T.beams(md, r), T.beamSections(md, r), T.slabs(md, r),
        ...(r.stair ? [T.stairSheet(md, r)] : []), ...(Object.keys(r.tanks).length ? [T.tanks(md, r)] : []),
        P.quantities(md, r, q), P.calculations(md, r), sheet(md, "Check report and engineer's review")];
    const names = ["Cover, design basis and notes", ...rest.map((s) => s.title)], cover = H.cover(md, r, names, rest);
    cover.index = names;
    return finish([cover, ...rest], md);
}
module.exports = { build };
