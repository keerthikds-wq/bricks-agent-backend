/**
 * A spoken name → a spelling-free key, so "सीता", "ಸೀತಾ", "Seetha" and "Sita"
 * all land on the same worker.
 *
 * Supervisors talk in their own language, and the model hands names back in
 * whatever script it heard them — sometimes Devanagari, sometimes Kannada,
 * sometimes a romanised guess. The crew list is typed in English letters.
 * Matching on raw text means a correct "Sita got ₹300" can't be put against
 * Sita, so the advance is dropped to "please check" — safe, but useless.
 *
 * This is deterministic, no AI: the nine main Indic scripts share one Unicode
 * layout (the ISCII order), so one table romanises all of them. Then the key
 * flattens what Indian English spellings vary on — vowel length (ee/i, oo/u),
 * aspiration (th/t, dh/d, bh/b), sh/s, v/w, z/j, doubled letters — and the
 * trailing schwa Hindi drops when spoken ("सुरेश" is "Suresh", not "Suresha").
 */

// offsets within a script block (Devanagari 0x0900, Bengali 0x0980, Gurmukhi
// 0x0A00, Gujarati 0x0A80, Odia 0x0B00, Tamil 0x0B80, Telugu 0x0C00, Kannada
// 0x0C80, Malayalam 0x0D00 — all laid out the same way)
const VOWEL = {
    0x05: "a", 0x06: "aa", 0x07: "i", 0x08: "ii", 0x09: "u", 0x0a: "uu", 0x0b: "ri", 0x0c: "li",
    0x0d: "e", 0x0e: "e", 0x0f: "e", 0x10: "ai", 0x11: "o", 0x12: "o", 0x13: "o", 0x14: "au",
};
const CONS = {
    0x15: "k", 0x16: "kh", 0x17: "g", 0x18: "gh", 0x19: "n", 0x1a: "ch", 0x1b: "chh", 0x1c: "j", 0x1d: "jh", 0x1e: "n",
    0x1f: "t", 0x20: "th", 0x21: "d", 0x22: "dh", 0x23: "n", 0x24: "t", 0x25: "th", 0x26: "d", 0x27: "dh", 0x28: "n", 0x29: "n",
    0x2a: "p", 0x2b: "ph", 0x2c: "b", 0x2d: "bh", 0x2e: "m", 0x2f: "y", 0x30: "r", 0x31: "r", 0x32: "l", 0x33: "l", 0x34: "l",
    0x35: "v", 0x36: "sh", 0x37: "sh", 0x38: "s", 0x39: "h",
    0x58: "q", 0x59: "kh", 0x5a: "g", 0x5b: "z", 0x5c: "d", 0x5d: "rh", 0x5e: "f", 0x5f: "y",
};
const MATRA = {
    0x3e: "aa", 0x3f: "i", 0x40: "ii", 0x41: "u", 0x42: "uu", 0x43: "ri", 0x44: "ri",
    0x45: "e", 0x46: "e", 0x47: "e", 0x48: "ai", 0x49: "o", 0x4a: "o", 0x4b: "o", 0x4c: "au",
    0x57: "au", 0x62: "li", 0x63: "li",
};
const VIRAMA = 0x4d;
const SIGN = { 0x01: "n", 0x02: "n", 0x03: "h" };

const blockOf = (cp) => (cp >= 0x0900 && cp <= 0x0d7f ? cp & ~0x7f : null);
// scripts whose languages drop a word's final inherent "a" when spoken
// (Hindi/Marathi, Bengali, Punjabi, Gujarati); Telugu, Kannada, Tamil and
// Malayalam keep it — సీత is "Seeta", and they mark a bare consonant with virama
const DROPS_FINAL_A = new Set([0x0900, 0x0980, 0x0a00, 0x0a80]);
const TAMIL = 0x0b80;

/** Any Indic-script text → plain Latin letters (Latin passes through). */
function romanise(text) {
    let out = "";
    let pendingA = false; // a consonant's inherent "a", not yet confirmed
    let script = null;
    const flush = () => { if (pendingA) out += "a"; pendingA = false; };
    for (const ch of String(text || "")) {
        const cp = ch.codePointAt(0);
        const base = blockOf(cp);
        if (base === null) {
            // word ends: Hindi drops the final inherent vowel, Telugu keeps it
            if (pendingA && !DROPS_FINAL_A.has(script)) out += "a";
            pendingA = false;
            out += ch;
            continue;
        }
        const o = cp - base;
        script = base;
        if (CONS[o] !== undefined) { flush(); out += base === TAMIL && o === 0x1a ? "s" : CONS[o]; pendingA = true; }
        else if (MATRA[o] !== undefined) { pendingA = false; out += MATRA[o]; }
        else if (o === VIRAMA) { pendingA = false; }
        else if (VOWEL[o] !== undefined) { flush(); out += VOWEL[o]; }
        else if (SIGN[o] !== undefined) { flush(); out += SIGN[o]; }
        // nukta, avagraha, digits, punctuation inside the block: ignored
    }
    if (pendingA && !DROPS_FINAL_A.has(script)) out += "a";
    return out;
}

/** The spelling-free key a name is matched on. */
function nameKey(text) {
    let s = romanise(text).toLowerCase().replace(/[^a-z ]+/g, " ");
    s = s
        .replace(/([b-df-hj-np-tv-z])\1+/g, "$1") // doubled consonants first (Rameshh, Sitta); vowels wait for ee→i
        .replace(/chh|ch/g, "c")
        .replace(/([kgjtdpbrc])h/g, "$1")
        .replace(/sh/g, "s")
        .replace(/ph/g, "f")
        .replace(/w/g, "v")
        .replace(/z/g, "j")
        .replace(/ee|ii|ie|ey$/g, "i")
        .replace(/oo|uu|ou/g, "u")
        .replace(/aa/g, "a")
        .replace(/([a-z])\1+/g, "$1")
        .replace(/y\b/g, "i");
    return s.replace(/\s+/g, " ").trim();
}

module.exports = { romanise, nameKey };
