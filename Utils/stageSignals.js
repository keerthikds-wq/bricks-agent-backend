/**
 * "Slab over the first floor looks cast — pre-pour check passed 9 Dec, curing
 * started 10 Dec. Mark it done?" — the stages move from what the site already
 * records, so the builder confirms with one tap instead of filling anything in.
 *
 * Read from the site's own records only, never guessed:
 *   a site check passed for the stage's checklist (data/siteChecks)  → looks done
 *   a curing log for the element the stage casts (footing/column/slab) → cast (done)
 *   a daily log naming the stage, or its work in words               → started
 * Nothing moves on its own: each is a suggestion with its reasons.
 */
const SiteCheck = require("../Model/SiteCheck");
const CuringLog = require("../Model/CuringLog");
const DailyLog = require("../Model/DailyLog");
const { t: tr } = require("./i18n");

const IST = 5.5 * 3600e3;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (d) => { const t = new Date(new Date(d).getTime() + IST); return `${t.getUTCDate()} ${MONTHS[t.getUTCMonth()]}`; };

/** Which floor a piece of text is about: "first floor slab" → 1, "GF columns" → 0. */
function floorOf(text) {
    const s = String(text || "").toLowerCase();
    if (/\b(ground|gf|g\.f\.?|plinth level)\b/.test(s)) return 0;
    if (/\b(first|1st|ff|f\.f\.?)\b/.test(s)) return 1;
    if (/\b(second|2nd|sf|s\.f\.?)\b/.test(s)) return 2;
    if (/\b(third|3rd)\b/.test(s)) return 3;
    if (/\b(fourth|4th)\b/.test(s)) return 4;
    if (/\b(roof|terrace|top)\b/.test(s)) return "top";
    return null;
}

// the words a daily log uses for each kind of stage
const WORDS = {
    marking: /\b(marking|excavat\w*|digging|pit)\b/,
    footings: /\b(pcc|footing\w*)\b/,
    plinth: /\b(plinth)\b/,
    columns: /\b(column\w*)\b/,
    slab: /\b(slab|shuttering|centering|centring|roof cast\w*)\b/,
    brickwork: /\b(brick\w*|block ?work|lintel\w*|chajja\w*)\b/,
    parapet: /\b(parapet|water tank|sintex)\b/,
    services: /\b(conduit\w*|electrical|plumbing|wiring|pipe ?line\w*|concealed)\b/,
    plaster_int: /\b(plaster\w*)\b/,
    plaster_ext: /\b(external plaster\w*|outside plaster\w*)\b/,
    waterproof: /\b(waterproof\w*)\b/,
    flooring: /\b(til(e|es|ing)|flooring|granite|marble|vitrified)\b/,
    doors: /\b(door\w*|window\w*|frame\w*)\b/,
    painting: /\b(paint\w*|putty|primer)\b/,
    handover: /\b(handover|hand over|final cleaning)\b/,
};
const kindOf = (key) => String(key).replace(/_\d+$/, "");

/** Does a record about floor `f` belong to this stage? Unknown floors go to the earliest open stage of the kind. */
function floorFits(stage, f, earliestOpenOfKind) {
    if (stage.floor == null) return true;
    if (f === "top") return stage.isTop;
    if (f == null) return earliestOpenOfKind;
    return f === stage.floor;
}

/**
 * Suggestions for a site's stages: at most `max`, the earliest stages first.
 * Each: { key, name, action: "done" | "start", reasons: [sentence], at }.
 */
async function signalsFor(project, { lang = "en", max = 3 } = {}) {
    const T = (p, v) => tr(lang, p, v);
    const phases = project.phases || [];
    const open = phases.map((s, i) => ({ ...s, i })).filter((s) => s.status !== "completed");
    if (!open.length) return [];
    const since = new Date(Date.now() - 45 * 864e5);
    const [checks, curing, logs] = await Promise.all([
        SiteCheck.find({ project_id: project._id, status: "done", is_delete: { $ne: 1 } }).select("template_key title location completed_at").sort({ completed_at: -1 }).limit(40).lean(),
        CuringLog.find({ project_id: project._id, is_delete: { $ne: 1 } }).select("element element_type poured_on").sort({ poured_on: -1 }).limit(40).lean(),
        DailyLog.find({ project_id: project._id, is_delete: 0, log_date: { $gte: since } }).select("log_date stage work_done").sort({ log_date: -1 }).limit(30).lean(),
    ]);
    const lastFloorIndex = Math.max(-1, ...phases.filter((s) => s.floor != null).map((s) => s.floor));
    const firstOpenOfKind = new Map();
    for (const s of open) if (!firstOpenOfKind.has(kindOf(s.key))) firstOpenOfKind.set(kindOf(s.key), s.key);

    const out = [];
    for (const s of open.slice(0, 6)) {
        const st = { ...s, isTop: s.floor != null && s.floor === lastFloorIndex };
        const earliest = firstOpenOfKind.get(kindOf(s.key)) === s.key;
        const done = [], started = [];
        let at = null;
        if (s.checklist) {
            const c = checks.find((x) => x.template_key === s.checklist && floorFits(st, floorOf(`${x.location} ${x.title}`), earliest));
            if (c) { done.push(T("{check} passed {date}", { check: c.title, date: day(c.completed_at) })); at = c.completed_at; }
        }
        if (s.curing) {
            const c = curing.find((x) => x.element_type === s.curing && floorFits(st, floorOf(x.element), earliest));
            if (c) { done.push(T("curing started {date} ({element})", { date: day(c.poured_on), element: c.element })); at = at || c.poured_on; }
        }
        const words = WORDS[kindOf(s.key)];
        if (words) {
            const l = logs.find((x) => {
                const text = `${x.stage || ""} ${x.work_done || ""}`.toLowerCase();
                return words.test(text) && floorFits(st, floorOf(text), earliest);
            });
            if (l) { started.push(T("daily log {date}: “{text}”", { date: day(l.log_date), text: String(l.work_done || l.stage).slice(0, 60) })); at = at || l.log_date; }
        }
        if (done.length) out.push({ key: s.key, name: s.name, action: "done", reasons: [...done, ...started], at });
        else if (started.length && s.status === "pending") out.push({ key: s.key, name: s.name, action: "start", reasons: started, at });
        if (out.length >= max) break;
    }
    return out;
}

module.exports = { signalsFor, floorOf };
