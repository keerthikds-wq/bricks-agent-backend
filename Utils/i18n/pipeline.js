/**
 * The translation pipeline, shared by the server job (Routes/i18n.js) and the
 * local script (scripts/i18n_translate.js).
 *
 * One line:
 *   1. figures, slots and site words are protected (./protect)
 *   2. Sarvam mayura:v1 translates it (code-mixed: the way builders talk)
 *   3. the mechanical checks run — a fail goes straight to review
 *   4. Sarvam translates it back to English
 *   5. the judge (Utils/aiProvider) scores meaning and naturalness 1–5;
 *      under 4 on either goes to review
 * Only "pass" (or a reader's approval) is ever served.
 */
const { protect, restore, checkTranslation, kindOf } = require("./protect");

const CODES = { te: "te-IN", kn: "kn-IN", hi: "hi-IN" };
const NAMES = { te: "Telugu", kn: "Kannada", hi: "Hindi" };
const SARVAM_URL = () => process.env.SARVAM_URL || "https://api.sarvam.ai/translate";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const sarvamReady = () => Boolean(process.env.SARVAM_API_KEY);

async function sarvam(input, source, target, { model = "mayura:v1", mode = "code-mixed" } = {}) {
    for (let attempt = 0; attempt < 4; attempt++) {
        const r = await fetch(SARVAM_URL(), {
            method: "POST",
            headers: { "Content-Type": "application/json", "api-subscription-key": process.env.SARVAM_API_KEY },
            body: JSON.stringify({ input, source_language_code: source, target_language_code: target, model, ...(mode ? { mode } : {}), enable_preprocessing: false }),
        });
        if (r.status === 429 || r.status >= 500) { await sleep(1500 * (attempt + 1)); continue; }
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(`Sarvam ${r.status}: ${(j.error && j.error.message) || j.message || "failed"}`);
        return String(j.translated_text || "");
    }
    throw new Error("Sarvam is busy — try again");
}

/** Scores [{en, text, back}] → [{meaning, natural, fix} | null]. */
async function judge(lang, items) {
    const ai = require("../aiProvider");
    if (!items.length || !ai.configured()) return items.map(() => null);
    const prompt =
        `You check ${NAMES[lang]} translations for a mobile app used by small building contractors in India. ` +
        `For each item you get the English, the translation, and the translation turned back into English. ` +
        `Score 1-5: "meaning" (5 = says exactly what the English says, nothing lost or added) and ` +
        `"natural" (5 = how a ${NAMES[lang]}-speaking builder would actually say it; English site words like slab, cement, curing, BOQ, site, WhatsApp kept in English are CORRECT, not a fault). ` +
        `If either is below 5, give "fix": a better ${NAMES[lang]} line keeping every number, ₹ amount, {slot} and English site word exactly; else "". ` +
        `Reply ONLY with a JSON array of {"meaning":n,"natural":n,"fix":"..."} in the same order.\n\n` +
        JSON.stringify(items.map((x) => ({ english: x.en, translation: x.text, back: x.back })), null, 1);
    try {
        const r = await ai.chat({ messages: [{ role: "user", content: prompt }], maxTokens: 3500, temperature: 0, tier: "structured", timeoutMs: 150000 });
        const t = String(r.text || "");
        const arr = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1));
        return items.map((_, i) => (arr[i] && typeof arr[i].meaning === "number" ? arr[i] : null));
    } catch (e) {
        console.error("[i18n] judge failed:", String(e.message).slice(0, 160));
        return items.map(() => null);
    }
}

/**
 * The existing AI translating a batch in one call. Measured on the app's own
 * lines (Dec 2026, /api/i18n/compare/te): Gemma 4 on RapidRouter wrote natural,
 * correct Telugu for 20/20; Sarvam mayura got 6–7 wrong in meaning ("Owed to
 * you" → "you are the reason"). So the AI translates and Sarvam checks.
 */
async function aiTranslate(lang, lines) {
    const ai = require("../aiProvider");
    const r = await ai.chat({
        messages: [{ role: "user", content:
            `Translate each English line into ${NAMES[lang]} for a mobile app used by small building contractors in India. ` +
            `Write the way a ${NAMES[lang]}-speaking builder talks on site: simple, natural, not bookish, the meaning exactly as the English. ` +
            `Write in ${NAMES[lang]} SCRIPT (${SCRIPT_NAME[lang]}) — never ${NAMES[lang]} typed in English letters, and never leave a line in English. ` +
            `For example "{n} photos" → "${EXAMPLE[lang]}". ` +
            `Keep construction words builders say in English (slab, cement, steel, BOQ, PPC, OPC, IS, curing, pour, shuttering, plinth, site, WhatsApp, GST, PIN). ` +
            `Keep every ₹ amount, number and unit exactly, and keep every {slot} in curly braces unchanged — the app fills them in. ` +
            `A short button label stays short. A line that is a title in capitals stays a short title. ` +
            `Reply with ONLY a JSON array of ${lines.length} strings, same order.\n\n${JSON.stringify(lines, null, 1)}` }],
        maxTokens: 4000, temperature: 0.1, tier: "structured", timeoutMs: 180000,
    });
    const t = String(r.text || "");
    const arr = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1));
    if (!Array.isArray(arr) || arr.length !== lines.length) throw new Error("the AI returned a different number of lines");
    return { texts: arr.map((x) => String(x || "").trim()), engine: `${r.provider || "ai"} ${r.model || ""}`.trim() };
}

const SCRIPT_NAME = { te: "తెలుగు లిపి", kn: "ಕನ್ನಡ ಲಿಪಿ", hi: "देवनागरी" };
const EXAMPLE = { te: "{n} ఫోటోలు", kn: "{n} ಫೋಟೋಗಳು", hi: "{n} फ़ोटो" };
const wrongScript = (fails) => fails.some((f) => /script|mostly left in English/.test(f));

const engineFor = () => {
    const ai = require("../aiProvider");
    return (process.env.I18N_ENGINE || "ai") === "sarvam" || !ai.configured() ? "sarvam" : "ai";
};

/** Translate and check a batch of master entries [{key, kind}] → entries keyed by English. */
async function translateBatch(lang, batch) {
    const out = {};
    const done = [];
    let fromAi = null;
    if (engineFor() === "ai") {
        try { fromAi = await aiTranslate(lang, batch.map((m) => m.key)); } catch (e) { console.error("[i18n] AI batch failed, Sarvam instead:", String(e.message).slice(0, 120)); }
        // lines that came back in English or in English letters get one more, focused try
        if (fromAi) {
            const again = batch.map((m, i) => i).filter((i) => wrongScript(checkTranslation(batch[i].key, fromAi.texts[i], lang)));
            if (again.length) {
                try {
                    const r = await aiTranslate(lang, again.map((i) => batch[i].key));
                    again.forEach((i, j) => { if (!wrongScript(checkTranslation(batch[i].key, r.texts[j], lang))) fromAi.texts[i] = r.texts[j]; });
                } catch (_) { /* the checks will hold them back */ }
            }
        }
    }
    // lines in parallel, five at a time (Sarvam's back-translation is a call each)
    const one = async (m, i) => {
        const kind = m.kind || kindOf(m.key);
        try {
            let text;
            if (fromAi && fromAi.texts[i]) text = fromAi.texts[i];
            else {
                const p = protect(m.key);
                text = restore(await sarvam(p.text, "en-IN", CODES[lang]), p.map).trim();
            }
            const fails = checkTranslation(m.key, text, lang, kind === "fragment" ? "sentence" : kind);
            // a different engine turns it back into English — the judge reads both
            const back = sarvamReady() ? await sarvam(text, CODES[lang], "en-IN", { mode: "formal" }).catch(() => "") : "";
            done.push({ en: m.key, kind, text, back, fails, engine: fromAi && fromAi.texts[i] ? fromAi.engine : "sarvam mayura:v1 code-mixed" });
        } catch (e) {
            out[m.key] = { status: "error", error: String(e.message).slice(0, 160) };
        }
    };
    for (let k = 0; k < batch.length; k += 5) await Promise.all(batch.slice(k, k + 5).map((m, j) => one(m, k + j)));
    const toJudge = done.filter((b) => !b.fails.length);
    const scores = await judge(lang, toJudge);
    for (const b of done) {
        const sc = b.fails.length ? null : scores[toJudge.indexOf(b)];
        const pass = b.kind !== "fragment" && !b.fails.length && sc && sc.meaning >= 4 && sc.natural >= 4;
        const why = b.kind === "fragment" ? ["part of a sentence — check it in its screen"]
            : b.fails.length ? b.fails : !sc ? ["not judged"] : pass ? [] : [`meaning ${sc.meaning}/5, natural ${sc.natural}/5`];
        out[b.en] = {
            text: b.text, status: pass ? "pass" : "review", kind: b.kind, engine: b.engine,
            back: b.back, ...(sc ? { meaning: sc.meaning, natural: sc.natural } : {}),
            ...(sc && sc.fix && sc.fix !== b.text ? { suggestion: sc.fix } : {}),
            ...(why.length ? { why } : {}),
        };
    }
    return out;
}

// the app's own lines, for comparing engines side by side
const SAMPLES = [
    "Add supplier", "Post today's log", "Not needed here", "Done already", "Owed to you", "Wages due",
    "What was bought", "See the breakup", "Make this the budget", "Site photos",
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

/** The same lines through each engine, with what the checks say about each. */
async function compareEngines(lang) {
    const ai = require("../aiProvider");
    const cols = [];
    const run = async (name, fn) => {
        const t0 = Date.now();
        const out = [];
        for (const s of SAMPLES) {
            try { out.push(await fn(s)); } catch (e) { out.push(`⚠ ${String(e.message).slice(0, 80)}`); }
            await sleep(250);
        }
        cols.push({ name, ms: Date.now() - t0, out });
    };
    if (sarvamReady()) {
        const prot = (mode, model) => async (s) => { const p = protect(s); return restore(await sarvam(p.text, "en-IN", CODES[lang], { mode, model }), p.map); };
        await run("Sarvam · code-mixed", prot("code-mixed", "mayura:v1"));
        await run("Sarvam · colloquial", prot("modern-colloquial", "mayura:v1"));
        await run("Sarvam · formal (sarvam-translate)", prot("formal", "sarvam-translate:v1"));
    }
    if (ai.configured()) {
        const t0 = Date.now();
        let out;
        let model = "";
        try {
            const r = await ai.chat({
                messages: [{ role: "user", content:
                    `Translate each English line into ${NAMES[lang]} for a mobile app used by small building contractors in India. ` +
                    `Write the way a ${NAMES[lang]}-speaking builder talks on site: simple, natural, not bookish. ` +
                    `Keep construction words builders say in English (slab, cement, BOQ, PPC, IS, curing, pour, site, WhatsApp); ` +
                    `keep ₹ amounts, numbers and units exactly. Short button labels stay short. ` +
                    `Reply with ONLY a JSON array of ${SAMPLES.length} strings, same order.\n\n${JSON.stringify(SAMPLES, null, 1)}` }],
                maxTokens: 4000, temperature: 0.2, tier: "structured", timeoutMs: 180000,
            });
            model = `${r.provider || ""} ${r.model || ""}`.trim();
            const t = String(r.text || "");
            const arr = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1));
            out = SAMPLES.map((_, i) => String(arr[i] || "⚠ missing"));
        } catch (e) {
            out = SAMPLES.map(() => `⚠ ${String(e.message).slice(0, 80)}`);
        }
        cols.push({ name: `Existing AI${model ? ` · ${model}` : ""}`, ms: Date.now() - t0, out });
    }
    for (const c of cols) c.checks = c.out.map((o, i) => checkTranslation(SAMPLES[i], o, lang, kindOf(SAMPLES[i])));
    return { lang, samples: SAMPLES, columns: cols, at: new Date() };
}

module.exports = { CODES, NAMES, sarvam, sarvamReady, judge, translateBatch, compareEngines, SAMPLES };
