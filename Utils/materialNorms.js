/**
 * How much material a piece of work should take — the check behind "2 slabs
 * should have used about 95 bags; 120 were issued".
 *
 * These are the standard site-engineering figures, worked from first
 * principles so every number can be explained:
 *
 *   concrete (nominal mix, IS 456 Table 9 proportions)
 *     dry volume = 1.54 × wet volume (bulking + voids), cement 1440 kg/m³,
 *     one bag = 50 kg, 1 m³ = 35.31 cft
 *     M10 1:3:6 → 4.4 bags/m³   M15 1:2:4 → 6.3   M20 1:1.5:3 → 8.1   M25 1:1:2 → 11.1
 *     (a design mix usually needs less cement — record it as M20 and the
 *     check is simply generous)
 *   steel, kg per m³ of concrete — thumb rules, approximate:
 *     footing 70, slab 80, beam 130, column 160
 *   brickwork, per m³ of 230 mm wall in CM 1:6:
 *     500 bricks (190×90×90 + 10 mm joints), mortar 0.30 m³ dry
 *     → cement 1.24 bags, sand 9.1 cft
 *   plaster, 12 mm in CM 1:4, per 100 sq ft:
 *     wet 0.111 m³ × 1.27 dry → cement 0.81 bag, sand 4.0 cft
 *   tiling: 1 sq ft of tiles per sq ft of floor
 *
 * Wastage is not built in: each material gets an allowance on top (cement 5%,
 * steel 5%, bricks 5%, sand/aggregate 10%, tiles 10%) and only use beyond that
 * is flagged. Builders can still record use with no work detail — those
 * entries are counted in stock but not checked.
 */

const MATERIALS = {
    cement:    { label: "Cement",            unit: "bag",   allowance: 0.05 },
    steel:     { label: "Steel (TMT)",       unit: "kg",    allowance: 0.05 },
    sand:      { label: "Sand / M-sand",     unit: "cft",   allowance: 0.10 },
    aggregate: { label: "Aggregate (jelly)", unit: "cft",   allowance: 0.10 },
    bricks:    { label: "Bricks",            unit: "nos",   allowance: 0.05 },
    blocks:    { label: "Blocks",            unit: "nos",   allowance: 0.05 },
    tiles:     { label: "Tiles",             unit: "sqft",  allowance: 0.10 },
    paint:     { label: "Paint",             unit: "litre", allowance: 0.10 },
};

const CFT = 35.3147;
const DRY = 1.54;
const MIX = { M10: [1, 3, 6], M15: [1, 2, 4], M20: [1, 1.5, 3], M25: [1, 1, 2] };
const STEEL_PER_CUM = { footing: 70, slab: 80, beam: 130, column: 160 };

const round = (n, d = 1) => Math.round(n * 10 ** d) / 10 ** d;

/**
 * Expected quantities for one piece of work.
 *   { type: "concrete", grade: "M20", element: "slab", volume_cum }
 *   { type: "brickwork", volume_cum }            (230 mm wall)
 *   { type: "plaster",   area_sqft }             (12 mm, CM 1:4)
 *   { type: "tiling",    area_sqft }
 * Volume may also be given as length/width/depth in feet.
 * Returns { label, expected: { material: qty }, basis } or throws Error.
 */
function expectedFor(work) {
    const w = work || {};
    let vol = Number(w.volume_cum);
    if (!(vol > 0) && w.length_ft && w.width_ft && w.depth_ft) {
        vol = (Number(w.length_ft) * Number(w.width_ft) * Number(w.depth_ft)) / CFT;
    }
    const area = Number(w.area_sqft);
    switch (w.type) {
        case "concrete": {
            const grade = MIX[w.grade] ? w.grade : "M20";
            if (!(vol > 0)) throw new Error("Give the concrete volume (m³) or its length × width × depth in feet");
            const [c, s, a] = MIX[grade];
            const parts = c + s + a;
            const dry = vol * DRY;
            const exp = {
                cement: round((dry * (c / parts) * 1440) / 50),
                sand: round(dry * (s / parts) * CFT),
                aggregate: round(dry * (a / parts) * CFT),
            };
            const el = STEEL_PER_CUM[w.element] ? w.element : null;
            if (el) exp.steel = Math.round(vol * STEEL_PER_CUM[el]);
            return {
                label: `${grade} concrete${el ? ` — ${el}` : ""}, ${round(vol, 2)} m³`,
                expected: exp,
                basis: `Nominal mix ${c}:${s}:${a}, dry volume ×1.54${el ? `, steel ≈${STEEL_PER_CUM[el]} kg/m³ for a ${el}` : ""}`,
            };
        }
        case "brickwork": {
            if (!(vol > 0)) throw new Error("Give the brickwork volume (m³) or length × height × thickness in feet");
            return {
                label: `Brickwork, ${round(vol, 2)} m³`,
                expected: { bricks: Math.round(vol * 500), cement: round(vol * 1.24), sand: round(vol * 9.1) },
                basis: "230 mm wall in CM 1:6: 500 bricks, 1.24 bags cement and 9.1 cft sand per m³",
            };
        }
        case "plaster": {
            if (!(area > 0)) throw new Error("Give the plastered area in sq ft");
            // 12 mm CM 1:4 inside is the default; outside is usually 20 mm CM 1:6.
            // wet volume × 1.27 (bulking + joints) = dry; cement 1440 kg/m³, 50 kg bags
            const t = [12, 15, 20].includes(Number(w.thickness_mm)) ? Number(w.thickness_mm) : 12;
            const s = { "1:3": 3, "1:4": 4, "1:5": 5, "1:6": 6 }[w.mix] || 4;
            // per 100 sq ft; the 12 mm 1:4 default keeps its published figures exactly
            const dry100 = 100 * 0.09290304 * (t / 1000) * 1.27;
            const [c100, s100] = t === 12 && s === 4 ? [0.81, 4.0] : [(dry100 / (1 + s)) * 28.8, dry100 * (s / (1 + s)) * CFT];
            return {
                label: `${t === 12 && s === 4 ? "Plaster" : `Plaster ${t} mm`}, ${Math.round(area)} sq ft`,
                expected: { cement: round((area / 100) * c100), sand: round((area / 100) * s100) },
                basis: `${t} mm in CM 1:${s}: ${round(c100, 2)} bag cement and ${round(s100, 1)} cft sand per 100 sq ft`,
            };
        }
        case "paint": {
            if (!(area > 0)) throw new Error("Give the painted area in sq ft");
            // emulsion, two finish coats at about 120 sq ft per litre per coat (primer extra)
            return {
                label: `Paint, ${Math.round(area)} sq ft`,
                expected: { paint: round((area * 2) / 120) },
                basis: "Emulsion, 2 coats at ~120 sq ft per litre per coat (primer not included)",
            };
        }
        case "tiling": {
            if (!(area > 0)) throw new Error("Give the tiled area in sq ft");
            return { label: `Tiling, ${Math.round(area)} sq ft`, expected: { tiles: Math.round(area) }, basis: "1 sq ft of tile per sq ft of floor" };
        }
        default:
            throw new Error("work type must be concrete, brickwork, plaster, paint or tiling");
    }
}

/** Compare what was used against what the work should take. */
function checkUse(material, used, expected) {
    if (!(expected > 0)) return null;
    const m = MATERIALS[material];
    const allow = expected * (1 + (m ? m.allowance : 0.1));
    const overPct = Math.round(((used - expected) / expected) * 100);
    return {
        material, used, expected, allowed: round(allow),
        status: used > allow ? "over" : used < expected * 0.7 ? "under" : "ok",
        over_pct: overPct,
    };
}

module.exports = { MATERIALS, MIX, STEEL_PER_CUM, expectedFor, checkUse };
