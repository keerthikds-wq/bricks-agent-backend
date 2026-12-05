/**
 * Real buildings from our own planner, drawn exactly as the floor-plan tool
 * draws them (Controller/project_ai.js) — the inputs the wadi converter is
 * tested on. Each returns { name, kind, plot, setbacks, floors: [{label, geometry}] }.
 */
const path = require("path");
const REPO = path.join(__dirname, "..", "..");
const plans = require(path.join(REPO, "Utils/planDrawing"));
const building = require(path.join(REPO, "Utils/planBuilding"));

function drawn({ name, brief, type, floors, facing = "North", plot, setbacks }) {
    const kind = building.typeOf(type, brief);
    let fp, sb, P;
    if (kind === "flat") {
        const area = plot.area || 1200;
        const w = Math.round(Math.sqrt(area * 0.85));
        fp = { width: w, depth: Math.round(area / w) };
        P = { width: fp.width, depth: fp.depth };
        sb = { front: 0, rear: 0, side: 0 };
    } else {
        P = plot;
        sb = plans.setbacksFor(setbacks || {});
        fp = plans.footprint(P.width, P.depth, sb);
    }
    const planned = building.planBuilding({ brief, type: kind, floors, facing, fpWidth: fp.width, fpDepth: fp.depth });
    if (!planned) throw new Error(`${name}: the planner found no fit`);
    return {
        name, kind, facing, plot: P, setbacks: sb,
        floors: planned.floors.map((fl) => ({
            label: fl.label,
            geometry: plans.floorPlanSvg({ rows: fl.rows, fpWidth: fp.width, fpDepth: fp.depth, plotWidth: P.width, plotDepth: P.depth, facing, floorLabel: fl.label, entrance: fl.entrance }).geometry,
        })),
    };
}

const SAMPLES = [
    { name: "house_2bhk_G", brief: "2BHK with pooja and car parking", type: "house", floors: 1, plot: { width: 30, depth: 40 } },
    { name: "duplex_3bhk_G1", brief: "3BHK duplex, vastu, car parking", type: "duplex", floors: 2, facing: "East", plot: { width: 30, depth: 50 } },
    { name: "rental_G2", brief: "rental building, 2BHK units", type: "rental", floors: 3, plot: { width: 30, depth: 40 } },
    { name: "villa_4bhk_G1", brief: "4BHK villa with study and balcony", type: "villa", floors: 2, facing: "South", plot: { width: 40, depth: 60 } },
    { name: "flat_3bhk", brief: "3BHK flat", type: "flat", floors: 1, plot: { area: 1350 } },
];

module.exports = { drawn, SAMPLES, all: () => SAMPLES.map(drawn) };
