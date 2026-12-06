/**
 * Keep a model's words to the facts it was given.
 *
 * The model phrases; it never supplies a figure. A sentence (or a line of a
 * report) that carries a rupee amount or a percentage the facts don't contain
 * is dropped rather than shown — a builder who reads an invented "₹4L is
 * pending" and acts on it once never trusts the app again. Lifted from the
 * cash-flow advice (Controller/forecast), where it started.
 *
 * Figures are compared by VALUE, not by how they are written: "₹4.2L",
 * "₹4,20,000" and a fact of 420000 are the same number (within 0.5%, for a
 * rounded lakh), so a correct answer in the builder's own way of writing it is
 * kept, and the facts can be prose or JSON.
 */

const AMOUNT = /₹\s?([\d,]+(?:\.\d+)?)\s*(L\b|lakhs?\b|Cr\b|crores?\b|k\b)?/gi;
const PERCENT = /(\d+(?:\.\d+)?)\s?%/g;
const NUMBER = /\d[\d,]*(?:\.\d+)?/g;

const SCALE = { l: 1e5, lakh: 1e5, lakhs: 1e5, cr: 1e7, crore: 1e7, crores: 1e7, k: 1e3 };

/** The rupee amounts and percentages a text quotes, as numbers. */
function claimsIn(text) {
    const s = String(text || "");
    const out = [];
    for (const m of s.matchAll(AMOUNT)) {
        const v = parseFloat(m[1].replace(/,/g, "")) * (m[2] ? SCALE[m[2].toLowerCase()] || 1 : 1);
        if (isFinite(v)) out.push(v);
    }
    for (const m of s.matchAll(PERCENT)) out.push(parseFloat(m[1]));
    return out;
}

/** Every number the facts contain (rupees, counts, percentages — written any way). */
function numbersIn(text) {
    const out = [];
    for (const m of String(text || "").matchAll(NUMBER)) {
        const v = parseFloat(m[0].replace(/,/g, ""));
        if (isFinite(v)) out.push(v);
    }
    for (const v of claimsIn(text)) out.push(v);   // "₹4.2L" in the facts is 420000 too
    return out;
}

const close = (a, b) => (a === b) || (b !== 0 && Math.abs(a - b) / Math.abs(b) <= 0.005);
const grounded = (claim, known) => known.some((k) => close(claim, k));

/**
 * @param text   what the model wrote
 * @param facts  what the model was given (prose or JSON)
 * @param mode   "sentence" (prose) or "line" (a report: markdown lines)
 * @returns { text, dropped }
 */
function keepGrounded(text, facts, mode = "sentence") {
    const known = numbersIn(facts);
    const parts = mode === "line" ? String(text || "").split(/\n/) : String(text || "").split(/(?<=[.!?])\s+/);
    let dropped = 0;
    const kept = parts.filter((p) => {
        const ok = claimsIn(p).every((c) => grounded(c, known));
        if (!ok) dropped++;
        return ok;
    });
    return { text: kept.join(mode === "line" ? "\n" : " ").trim(), dropped };
}

/** The same check over a list of strings (e.g. JSON arrays a model returned). */
function keepGroundedList(items, facts) {
    const known = numbersIn(facts);
    return (Array.isArray(items) ? items : []).filter((s) => typeof s === "string" && claimsIn(s).every((c) => grounded(c, known)));
}

module.exports = { keepGrounded, keepGroundedList, claimsIn, numbersIn };
