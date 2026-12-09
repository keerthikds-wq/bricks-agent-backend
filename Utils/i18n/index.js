/**
 * The app's languages, served from reviewed files in i18n/.
 *
 *   i18n/strings.json       every English string and pattern (scripts/i18n_extract.js)
 *   i18n/<lang>.json        { english: { text, status, … } } (scripts/i18n_translate.js)
 *   i18n/<lang>.review.json the reader's corrections — always win, never overwritten
 *
 * Only lines that passed every check, or that a reader approved, are served.
 * Anything else falls back to English: a builder sees a correct English line
 * rather than a wrong Telugu one.
 *
 * t(lang, pattern, vars) is how the server writes a line in the builder's
 * language: the pattern was translated and checked once, and the numbers and
 * names are filled in after.
 */
const fs = require("fs");
const path = require("path");

const DIR = process.env.I18N_DIR || path.join(__dirname, "..", "..", "i18n");
const LANGS = { en: "English", te: "తెలుగు", kn: "ಕನ್ನಡ", hi: "हिन्दी" };
const SERVED = new Set(["pass", "approved"]);

const cache = new Map();   // lang -> { at, strings: Map }
const db = new Map();      // lang -> { at, entries: { english: { text, status } } } — what the server job stored
const loading = new Set();

function readJson(file, fallback) {
    try { return JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8")); } catch (_) { return fallback; }
}

/** Reload the stored translations for a language (in the background; the next read sees them). */
async function refreshDb(lang) {
    if (loading.has(lang)) return;
    loading.add(lang);
    try {
        const Translation = require("../../Model/Translation");
        const rows = await Translation.find({ lang, status: { $in: ["pass", "review"] } }).select("key text status").lean();
        db.set(lang, { at: Date.now(), entries: Object.fromEntries(rows.map((r) => [r.key, { text: r.text, status: r.status }])) });
        cache.delete(lang);
    } catch (_) {
        // no database (a script, or a test without one): the files alone are served
    } finally {
        loading.delete(lang);
    }
}

/** english -> translated, for lines that may be shown. Re-read at most once a minute. */
function stringsFor(lang) {
    if (!LANGS[lang] || lang === "en") return new Map();
    const d = db.get(lang);
    if (!d || Date.now() - d.at > 60000) refreshDb(lang);
    const hit = cache.get(lang);
    if (hit && Date.now() - hit.at < 60000) return hit.strings;
    // the repo's file first, then what the server job stored, then the reader's word over both
    const all = { ...readJson(`${lang}.json`, {}), ...((d && d.entries) || {}) };
    const review = readJson(`${lang}.review.json`, {});
    const strings = new Map();
    for (const [en, e] of Object.entries(all)) if (e && SERVED.has(e.status) && e.text) strings.set(en, e.text);
    // the reader's word is final: a corrected text, "ok" to approve the machine's, or "en" to keep English
    for (const [en, v] of Object.entries(review)) {
        if (v === "ok" && all[en] && all[en].text) strings.set(en, all[en].text);
        else if (v === "en") strings.delete(en);
        else if (typeof v === "string" && v.trim()) strings.set(en, v.trim());
    }
    cache.set(lang, { at: Date.now(), strings });
    return strings;
}

const fill = (s, vars) => String(s).replace(/\{([a-z_][a-z0-9_]*)\}/gi, (m, k) => (vars && vars[k] != null ? String(vars[k]) : m));

/** A line in the builder's language: the checked pattern, with today's figures put in. */
function t(lang, pattern, vars) {
    const tr = lang && lang !== "en" ? stringsFor(lang).get(pattern) : null;
    return fill(tr || pattern, vars);
}

/** The caller's language: the app's x-lang header, else their saved choice, else English. */
function langOf(req) {
    const h = String((req && req.get && req.get("x-lang")) || "").toLowerCase();
    if (LANGS[h]) return h;
    const u = req && (req.userDoc || req.user);
    return u && LANGS[u.language] ? u.language : "en";
}

function clearCache() { cache.clear(); db.clear(); }

/** Marks a line declared in a table for translation (scripts/i18n_extract reads it); returns it unchanged. */
const L = (s) => s;

module.exports = { L, t, fill, langOf, stringsFor, refreshDb, LANGS, DIR, clearCache, readJson };
