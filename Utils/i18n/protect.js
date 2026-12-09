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
const KEEP_EXACT = ["Bricks Agent", "BricksAgent", "WhatsApp", "BOQ", "RCC", "PCC", "PPC", "OPC", "TMT", "GSTIN", "GST", "UPI", "PIN", "BHK", "PDF", "OTP", "SMS", "3D", "SBI", "IFSC", "EMI", "PAN"];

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

// A site word written the way builders write it in the language's own script counts as kept:
// "site" as సైట్, "slab" as స్లాబ్. A translated one ("slab" as పైకప్పు, a roof) still fails.
const TRANSLIT = {
    te: {
        site: ["సైట్"], "site plan": ["సైట్ ప్లాన్"], "floor plan": ["ఫ్లోర్ ప్లాన్"], slab: ["స్లాబ్"], cement: ["సిమెంట్"], steel: ["స్టీల్"],
        curing: ["క్యూరింగ్"], plinth: ["ప్లింత్", "ప్లింట్"], footing: ["ఫుటింగ్"], column: ["కాలమ్", "కాలం"], beam: ["బీమ్"], lintel: ["లింటెల్"],
        tiles: ["టైల్స్"], plywood: ["ప్లైవుడ్"], granite: ["గ్రానైట్"], marble: ["మార్బుల్"], aggregate: ["అగ్రిగేట్", "కంకర", "మెటల్", "జెల్లీ"],
        plaster: ["ప్లాస్టర్"], plastering: ["ప్లాస్టరింగ్"], putty: ["పుట్టీ"], shuttering: ["షట్టరింగ్"], centering: ["సెంట్రింగ్", "సెంటరింగ్"],
        parapet: ["పారాపెట్"], sump: ["సంప్"], chajja: ["చజ్జా"], app: ["యాప్"], vastu: ["వాస్తు"], "cube test": ["క్యూబ్ టెస్ట్"],
        "cover blocks": ["కవర్ బ్లాక్స్", "కవర్ బ్లాక్‌లు"], "cover block": ["కవర్ బ్లాక్"], "m-sand": ["ఎం-సాండ్", "ఎం సాండ్"],
    },
};
// English words the glossary keeps in English letters, in any form ("supplier" for "suppliers")
const GLOSSARY_EN = ["supplier", "suppliers", "site", "sites", "quote", "quotes"];

/** What must be identical on both sides: slots, figures, IS codes, kept words. */
function fixedParts(s) {
    const parts = [];
    const str = String(s);
    // a slot glued to a word is an English plural ending ("item{x}" → items): Telugu doesn't need it
    for (const m of str.matchAll(SLOT_RE)) if (!/[A-Za-z]$/.test(str.slice(0, m.index))) parts.push(m[0]);
    // a time may be written the language's way ("2 pm" → "మధ్యాహ్నం 2 గంటలు"), and a unit that is a
    // word ("20 bags" → "20 బస్తాలు") is translated: their number must stay
    for (const m of str.matchAll(NUM_RE)) if (/\d/.test(m[0])) parts.push(/(am|pm|bags?|tonnes?)$/i.test(m[0]) ? m[0].replace(/[^\d.,]/g, "") : m[0].replace(/\s/g, ""));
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
    // a kept word may take an ending: ప్లాస్టర్ → ప్లాస్టరింగ్, సైట్ → సైట్‌లో (the stem without its final ్)
    const lost = missing.filter((x) => !((TRANSLIT[lang] || {})[x] || []).some((t) => o.includes(t) || o.includes(t.replace(/[్್्]$/, ""))));
    if (lost.length) fails.push(`changed or lost: ${[...new Set(lost)].join(", ")}`);
    // English grammar in Telugu words: the passive (…చేయబడింది) and యొక్క ("of") are how a
    // translation reads, never how a builder talks — the judge then writes the natural line
    if (lang === "te") {
        const eng = [];
        if (/[ా-ౌ్ఀ-౿]బడ(ింది|ుతుంది|ుతాయి|్డ[ాది]|ాలి|దు|ును|తాయి)/.test(o)) eng.push("passive voice (…బడింది)");
        if (/యొక్క/.test(o)) eng.push("యొక్క");
        if (eng.length) fails.push(`reads like English: ${eng.join(", ")}`);
    }
    // letters of any other non-Latin script (an Arabic word once slipped into a Telugu line)
    if (SCRIPT[lang]) {
        const other = o.replace(SCRIPT[lang], "").match(/[֐-෿฀-࿿Ѐ-ӿ぀-ヿ一-鿿가-힯]/g);
        if (other) fails.push(`letters from another script: ${[...new Set(other)].slice(0, 5).join("")}`);
    }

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
        const source = (String(en).toLowerCase().match(/[a-z][a-z'-]*/g) || []).concat(GLOSSARY_EN);
        // a form of a word in the line ("supplier" from "suppliers", "years" from "yrs") is not stray
        const fromSource = (w) => source.some((x) => x === w || (Math.min(x.length, w.length) >= 3 && (x.startsWith(w) || w.startsWith(x))));
        const stray = (o.replace(SLOT_RE, " ").replace(KEEP_RE, " ").match(/[A-Za-z][A-Za-z'-]*/g) || [])
            .filter((w) => !/^TKZ\d*$/.test(w) && !fromSource(w.toLowerCase()) && !/^(ok|am|pm|kg|mm|cm|ft|sqft|cft|km|no)$/i.test(w));
        if (stray.length) fails.push(`English letters not from the English line: ${[...new Set(stray)].slice(0, 4).join(", ")}`);
    }
    // Telugu and Kannada words run longer than English ones; a button may be about three times the letters
    const LONGER = { te: 3, kn: 3, hi: 2.6 };
    if (kind === "label" && o.length > Math.max(18, String(en).length * (LONGER[lang] || 2.2))) fails.push("too long for a button");
    if (o.split(/\s+/).length > String(en).split(/\s+/).length * 3 + 4) fails.push("much longer than the English");
    return fails;
}

/** A button or title rather than a sentence. */
function kindOf(en) {
    const s = String(en).trim();
    return s.split(/\s+/).length <= 4 && !/[.:;?!]$/.test(s) ? "label" : "sentence";
}

module.exports = { protect, restore, checkTranslation, kindOf, fixedParts, KEEP };
