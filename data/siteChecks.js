/**
 * Site inspection checklists — one per construction stage, plus the checks
 * that repeat (pour day, weekly safety walk).
 *
 * ── Where the values come from ────────────────────────────────────────────────
 *
 * Indian practice, with the clause named so an engineer can check us:
 *   IS 456:2000  plain and reinforced concrete (cover, curing, stripping,
 *                acceptance, workability)
 *   IS 2212      brickwork        IS 1661  cement plaster
 *   IS 3067/6313 damp-proofing and anti-termite treatment
 *   IS 2470      septic tanks     NBC 2016 Part 7, IS 3696 safety
 * Ranges are the common site defaults those codes give or imply; a structural
 * drawing always overrides them — and several items say exactly that.
 *
 * Shape: every item has a plain-language label (what a site supervisor reads
 * aloud), a `how` (how to actually check it, with a number where there is
 * one), an optional `ref`, and `critical` for items where a failure should
 * stop work rather than be noted. Answers are pass / fail / not applicable —
 * the three-state model SiteCheck-style inspection apps settled on, because
 * "not applicable" is different from "skipped".
 */

const item = (key, label, how, opts = {}) => ({
    key,
    label,
    how,
    ref: opts.ref || "",
    critical: !!opts.critical,
});

const TEMPLATES = [
    /* ── Planning & Design ──────────────────────────────────────────────── */
    {
        key: "planning",
        stage: "Planning & Design",
        title: "Before the first dig",
        when: "Once, before excavation",
        items: [
            item("approved_plan", "Approved building plan on site",
                "Sanctioned plan and structural drawings printed and kept on site; the version number matches what the engineer issued.",
                { critical: true }),
            item("setbacks", "Setbacks and plot boundary marked",
                "Measure all four setbacks against the approved plan with a tape; boundary stones visible.",
                { critical: true }),
            item("soil_report", "Soil test report available",
                "Safe bearing capacity from the soil report matches the footing design. If there is no report, the engineer has stated the assumed value in writing."),
            item("centre_line", "Centre-line layout checked",
                "Diagonals of each room rectangle equal within ±10 mm; reference pillars built outside the dig area."),
            item("water_power", "Water and power for construction arranged",
                "Construction water tested (no oily film, no salty taste; IS 456 §5.4 — water fit for drinking is generally fit for concrete).",
                { ref: "IS 456 §5.4" }),
            item("storage", "Cement and steel storage ready",
                "Cement on a raised platform, covered, away from walls, max 10 bags high; steel on blocks off the ground."),
        ],
    },

    /* ── Foundation ─────────────────────────────────────────────────────── */
    {
        key: "foundation",
        stage: "Foundation",
        title: "Excavation and footings",
        when: "Before each footing pour",
        items: [
            item("depth", "Excavation depth as per drawing",
                "Check depth at every footing pit with a staff; bottom is level and firm, no loose soil or standing water.",
                { critical: true }),
            item("pcc_bed", "PCC bed laid and levelled",
                "Lean concrete (usually 1:4:8 or M10), 75–100 mm thick, levelled; cured before steel goes on it."),
            item("footing_steel", "Footing steel matches the drawing",
                "Bar diameter, spacing and count checked against the bar bending schedule; spacing within ±10 mm.",
                { critical: true }),
            item("footing_cover", "Cover blocks under footing steel",
                "50 mm cover for footings (IS 456 Table 16A); cover blocks of concrete, not stones or brick bats.",
                { ref: "IS 456 cl 26.4.2.2", critical: true }),
            item("column_starters", "Column starter bars aligned and tied",
                "Starters plumb, at the right grid position, with ties at the specified spacing."),
            item("plinth_beam", "Plinth beam reinforcement and shuttering",
                "Shuttering tight and braced; minimum 25 mm cover to beam main bars (IS 456 Table 16) or as drawn."),
            item("anti_termite", "Anti-termite treatment done",
                "Chemical treatment of the soil at the bottom and sides of the trench and under the floor, as per IS 6313 Part 2.",
                { ref: "IS 6313-2" }),
            item("dpc", "Damp-proof course at plinth",
                "DPC (usually 40 mm of 1:1.5:3 with waterproofing compound) laid continuous along walls at plinth level.",
                { ref: "IS 3067" }),
        ],
    },

    /* ── Structure ──────────────────────────────────────────────────────── */
    {
        key: "structure",
        stage: "Structure",
        title: "Columns, beams and slab — before the pour",
        when: "Before each column, beam or slab pour",
        items: [
            item("column_plumb", "Columns are plumb",
                "Check two faces with a plumb bob or level; out-of-plumb within 1 in 500 of the height, or as specified.",
                { critical: true }),
            item("bars_count", "Bar count, diameter and spacing match the drawing",
                "Count bars and measure spacing in beams and slab panels against the BBS.",
                { critical: true }),
            item("lap_length", "Laps are long enough and staggered",
                "Lap at least the design development length (commonly about 50 × bar diameter for Fe500 in tension); no more than half the bars lapped at one section.",
                { ref: "IS 456 cl 26.2.5" }),
            item("cover_slab", "Cover blocks in slabs and beams",
                "Slabs 20 mm, beams 25 mm, columns 40 mm nominal cover for moderate exposure (IS 456 Table 16/16A) unless the drawing says otherwise.",
                { ref: "IS 456 Table 16", critical: true }),
            item("shuttering", "Shuttering level, tight and braced",
                "No gaps that leak slurry; props on firm ground with sole plates; slab soffit level within ±5 mm.",
                { critical: true }),
            item("conduits", "Electrical conduits and sleeves placed",
                "Conduits, fan boxes and plumbing sleeves fixed before the pour — breaking concrete later weakens it."),
            item("cleaning", "Formwork cleaned and wetted",
                "Sawdust, binding wire bits and debris removed; formwork oiled or wetted just before concreting."),
            item("engineer_ok", "Engineer has inspected the steel",
                "Written or messaged approval from the site/structural engineer before the pour starts.",
                { critical: true }),
        ],
    },

    /* ── Pour day (repeats) ─────────────────────────────────────────────── */
    {
        key: "pour_day",
        stage: "Any concrete pour",
        title: "Pour day",
        when: "Every concrete pour",
        repeats: true,
        items: [
            item("mix", "Mix is the grade on the drawing",
                "Nominal mix by weight batching where possible; RMC challan shows the grade and the time of batching.",
                { critical: true }),
            item("slump", "Workability checked (slump test)",
                "Slump 75–100 mm for slabs, beams and columns with vibration (IS 456 cl 7.1 Table); do not add water at site to make it flow.",
                { ref: "IS 456 cl 7.1", critical: true }),
            item("no_water", "No extra water added at site",
                "Any water added after batching raises the w/c ratio and cuts strength; reject the load rather than add water.",
                { critical: true }),
            item("vibration", "Concrete vibrated properly",
                "Needle vibrator inserted at about 450 mm spacing, withdrawn slowly; no honeycombing at edges."),
            item("cubes", "Test cubes cast",
                "At least one sample of 3 cubes per pour (more for large pours, IS 456 cl 15.2.2); labelled with date and location; 7- and 28-day tests booked.",
                { ref: "IS 456 cl 15.2" }),
            item("continuous", "Poured without cold joints",
                "Pour continuous; if it must stop, the construction joint is where the engineer allows it (slabs: near the middle third of the span)."),
            item("time", "Placed within the allowed time",
                "Concrete placed before initial set — generally within about 30 minutes of mixing for site mix; RMC within the time on the challan."),
        ],
    },

    /* ── Brickwork & Walls ──────────────────────────────────────────────── */
    {
        key: "brickwork",
        stage: "Brickwork & Walls",
        title: "Masonry",
        when: "Weekly during brickwork",
        items: [
            item("bricks_soaked", "Bricks soaked before laying",
                "Clay bricks soaked in water for about 2 hours (until bubbles stop) so they do not suck water out of the mortar. AAC blocks are only dampened.",
                { ref: "IS 2212" }),
            item("mortar_ratio", "Mortar ratio as specified",
                "Usually 1:6 for 230 mm walls and 1:4 for 115 mm walls; measured with a box, not by shovel count.",
                { ref: "IS 2212" }),
            item("joints", "Joints full and about 10 mm thick",
                "Bed and vertical joints filled completely; thickness around 10 mm, not more than 12 mm."),
            item("plumb_level", "Walls plumb and courses level",
                "Plumb checked every few courses; level with a spirit level or water level.",
                { critical: true }),
            item("height_per_day", "Not built too high in one day",
                "No more than about 1 m (roughly 12 courses) of a wall raised in a day, so the mortar can take the load.",
                { ref: "IS 2212" }),
            item("bond", "Proper bond, no continuous vertical joints",
                "English bond or as specified; vertical joints staggered course to course."),
            item("lintel_bearing", "Lintel bearing adequate",
                "Lintels rest at least 150 mm on the wall on each side of the opening."),
            item("curing_walls", "Brickwork kept wet for 7 days",
                "Walls watered at least twice a day for 7 days after laying."),
        ],
    },

    /* ── Roofing ────────────────────────────────────────────────────────── */
    {
        key: "roofing",
        stage: "Roofing",
        title: "Roof slab and waterproofing",
        when: "After the roof slab cures",
        items: [
            item("roof_slope", "Roof slope to the drains",
                "Screed sloped about 1 in 100 towards outlets; no low spots where water stands.",
                { critical: true }),
            item("rain_outlets", "Rainwater outlets and spouts placed",
                "Outlets sized and placed as per drawing, with a grating; none blocked by debris."),
            item("waterproofing", "Waterproofing applied as specified",
                "Product, number of coats and coverage match the specification; upturned 300 mm onto parapets."),
            item("ponding_test", "Ponding test passed",
                "Roof flooded with about 50 mm of water for 48–72 hours; no damp patches on the ceiling below.",
                { critical: true }),
            item("parapet", "Parapet height and coping",
                "Parapet at least 1 m high where the roof is used (NBC); coping with a drip edge."),
        ],
    },

    /* ── Electrical & Plumbing ──────────────────────────────────────────── */
    {
        key: "services",
        stage: "Electrical & Plumbing",
        title: "Services before plaster",
        when: "Before plastering covers the pipes",
        items: [
            item("wiring_gauge", "Wire sizes as per load",
                "Typically 1.5 sq mm lighting, 2.5 sq mm power sockets, 4 sq mm for AC/geyser circuits; ISI-marked copper."),
            item("earthing", "Earthing provided and tested",
                "Earth pit installed; earth resistance measured (commonly aimed at under about 5 ohms for homes) and recorded.",
                { critical: true }),
            item("mcb_rccb", "MCB and RCCB fitted",
                "Separate MCB per circuit; an RCCB (30 mA) protects socket circuits."),
            item("pipe_pressure", "Water pipes pressure-tested",
                "Pressure test before covering: about 1.5 times the working pressure held for at least 30 minutes with no drop.",
                { critical: true }),
            item("drain_slope", "Drain lines have slope",
                "Horizontal drain pipes fall about 1 in 40 to 1 in 60; every bend has a cleaning access."),
            item("septic", "Septic tank or sewer connection as per design",
                "Septic tank sized for the occupants (IS 2470); vent pipe provided.",
                { ref: "IS 2470" }),
        ],
    },

    /* ── Plastering ─────────────────────────────────────────────────────── */
    {
        key: "plastering",
        stage: "Plastering",
        title: "Plaster",
        when: "Weekly during plastering",
        items: [
            item("surface_prep", "Surface prepared",
                "Joints raked, concrete surfaces hacked or bonded, wall wetted before plaster."),
            item("thickness", "Plaster thickness as specified",
                "Internal walls about 12 mm, external about 18–20 mm (two coats), ceilings 6–10 mm.",
                { ref: "IS 1661" }),
            item("mesh_joints", "Mesh at concrete–brick joints",
                "Chicken mesh over every joint between concrete and brickwork, so the plaster does not crack along it."),
            item("plaster_curing", "Plaster cured for 7 days",
                "Kept wet for at least 7 days; no plastering in direct hot sun without shade.",
                { ref: "IS 1661" }),
            item("level_finish", "Surface true and level",
                "A 2 m straight edge shows no gap more than about 3 mm; corners square."),
        ],
    },

    /* ── Flooring & Tiling ──────────────────────────────────────────────── */
    {
        key: "flooring",
        stage: "Flooring & Tiling",
        title: "Floors and tiles",
        when: "During and after tiling",
        items: [
            item("base_level", "Base levelled and cured",
                "Screed or bed level, cured; bathroom floors slope to the drain."),
            item("tile_level", "Tiles level, joints even",
                "Check with a spirit level; joint widths even, spacers used."),
            item("hollow_tiles", "No hollow-sounding tiles",
                "Tap every tile with a coin or rubber mallet; a hollow sound means a void under it — relay it.",
                { critical: true }),
            item("bathroom_wp", "Bathroom waterproofing before tiles",
                "Waterproof coat on floor and 300 mm up the walls (shower walls higher), tested with a flood test for 24–48 hours."),
            item("skirting", "Skirting and grout complete",
                "Skirting fixed; joints grouted and cleaned."),
        ],
    },

    /* ── Painting & Finishing ───────────────────────────────────────────── */
    {
        key: "finishing",
        stage: "Painting & Finishing",
        title: "Paint and finishing",
        when: "Before final coats",
        items: [
            item("dry_walls", "Walls dry before painting",
                "New plaster allowed to dry (often about 4 weeks); no damp patches."),
            item("putty_primer", "Putty and primer applied",
                "Wall putty sanded smooth, then one coat of primer before finish coats."),
            item("coats", "Finish coats as specified",
                "Usually two finish coats; even colour with no patches or brush marks."),
            item("doors_windows", "Doors and windows operate smoothly",
                "Every shutter opens and closes without catching; locks and stoppers fitted."),
            item("fittings", "Fixtures and fittings installed",
                "Switches, lights, taps and sanitaryware fitted and working."),
        ],
    },

    /* ── Handover ───────────────────────────────────────────────────────── */
    {
        key: "handover",
        stage: "Handover",
        title: "Handover walk",
        when: "Once, before the keys",
        items: [
            item("snags", "Snag list closed",
                "Every snag from the walk-through fixed and rechecked with the owner.",
                { critical: true }),
            item("leaks", "No leaks anywhere",
                "Run every tap and flush; check under sinks and the ceiling below bathrooms after an hour."),
            item("electrical_test", "Every circuit tested",
                "All switches, sockets and MCBs tested; RCCB test button trips it."),
            item("documents", "Documents handed over",
                "Approved plans, structural drawings, warranties, invoices for major items and the completion paperwork."),
            item("clean", "Site cleaned",
                "Debris removed, windows and floors cleaned."),
        ],
    },

    /* ── Weekly safety walk (repeats) ───────────────────────────────────── */
    {
        key: "safety_walk",
        stage: "Any stage",
        title: "Weekly safety walk",
        when: "Every week",
        repeats: true,
        items: [
            item("ppe", "Helmets and shoes worn",
                "Everyone on site in a helmet; safety shoes for anyone handling steel or concrete.",
                { ref: "IS 3696", critical: true }),
            item("edges", "Open edges guarded",
                "Slab edges, stairwells and shafts have a guard rail or barricade.",
                { critical: true }),
            item("scaffold", "Scaffolding tied and boarded",
                "Scaffolding tied to the structure, platforms fully boarded, ladders secured.",
                { ref: "NBC 2016 Part 7" }),
            item("electrical_safety", "Temporary power is safe",
                "No bare joints; cables off the ground and away from water; RCCB on the site board."),
            item("first_aid", "First-aid box stocked",
                "First-aid box on site and someone knows where it is; emergency numbers displayed."),
        ],
    },
];

/** Curing: IS 456 cl 13.5.1. Days the exposed concrete must be kept wet. */
function curingDays(cement, hotWeather) {
    const blended = cement === "ppc" || cement === "psc";
    if (hotWeather) return blended ? 14 : 10;
    return blended ? 10 : 7;
}

/**
 * Formwork stripping, IS 456 cl 11.3.1 — OPC, ambient 15 °C or warmer.
 * For PPC/PSC or cold weather the code says the times "may be suitably
 * modified"; common practice extends them by about half, which is shown as
 * advice, not as the code.
 */
function strippingPlan(elementType, spanM) {
    const span = Number(spanM) || 0;
    switch (elementType) {
        case "column":
        case "wall":
            return [{ part: "Side shuttering (vertical faces)", hours: 24, note: "16–24 hours" }];
        case "slab":
            return [
                { part: "Slab soffit, props left in", days: 3 },
                { part: span > 4.5 ? "Props under slab (span over 4.5 m)" : "Props under slab (span up to 4.5 m)", days: span > 4.5 ? 14 : 7 },
            ];
        case "beam":
            return [
                { part: "Beam sides", hours: 24, note: "16–24 hours" },
                { part: "Beam soffit, props left in", days: 7 },
                { part: span > 6 ? "Props under beam (span over 6 m)" : "Props under beam (span up to 6 m)", days: span > 6 ? 21 : 14 },
            ];
        default:
            return [];
    }
}

/**
 * Cube acceptance — IS 456:2000 cl 16, Table 11 (Amendment 4).
 * One test result = the average of 3 cubes (cl 15.4); individual cubes should
 * be within ±15 % of that average.
 *   M20 and above: individual result ≥ fck − 4; mean of 4 ≥ fck + 4 (or
 *                  fck + 0.825 × standard deviation, whichever is greater).
 *   M15:           ±3 instead of ±4.
 * 7-day results are indicative only (roughly 65 % of fck is commonly
 * expected); they are never an acceptance test.
 */
function cubeVerdict(grade, age, mpas) {
    const fck = Number(String(grade || "").replace(/[^0-9.]/g, "")) || 0;
    const vals = (mpas || []).map(Number).filter((x) => x > 0);
    if (!fck || vals.length === 0) return null;
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    const spreadOk = vals.every((v) => Math.abs(v - avg) <= 0.15 * avg);
    const margin = fck >= 20 ? 4 : 3;
    if (Number(age) >= 28) {
        // Three states, not two. Clearing the individual limit (fck − 4) does
        // not make the concrete its grade: the average of 4 results must also
        // reach fck + 4. Calling 17 N/mm² on M20 a plain "pass" would tell a
        // builder the slab is M20 when it may not be.
        const status = avg >= fck + margin ? "pass" : avg >= fck - margin ? "watch" : "fail";
        const basis = status === "pass"
            ? `28-day result ${avg.toFixed(1)} N/mm² — above fck + ${margin} = ${fck + margin} (IS 456 Table 11)`
            : status === "watch"
                ? `28-day result ${avg.toFixed(1)} N/mm² clears the individual limit (${fck - margin}) but the average of 4 results must reach ${fck + margin} — ask the engineer`
                : `28-day result ${avg.toFixed(1)} N/mm² is below the individual limit of ${fck - margin} (fck ${fck} − ${margin}, IS 456 Table 11) — stop and consult the structural engineer`;
        return {
            avg: Math.round(avg * 10) / 10,
            spreadOk,
            status,
            pass: status !== "fail",
            basis,
        };
    }
    const expected = 0.65 * fck;
    return {
        avg: Math.round(avg * 10) / 10,
        spreadOk,
        status: avg >= expected ? "pass" : "watch",
        pass: avg >= expected,
        indicative: true,
        basis: `7-day result ${avg.toFixed(1)} N/mm²; about ${expected.toFixed(1)} is commonly expected at 7 days (indicative only — 28 days decides)`,
    };
}

module.exports = { TEMPLATES, curingDays, strippingPlan, cubeVerdict };
