/**
 * What must come through a translation untouched, and the checks that prove it did.
 *
 * Before a line goes to a translator, everything that must not change is
 * swapped for a token (TKZ0, TKZ1… — they pass through Sarvam verbatim):
 *   - pattern slots        {n}  {names}  {date}
 *   - money, numbers, units ₹48L  128 mm  85%  7 days  G+1  M20
 *   - IS codes              IS 456  IS 7861
 *   - site words builders say in English (KEEP below)
 * After, the tokens are put back. `checkTranslation` then fails any line where
 * one went missing, the script is wrong, or a button grew too long.
 */

// Words a Telugu, Kannada or Hindi builder says in English on site. Longest first.
const KEEP = [
    "M-sand", "P-sand", "cube test", "cover blocks", "cover block", "shuttering", "centering", "curing", "plastering", "plaster", "putty",
    "slab", "plinth", "footing", "column", "beam", "lintel", "chajja", "parapet", "sump",
    "cement", "steel", "aggregate", "tiles", "plywood", "granite", "marble",
    "site plan", "floor plan", "site", "Vastu", "app",
].sort((a, b) => b.length - a.length);
// names and acronyms — matched with their exact capitals, so "is" is never "IS"
const KEEP_EXACT = ["Bricks Agent", "BricksAgent", "WhatsApp", "BOQ", "RCC", "PCC", "PPC", "OPC", "TMT", "GST", "UPI", "PIN", "BHK", "PDF", "OTP", "SMS", "3D"];

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const KEEP_RE = new RegExp(
    `(?<![A-Za-z0-9])(?:${KEEP_EXACT.map(esc).join("|")}|${KEEP.map((w) => w.replace(/[A-Za-z]/g, (c) => `[${c.toLowerCase()}${c.toUpperCase()}]`)).join("|")})(?![A-Za-z0-9])`,
    "g");

// slots, then money/numbers with their units, then IS codes. A digit inside a
// token or a word (TKZ3, M20) is never taken as a number on its own.
const SLOT_RE = /\{[a-z_][a-z0-9_]*\}/gi;
const NUM_RE = /(₹\s?[\d,]+(?:\.\d+)?(?:\s?(?:L|Cr|K|lakh|crore)(?![A-Za-z]))?|(?<![A-Za-z0-9])IS\s?\d+(?::\d+)?|(?<![A-Za-z0-9])M\d{2}(?!\d)|G\+\d+|(?<![A-Za-z0-9])\d+(?:[.,]\d+)*(?:\s?(?:%|mm|cm|km\/h|°C|°|sq ft|sqft|bags?|kg|tonnes?|m³|am|pm)(?![A-Za-z]))?)/g;

/** Swap what must not change for tokens. Returns { text, map }. */
function protect(text) {
    const map = [];
    const put = (m) => { map.push(m); return `TKZ${map.length - 1}`; };
    let out = String(text);
    out = out.replace(SLOT_RE, put);
    out = out.replace(NUM_RE, (m) => (/\d/.test(m) ? put(m) : m));
    out = out.replace(KEEP_RE, put);
    return { text: out, map };
}

/** Put the tokens back. Unknown or doubled tokens are left for the checks to catch. */
function restore(text, map) {
    return String(text).replace(/TKZ\s?(\d+)/g, (m, i) => (map[Number(i)] != null ? map[Number(i)] : m));
}

const SCRIPT = { te: /[ఀ-౿]/g, kn: /[ಀ-೿]/g, hi: /[ऀ-ॿ]/g };

/** What must be identical on both sides: slots, figures, IS codes, kept words. */
function fixedParts(s) {
    const parts = [];
    const str = String(s);
    for (const m of str.matchAll(SLOT_RE)) parts.push(m[0]);
    // a time may be written the language's way ("2 pm" → "మధ్యాహ్నం 2 గంటలు"): its number must stay
    for (const m of str.matchAll(NUM_RE)) if (/\d/.test(m[0])) parts.push(/(am|pm)$/i.test(m[0]) ? m[0].replace(/\D/g, "") : m[0].replace(/\s/g, ""));
    for (const m of str.matchAll(KEEP_RE)) parts.push(m[0].toLowerCase());
    return parts.sort();
}

/**
 * Fails a translation for anything a reader would trip on. [] = clean.
 * kind: "label" (a button or title — must stay short) or "sentence".
 */
function checkTranslation(en, out, lang, kind = "sentence") {
    const fails = [];
    const o = String(out || "").trim();
    if (!o) return ["empty"];
    if (/TKZ\s?\d/.test(o)) fails.push("token left in the text");
    const a = fixedParts(en), b = fixedParts(o);
    const missing = a.filter((x) => { const i = b.indexOf(x); if (i < 0) return true; b.splice(i, 1); return false; });
    if (missing.length) fails.push(`changed or lost: ${[...new Set(missing)].join(", ")}`);

    // the words that should have been translated, without the kept ones
    const rest = String(en).replace(SLOT_RE, " ").replace(NUM_RE, " ").replace(KEEP_RE, " ").replace(/[^A-Za-z]+/g, " ").trim();
    const script = SCRIPT[lang];
    const native = script ? (o.match(script) || []).length : 0;
    if (script && rest.length >= 3 && native === 0) fails.push("not in the language's script");
    const latinLeft = (o.replace(KEEP_RE, " ").replace(SLOT_RE, " ").match(/[A-Za-z]{3,}/g) || []).filter((w) => !/^TKZ/.test(w));
    if (script && rest.split(" ").length >= 3 && latinLeft.length > Math.max(2, rest.split(" ").length / 2)) fails.push("mostly left in English");

    // an English-letter word that isn't in the English line or the site words is the language typed in
    // English letters ("site lo unnaru") — the script count alone misses it on short lines
    if (script) {
        const source = new Set((String(en).toLowerCase().match(/[a-z][a-z'-]*/g) || []));
        const stray = (o.replace(SLOT_RE, " ").replace(KEEP_RE, " ").match(/[A-Za-z][A-Za-z'-]*/g) || [])
            .filter((w) => !/^TKZ\d*$/.test(w) && !source.has(w.toLowerCase()) && !/^(ok|am|pm|kg|mm|cm|ft|sqft|cft|km|no)$/i.test(w));
        if (stray.length) fails.push(`English letters not from the English line: ${[...new Set(stray)].slice(0, 4).join(", ")}`);
    }
    if (kind === "label" && o.length > Math.max(18, String(en).length * 2.2)) fails.push("too long for a button");
    if (o.split(/\s+/).length > String(en).split(/\s+/).length * 3 + 4) fails.push("much longer than the English");
    return fails;
}

/** A button or title rather than a sentence. */
function kindOf(en) {
    const s = String(en).trim();
    return s.split(/\s+/).length <= 4 && !/[.:;?!]$/.test(s) ? "label" : "sentence";
}

module.exports = { protect, restore, checkTranslation, kindOf, fixedParts, KEEP };
