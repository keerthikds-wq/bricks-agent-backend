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

// v3 (Dec 2026): the reviewer's rules — natural, simple Telugu people across Andhra
// Pradesh and Telangana understand; Telugu for everyday words, English only for
// industry abbreviations, familiar site terms as builders say them, no needless
// transliteration. v2 had too much English written in Telugu letters (పేమెంట్లు,
// పీపుల్, పేపర్లు) and a few meanings changed.
const PROMPT_VERSION = 3;

const STYLE = {
    te: [
        "Write natural, simple Telugu that contractors, house owners and workers across Andhra Pradesh and Telangana all understand — a neutral style, not a regional dialect, not bookish.",
        "Use Telugu words for everyday things: చెల్లింపు(లు) for payment(s), మొత్తం for amount/sum, బకాయి for dues, నమోదు for record, తనిఖీ for check/inspection, కొలతలు for measurements, దశ for stage/step, వ్యక్తులు for people, పత్రాలు for papers/documents, యజమాని for owner, సరఫరాదారు(లు) for supplier(s), కార్మికులు for workers, కూలి for wages, నగదు for cash, అందిన for received, వృథా for wastage, విస్తీర్ణం for area, పరిమాణం for quantity, తేదీ for date.",
        "Never write English words in Telugu letters when a natural Telugu word exists — no పేమెంట్లు, పీపుల్, పేపర్లు, అమౌంట్, స్టేజ్, చెక్, రికార్డ్.",
        "Keep industry abbreviations and names in English letters: BOQ, GSTIN, GST, SBI, IS, EMI, PIN, OTP, PDF, UPI, TMT, PPC, OPC, AI, 3D, WhatsApp, Bricks Agent.",
        "Familiar site terms stay as builders say them, written in Telugu: సైట్, సైట్ ప్లాన్, ఫ్లోర్ ప్లాన్, క్యూరింగ్, సెట్‌బ్యాక్, స్లాబ్, సిమెంట్, స్టీల్, ప్లింత్, కవర్, 3D వ్యూ, బడ్జెట్, బిల్లు.",
        "Speak to the person politely as మీరు. A button or instruction is a short polite command ending in -ండి (\"నమోదు చేయండి\"). Keep buttons short.",
        "A status, label or heading describes the state — never I/నేను. \"Already paid\" → \"ఇప్పటికే చెల్లించారు\". Use మేము only where the English says we.",
        "The five phases of a site are: Planning → ప్లానింగ్, Design → డిజైన్, Money → డబ్బు, Buying → కొనుగోళ్లు, Building → నిర్మాణం.",
        "Read the screen and what the text is before choosing words: on a calculator, \"lands here\" means the answer appears here; on a money screen, \"due\" means owed; \"Sunk depth\" in a bathroom calculator is the sunken floor depth, not a foundation.",
        "A {slot} is filled in by the app — the note says what goes in it (a date, an amount, a name, a count). Put it where Telugu grammar wants it with the right ending (\"{date}న\", \"{name} వద్ద\", \"{total}లో\"), and never translate, rename or remove it.",
        "Keep the meaning exactly — nothing added, nothing dropped, nothing changed. A line break (\\n) stays in the same place. A title in capitals stays a short title.",
        "Weather lines are forecasts and instructions about coming days and hours — never past tense. \"Very heavy rain Thu 11 – Fri 12. No pours on those days\" means rain is expected, so don't pour then; never \"rain fell\" or \"pours were not done\".",
        "On a site checklist \"plumb\" means vertical alignment (నిలువు అమరిక), not plumbing; \"cover\" is the concrete cover over the steel (కవర్).",
        "On site \"pour\" always means pouring concrete: write కాంక్రీట్ పోయడం / కాంక్రీట్ పోయండి, never a bare పోయండి.",
        "\"Waist slab\" is the sloping slab of a staircase: వెయిస్ట్ స్లాబ్ — never \"waste\" (వేస్ట్). \"Sunk\" is the bathroom sunk: సంక్.",
        "\"{cost} against {revenue}\" compares two amounts: \"{revenue}తో పోలిస్తే {cost}\" — never వ్యతిరేకంగా (that means opposing).",
        "Write only Telugu letters, plus the kept English words, numbers and symbols — never a word from any other language or script.",
    ],
};

/**
 * Gemma on RapidRouter and nothing else — the user's choice (Dec 2026) after the
 * engines were compared. The free model is often busy: wait and try again, three
 * times; if it still fails the line is left for the next run, never handed to another engine.
 */
/**
 * Translation can have its own RapidRouter key, kept apart from the rest of the app:
 *   I18N_RAPIDROUTER_API_KEY  set → translation and judging use it (and only it)
 *   I18N_MODEL                the model; with its own key the default is the paid, fast Gemma turbo
 * Without its own key it uses the app's key and the free Gemma, as before.
 */
const i18nKey = () => String(process.env.I18N_RAPIDROUTER_API_KEY || "").trim();
// "" = the app's own RapidRouter model and its free backup, as before
const i18nModel = () => String(process.env.I18N_MODEL || "").trim() || (i18nKey() ? "google/gemma-4-31b-it-turbo" : "");

async function gemma(opts) {
    const ai = require("../aiProvider");
    let last;
    for (let attempt = 0; attempt < 3; attempt++) {
        try { return await ai.chat({ ...opts, model: opts.model || i18nModel() || undefined, key: i18nKey() || undefined, only: "rapidrouter" }); } catch (e) {
            last = e;
            // no credit, no key or no such model won't change by waiting
            if (/\b(401|402|404)\b|credit balance/i.test(String(e.message))) throw e;
        }
        await sleep(process.env.NODE_ENV === "test" ? 10 : 60000 * (attempt + 1));
    }
    throw last;
}

/** The existing AI translating a batch of master entries in one call, with each line's screen and slots. */
async function aiTranslate(lang, items, { model } = {}) {
    const ai = require("../aiProvider");
    const lines = items.map((m) => {
        const o = { text: m.key };
        if (m.where && m.where.length) o.screen = m.where.join(" / ");
        if (m.as && m.as.length) o.shown_as = m.as.join(" / ");
        if (m.slots) o.slots = m.slots;
        // a second try at a line the judge marked down: what it was, and why
        if (m.earlier) Object.assign(o, { earlier_try: m.earlier.text, marked_down_for: m.earlier.why, judge_suggestion: m.earlier.suggestion });
        return o;
    });
    const second = lines.some((o) => o.earlier_try);
    const r = await gemma({
        model,
        messages: [{ role: "user", content:
            `Translate each English line into ${NAMES[lang]} for a mobile app used by small building contractors in India. ` +
            `Write the way a ${NAMES[lang]}-speaking builder talks on site: simple, natural, not bookish, with exactly the meaning of the English — nothing added, nothing lost. ` +
            `Write in ${NAMES[lang]} SCRIPT (${SCRIPT_NAME[lang]}) — never ${NAMES[lang]} typed in English letters, and never leave a line in English. ` +
            `For example "{n} photos" → "${EXAMPLE[lang]}". Keep every ₹ amount, number and unit exactly, and every {slot} in curly braces unchanged.\n` +
            `Rules:\n- ${(STYLE[lang] || []).join("\n- ")}\n` +
            `Each item has the English "text", the "screen" it is on, what it is "shown_as", and what fills each slot. Translate only "text".\n` +
            (second ? `Some items carry an "earlier_try" that a reviewer marked down, the reason, and the reviewer's suggestion. Write a better line: fix what was wrong, use the suggestion only where it is right and follows the rules, and keep the meaning of the English exactly.\n` : "") +
            `Reply with ONLY a JSON array of ${lines.length} strings, same order.\n\n${JSON.stringify(lines, null, 1)}` }],
        maxTokens: 4000, temperature: 0.1, tier: "structured", timeoutMs: 180000,
    });
    const t = String(r.text || "");
    const arr = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1));
    if (!Array.isArray(arr) || arr.length !== lines.length) throw new Error("the AI returned a different number of lines");
    return { texts: arr.map((x) => String(x || "").trim()), engine: `${r.provider || "ai"} ${r.model || ""}`.trim() };
}

/** Scores [{en, item, text, back}] → [{meaning, natural, fix} | null], reading each line on its screen. */
async function judge(lang, items, depth = 0) {
    const ai = require("../aiProvider");
    if (!items.length || !ai.configured()) return items.map(() => null);
    // a judgement that fails or skips lines is asked again in halves, twice at most —
    // "not judged" left 75 good lines for the reader in the first v2 run
    const retry = async (got) => {
        const miss = got.map((g, i) => (g ? -1 : i)).filter((i) => i >= 0);
        if (!miss.length || depth >= 2) return got;
        const sub = miss.map((i) => items[i]);
        const half = Math.ceil(sub.length / 2);
        const again = sub.length > 3
            ? [...await judge(lang, sub.slice(0, half), depth + 1), ...await judge(lang, sub.slice(half), depth + 1)]
            : await judge(lang, sub, depth + 1);
        miss.forEach((i, j) => { got[i] = again[j]; });
        return got;
    };
    const prompt =
        `You check ${NAMES[lang]} translations for a mobile app used by small building contractors in India, as a strict native-speaking proofreader. ` +
        `For each item you get the English, the screen it is on, what it is shown as, the translation, and the translation turned back into English by a different engine. ` +
        `Score 1-5: "meaning" (5 = on that screen it says exactly what the English says — nothing lost, nothing added, right speaker, right sense of an ambiguous word) and ` +
        `"natural" (5 = how a ${NAMES[lang]}-speaking builder would actually say it). Industry abbreviations kept in English letters and familiar site terms written in Telugu are CORRECT; needless English in Telugu letters (పేమెంట్లు, పీపుల్) is a fault in "natural". ` +
        `The house rules the translator followed:\n- ${(STYLE[lang] || []).join("\n- ")}\n` +
        `If either score is below 5, give "fix": the right ${NAMES[lang]} line keeping every number, ₹ amount, {slot} and English site word exactly; else "". ` +
        `Reply ONLY with a JSON array of {"meaning":n,"natural":n,"fix":"..."} in the same order.\n\n` +
        JSON.stringify(items.map((x) => ({
            english: x.en,
            screen: x.item && x.item.where ? x.item.where.join(" / ") : undefined,
            shown_as: x.item && x.item.as ? x.item.as.join(" / ") : undefined,
            translation: x.text, back: x.back,
        })), null, 1);
    try {
        const r = await gemma({ messages: [{ role: "user", content: prompt }], maxTokens: 3500, temperature: 0, tier: "structured", timeoutMs: 150000 });
        const t = String(r.text || "");
        const arr = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1));
        return await retry(items.map((_, i) => (arr[i] && typeof arr[i].meaning === "number" ? arr[i] : null)));
    } catch (e) {
        console.error("[i18n] judge failed:", String(e.message).slice(0, 160));
        return await retry(items.map(() => null));
    }
}

const SCRIPT_NAME = { te: "తెలుగు లిపి", kn: "ಕನ್ನಡ ಲಿಪಿ", hi: "देवनागरी" };
const EXAMPLE = { te: "{n} ఫోటోలు", kn: "{n} ಫೋಟೋಗಳು", hi: "{n} फ़ोटो" };
const wrongScript = (fails) => fails.some((f) => /script|mostly left in English/.test(f));

const engineFor = () => {
    const ai = require("../aiProvider");
    return (process.env.I18N_ENGINE || "ai") === "sarvam" || !ai.configured() ? "sarvam" : "ai";
};

/**
 * Translate and check a batch of master entries [{key, kind}] → entries keyed by English.
 * If Gemma can't answer the whole batch (the free tier cuts long answers off, and
 * Telugu is many tokens), the batch is split in half and each half tried — so one
 * long line can't hold the rest back.
 */
async function translateBatch(lang, batch, depth = 0) {
    const out = {};
    const done = [];
    let fromAi = null;
    if (engineFor() === "ai") {
        try { fromAi = await aiTranslate(lang, batch); } catch (e) {
            console.error("[i18n] Gemma batch failed:", String(e.message).slice(0, 120));
            if (batch.length > 2 && depth < 3) {
                const half = Math.ceil(batch.length / 2);
                return { ...await translateBatch(lang, batch.slice(0, half), depth + 1), ...await translateBatch(lang, batch.slice(half), depth + 1) };
            }
        }
        // lines that came back in English or in English letters get one more, focused try
        if (fromAi) {
            const again = batch.map((m, i) => i).filter((i) => wrongScript(checkTranslation(batch[i].key, fromAi.texts[i], lang)));
            if (again.length) {
                try {
                    const r = await aiTranslate(lang, again.map((i) => batch[i]));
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
            else if (engineFor() === "ai") throw new Error("Gemma was busy — this line is tried again on the next run");
            else {
                const p = protect(m.key);
                text = restore(await sarvam(p.text, "en-IN", CODES[lang]), p.map).trim();
            }
            const fails = checkTranslation(m.key, text, lang, kind === "fragment" ? "sentence" : kind);
            // a different engine turns it back into English — the judge reads both
            const back = sarvamReady() ? await sarvam(text, CODES[lang], "en-IN", { mode: "formal" }).catch(() => "") : "";
            done.push({ en: m.key, item: m, kind, text, back, fails, engine: fromAi && fromAi.texts[i] ? fromAi.engine : "sarvam mayura:v1 code-mixed" });
        } catch (e) {
            out[m.key] = { status: "error", error: String(e.message).slice(0, 160) };
        }
    };
    for (let k = 0; k < batch.length; k += 5) await Promise.all(batch.slice(k, k + 5).map((m, j) => one(m, k + j)));
    const toJudge = done.filter((b) => !b.fails.length);
    const scores = await judge(lang, toJudge);
    toJudge.forEach((b, i) => { b.sc = scores[i]; });

    // one self-correction round: where the judge marked a line down and wrote a better one, that
    // line goes through the same checks, Sarvam's read-back and a fresh judgement — and replaces
    // the first only if it now scores full meaning
    const good = (sc) => sc && sc.meaning >= 5 && sc.natural >= 4;
    const second = [];
    for (const b of toJudge) {
        if (b.kind === "fragment" || good(b.sc) || !b.sc || !b.sc.fix || b.sc.fix === b.text) continue;
        const fails = checkTranslation(b.en, b.sc.fix, lang, b.kind);
        if (fails.length) continue;
        const back = sarvamReady() ? await sarvam(b.sc.fix, CODES[lang], "en-IN", { mode: "formal" }).catch(() => "") : "";
        second.push({ ...b, text: b.sc.fix, back, first: b });
    }
    if (second.length) {
        const again = await judge(lang, second);
        second.forEach((s, i) => {
            if (good(again[i])) Object.assign(s.first, { text: s.text, back: s.back, sc: { ...again[i], fix: "" }, corrected: true });
        });
    }

    for (const b of done) {
        const sc = b.fails.length ? null : b.sc;
        // for 99%: the meaning must be exactly right, and it must read the way a builder talks
        const pass = b.kind !== "fragment" && !b.fails.length && sc && sc.meaning >= 5 && sc.natural >= 4;
        const why = b.kind === "fragment" ? ["part of a sentence — check it in its screen"]
            : b.fails.length ? b.fails : !sc ? ["not judged"] : pass ? [] : [`meaning ${sc.meaning}/5, natural ${sc.natural}/5`];
        out[b.en] = {
            text: b.text, status: pass ? "pass" : "review", kind: b.kind, engine: b.engine + (b.corrected ? " · judge's correction" : ""), v: PROMPT_VERSION,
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

// candidate models to compare for translation quality and cost — a fixed list, so the job can't spend on anything else
const CANDIDATES = [
    "google/gemma-4-31b-it:free", "google/gemma-4-31b-it-turbo", "sarvam/sarvam-105b",
    "anthropic/claude-haiku-5-5", "openai/gpt-5-nano", "google/gemini-3.1-flash-lite", "google/gemini-3-flash-preview",
];

/** The sample lines, with the house style and each line's screen, through each candidate model. */
async function compareModels(lang, models) {
    const master = new Map(require("./index").readJson("strings.json", []).map((m) => [m.key, m]));
    const items = SAMPLES.map((s) => master.get(s) || { key: s });
    const cols = [];
    for (const model of models.filter((m) => CANDIDATES.includes(m))) {
        const t0 = Date.now();
        let out;
        try { out = (await aiTranslate(lang, items, { model })).texts; } catch (e) { out = SAMPLES.map(() => "⚠ " + String(e.message).slice(0, 90)); }
        cols.push({ name: model, ms: Date.now() - t0, out, checks: out.map((o, i) => (/^⚠/.test(o) ? ["failed"] : checkTranslation(SAMPLES[i], o, lang, kindOf(SAMPLES[i])))) });
    }
    return { lang, samples: SAMPLES, columns: cols, at: new Date() };
}

/** For the status endpoint: which model translates and whether it has its own key — never the key. */
const translator = () => ({ model: i18nModel() || "app default (free Gemma)", own_key: !!i18nKey() });

module.exports = { translator, compareModels, CANDIDATES, PROMPT_VERSION, CODES, NAMES, sarvam, sarvamReady, judge, translateBatch, compareEngines, SAMPLES };
