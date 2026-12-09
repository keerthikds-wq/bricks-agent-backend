/**
 * One AI client for every text feature in BricksAgent.
 *
 * Before this file there were three hand-rolled Groq clients (aiGuard,
 * ai_assistant, home_design), each hard-pinned to a model id. Groq retired
 * `llama-3.3-70b-versatile` in 2026 — the model every structured feature here
 * (cost estimate, BOQ, vastu, site analysis, inspection) asked for — so those
 * features failed with nothing in the app to say why.
 *
 * Providers, tried in order until one answers:
 *   1. RapidRouter (https://rapidrouter.ai, OpenAI-compatible) — the same router
 *      VSM Finance and KitchenMitra use. Default model google/gemma-4-31b-it:free
 *      (free, reads text AND images, JSON mode). It always reasons before it
 *      answers (~10-15 s, ~400 thinking tokens that count toward max_tokens),
 *      so calls get extra token room and a long timeout.
 *   2. Groq — fast, free tier, up to three rotating keys. Model choice heals
 *      itself: on "model not found" it asks Groq which models exist and moves on.
 *
 *   3. Paid fallback — only when both free ones fail: Gemma turbo on the paid
 *      RapidRouter key (I18N_RAPIDROUTER_API_KEY, the one translation uses),
 *      at most AI_FALLBACK_DAILY_CALLS answers a day (default 300, IST day).
 *      A free model that times out or is busy rests for 2 minutes, so users
 *      aren't kept waiting on it before the fallback answers.
 *
 * AI_PROVIDER=groq puts Groq first. Nothing configured → a 503 that says so.
 *
 * Env: RAPIDROUTER_API_KEY, RAPIDROUTER_MODEL, RAPIDROUTER_BACKUP_MODEL,
 *      RAPIDROUTER_URL, RAPIDROUTER_TIMEOUT_MS,
 *      GROQ_API_KEY(_2,_3), GROQ_MODEL_FAST, GROQ_MODEL_STRUCTURED, AI_PROVIDER
 *      (GROQ_URL / GROQ_MODELS_URL only to point tests at a fake server).
 */

const ROUTER_URL     = () => process.env.RAPIDROUTER_URL || "https://rapidrouter.ai/api/v1/chat/completions";
const ROUTER_MODEL   = () => process.env.RAPIDROUTER_MODEL || "google/gemma-4-31b-it:free";
const ROUTER_BACKUP  = () => process.env.RAPIDROUTER_BACKUP_MODEL || "google/gemma-4-26b-a4b-it:free";
const ROUTER_TIMEOUT = () => parseInt(process.env.RAPIDROUTER_TIMEOUT_MS, 10) || 90000;
const routerKey      = () => String(process.env.RAPIDROUTER_API_KEY || "").trim();

// the paid key: translation's own, and a last resort for everything else
const paidKey    = () => String(process.env.I18N_RAPIDROUTER_API_KEY || "").trim();
const PAID_MODEL = () => process.env.AI_FALLBACK_MODEL || "google/gemma-4-31b-it-turbo";
const PAID_CAP   = () => { const n = parseInt(process.env.AI_FALLBACK_DAILY_CALLS, 10); return Number.isFinite(n) ? n : 300; };
const FREE_REST_MS = 2 * 60 * 1000;
const istDay = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
const fallback = { day: "", used: 0, total: 0, last: null };
const rest = { rapidrouter: 0, groq: 0 };
function paidRoom() {
    if (fallback.day !== istDay()) { fallback.day = istDay(); fallback.used = 0; }
    return fallback.used < PAID_CAP();
}
// busy, timed out or down — not "your request was wrong"
const isOutage = (err) => err && (err.code === "unreachable" || err.code === "busy" || err.code === "empty" || err.httpStatus >= 500);

// Reasoning tokens are spent before the first word of the answer and count
// toward max_tokens. Without this room a 400-token answer comes back empty.
const THINKING_ROOM = 2500;

const GROQ_URL        = () => process.env.GROQ_URL || "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS_URL = () => process.env.GROQ_MODELS_URL || "https://api.groq.com/openai/v1/models";
const groqKeys = () => [process.env.GROQ_API_KEY, process.env.GROQ_API_KEY_2, process.env.GROQ_API_KEY_3]
    .map((k) => String(k || "").trim()).filter(Boolean);

const GROQ_PREFERENCE = {
    fast: [
        "llama-3.1-8b-instant",
        "meta-llama/llama-4-scout-17b-16e-instruct",
        "openai/gpt-oss-20b",
        "meta-llama/llama-4-maverick-17b-128e-instruct",
        "openai/gpt-oss-120b",
    ],
    structured: [
        "llama-3.3-70b-versatile",
        "meta-llama/llama-4-maverick-17b-128e-instruct",
        "moonshotai/kimi-k2-instruct-0905",
        "openai/gpt-oss-120b",
        "qwen/qwen3-32b",
        "meta-llama/llama-4-scout-17b-16e-instruct",
        "llama-3.1-8b-instant",
    ],
};
const NOT_CHAT = /whisper|tts|guard|playai|distil|compound|orpheus/i;

const groqResolved = { fast: null, structured: null };
let groqAvailable = null;
let _groqKeyIndex = 0;

function aiError(message, status, code) {
    return Object.assign(new Error(message), { status, code });
}

const isModelGone = (err) =>
    err && (err.httpStatus === 404 || /model_not_found|does not exist|decommission|deprecated|not supported|no such model|unknown model/i.test(err.message));

/** Which providers are configured, in the order they are tried. */
function order() {
    const list = [];
    if (routerKey()) list.push("rapidrouter");
    if (groqKeys().length) list.push("groq");
    if (String(process.env.AI_PROVIDER || "").toLowerCase() === "groq" && list.length === 2) list.reverse();
    return list;
}

const configured = () => order().length > 0;

/** Some models wrap their thinking in <think> tags inside the content. */
const stripThinking = (t) => String(t || "").replace(/<think>[\s\S]*?<\/think>/gi, "").trim();

async function postJson(url, key, body, timeoutMs) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    let res;
    try {
        res = await fetch(url, {
            method: "POST",
            signal: ctrl.signal,
            headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
    } catch (e) {
        throw aiError(e.name === "AbortError" ? "The AI took too long to answer." : "Could not reach the AI.", 504, "unreachable");
    } finally {
        clearTimeout(timer);
    }
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch (_) { /* reported below */ }
    if (!res.ok) {
        const detail = (json && json.error && (json.error.message || json.error)) || text || `HTTP ${res.status}`;
        const e = aiError(`AI error ${res.status}: ${String(detail).slice(0, 200)}`, res.status === 429 ? 429 : 502, res.status === 429 ? "busy" : "provider_error");
        e.httpStatus = res.status;
        throw e;
    }
    if (!json) throw aiError("The AI returned something unreadable.", 502, "unreadable");
    return json;
}

function readChoice(json) {
    const choice = json && json.choices && json.choices[0];
    const content = choice && choice.message && choice.message.content;
    const text = stripThinking(Array.isArray(content) ? content.map((p) => p.text || "").join("") : content);
    return { text, finishReason: (choice && choice.finish_reason) || null };
}

/** Groq can't see images: keep only the text of multi-part messages. */
function textOnly(messages) {
    return messages.map((m) => Array.isArray(m.content)
        ? { ...m, content: m.content.filter((p) => p.type === "text").map((p) => p.text).join("\n") }
        : m);
}

async function callRouter({ messages, maxTokens, temperature, json, timeoutMs, model: only, key }) {
    // a caller may name one model (the translation engine comparison); otherwise the configured one and its backup
    const models = only ? [only] : [...new Set([ROUTER_MODEL(), ROUTER_BACKUP()])];
    let lastErr;
    for (const model of models) {
        try {
            const data = await postJson(ROUTER_URL(), key || routerKey(), {
                model,
                messages,
                temperature,
                max_tokens: Math.min(maxTokens + THINKING_ROOM, 12000),
                ...(json ? { response_format: { type: "json_object" } } : {}),
            }, timeoutMs || ROUTER_TIMEOUT());
            const out = readChoice(data);
            if (!out.text) throw aiError("The AI returned an empty answer.", 502, "empty");
            return { ...out, provider: "rapidrouter", model };
        } catch (err) {
            lastErr = err;
            // A free model that is busy, gone or flaky gets one sibling try;
            // a timeout already cost the user 90 s, so move straight on.
            if (err.code === "unreachable") break;
        }
    }
    throw lastErr;
}

async function groqModels(key) {
    if (groqAvailable) return groqAvailable;
    const res = await fetch(GROQ_MODELS_URL(), { headers: { Authorization: `Bearer ${key}` } });
    if (!res.ok) throw aiError(`Groq models API error ${res.status}`, 502, "provider_error");
    const data = await res.json();
    groqAvailable = new Set((data.data || []).filter((m) => m && m.active !== false).map((m) => m.id));
    return groqAvailable;
}

async function callGroqModel(model, key, { messages, maxTokens, temperature, json }) {
    const reasoning = /gpt-oss|qwen3/i.test(model);
    const data = await postJson(GROQ_URL(), key, {
        model,
        messages: textOnly(messages),
        temperature,
        max_tokens: reasoning ? Math.min(maxTokens * 3 + 1000, 8000) : maxTokens,
        ...(reasoning && /gpt-oss/i.test(model) ? { reasoning_effort: "low" } : {}),
        ...(json ? { response_format: { type: "json_object" } } : {}),
    }, 30000);
    const out = readChoice(data);
    if (!out.text) throw aiError("The AI returned an empty answer.", 502, "empty");
    return { ...out, provider: "groq", model };
}

async function callGroq(opts) {
    const keys = groqKeys();
    const key = keys[_groqKeyIndex++ % keys.length];
    const tier = opts.tier === "structured" ? "structured" : "fast";
    const pinned = tier === "structured" ? process.env.GROQ_MODEL_STRUCTURED : process.env.GROQ_MODEL_FAST;
    const first = groqResolved[tier] || pinned || GROQ_PREFERENCE[tier][0];
    try {
        const out = await callGroqModel(first, key, opts);
        groqResolved[tier] = first;
        return out;
    } catch (err) {
        if (!isModelGone(err)) throw err;
        const avail = await groqModels(key);
        let candidates = GROQ_PREFERENCE[tier].filter((m) => m !== first && avail.has(m));
        if (!candidates.length) candidates = [...avail].filter((m) => m !== first && !NOT_CHAT.test(m));
        for (const m of candidates) {
            try {
                const out = await callGroqModel(m, key, opts);
                groqResolved[tier] = m;
                console.log(`[ai] groq ${tier} model healed: ${first} → ${m}`);
                return out;
            } catch (e) {
                if (!isModelGone(e)) throw e;
            }
        }
        throw err;
    }
}

/**
 * Ask the model.
 *
 * @param {object}  o
 * @param {Array}   o.messages     OpenAI chat messages (content may hold image_url parts)
 * @param {number}  o.maxTokens    room for the ANSWER (thinking room is added on top)
 * @param {number}  o.temperature
 * @param {boolean} o.json         JSON mode
 * @param {string}  o.tier         "fast" | "structured" (Groq model choice)
 * @param {boolean} o.vision       messages carry images: RapidRouter only
 * @returns {{ text, finishReason, provider, model }}
 */
/** @param {string} o.key  a caller's own RapidRouter key (translation has its own, paid, kept apart) */
async function chat({ messages, maxTokens = 1000, temperature = 0.4, json = false, tier = "fast", vision = false, timeoutMs, only, model, key } = {}) {
    let providers = order();
    // a caller that must use one provider and no other (translation: Gemma on RapidRouter only)
    if (only) providers = (key && only === "rapidrouter") ? ["rapidrouter"] : providers.filter((p) => p === only);
    // everything else: the free ones first, the paid one only when they fail
    else if (paidKey()) providers.push("paid");
    if (vision) providers = providers.filter((p) => p === "rapidrouter" || p === "paid");
    if (!providers.length) {
        throw aiError(vision
            ? "Reading photos needs RAPIDROUTER_API_KEY on the server."
            : "AI is not configured on the server (set RAPIDROUTER_API_KEY or GROQ_API_KEY).", 503, "not_configured");
    }
    const opts = { messages, maxTokens, temperature, json, tier, timeoutMs, model, key };
    let lastErr;
    for (const p of providers) {
        // a free one that just failed rests, while something after it can answer
        if (!only && p !== "paid" && rest[p] > Date.now() && p !== providers[providers.length - 1]) continue;
        try {
            if (p === "paid") {
                if (!paidRoom()) throw aiError("The free AI is busy and today's paid fallback is used up.", 429, "busy");
                const out = await callRouter({ ...opts, model: PAID_MODEL(), key: paidKey() });
                fallback.used++; fallback.total++; fallback.last = new Date().toISOString();
                console.log(`[ai] answered by the paid fallback (${fallback.used}/${PAID_CAP()} today)`);
                return { ...out, provider: "rapidrouter-paid", fallback: true };
            }
            const out = p === "rapidrouter" ? await callRouter(opts) : await callGroq(opts);
            if (!only) rest[p] = 0;
            return out;
        } catch (err) {
            lastErr = err;
            if (!only && p !== "paid" && isOutage(err)) rest[p] = Date.now() + FREE_REST_MS;
            console.error(`[ai] ${p} failed:`, String(err.message).slice(0, 200));
        }
    }
    throw lastErr;
}

/** For GET /api/ai/health — names and models only, never keys. */
function status() {
    paidRoom();
    return {
        configured: configured(),
        ...(paidKey() ? { paid_fallback: { model: PAID_MODEL(), used_today: fallback.used, daily_cap: PAID_CAP(), total_since_restart: fallback.total, last: fallback.last } } : {}),
        order: order().map((p) => ({
            provider: p,
            model: p === "rapidrouter" ? ROUTER_MODEL() : (groqResolved.fast || process.env.GROQ_MODEL_FAST || GROQ_PREFERENCE.fast[0]),
        })),
    };
}

module.exports = {
    chat, configured, status, order,
    _internals: { stripThinking, isModelGone, readChoice, textOnly, reset() { groqResolved.fast = null; groqResolved.structured = null; groqAvailable = null; rest.rapidrouter = 0; rest.groq = 0; fallback.day = ""; fallback.used = 0; } },
};
