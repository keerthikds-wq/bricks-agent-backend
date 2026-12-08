/**
 * Which engine writes the better Telugu (Kannada, Hindi) for BricksAgent?
 *
 *   node scripts/compare_indic.js            # Telugu
 *   node scripts/compare_indic.js te kn hi   # any of them
 *
 * Sends the app's own strings — short buttons and the sentences the server
 * writes (steps, weather, money) — through:
 *   1. Sarvam mayura:v1, code-mixed       (keeps "slab", "cement", "BOQ" in English)
 *   2. Sarvam mayura:v1, modern-colloquial
 *   3. Sarvam sarvam-translate:v1, formal
 *   4. the app's existing AI (Utils/aiProvider: RapidRouter, else Groq), told to
 *      write the way a builder speaks and keep site words in English
 * and writes a side-by-side page with the time each took.
 *
 * Keys come from .env (SARVAM_API_KEY, RAPIDROUTER_API_KEY / GROQ_API_KEY) and
 * are never printed. An engine with no key is skipped, not faked.
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const ai = require("../Utils/aiProvider");

const SAMPLES = [
    // buttons and labels
    "Add supplier",
    "Post today's log",
    "Not needed here",
    "Done already",
    "Owed to you",
    "Wages due",
    "What was bought",
    "See the breakup",
    "Make this the budget",
    "Site photos",
    // what the server writes
    "Send a material list to your 2 suppliers on WhatsApp and compare what they quote.",
    "Very heavy rain Thu 11 – Fri 12, 128 mm. No pours or excavation on those days.",
    "Brickwork, covers ready — rain 16 mm, 85% chance from 2 pm.",
    "₹48L spent at 50% done — at this pace the site costs ₹96L against ₹86L: a ₹10L loss.",
    "Close the IS checklist for the stage you're on — cover, plumb, curing — before the next pour.",
    "Who came, what was used, what got done — two minutes a day, and the wages and stock follow from it.",
    "Cement: you pay ₹425 a bag, 6% above builders near you.",
    "Keep the slab wet for 7 days; with PPC cement, 10 days.",
    "₹5.2L of your own money is in this site right now — paid out, not yet collected.",
    "Heading for a ₹10L loss. You planned 10%.",
];

const LANGS = { te: ["te-IN", "Telugu"], kn: ["kn-IN", "Kannada"], hi: ["hi-IN", "Hindi"] };

async function sarvam(text, lang, model, mode) {
    const r = await fetch("https://api.sarvam.ai/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json", "api-subscription-key": process.env.SARVAM_API_KEY },
        body: JSON.stringify({
            input: text, source_language_code: "en-IN", target_language_code: LANGS[lang][0],
            model, ...(mode ? { mode } : {}), enable_preprocessing: false,
        }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(`Sarvam ${r.status}: ${(j.error && j.error.message) || j.message || "failed"}`);
    return j.translated_text;
}

async function sarvamAll(lang, model, mode) {
    const out = [];
    const t0 = Date.now();
    for (const s of SAMPLES) {
        try { out.push(await sarvam(s, lang, model, mode)); } catch (e) { out.push(`⚠ ${e.message}`); }
        await new Promise((r) => setTimeout(r, 350));   // stay under the trial rate limit
    }
    return { out, ms: Date.now() - t0 };
}

async function existingAi(lang) {
    const name = LANGS[lang][1];
    const t0 = Date.now();
    const prompt =
        `Translate each English line into ${name} for a mobile app used by small building contractors in India. ` +
        `Write the way a ${name}-speaking builder talks on site: simple, natural, not bookish. ` +
        `Keep construction words builders say in English as they are (slab, cement, BOQ, PPC, IS, curing, pour, shuttering, site, WhatsApp), ` +
        `keep ₹ amounts, numbers and units exactly. Short button labels must stay short. ` +
        `Reply with ONLY a JSON array of ${SAMPLES.length} strings, same order.\n\n` +
        JSON.stringify(SAMPLES, null, 1);
    try {
        const r = await ai.chat({ messages: [{ role: "user", content: prompt }], maxTokens: 4000, temperature: 0.2, tier: "structured", timeoutMs: 120000 });
        const text = String(r.text || r.content || r || "");
        const arr = JSON.parse(text.slice(text.indexOf("["), text.lastIndexOf("]") + 1));
        return { out: SAMPLES.map((_, i) => arr[i] || "⚠ missing"), ms: Date.now() - t0, model: r.model || "" };
    } catch (e) {
        return { out: SAMPLES.map(() => `⚠ ${String(e.message).slice(0, 80)}`), ms: Date.now() - t0 };
    }
}

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

(async () => {
    const langs = process.argv.slice(2).filter((l) => LANGS[l]);
    if (!langs.length) langs.push("te");
    const haveSarvam = Boolean(process.env.SARVAM_API_KEY);
    const haveAi = ai.configured();
    console.log(`Sarvam key: ${haveSarvam ? "yes" : "NO — skipped"} · existing AI: ${haveAi ? ai.status().order.map((o) => `${o.provider} ${o.model}`).join(", ") : "NO — skipped"}`);

    let html = `<!doctype html><meta charset="utf-8"><title>BricksAgent — which engine writes better ${langs.map((l) => LANGS[l][1]).join(", ")}</title>
<style>body{font:15px/1.5 system-ui,"Noto Sans Telugu","Noto Sans Kannada","Noto Sans Devanagari",sans-serif;margin:24px;color:#241a16;background:#fbf9f6}
h1{font-size:22px}h2{margin-top:36px}table{border-collapse:collapse;width:100%;background:#fff}td,th{border:1px solid #e8e2d8;padding:8px 10px;vertical-align:top}
th{background:#f4f0ea;text-align:left;font-size:13px}td:first-child{color:#5a4c45;width:22%}.t{color:#93857d;font-size:12px;font-weight:400}</style>
<h1>Which engine writes the better language for BricksAgent?</h1><p>The app's own lines, sent through each engine. Read each row and pick the column a builder would understand fastest.</p>`;

    for (const lang of langs) {
        console.log(`\n${LANGS[lang][1]}…`);
        const cols = [];
        if (haveSarvam) {
            cols.push(["Sarvam · code-mixed", await sarvamAll(lang, "mayura:v1", "code-mixed")]);
            cols.push(["Sarvam · colloquial", await sarvamAll(lang, "mayura:v1", "modern-colloquial")]);
            cols.push(["Sarvam · formal (sarvam-translate)", await sarvamAll(lang, "sarvam-translate:v1", "formal")]);
        }
        if (haveAi) {
            const r = await existingAi(lang);
            cols.push([`Existing AI${r.model ? ` · ${r.model}` : ""}`, r]);
        }
        for (const [name, r] of cols) console.log(`  ${name}: ${(r.ms / 1000).toFixed(1)} s`);
        html += `<h2>${LANGS[lang][1]}</h2><table><tr><th>English</th>${cols.map(([n, r]) => `<th>${esc(n)}<br><span class="t">${(r.ms / 1000).toFixed(1)} s for all ${SAMPLES.length}</span></th>`).join("")}</tr>`;
        SAMPLES.forEach((s, i) => {
            html += `<tr><td>${esc(s)}</td>${cols.map(([, r]) => `<td>${esc(r.out[i])}</td>`).join("")}</tr>`;
        });
        html += `</table>`;
    }
    const file = path.join(__dirname, "..", "..", "bricks_agent", "build", "language_compare.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    console.log(`\nwrote ${file}`);
    process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
