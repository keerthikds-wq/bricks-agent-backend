/**
 * Lengths are whole numbers of 1/16 inch, everywhere in the engine.
 *
 * Indian house plans are thought out in feet and inches: a 4½" wall, a half of it on each side
 * of a line, a grid at 15'-10½". All of those are whole sixteenths, so parts always add up to
 * the overall size exactly. In whole millimetres a 4½" wall is 114.3 and they would not.
 * Millimetres and metres appear only at the edges: design formulas, and the metric option.
 */
const PER_INCH = 16;
const inch = (v) => Math.round(v * PER_INCH);
const feet = (v) => Math.round(v * 12 * PER_INCH);
const mm = (u) => (u * 25.4) / PER_INCH;
const m = (u) => mm(u) / 1000;
const fromMm = (v) => Math.round((v / 25.4) * PER_INCH);
const toFeet = (u) => u / (12 * PER_INCH);
const toInch = (u) => u / PER_INCH;

const FR = { 0: "", 2: "⅛", 4: "¼", 6: "⅜", 8: "½", 10: "⅝", 12: "¾", 14: "⅞" };
/** 12'-7½" — the exact length, never rounded in silence (an odd sixteenth is written out). */
function ft(u) {
    const s = u < 0 ? "-" : "", a = Math.abs(Math.round(u));
    const f = Math.floor(a / 192), rest = a - f * 192, n = Math.floor(rest / 16), k = rest - n * 16;
    const frac = k in FR ? FR[k] : ` ${k}/16`;
    if (!f) return `${s}${n || !k ? n : ""}${frac}"`;
    return `${s}${f}'-${n}${frac}"`;
}
const metres = (u) => `${m(u).toFixed(2)} m`;
const len = (u, units) => (units === "metric" ? metres(u) : ft(u));
const sqft = (u2) => u2 / (192 * 192);
const sqm = (u2) => u2 * ((0.0254 / PER_INCH) ** 2);

module.exports = { PER_INCH, inch, feet, mm, m, fromMm, toFeet, toInch, ft, metres, len, sqft, sqm };
