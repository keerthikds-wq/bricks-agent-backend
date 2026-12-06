/**
 * Matching what builders type on a bill to the materials we track — shared by
 * the material intelligence screen (Controller/materials_intel) and the Builder
 * Book (Utils/builderBook), so the two can never classify a line differently.
 */

/**
 * Free-text bill lines to tracked materials.
 *
 * Builders type "OPC 53 grade", "TMT 12mm", "River sand". Matching is by
 * keyword and deliberately conservative: an unmatched line is left out rather
 * than forced into the nearest bucket, because a wrong match silently corrupts
 * the average rate this whole endpoint turns on.
 */
const KEYWORDS = {
    cement: ["cement", "opc", "ppc"],
    steel: ["steel"],
    tmt_bars: ["tmt", "rebar", "reinforcement"],
    bricks: ["brick", "block"],
    sand: ["sand"],
    aggregate: ["aggregate", "jelly", "metal", "gravel"],
    tiles: ["tile", "vitrified", "granite"],
    paint: ["paint", "emulsion", "primer"],
    plywood: ["plywood", "ply", "board"],
};

function classify(name) {
    const s = String(name || "").toLowerCase();
    if (!s) return null;
    // Longest keyword first, so "tmt bars" is not swallowed by "steel" and
    // "plywood" is not matched as "ply" in a different product.
    let best = null, bestLen = 0;
    for (const [material, words] of Object.entries(KEYWORDS)) {
        for (const w of words) {
            if (s.includes(w) && w.length > bestLen) {
                best = material;
                bestLen = w.length;
            }
        }
    }
    return best;
}


/**
 * Are two unit strings measuring the same thing?
 *
 * This guard exists because the first run without it reported the builder as
 * paying 7882% over market on steel. Nothing was wrong with the arithmetic: the
 * market price was ₹52 per KG and the bill line was ₹4,150 per BUNDLE. Dividing
 * one by the other is meaningless, and it was being shown as the headline
 * "you are overpaying" figure — a number that would destroy trust in the whole
 * screen on first sight.
 *
 * Comparison is by normalised keyword rather than exact string, because "bag",
 * "per 50kg bag" and "bags" are the same unit written three ways. When the
 * units genuinely differ the variance is withheld, not guessed at: converting
 * bundles to kilos needs a weight this app does not hold.
 */
const UNIT_ALIASES = [
    ["bag", ["bag", "bags", "sack"]],
    ["kg", ["kg", "kgs", "kilogram"]],
    ["ton", ["ton", "tonne", "mt", "quintal"]],
    ["piece", ["pc", "pcs", "piece", "nos", "no.", "unit"]],
    ["litre", ["litre", "liter", "ltr", "l"]],
    ["sqft", ["sqft", "sq ft", "sq.ft", "sq. ft", "square feet", "sft"]],
    ["cft", ["cft", "cu ft", "cubic feet"]],
    ["bundle", ["bundle", "coil", "roll"]],
    ["load", ["load", "trip", "tractor", "lorry"]],
];

function normaliseUnit(u) {
    let s = String(u || "").toLowerCase().replace(/[^a-z0-9 .]/g, " ").trim();
    if (!s) return null;

    // Market prices are written "per 50kg bag"; bill lines say "bag". Strip the
    // leading "per" and any pack qualifier so the two forms of the same unit
    // compare equal — otherwise the guard above rejects every real comparison
    // and the feature silently reports nothing at all, which is a quieter way
    // of being broken than showing a wrong number but broken all the same.
    s = s.replace(/^per\s+/, "");
    s = s.replace(/\b\d+\s*(kg|g|ml|l|ltr|litre|mm|cm|ft|inch)\b/g, " ");
    s = s.replace(/\s+/g, " ").trim();
    if (!s) return null;
    for (const [canonical, words] of UNIT_ALIASES) {
        for (const w of words) {
            // Word-boundary match, so "l" does not match inside "load".
            if (new RegExp(`(^|[^a-z])${w.replace(".", "\\.")}([^a-z]|$)`).test(s)) {
                return canonical;
            }
        }
    }
    return s;
}

function unitsComparable(a, b) {
    const x = normaliseUnit(a);
    const y = normaliseUnit(b);
    if (!x || !y) return false;
    return x === y;
}

/**
 * A pack or bulk unit as so many base units, so its price can be read per base
 * unit: "per 1000 pcs" / "1000 nos" → 1000 pieces; a brass of sand → 100 cft.
 * Returns { unit, per } (per = base units in one of these) or null when the
 * unit is already a base unit or cannot be converted honestly.
 */
function packOf(u) {
    const s = String(u || "").toLowerCase().replace(/^per\s+/, "").trim();
    const m = s.match(/^(\d{2,5})\s*(pcs|pc|nos|no\.?|pieces|bricks|blocks|units?)\b/);
    if (m) return { unit: "piece", per: Number(m[1]) };
    if (/\bbrass\b/.test(s)) return { unit: "cft", per: 100 };
    return null;
}

module.exports = { KEYWORDS, UNIT_ALIASES, classify, normaliseUnit, unitsComparable, packOf };
