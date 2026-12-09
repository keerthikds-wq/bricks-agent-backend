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
const ctx = new Map();     // key -> { where: Set, as: Set, slots: {} } — what the translator needs to read it right
let appFiles = 0, serverFiles = 0;

// "view/Money/add_entry_sheet.dart" -> "Money › add entry sheet"
const screenOf = (f, base) => path.relative(base, f).split(path.sep).filter((p) => !/^(view|lib|widgets|Controller|Utils)$/.test(p))
    .map((p) => p.replace(/\.(dart|js)$/, "").replace(/_/g, " ")).join(" › ");
const AS = [
    [/(hintText|hint):\s*$/, "hint inside an input box"], [/labelText:\s*$/, "label of an input box"],
    [/showToast\(\s*$/, "short message after an action"], [/subtitle:\s*$/, "line under a title"], [/title:\s*$/, "title"],
    [/label:\s*$/, "label or button"], [/tooltip:\s*$/, "tooltip"], [/Text\(\s*$/, "text on screen"],
];
function note(key, f, base, before, after) {
    if (!ctx.has(key)) ctx.set(key, { where: new Set(), as: new Set(), slots: {} });
    const c = ctx.get(key);
    if (c.where.size < 3) c.where.add(screenOf(f, base));
    const a = AS.find(([re]) => re.test(before));
    if (a) c.as.add(a[1]);
    // what fills each {slot}: the expression after the line, e.g. {'date': day.format(d)}
    const m = /^\s*,\s*\{([^]*?)\}\s*\)/.exec(after);
    if (m) {
        for (const s of m[1].matchAll(/['"]?([A-Za-z_][A-Za-z0-9_]*)['"]?\s*:\s*([^,]+(?:\([^()]*\))?)/g)) {
            if (!c.slots[s[1]]) c.slots[s[1]] = s[2].trim().slice(0, 60);
        }
    }
}
for (const f of walk(APP, ".dart")) {
    appFiles++;
    // comments are not on screen (and a doc example is not a string to translate)
    const src = fs.readFileSync(f, "utf8").replace(/^\s*\/\/.*$/gm, "");
    // tr('…') — and tr('first part ' 'second part'), which Dart joins into one line
    for (const m of src.matchAll(new RegExp(`\\btr\\(\\s*((?:${LIT}\\s*)+)[,)]`, "g"))) {
        let key = "";
        for (const p of m[1].matchAll(new RegExp(LIT, "g"))) key += unescape(p[1] != null ? p[1] : p[2]);
        if (key.trim() && !found.has(key)) found.set(key, "app");
        if (key.trim()) note(key, f, APP, src.slice(Math.max(0, m.index - 40), m.index), src.slice(m.index + m[0].length - 1, m.index + m[0].length + 200));
    }
}
for (const dir of ["Controller", "Utils"]) {
    for (const f of walk(path.join(ROOT, dir), ".js")) {
        serverFiles++;
        const src = fs.readFileSync(f, "utf8").replace(/^\s*(\/\/|\*).*$/gm, "");
        if (!/require\(["']\.\.\/Utils\/i18n["']\)|require\(["']\.\/i18n["']\)/.test(src)) continue;
        const add = (key, at) => {
            if (!key.trim()) return;
            if (at != null) note(key, f, ROOT, "", src.slice(at, at + 200));
            if (!found.has(key)) found.set(key, "server");
            else if (found.get(key) === "app") found.set(key, "both");
        };
        const lit = (m, i) => unescape(m[i] != null ? m[i] : m[i + 1]);
        // t(lang, "…"), T("…"), and N(n, "one …", "many …")
        for (const m of src.matchAll(new RegExp(`\\b(?:t\\(\\s*[A-Za-z_.]+\\s*,|T\\()\\s*${LIT}`, "g"))) add(lit(m, 1), m.index + m[0].length);
        for (const m of src.matchAll(new RegExp(`\\bN\\([^,()]+,\\s*${LIT}\\s*,\\s*${LIT}`, "g"))) { add(lit(m, 1)); add(lit(m, 3)); }
        // lines declared in tables, marked L("…") (Utils/i18n)
        for (const m of src.matchAll(new RegExp(`\\bL\\(\\s*${LIT}`, "g"))) add(lit(m, 1), m.index);
        // the labels the steps and phases are declared with
        for (const m of src.matchAll(new RegExp(`\\blabel:\\s*${LIT}`, "g"))) {
            add(lit(m, 1), m.index);
            const c = ctx.get(lit(m, 1));
            // in the steps engine these are the names of a site's steps and its five phases
            const near = src.slice(m.index, m.index + 120);
            if (c && /^label:\s*"[^"]*"\s*\}/.test(near)) c.as.add("name of a phase of building a house (planning, design, money, buying, construction)");
            else if (c && /^label:\s*"[^"]*",\s*phase:/.test(near)) c.as.add("name of a step in building a house");
        }
    }
}

const list = [...found.entries()].sort((a, b) => a[0].localeCompare(b[0]))
    // a piece of a sentence built in parts (" the sum of ") can't be translated on its own —
    // word order differs — so it is marked and never served until a reader approves it
    .map(([key, origin]) => {
        const c = ctx.get(key);
        const out = { key, origin, kind: /^\s|\s$/.test(key) ? "fragment" : kindOf(key) };
        if (c) {
            if (c.where.size) out.where = [...c.where];
            if (c.as.size) out.as = [...c.as];
            if (Object.keys(c.slots).length) out.slots = c.slots;
        }
        return out;
    });
fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(path.join(DIR, "strings.json"), JSON.stringify(list, null, 1) + "\n");
const by = list.reduce((a, x) => ((a[x.origin] = (a[x.origin] || 0) + 1), a), {});
console.log(`${list.length} strings (${JSON.stringify(by)}) from ${appFiles} app files and ${serverFiles} server files → i18n/strings.json`);
