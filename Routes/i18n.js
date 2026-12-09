const express = require("express");
const router = express.Router();

const i18n = require("../Utils/i18n");
const { verifyTokenwithAuthorization } = require("../Middleware");
const { callerId } = require("../Middleware/projectAccess");

/**
 * Languages (Utils/i18n).
 *
 *   GET  /api/i18n/bundle/:lang   public — the sign-in screen needs it before login
 *   GET  /api/i18n/status         public — how much of each language is checked, counts only
 *   POST /api/i18n/me/language    { lang } — saved, so pushes come in it too
 */

router.get("/bundle/:lang", (req, res) => {
    const lang = String(req.params.lang || "").toLowerCase();
    if (!i18n.LANGS[lang]) return res.status(404).json({ success: false, message: "Unknown language" });
    const strings = Object.fromEntries(i18n.stringsFor(lang));
    res.set("Cache-Control", "public, max-age=300");
    return res.json({ success: true, data: { lang, name: i18n.LANGS[lang], count: Object.keys(strings).length, strings } });
});

router.get("/status", (req, res) => {
    const master = i18n.readJson("strings.json", []);
    const out = {
        strings: master.length,
        // which engines the server has — names only, never keys
        engines: { sarvam: pipeline.sarvamReady(), judge: require("../Utils/aiProvider").status().order, translator: pipeline.translator(), paid_fallback: require("../Utils/aiProvider").status().paid_fallback || null },
        languages: {},
    };
    for (const lang of Object.keys(i18n.LANGS).filter((l) => l !== "en")) {
        const all = i18n.readJson(`${lang}.json`, {});
        const counts = {};
        for (const e of Object.values(all)) counts[e.status] = (counts[e.status] || 0) + 1;
        out.languages[lang] = { served: i18n.stringsFor(lang).size, ...counts };
    }
    return res.json({ success: true, data: out });
});

/* ── The server job: keys stay on the server ─────────────────────────────
 *
 * Both jobs work only on fixed input — the app's own string list and the
 * sample lines — so nobody can send text through them, and they cost little:
 *   POST /compare/:lang   the sample lines through every engine (at most once an hour)
 *   GET  /compare/:lang   the last comparison (add ?html=1 for a page to read)
 *   POST /run/:lang       translate + check every app line not yet stored (one run at a time)
 *   GET  /run/:lang       how far it has got, and the counts
 *   GET  /export/:lang    everything stored, for the reader's sheet
 */
const pipeline = require("../Utils/i18n/pipeline");
const jobs = { compare: {}, run: {} };
const okLang = (l) => Boolean(pipeline.CODES[l]);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

router.post("/compare/:lang", (req, res) => {
    const lang = String(req.params.lang);
    if (!okLang(lang)) return res.status(404).json({ success: false, message: "Unknown language" });
    const j = jobs.compare[lang] || {};
    if (j.running) return res.json({ success: true, data: { running: true } });
    if (j.result && Date.now() - new Date(j.result.at).getTime() < 3600000) return res.json({ success: true, data: { running: false, ready: true } });
    jobs.compare[lang] = { running: true, started: new Date() };
    pipeline.compareEngines(lang)
        .then((result) => { jobs.compare[lang] = { running: false, result }; })
        .catch((e) => { jobs.compare[lang] = { running: false, error: String(e.message).slice(0, 200) }; });
    return res.status(202).json({ success: true, data: { running: true, engines: { sarvam: pipeline.sarvamReady() } } });
});

router.get("/compare/:lang", (req, res) => {
    const j = jobs.compare[String(req.params.lang)] || {};
    if (!req.query.html) return res.json({ success: true, data: { running: Boolean(j.running), error: j.error || null, result: j.result || null } });
    if (!j.result) return res.status(j.running ? 202 : 404).send(j.running ? "Still running — refresh in a minute." : (j.error || "Not run yet."));
    const r = j.result;
    let html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Which engine writes better ${pipeline.NAMES[r.lang]}</title>
<style>body{font:15px/1.5 system-ui,"Noto Sans Telugu","Noto Sans Kannada","Noto Sans Devanagari",sans-serif;margin:20px;color:#241a16;background:#fbf9f6}
table{border-collapse:collapse;width:100%;background:#fff}td,th{border:1px solid #e8e2d8;padding:8px 10px;vertical-align:top}th{background:#f4f0ea;text-align:left;font-size:13px}
td:first-child{color:#5a4c45;width:20%}.f{color:#c0462f;font-size:12px;display:block}.t{color:#93857d;font-size:12px;font-weight:400}</style>
<h2>Which engine writes better ${pipeline.NAMES[r.lang]}?</h2><p>The app's own lines through each engine. Red notes are what the automatic checks caught.</p>
<table><tr><th>English</th>${r.columns.map((c) => `<th>${esc(c.name)}<br><span class="t">${(c.ms / 1000).toFixed(1)} s · ${c.checks.filter((x) => !x.length).length}/${r.samples.length} pass the checks</span></th>`).join("")}</tr>`;
    r.samples.forEach((s, i) => {
        html += `<tr><td>${esc(s)}</td>${r.columns.map((c) => `<td>${esc(c.out[i])}${c.checks[i].length ? `<span class="f">${esc(c.checks[i].join("; "))}</span>` : ""}</td>`).join("")}</tr>`;
    });
    return res.type("html").send(html + "</table>");
});

// POST /compare-models/:lang { models: [...] } — the sample lines through candidate models (a fixed list); GET for the result
router.post("/compare-models/:lang", (req, res) => {
    const lang = String(req.params.lang);
    if (!okLang(lang)) return res.status(404).json({ success: false, message: "Unknown language" });
    const want = (Array.isArray(req.body && req.body.models) ? req.body.models : pipeline.CANDIDATES).filter((m) => pipeline.CANDIDATES.includes(m));
    const j = jobs.models = jobs.models || {};
    if (j[lang] && j[lang].running) return res.json({ success: true, data: { running: true } });
    j[lang] = { running: true, started: new Date(), models: want };
    pipeline.compareModels(lang, want)
        .then((result) => { j[lang] = { running: false, result }; })
        .catch((e) => { j[lang] = { running: false, error: String(e.message).slice(0, 200) }; });
    return res.status(202).json({ success: true, data: { running: true, models: want } });
});
router.get("/compare-models/:lang", (req, res) => {
    const j = (jobs.models || {})[String(req.params.lang)] || {};
    return res.json({ success: true, data: { running: Boolean(j.running), error: j.error || null, result: j.result || null } });
});

router.post("/run/:lang", async (req, res) => {
    const lang = String(req.params.lang);
    if (!okLang(lang)) return res.status(404).json({ success: false, message: "Unknown language" });
    if (!pipeline.sarvamReady()) return res.status(503).json({ success: false, message: "SARVAM_API_KEY is not set on the server" });
    const j = jobs.run[lang];
    if (j && j.running) return res.json({ success: true, data: { running: true, done: j.done, todo: j.todo } });
    const Translation = require("../Model/Translation");
    const master = i18n.readJson("strings.json", []);
    const have = new Set((await Translation.find({ lang, status: { $in: ["pass", "review"] } }).select("key").lean()).map((r) => r.key));
    // ?retry=1: also redo lines held back by a mechanical check or never judged (not ones the judge marked down)
    if (req.query.retry) {
        const redo = await Translation.find({ lang, status: "review", kind: { $ne: "fragment" }, why: { $elemMatch: { $regex: "script|mostly left|changed or lost|too long|not judged|token left|empty|English letters" } } }).select("key").lean();
        for (const r of redo) have.delete(r.key);
    }
    // ?redo=1: re-translate every line an older prompt wrote (the reader's file still wins over any of them)
    if (req.query.redo) {
        // and every line not written by Gemma (an older fallback wrote some with other engines)
        const old = await Translation.find({ lang, $or: [{ v: { $lt: pipeline.PROMPT_VERSION } }, { v: { $exists: false } }, { engine: { $not: /^rapidrouter/ } }] }).select("key").lean();
        for (const r of old) have.delete(r.key);
    }
    // ?review=1: one more try at every line held for review, telling the translator what it wrote and why it was marked down
    const earlier = {};
    if (req.query.review) {
        // first, every live line against today's checks: one that now fails leaves the app at once and is redone
        const { checkTranslation, kindOf } = require("../Utils/i18n/protect");
        const live = await Translation.find({ lang, status: "pass" }).select("key text").lean();
        for (const r of live) {
            const fails = checkTranslation(r.key, r.text, lang, kindOf(r.key));
            if (fails.length) await Translation.updateOne({ key: r.key, lang }, { $set: { status: "review", why: fails } });
        }
        i18n.refreshDb(lang);
        const held = await Translation.find({ lang, status: "review", kind: { $ne: "fragment" } }).select("key text why suggestion").lean();
        for (const r of held) { have.delete(r.key); earlier[r.key] = { text: r.text, why: (r.why || []).join("; "), suggestion: r.suggestion || "" }; }
    }
    const todo = master.filter((m) => !have.has(m.key)).map((m) => (earlier[m.key] ? { ...m, earlier: earlier[m.key] } : m));
    // a live line that still reads clean stays live if its redo doesn't pass — a redo never takes a good line out of the app
    const { checkTranslation: chk, kindOf: kindOfLine } = require("../Utils/i18n/protect");
    const keepLive = new Map();
    for (const r of await Translation.find({ lang, status: "pass", key: { $in: todo.map((m) => m.key) } }).select("key text").lean()) {
        if (!chk(r.key, r.text, lang, kindOfLine(r.key)).length) keepLive.set(r.key, r.text);
    }
    const state = { running: true, started: new Date(), todo: todo.length, done: 0, errors: 0 };
    jobs.run[lang] = state;
    (async () => {
        const BATCH = 8;   // the free Gemma tier cuts long answers off — Telugu is many tokens
        // three batches at a time: the AI's thinking time dominates, not the calls
        const batches = [];
        for (let i = 0; i < todo.length; i += BATCH) batches.push(todo.slice(i, i + BATCH));
        let next = 0;
        const worker = async () => {
            while (next < batches.length) {
                const batch = batches[next++];
                const out = await pipeline.translateBatch(lang, batch);
                for (const [key, e] of Object.entries(out)) {
                    if (e.status === "error") {
                        // a failed call never replaces a line that was already translated — it keeps its
                        // last good text and is tried again; only a line with nothing yet records the error
                        state.errors++;
                        await Translation.updateOne({ key, lang }, { $setOnInsert: { key, lang, ...e } }, { upsert: true }).catch(() => {});
                        continue;
                    }
                    if (e.status !== "pass" && keepLive.has(key)) {
                        // keep the live line; note the new try for the reader
                        await Translation.updateOne({ key, lang }, { $set: { suggestion: e.text } }).catch(() => {});
                        continue;
                    }
                    // a fresh result replaces the old one whole — no reasons left over from an earlier run
                    await Translation.updateOne({ key, lang }, { $set: { key, lang, why: [], ...e }, $unset: Object.fromEntries(["suggestion", "meaning", "natural", "error", "back", "en_suggestion", "says"].filter((f) => !(f in e)).map((f) => [f, 1])) }, { upsert: true }).catch(() => {});
                }
                state.done += batch.length;
                i18n.refreshDb(lang);
            }
        };
        // a free Render instance sleeps after 15 minutes with no visits, which kills the job —
        // so while it runs, it visits itself
        const self = process.env.RENDER_EXTERNAL_URL;
        const awake = self ? setInterval(() => { fetch(`${self}/api/i18n/status`).catch(() => {}); }, 4 * 60 * 1000) : null;
        try {
            // one at a time: the free Gemma tier refuses calls when asked for two batches (and their judging) at once
        await worker();
        } finally {
            if (awake) clearInterval(awake);
        }
        state.running = false;
        state.finished = new Date();
    })().catch((e) => { state.running = false; state.error = String(e.message).slice(0, 200); });
    return res.status(202).json({ success: true, data: { running: true, todo: todo.length } });
});

router.get("/run/:lang", async (req, res) => {
    const lang = String(req.params.lang);
    if (!okLang(lang)) return res.status(404).json({ success: false, message: "Unknown language" });
    const Translation = require("../Model/Translation");
    const counts = {};
    for (const r of await Translation.aggregate([{ $match: { lang } }, { $group: { _id: "$status", n: { $sum: 1 } } }])) counts[r._id] = r.n;
    const scored = await Translation.aggregate([{ $match: { lang, meaning: { $exists: true } } },
        { $group: { _id: null, meaning: { $avg: "$meaning" }, natural: { $avg: "$natural" }, n: { $sum: 1 } } }]);
    return res.json({ success: true, data: { job: jobs.run[lang] || null, counts, strings: i18n.readJson("strings.json", []).length, judged: scored[0] || null } });
});

// POST /try/:lang { keys: [...] } — the current pipeline on up to 40 of the app's own lines, nothing stored.
// For checking a prompt change against known misses before a full run.
let trying = false;
router.post("/try/:lang", async (req, res) => {
    const lang = String(req.params.lang);
    if (!okLang(lang)) return res.status(404).json({ success: false, message: "Unknown language" });
    const master = new Map(i18n.readJson("strings.json", []).map((m) => [m.key, m]));
    const keys = (Array.isArray(req.body && req.body.keys) ? req.body.keys : []).filter((k) => master.has(k)).slice(0, 40);
    if (!keys.length) return res.status(400).json({ success: false, message: "keys must be lines from the app's string list" });
    if (trying) return res.status(429).json({ success: false, message: "A trial is already running" });
    trying = true;
    try {
        const out = await pipeline.translateBatch(lang, keys.map((k) => master.get(k)));
        return res.json({ success: true, data: out });
    } catch (e) {
        return res.status(502).json({ success: false, message: String(e.message).slice(0, 200) });
    } finally {
        trying = false;
    }
});

router.get("/export/:lang", async (req, res) => {
    const lang = String(req.params.lang);
    if (!okLang(lang)) return res.status(404).json({ success: false, message: "Unknown language" });
    const Translation = require("../Model/Translation");
    const rows = await Translation.find({ lang }).select("-_id -__v -createdAt -lang").lean();
    return res.json({ success: true, data: Object.fromEntries(rows.map(({ key, ...e }) => [key, e])) });
});

router.post("/me/language", verifyTokenwithAuthorization, async (req, res) => {
    const lang = String((req.body && req.body.lang) || "").toLowerCase();
    if (!i18n.LANGS[lang]) return res.status(400).json({ success: false, message: "lang must be en, te, kn or hi" });
    try {
        const User = require("../Model/User");
        await User.updateOne({ _id: callerId(req) }, { $set: { language: lang } });
        return res.json({ success: true, data: { lang } });
    } catch (err) {
        console.error("set language error:", err);
        return res.status(500).json({ success: false, message: "Server error" });
    }
});

module.exports = router;
