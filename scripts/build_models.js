/**
 * Works out every model house once (Utils/modelHouses) → data/model_houses.json.
 *   node scripts/build_models.js            all of them, two at a time
 *   node scripts/build_models.js m12 m13    only these, the rest kept as they are
 * A plan with any rule broken is left out and named here.
 */
const { Worker, isMainThread, parentPort, workerData } = require("worker_threads");
const M = require("../Utils/modelHouses");

function make(d) {
    const B = require("../Utils/planBuilding"), P = require("../Utils/planDrawing");
    const sb = P.setbacksFor(d.asked, d.plot), fp = P.footprint(d.plot.width, d.plot.depth, sb);
    const planned = JSON.parse(JSON.stringify(B.planBuilding({ brief: d.brief, type: d.type, floors: d.floors, facing: d.facing, fpWidth: fp.width, fpDepth: fp.depth, setbacks: sb, plotWidth: d.plot.width })));
    if (!planned || !planned.check) return { id: d.id, why: "no plan fits" };
    const bad = planned.check.findings.filter((x) => x.severity === "error");
    // a toilet over the pooja is only a note to a builder with no choice; a model house has one
    bad.push(...planned.check.findings.filter((x) => x.rule === "wet_over" && /pooja/i.test(x.message)));
    if (bad.length) return { id: d.id, why: bad.map((x) => x.message).join("; ") };
    const f = planned.footprint || fp, s = { ...sb };
    if (s.oneSide) { const gap = Math.max(s.left, s.right), left = (planned.party || []).includes("right") ? gap : 0; Object.assign(s, { left, right: gap - left, side: left }); }
    const drawn = B.drawBuilding(planned, { fpWidth: f.width, fpDepth: f.depth, plotWidth: d.plot.width, plotDepth: d.plot.depth, facing: d.facing, title: d.name });
    const rooms = drawn.flatMap((x) => x.geometry.rooms), beds = rooms.filter((r) => /bedroom/.test(r.type)).length;
    // it has the bedrooms its description promises, on every floor of a rental
    const want = (parseInt((d.brief.match(/(\d)BHK/) || [])[1], 10) || 0) * (d.type === "rental" ? d.floors : 1);
    if (beds < want) return { id: d.id, why: `${beds} bedrooms, not ${want}` };
    return { ...d, planned, setbacks: s, geometry: drawn.map((x) => ({ label: x.label, geometry: x.geometry })), facts: {
        beds, baths: rooms.filter((r) => /bath|toilet/.test(r.type)).length, parking: rooms.some((r) => r.type === "parking"), pooja: rooms.some((r) => r.type === "pooja"),
        built_sqft: Math.round(f.width * f.depth) * drawn.length, footprint: { width_ft: f.width, depth_ft: f.depth }, type_label: planned.label, warnings: planned.check.findings.filter((x) => x.severity === "warning").length,
    } };
}

if (!isMainThread) { for (const d of workerData) { let r; try { r = make(d); } catch (e) { r = { id: d.id, why: e.message }; } parentPort.postMessage(r); } } else {
    const only = process.argv.slice(2), defs = M.defs().filter((d) => !only.length || only.includes(d.id)), got = new Map(only.length ? M.all().map((m) => [m.id, m]) : []);
    const t = Date.now();
    Promise.all([0, 1].map((k) => new Promise((ok, no) => {
        const w = new Worker(__filename, { workerData: defs.filter((_, i) => i % 2 === k) });
        w.on("message", (r) => { if (r.why) { got.delete(r.id); console.log("LEFT OUT", r.id, r.why); } else { got.set(r.id, r); console.log("ok", r.id, r.name, `${r.facts.beds} bed ${r.facts.baths} bath`, `${r.facts.built_sqft} sq ft`, r.facts.warnings ? `${r.facts.warnings} notes` : ""); } });
        w.on("error", no); w.on("exit", ok);
    }))).then(() => {
        const order = M.defs().map((d) => d.id), list = order.filter((id) => got.has(id)).map((id) => got.get(id));
        require("fs").writeFileSync(M.FILE, JSON.stringify(list));
        console.log(`${list.length} models, ${Math.round(require("fs").statSync(M.FILE).size / 1024)} KB, ${Math.round((Date.now() - t) / 1000)} s`);
    });
}
