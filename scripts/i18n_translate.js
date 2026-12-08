/**
 * Translate the app's strings into one language, check every line, and sort
 * them into "pass" (served) and "review" (a reader decides).
 *
 *   node scripts/i18n_translate.js te              # new / failed lines only
 *   node scripts/i18n_translate.js te --redo       # everything not yet approved
 *   node scripts/i18n_translate.js te --report     # counts only, no calls
 *
 * Each line:
 *   1. figures, slots and site words are protected (Utils/i18n/protect)
 *   2. Sarvam mayura:v1 translates it (code-mixed: the way builders talk)
 *   3. the mechanical checks run — a fail goes straight to review
 *   4. Sarvam translates it back to English
 *   5. the judge (Utils/aiProvider) reads English, translation and back-translation
 *      and scores meaning and naturalness 1–5; under 4 on either goes to review
 * A line is served only after it passes all of that, or a reader approves it.
 *
 * Needs SARVAM_API_KEY; the judge needs RAPIDROUTER_API_KEY or GROQ_API_KEY
 * (without one, every line that passes the checks goes to review instead).
 * Writes i18n/<lang>.json after every batch, so it can be stopped and re-run.
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { protect, restore, checkTranslation, kindOf } = require("../Utils/i18n/protect");
const { DIR, LANGS } = require("../Utils/i18n");
const ai = require("../Utils/aiProvider");

const CODES = { te: "te-IN", kn: "kn-IN", hi: "hi-IN" };
const lang = process.argv[2];
const REDO = process.argv.includes("--redo");
const REPORT = process.argv.includes("--report");
if (!CODES[lang]) { console.error("usage: node scripts/i18n_translate.js te|kn|hi [--redo|--report]"); process.exit(1); }

const file = path.join(DIR, `${lang}.json`);
const master = JSON.parse(fs.readFileSync(path.join(DIR, "strings.json"), "utf8"));
const out = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
const save = () => {
    const sorted = Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]]));
    fs.writeFileSync(file, JSON.stringify(sorted, null, 1) + "\n");
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function sarvam(input, source, target, mode = "code-mixed") {
    for (let attempt = 0; attempt < 4; attempt++) {
        const r = await fetch("https://api.sarvam.ai/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json", "api-subscription-key": process.env.SARVAM_API_KEY },
            body: JSON.stringify({ input, source_language_code: source, target_language_code: target, model: "mayura:v1", mode, enable_preprocessing: false }),
        });
        if (r.status === 429) { await sleep(2000 * (attempt + 1)); continue; }
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(`Sarvam ${r.status}: ${(j.error && j.error.message) || j.message || "failed"}`);
        return j.translated_text;
    }
    throw new Error("Sarvam kept rate-limiting");
}

/** Scores a batch: [{ meaning, natural, fix }] in the same order. */
async function judge(items) {
    if (!ai.configured()) return items.map(() => null);
    const prompt =
        `You check ${LANGS[lang]} (${lang}) translations for a mobile app used by small building contractors in India. ` +
        `For each item you get the English, the translation, and the translation turned back into English. ` +
        `Score 1-5: "meaning" (5 = says exactly what the English says, nothing lost or added) and ` +
        `"natural" (5 = how a ${lang} builder would actually say it; English site words like slab, cement, curing, BOQ kept in English are CORRECT, not a fault). ` +
        `If either is below 5, give "fix": a better ${lang} line keeping every number, ₹ amount, {slot} and English site word exactly; else "". ` +
        `Reply ONLY with a JSON array of {"meaning":n,"natural":n,"fix":"..."} in the same order.\n\n` +
        JSON.stringify(items.map((x) => ({ english: x.en, translation: x.text, back: x.back })), null, 1);
    try {
        const r = await ai.chat({ messages: [{ role: "user", content: prompt }], maxTokens: 3500, temperature: 0, tier: "structured", timeoutMs: 120000 });
        const t = String(r.text || r.content || r || "");
        const arr = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1));
        return items.map((_, i) => arr[i] || null);
    } catch (e) {
        console.error("  judge failed:", String(e.message).slice(0, 120));
        return items.map(() => null);
    }
}

function report() {
    const counts = {};
    for (const k of master.map((m) => m.key)) { const s = out[k] ? out[k].status : "missing"; counts[s] = (counts[s] || 0) + 1; }
    console.log(`${LANGS[lang]}: ${master.length} strings —`, counts);
}

(async () => {
    if (REPORT) return report();
    if (!process.env.SARVAM_API_KEY) { console.error("SARVAM_API_KEY is not set in .env"); process.exit(1); }
    const todo = master.filter((m) => {
        const e = out[m.key];
        if (!e) return true;
        if (e.status === "approved") return false;
        return REDO || e.status === "error";
    });
    console.log(`${LANGS[lang]}: ${todo.length} to translate of ${master.length}; judge: ${ai.configured() ? "on" : "OFF — passing lines go to review"}`);

    const BATCH = 12;
    for (let i = 0; i < todo.length; i += BATCH) {
        const batch = [];
        for (const m of todo.slice(i, i + BATCH)) {
            const kind = m.kind || kindOf(m.key);
            try {
                const p = protect(m.key);
                const raw = await sarvam(p.text, "en-IN", CODES[lang]);
                const text = restore(raw, p.map).trim();
                const fails = checkTranslation(m.key, text, lang, kind);
                const back = await sarvam(text, CODES[lang], "en-IN", "formal").catch(() => "");
                batch.push({ en: m.key, kind, text, back, fails });
            } catch (e) {
                out[m.key] = { status: "error", error: String(e.message).slice(0, 160) };
            }
            await sleep(300);
        }
        const scores = await judge(batch.filter((b) => !b.fails.length));
        let si = 0;
        for (const b of batch) {
            const sc = b.fails.length ? null : scores[si++];
            // a piece of a sentence is never trusted on its own — word order differs
            const ok = b.kind !== "fragment" && !b.fails.length && sc && sc.meaning >= 4 && sc.natural >= 4;
            const why = b.kind === "fragment" ? ["part of a sentence — check it in its screen"]
                : b.fails.length ? b.fails : !sc ? ["not judged"] : ok ? [] : [`meaning ${sc.meaning}/5, natural ${sc.natural}/5`];
            out[b.en] = {
                text: b.text, status: ok ? "pass" : "review", kind: b.kind, engine: "sarvam mayura:v1 code-mixed",
                back: b.back, ...(sc ? { meaning: sc.meaning, natural: sc.natural } : {}),
                ...(sc && sc.fix && sc.fix !== b.text ? { suggestion: sc.fix } : {}),
                ...(why.length ? { why } : {}),
            };
        }
        save();
        process.stdout.write(`  ${Math.min(i + BATCH, todo.length)}/${todo.length}\r`);
    }
    console.log("");
    save();
    report();
})().catch((e) => { console.error(e); process.exit(1); });
