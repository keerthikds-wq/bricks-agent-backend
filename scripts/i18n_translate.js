/**
 * Translate the app's strings into one language on THIS machine, into i18n/<lang>.json.
 * (On the server the same pipeline runs as a job: POST /api/i18n/run/:lang.)
 *
 *   node scripts/i18n_translate.js te              # new / failed lines only
 *   node scripts/i18n_translate.js te --redo       # everything not yet approved
 *   node scripts/i18n_translate.js te --report     # counts only, no calls
 *   node scripts/i18n_translate.js te --from-server  # pull what the server job stored
 *
 * Needs SARVAM_API_KEY (and RAPIDROUTER_API_KEY or GROQ_API_KEY for the judge) in .env.
 * Writes after every batch, so it can be stopped and re-run.
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { DIR, LANGS } = require("../Utils/i18n");
const pipeline = require("../Utils/i18n/pipeline");

const lang = process.argv[2];
const REDO = process.argv.includes("--redo");
const REPORT = process.argv.includes("--report");
const FROM_SERVER = process.argv.includes("--from-server");
if (!pipeline.CODES[lang]) { console.error("usage: node scripts/i18n_translate.js te|kn|hi [--redo|--report|--from-server]"); process.exit(1); }

const file = path.join(DIR, `${lang}.json`);
const master = JSON.parse(fs.readFileSync(path.join(DIR, "strings.json"), "utf8"));
const out = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
const save = () => fs.writeFileSync(file, JSON.stringify(Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]])), null, 1) + "\n");

function report() {
    const counts = {};
    for (const k of master.map((m) => m.key)) { const s = out[k] ? out[k].status : "missing"; counts[s] = (counts[s] || 0) + 1; }
    console.log(`${LANGS[lang]}: ${master.length} strings —`, counts);
}

(async () => {
    if (REPORT) return report();
    if (FROM_SERVER) {
        const base = process.env.API_BASE || "https://bricks-agent-backend-oulg.onrender.com";
        const r = await fetch(`${base}/api/i18n/export/${lang}`);
        const j = await r.json();
        for (const [k, e] of Object.entries(j.data || {})) if (!out[k] || out[k].status !== "approved") out[k] = e;
        save();
        return report();
    }
    if (!pipeline.sarvamReady()) { console.error("SARVAM_API_KEY is not set in .env"); process.exit(1); }
    const todo = master.filter((m) => !out[m.key] || (out[m.key].status !== "approved" && (REDO || out[m.key].status === "error")));
    console.log(`${LANGS[lang]}: ${todo.length} to translate of ${master.length}`);
    for (let i = 0; i < todo.length; i += 12) {
        Object.assign(out, await pipeline.translateBatch(lang, todo.slice(i, i + 12)));
        save();
        process.stdout.write(`  ${Math.min(i + 12, todo.length)}/${todo.length}\r`);
    }
    console.log("");
    report();
})().catch((e) => { console.error(e); process.exit(1); });
