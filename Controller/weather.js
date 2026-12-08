/**
 * GET /api/projects/:pid/weather — the next days at this site (Google Weather, else OpenWeather) and what they
 * mean for the stage it is at (Utils/weather + Utils/siteWeather).
 *
 * For everyone on the site — the forecast and the standards are not anyone's
 * private numbers. Without GOOGLE_WEATHER_API_KEY or OPENWEATHER_API_KEY it answers { configured: false }.
 */
const { forecastFor, configured } = require("../Utils/weather");
const { alertsFor } = require("../Utils/siteWeather");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

async function siteWeather(project, { now = Date.now() } = {}) {
    if (!configured()) return { configured: false };
    const f = await forecastFor(project, { now });
    if (!f) return { configured: true, located: false, note: "Add the site's PIN code (or its map pin) to see its weather." };
    const a = alertsFor(project, f, { now });
    return {
        configured: true, located: true,
        place: f.place.name, fetched_at: f.fetched_at, source: f.source || "",
        days: f.days.slice(0, 5),
        stage: a.stage ? a.stage.name : null,
        curing: a.curing,
        alerts: a.alerts,
    };
}

exports.weather = async (req, res) => {
    try {
        return ok(res, await siteWeather(req.project));
    } catch (err) {
        console.error("weather error:", err.message);
        return fail(res, 502, "Weather is not available right now");
    }
};

module.exports.siteWeather = siteWeather;

/**
 * GET /api/weather/health — public, no login: is weather working on this
 * server? Names the source in use (never a key) and runs the real forecast
 * for a test location (PIN 560068, Bengaluru; ?pin= one of a few fixed towns), read for three sample
 * stages. The forecast is cached 3 hours like any site's, so calling this
 * often costs at most a handful of API calls a day.
 */
// a fixed list of probe towns (so nobody can run up the bill with random PIN codes)
const PROBE_PINS = { "560068": "Bengaluru", "600001": "Chennai", "682001": "Kochi", "194101": "Leh", "110001": "Delhi", "400001": "Mumbai", "302001": "Jaipur" };
const STAGES = {
    pouring_structure: [{ name: "Foundation", status: "completed", completed_at: new Date(Date.now() - 3 * 864e5) }, { name: "Structure", status: "in_progress" }],
    brickwork: [{ name: "Structure", status: "completed", completed_at: new Date(Date.now() - 30 * 864e5) }, { name: "Brickwork & Walls", status: "in_progress" }],
    excavation: [{ name: "Foundation", status: "in_progress" }],
};
exports.health = async (req, res) => {
    const source = process.env.GOOGLE_WEATHER_API_KEY ? "Google Weather" : process.env.OPENWEATHER_API_KEY ? "OpenWeather" : null;
    if (!source) return ok(res, { configured: false, source: null });
    try {
        const { forecastFor } = require("../Utils/weather");
        const pin = PROBE_PINS[String(req.query.pin || "")] ? String(req.query.pin) : "560068";
        const PROBE = { _id: "probe", name: "Probe site", pincode: pin };
        const f = await forecastFor(PROBE);
        if (!f) return ok(res, { configured: true, source, working: false, note: "PIN code not found" });
        const stages = {};
        for (const [k, phases] of Object.entries(STAGES)) {
            stages[k] = alertsFor({ ...PROBE, phases }, f).alerts.map((a) => ({ tone: a.tone, when: a.when, title: a.title, standard: a.standard }));
        }
        return ok(res, {
            configured: true, working: true, source: f.source || source, pin, place: f.place.name, fetched_at: f.fetched_at,
            hours: (f.slots || []).length,
            days: f.days.slice(0, 5).map((d) => ({ date: d.date, max: d.max, min: d.min, rain_mm: d.rain_mm, pop: d.pop, gust_kmh: d.gust_kmh, what: d.what })),
            alerts_by_stage: stages,
        });
    } catch (err) {
        // the reason, never the request (it carries the key)
        return ok(res, { configured: true, source, working: false, error: String(err.message || err).slice(0, 160) });
    }
};
