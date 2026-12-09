/**
 * GET /api/projects/:pid/weather — the site's weather, as work.
 *
 * Built from four pieces:
 *   Utils/weather         the forecast (Google), fetched once a day per place
 *   Utils/workWeather     every hour and day judged for the work at this stage:
 *                         go / care / stop, the best window, the best days, and
 *                         the big events in IMD's categories
 *   Utils/officialAlerts  IMD / state disaster authority warnings in force at
 *                         the site's exact location (NDMA SACHET)
 *   Utils/siteWeather     stage alerts with their Indian Standard (curing,
 *                         hot / cold weather concreting, excavation…)
 *
 * For everyone on the site — the forecast and the standards are nobody's
 * private numbers. Without a weather key it answers { configured: false }.
 */
const { forecastFor, configured } = require("../Utils/weather");
const { alertsFor, currentStage } = require("../Utils/siteWeather");
const { workPlan } = require("../Utils/workWeather");
const { alertsAt } = require("../Utils/officialAlerts");
const { t: tr, langOf } = require("../Utils/i18n");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

async function siteWeather(project, { now = Date.now(), lang = "en" } = {}) {
    const T = (p, v) => tr(lang, p, v);
    if (!configured()) return { configured: false };
    const f = await forecastFor(project, { now });
    if (!f) return { configured: true, located: false, note: T("Add the site's PIN code, its address, or its spot on the map to see its weather.") };
    const stage = currentStage(project);
    const plan = workPlan(stage ? stage.name : "", f, { now, lang });
    const official = await alertsAt(f.place.lat, f.place.lon, { now, lang }).catch(() => []);
    const a = alertsFor(project, f, { now, lang });
    return {
        configured: true, located: true,
        place: f.place.name, state: f.place.state || null,
        source: f.source || "", fetched_at: f.fetched_at, stale: !!f.stale,
        stage: stage ? stage.name : null,
        activity: plan.activity,
        // the one line a builder reads first
        headline: official.find((o) => o.tone === "bad") ? T("{title} — official warning", { title: official.find((o) => o.tone === "bad").title })
            : plan.today ? `${plan.today.label}` : null,
        today: plan.today,
        tomorrow: plan.tomorrow,
        days: plan.days,
        best_days: plan.best_days,
        best_days_text: plan.best_days_text,
        events: [...official, ...plan.events],
        alerts: a.alerts,
        curing: a.curing,
    };
}

exports.weather = async (req, res) => {
    try {
        return ok(res, await siteWeather(req.project, { lang: langOf(req) }));
    } catch (err) {
        console.error("weather error:", err.message);
        return fail(res, 502, "Weather is not available right now");
    }
};

module.exports.siteWeather = siteWeather;

/**
 * GET /api/weather/health — public, no login: is weather working on this
 * server? Names the source in use (never a key), runs the forecast for a test
 * location (PIN 560068, Bengaluru; ?pin= one of a few fixed towns), and shows
 * the work plan for three sample stages and any official warnings there. The
 * forecast is fetched once a day per place, like any site's.
 */
const PROBE_PINS = { "560068": "Bengaluru", "600001": "Chennai", "682001": "Kochi", "194101": "Leh", "110001": "Delhi", "400001": "Mumbai", "302001": "Jaipur", "785001": "Jorhat" };
const STAGES = {
    pouring_structure: [{ name: "Foundation", status: "completed", completed_at: new Date(Date.now() - 3 * 864e5) }, { name: "Structure", status: "in_progress" }],
    brickwork: [{ name: "Structure", status: "completed", completed_at: new Date(Date.now() - 30 * 864e5) }, { name: "Brickwork & Walls", status: "in_progress" }],
    excavation: [{ name: "Planning & Design", status: "completed" }, { name: "Excavation", status: "in_progress" }],
};
exports.health = async (req, res) => {
    const source = process.env.GOOGLE_WEATHER_API_KEY ? "Google Weather" : process.env.OPENWEATHER_API_KEY ? "OpenWeather" : null;
    if (!source) return ok(res, { configured: false, source: null });
    try {
        const pin = PROBE_PINS[String(req.query.pin || "")] ? String(req.query.pin) : "560068";
        const stages = {};
        let base = null;
        for (const [k, phases] of Object.entries(STAGES)) {
            const w = await siteWeather({ _id: "probe", name: "Probe site", pincode: pin, phases });
            if (!w.located) return ok(res, { configured: true, source, working: false, note: w.note });
            base = base || w;
            stages[k] = {
                today: w.today && { label: w.today.label, verdict: w.today.verdict, window: w.today.window && w.today.window.label },
                tomorrow: w.tomorrow && { label: w.tomorrow.label, verdict: w.tomorrow.verdict },
                ten_days: w.days.map((d) => `${d.name}: ${d.verdict} — ${d.label}`),
                best_days: w.best_days_text,
                alerts: w.alerts.map((a) => ({ tone: a.tone, title: a.title, standard: a.standard })),
            };
        }
        return ok(res, {
            configured: true, working: true, source: base.source, pin, place: base.place, state: base.state, fetched_at: base.fetched_at,
            days: base.days.length,
            hours_today: base.today ? base.today.hours.length : 0,
            events: base.events.map((e) => ({ tone: e.tone, title: e.title, when: e.when, official: e.official, source: e.source })),
            by_stage: stages,
        });
    } catch (err) {
        // the reason, never the request (it carries the key)
        return ok(res, { configured: true, source, working: false, error: String(err.message || err).slice(0, 160) });
    }
};
