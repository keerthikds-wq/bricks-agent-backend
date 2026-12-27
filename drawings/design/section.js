/** Concrete section formulas, limit state. N, mm in; kNm and kN out where named so. */
const { val, devLength } = require("../codes");
const PI4 = Math.PI / 4;
const barArea = (d) => PI4 * d * d;
/** The balanced moment (kNm): the most a section takes with steel on one side only. */
function momentLimit(b, d, fck, fy) { const k = val("xuMax")[fy]; return (0.36 * k * (1 - 0.42 * k) * fck * b * d * d) / 1e6; }
/** Steel needed for a moment (kNm); null when the section is too small. */
function steelFor(M, b, d, fck, fy) {
    M = Math.abs(M);
    if (M < 1e-6) return 0;
    if (M > momentLimit(b, d, fck, fy)) return null;
    return ((0.5 * fck) / fy) * (1 - Math.sqrt(1 - (4.6 * M * 1e6) / (fck * b * d * d))) * b * d;
}
/** What a section with this steel carries, kNm. */
function capacity(As, b, d, fck, fy) { const xu = Math.min((0.87 * fy * As) / (0.36 * fck * b), val("xuMax")[fy] * d); return (0.87 * fy * As * (d - 0.42 * xu)) / 1e6; }
/** Shear the concrete carries, N/mm² (the formula behind Table 19 of IS 456). */
function tauC(pt, fck) { pt = Math.min(3, Math.max(0.15, pt)); const be = Math.max(1, (0.8 * fck) / (6.89 * pt)); return (0.85 * Math.sqrt(0.8 * fck) * (Math.sqrt(1 + 5 * be) - 1)) / (6 * be); }
/** How much a slab or beam's allowed span/depth rises with little steel (Fig. 4 of IS 456). */
function slimmer(fs, pt) { const q = 0.225 + 0.00322 * fs - 0.625 * Math.log10(1 / pt); return q < 0.5 ? 2 : Math.min(2, 1 / q); }
/** Steel per metre of bars at a spacing (mm): mm²/m. */
const perMetre = (dia, spacing) => (barArea(dia) * 1000) / spacing;

/**
 * Axial load and moment a column carries together. bars: [[distance from the squeezed face, area]].
 * → [[P kN, M kNm] …] from pure bending to full squeeze.
 */
function interaction(b, h, bars, fck, fy) {
    const fyd = 0.87 * fy, Es = val("Es"), pts = [], n = 40;
    const conc = (e) => (e <= 0 ? 0 : e >= 0.002 ? 0.446 * fck : 0.446 * fck * (e / 0.002) * (2 - e / 0.002));
    for (const r of [0.06, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.2, 1.35, 1.5, 2, 3, 6, 40]) {
        const xu = r * h, top = r <= 1 ? val("ultStrain") : 0.002 / (1 - (3 * h) / (7 * xu)), at = (y) => (top * (xu - y)) / xu;
        let P = 0, M = 0;
        for (let i = 0; i < n; i++) { const y = ((i + 0.5) * h) / n, F = (conc(at(y)) * b * h) / n; P += F; M += F * (h / 2 - y); }
        for (const [y, a] of bars) { const e = at(y), s = Math.sign(e) * Math.min(Math.abs(e) * Es, fyd) - conc(e), F = s * a; P += F; M += F * (h / 2 - y); }
        pts.push([P / 1e3, M / 1e6]);
    }
    return pts.sort((p, q) => p[0] - q[0]);
}
function momentAt(curve, P) {
    if (P <= curve[0][0]) return curve[0][1];
    for (let i = 1; i < curve.length; i++) if (P <= curve[i][0]) { const [a, b] = [curve[i - 1], curve[i]]; return a[1] + ((b[1] - a[1]) * (P - a[0])) / (b[0] - a[0] || 1); }
    return 0;
}
module.exports = { barArea, momentLimit, steelFor, capacity, tauC, slimmer, perMetre, interaction, momentAt, devLength };
