/**
 * What each construction stage looks like in a photo — the yardstick for the
 * proof-of-stage check (Controller/ai_stage.js).
 *
 * Written as things a person can SEE, so the model is asked "is this visible?"
 * rather than "is the stage done?" (which it cannot know). Later work showing
 * in a photo does not count against an earlier stage.
 */
const CRITERIA = {
    "Planning & Design": null,   // nothing to see on site yet — not photo-checked
    "Foundation": {
        look_for: ["excavated pits or trenches", "concrete footings or column stubs at ground level", "plinth beam or plinth masonry at or just above ground level"],
        not_enough: ["only a marked or cleared plot", "only materials stacked on the plot"],
    },
    "Structure": {
        look_for: ["RCC columns standing above plinth level", "beams or a slab with shuttering/props in place", "a freshly cast concrete slab"],
        not_enough: ["only column reinforcement (steel) with no concrete", "only the plinth"],
    },
    "Brickwork & Walls": {
        look_for: ["brick or block walls built between columns", "walls up to lintel or roof height", "window and door openings formed in the walls"],
        not_enough: ["only a few courses of bricks", "only the RCC frame with no walls"],
    },
    "Roofing": {
        look_for: ["a cast concrete roof slab (flat concrete surface at roof level)", "roof slab with props still underneath", "a completed roof covering"],
        not_enough: ["roof shuttering or steel laid but no concrete", "walls only, open to the sky"],
    },
    "Electrical & Plumbing": {
        look_for: ["conduits or pipes chased into walls", "electrical switch boxes fixed in walls", "plumbing lines or water tanks fitted"],
        not_enough: ["bare walls with no services", "only fittings lying unpacked"],
    },
    "Plastering": {
        look_for: ["walls covered with smooth grey cement plaster", "plastered ceilings", "external plaster on the outside walls"],
        not_enough: ["exposed brick or block walls", "plaster on only a small patch"],
    },
    "Flooring & Tiling": {
        look_for: ["floor tiles, granite or marble laid", "wall tiles in kitchen or bathrooms", "skirting fixed"],
        not_enough: ["only a bare concrete or screeded floor", "tiles stacked in boxes"],
    },
    "Painting & Finishing": {
        look_for: ["painted walls (colour or white putty and paint)", "doors and windows fitted with shutters/glass", "electrical switches and lights fixed"],
        not_enough: ["only plastered grey walls", "only putty patches"],
    },
    "Handover": {
        look_for: ["a finished, painted building", "doors, windows, fittings and fixtures complete", "a clean site with no scaffolding"],
        not_enough: ["scaffolding still up", "unpainted or incomplete rooms"],
    },
};

/** The criteria for a payment: by its phase, else by matching its stage name. */
function criteriaFor(phaseName, stageName) {
    if (phaseName && CRITERIA[phaseName] !== undefined) return { phase: phaseName, ...CRITERIA[phaseName] };
    const s = String(stageName || "").toLowerCase();
    const guess = [
        // most specific first: "roof slab" is the roof, not the structure's slab
        [/roof/, "Roofing"], [/plinth|foundation|footing/, "Foundation"], [/slab|column|structure|frame/, "Structure"],
        [/brick|block|wall/, "Brickwork & Walls"], [/electric|plumb/, "Electrical & Plumbing"],
        [/plaster/, "Plastering"], [/floor|tile/, "Flooring & Tiling"], [/paint|finish/, "Painting & Finishing"], [/handover|completion/, "Handover"],
    ].find(([re]) => re.test(s));
    return guess && CRITERIA[guess[1]] ? { phase: guess[1], ...CRITERIA[guess[1]] } : null;
}

module.exports = { CRITERIA, criteriaFor };
