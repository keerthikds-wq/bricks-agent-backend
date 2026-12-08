/**
 * Collect every English string the app shows into i18n/strings.json.
 *
 *   node scripts/i18n_extract.js [path/to/app/lib]
 *
 * App:    tr('…') and tr("…") literals in the Flutter app (default ../bricks_agent/lib)
 * Server: t(lang, "…") / t(L, '…') patterns in this repo's Controller/ and Utils/
 *
 * Keys are the English text itself. Existing entries are kept; new ones are
 * added; ones no longer in the code are dropped from the master list (their
 * translations stay in <lang>.json, unused, in case the line comes back).
 */
const fs = require("fs");
const path = require("path");
const { DIR } = require("../Utils/i18n");
const { kindOf } = require("../Utils/i18n/protect");

const ROOT = path.join(__dirname, "..");
const APP = process.argv[2] || path.join(ROOT, "..", "bricks_agent", "lib");

function walk(dir, ext, out = []) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) { if (!/node_modules|\.git|build/.test(e.name)) walk(p, ext, out); }
        else if (p.endsWith(ext)) out.push(p);
    }
    return out;
}

const unescape = (s) => s.replace(/\\n/g, "\n").replace(/\\(['"\\$])/g, "$1");
// a single- or double-quoted literal, possibly with escapes; no ${} (those are slots written as {x})
const LIT = `(?:'((?:[^'\\\\]|\\\\.)*)'|"((?:[^"\\\\]|\\\\.)*)")`;

const found = new Map();   // key -> origin
let appFiles = 0, serverFiles = 0;
for (const f of walk(APP, ".dart")) {
    appFiles++;
    // comments are not on screen (and a doc example is not a string to translate)
    const src = fs.readFileSync(f, "utf8").replace(/^\s*\/\/.*$/gm, "");
    // tr('…') — and tr('first part ' 'second part'), which Dart joins into one line
    for (const m of src.matchAll(new RegExp(`\\btr\\(\\s*((?:${LIT}\\s*)+)[,)]`, "g"))) {
        let key = "";
        for (const p of m[1].matchAll(new RegExp(LIT, "g"))) key += unescape(p[1] != null ? p[1] : p[2]);
        if (key.trim() && !found.has(key)) found.set(key, "app");
    }
}
for (const dir of ["Controller", "Utils"]) {
    for (const f of walk(path.join(ROOT, dir), ".js")) {
        serverFiles++;
        const src = fs.readFileSync(f, "utf8").replace(/^\s*(\/\/|\*).*$/gm, "");
        if (!/require\(["']\.\.\/Utils\/i18n["']\)|require\(["']\.\/i18n["']\)/.test(src)) continue;
        const add = (key) => {
            if (!key.trim()) return;
            if (!found.has(key)) found.set(key, "server");
            else if (found.get(key) === "app") found.set(key, "both");
        };
        const lit = (m, i) => unescape(m[i] != null ? m[i] : m[i + 1]);
        // t(lang, "…"), T("…"), and N(n, "one …", "many …")
        for (const m of src.matchAll(new RegExp(`\\b(?:t\\(\\s*[A-Za-z_.]+\\s*,|T\\()\\s*${LIT}`, "g"))) add(lit(m, 1));
        for (const m of src.matchAll(new RegExp(`\\bN\\([^,()]+,\\s*${LIT}\\s*,\\s*${LIT}`, "g"))) { add(lit(m, 1)); add(lit(m, 3)); }
        // the labels the steps and phases are declared with
        for (const m of src.matchAll(new RegExp(`\\blabel:\\s*${LIT}`, "g"))) add(lit(m, 1));
    }
}

const list = [...found.entries()].sort((a, b) => a[0].localeCompare(b[0]))
    // a piece of a sentence built in parts (" the sum of ") can't be translated on its own —
    // word order differs — so it is marked and never served until a reader approves it
    .map(([key, origin]) => ({ key, origin, kind: /^\s|\s$/.test(key) ? "fragment" : kindOf(key) }));
fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(path.join(DIR, "strings.json"), JSON.stringify(list, null, 1) + "\n");
const by = list.reduce((a, x) => ((a[x.origin] = (a[x.origin] || 0) + 1), a), {});
console.log(`${list.length} strings (${JSON.stringify(by)}) from ${appFiles} app files and ${serverFiles} server files → i18n/strings.json`);
