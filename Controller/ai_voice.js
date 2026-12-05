const mongoose = require("mongoose");
const Worker = require("../Model/Worker");
const Project = require("../Model/Project");
const User = require("../Model/User");
const aiProvider = require("../Utils/aiProvider");
const aiGuard = require("../Utils/aiGuard");
const { materialOf } = require("../Utils/docRead");
const { nameKey } = require("../Utils/nameKey");
const { MATERIALS } = require("../Utils/materialNorms");

const ok   = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });
const uid  = (req) => String(req.user?.id || req.user?._id);

/**
 * Voice site log. The supervisor speaks for half a minute in Kannada, Telugu,
 * Hindi, Tamil or English — "12 masons, slab shuttering done, 40 bags cement
 * used, Raju took ₹500" — and gets back a DRAFT of the day: attendance,
 * headcounts, material used and received, advances, work done and issues.
 *
 *   speech → text   Groq Whisper (large-v3: Indian languages, ~2 s)
 *   text → draft    the text model, given ONLY this site's crew and materials
 *   draft → checked plain code: names matched to the roster, units to the
 *                   stock catalogue, anything unsure listed as a flag
 *
 * Nothing is written here; the app shows the draft and posts each part through
 * the existing endpoints once the supervisor confirms.
 */

const AUDIO_RE = /^data:audio\/([a-z0-9.+-]+);base64,/i;
const MAX_CHARS = 8 * 1024 * 1024;   // ~6 MB: a couple of minutes of AAC
const LANGS = { kn: "Kannada", te: "Telugu", hi: "Hindi", ta: "Tamil", en: "English", ml: "Malayalam", mr: "Marathi" };

async function transcribe(dataUri, language) {
    const key = [process.env.GROQ_API_KEY, process.env.GROQ_API_KEY_2, process.env.GROQ_API_KEY_3].find(Boolean);
    if (!key) throw Object.assign(new Error("Voice needs GROQ_API_KEY on the server."), { status: 503 });
    const m = AUDIO_RE.exec(dataUri.slice(0, 60));
    const ext = (m[1].split(/[;+]/)[0] || "m4a").replace("mpeg", "mp3").replace("x-m4a", "m4a").replace("mp4", "m4a").replace("aac", "m4a");
    const bytes = Buffer.from(dataUri.slice(dataUri.indexOf(",") + 1), "base64");
    const form = new FormData();
    form.append("file", new Blob([bytes]), `log.${ext}`);
    form.append("model", process.env.GROQ_WHISPER_MODEL || "whisper-large-v3");
    form.append("response_format", "json");
    form.append("temperature", "0");
    if (LANGS[language]) form.append("language", language);
    const url = process.env.GROQ_STT_URL || "https://api.groq.com/openai/v1/audio/transcriptions";
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 60000);
    try {
        const res = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${key}` }, body: form, signal: ctrl.signal });
        const j = await res.json().catch(() => ({}));
        if (!res.ok) throw Object.assign(new Error(`Speech to text failed (${res.status})`), { status: 502 });
        return String(j.text || "").trim();
    } finally {
        clearTimeout(t);
    }
}

/**
 * Closest roster name, or null. Matched on a spelling-free key (any Indian
 * script, ee/i, th/t…) — exact, then first name, then a one/two-letter slip.
 * Two workers on the same key is "ambiguous": nobody is picked.
 */
function matchName(said, roster) {
    const n = nameKey(said);
    if (!n) return null;
    const keyed = roster.map((w) => ({ w, k: nameKey(w.name) }));
    const one = (list) => (list.length === 1 ? list[0].w : null);
    const exact = keyed.filter((x) => x.k === n);
    if (exact.length) return one(exact);
    const firstOf = (k) => k.split(" ")[0];
    const first = keyed.filter((x) => firstOf(x.k) === firstOf(n));
    if (first.length) return one(first);
    const dist = (a, b) => {
        const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
        for (let j = 1; j <= b.length; j++) d[0][j] = j;
        for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }
        return d[a.length][b.length];
    };
    const f = firstOf(n);
    return one(keyed.filter((x) => dist(firstOf(x.k), f) <= (f.length > 5 ? 2 : 1)));
}

function materialKey(name) {
    const s = String(name || "").toLowerCase().trim();
    if (MATERIALS[s]) return s;
    return materialOf(s);
}

/**
 * Transcript → checked draft. The model gets ONLY this site's crew; every
 * name, number and material it returns is checked here. Shared by the
 * endpoint and eval/run.js.
 */
async function draftFromTranscript(transcript, projectName, roster) {
        const crew = roster.map((w) => `${w.name} (${w.trade})`).join(", ") || "none on record";
        const system =
            "You turn a construction supervisor's spoken site update into structured data. The speech may be in Kannada, " +
            "Telugu, Hindi, Tamil, English or a mix. Only record what was actually said — never invent people, numbers or work. " +
            "List only people the speaker actually named — do not add crew members who were not mentioned, and mark someone absent " +
            "only if the speaker said they did not come. Materials: use cement, steel, sand, aggregate, bricks, blocks, tiles, paint, or the word said. " +
            "For every person, material and advance, put in \"quote\" the exact words from the speech (copied character for character, " +
            "in the original script) that say it. Return ONLY JSON:\n" +
            '{"attendance":[{"name":string,"status":"present"|"half_day"|"absent","quote":string}],"headcount":[{"trade":string,"count":number}],' +
            '"used":[{"material":string,"qty":number,"unit":string|null,"quote":string}],"received":[{"material":string,"qty":number,"unit":string|null,"supplier":string|null,"quote":string}],' +
            '"advances":[{"name":string,"amount":number,"quote":string}],"work_done":string,"issues":string,' +
            '"weather":"clear"|"cloudy"|"rain"|"storm"|"extreme_heat"|null,"summary_en":string}';
        const prompt = `Site: ${projectName}. Crew on record: ${crew}.\nThe supervisor said:\n"""${transcript.slice(0, 4000)}"""`;
        const out = await aiProvider.chat({ messages: [{ role: "system", content: system }, { role: "user", content: prompt }], maxTokens: 1200, temperature: 0, json: true, tier: "structured" });
        const raw = aiGuard.extractJson(out.text);
        if (!raw) return null;

        // ── check it all in code ──
        const flags = [];
        // grounding: each item must quote words that really are in what was said
        const clean = (t) => String(t || "").toLowerCase().replace(/[\s​-‍]+/g, " ").replace(/[.,!?;:"'()\-–—।]/g, "").trim();
        const said = clean(transcript);
        const grounded = (item, what) => {
            const q = clean(item?.quote);
            if (q.length >= 2 && said.includes(q)) return true;
            flags.push(`Left out "${what}" — it couldn't be matched to what was said.`);
            return false;
        };
        const attendance = [], unmatched = [];
        for (const a of (Array.isArray(raw.attendance) ? raw.attendance : []).slice(0, 60)) {
            if (!grounded(a, `${a?.name} ${a?.status || ""}`.trim())) continue;
            const w = matchName(a?.name, roster);
            const status = ["present", "half_day", "absent"].includes(a?.status) ? a.status : "present";
            if (w) { if (!attendance.some((x) => String(x.worker_id) === String(w._id))) attendance.push({ worker_id: w._id, name: w.name, status, heard: a.name }); }
            else if (a?.name) unmatched.push(String(a.name).slice(0, 40));
        }
        if (unmatched.length) flags.push(`Not in this site's crew: ${unmatched.join(", ")} — add them in People, or pick the right person.`);
        const posNum = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 && n < 1e6 ? n : null; };
        const headcount = (Array.isArray(raw.headcount) ? raw.headcount : []).map((h) => ({ trade: String(h?.trade || "").toLowerCase().slice(0, 30), count: posNum(h?.count) })).filter((h) => h.trade && h.count && Number.isInteger(h.count));
        const mats = (list, kind) => (Array.isArray(list) ? list : []).slice(0, 10).map((m) => {
            if (!grounded(m, `${kind.toLowerCase()} ${m?.qty ?? ""} ${m?.material ?? ""}`)) return null;
            const key = materialKey(m?.material);
            const qty = posNum(m?.qty);
            if (!qty) { flags.push(`${kind}: "${m?.material}" — the quantity wasn't clear.`); return null; }
            if (!key) flags.push(`${kind}: "${m?.material}" isn't a stock material — it will be recorded under its own name.`);
            const unit = key && MATERIALS[key] ? MATERIALS[key].unit : String(m?.unit || "nos").slice(0, 12);
            return { material: key || "other", label: key ? MATERIALS[key]?.label : String(m?.material || "").slice(0, 40), unit, qty, supplier: m?.supplier || null };
        }).filter(Boolean);
        const used = mats(raw.used, "Used");
        const received = mats(raw.received, "Received");
        const advances = [];
        for (const a of (Array.isArray(raw.advances) ? raw.advances : []).slice(0, 20)) {
            if (!grounded(a, `advance ${a?.amount ?? ""} to ${a?.name ?? ""}`)) continue;
            const w = matchName(a?.name, roster);
            const amt = posNum(a?.amount);
            if (!w || !amt) { flags.push(`Advance "${a?.name} ${a?.amount ?? ""}" — check who and how much.`); continue; }
            advances.push({ worker_id: w._id, name: w.name, amount: Math.round(amt * 100) / 100 });
        }
        const weather = ["clear", "cloudy", "rain", "storm", "extreme_heat"].includes(raw.weather) ? raw.weather : null;

        return {
            raw,
            draft: {
                attendance, headcount, used, received, advances, weather,
                work_done: String(raw.work_done || "").slice(0, 1000),
                issues: String(raw.issues || "").slice(0, 600),
            },
            flags,
        };
}

// POST /api/ai/voice-log { audio, project_id, language? }
exports.voiceLog = async (req, res) => {
    const me = uid(req);
    let charged = false;
    try {
        const audio = String(req.body?.audio || "");
        if (!AUDIO_RE.test(audio.slice(0, 60))) return fail(res, 400, "Send the recording as audio");
        if (audio.length > MAX_CHARS) return fail(res, 400, "That recording is too long — keep it under two minutes");
        const project = mongoose.isValidObjectId(req.body?.project_id) && await Project.findById(req.body.project_id).select("name builder_id").lean();
        if (!project) return fail(res, 400, "Pick the site");
        // the builder, or site staff on this project
        const { resolveProjectRole } = require("../Middleware/projectAccess");
        const role = await resolveProjectRole(project, me).catch(() => null);
        const r = role?.role || role;
        if (!["builder", "field_staff"].includes(r)) return fail(res, 403, "Only the builder and site staff can log this site");

        const u = await User.findById(me).select("role plan").lean();
        const quota = await aiGuard.consumeQuota(me, u?.role === "builder" ? (u.plan || "trial") : "free");
        if (!quota.allowed) return res.status(429).json({ success: false, limit_reached: true, usage: quota, message: `Daily AI limit of ${quota.limit} reached — type today's log instead.` });
        charged = true;

        const lang = LANGS[req.body?.language] ? req.body.language : null;
        const transcript = await transcribe(audio, lang);
        if (!transcript || transcript.length < 3) {
            await aiGuard.refundQuota(me);
            return fail(res, 422, "Nothing was heard — hold the phone closer and try again.");
        }

        const roster = await Worker.find({ builder_id: project.builder_id, is_delete: 0, project_ids: project._id }).select("name trade").lean();
        const result = await draftFromTranscript(transcript, project.name, roster);
        if (!result) {
            await aiGuard.refundQuota(me);
            return fail(res, 502, "Couldn't make sense of that — try again, saying one thing at a time.");
        }
        const { raw, draft, flags } = result;
        return ok(res, {
            transcript,
            summary: String(raw.summary_en || "").slice(0, 400),
            draft,
            flags,
            usage: quota,
        });
    } catch (err) {
        if (charged) await aiGuard.refundQuota(me);
        console.error("voice log error:", err.message);
        return fail(res, err.status === 503 ? 503 : 502, err.status === 503 ? err.message : "The voice note couldn't be read — please try again.");
    }
};

module.exports.matchName = matchName;
module.exports.transcribe = transcribe;
module.exports.draftFromTranscript = draftFromTranscript;
