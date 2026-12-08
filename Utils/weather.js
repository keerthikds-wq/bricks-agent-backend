/**
 * The forecast for a site.
 *
 * Two sources, the first one configured wins, the other is the fallback:
 *
 *   GOOGLE_WEATHER_API_KEY   Google Maps Platform Weather API (hourly, 10 days)
 *                            + Geocoding API for PIN codes — a key from a Google
 *                            Cloud project with both enabled and billing linked
 *   OPENWEATHER_API_KEY      OpenWeather's free 5-day / 3-hour forecast
 *
 *   GOOGLE_WEATHER_URL, GOOGLE_GEOCODE_URL, OPENWEATHER_URL — override the hosts
 *   (tests point them at a fake)
 *
 * Without either key, weather is off and everything that uses it stays quiet.
 *
 * Where a site is: its map pin if it has one, else its PIN code (geocoded once
 * and kept). One forecast per place, kept 3 hours, so ten sites in one town
 * cost one call — inside either free allowance.
 */
const https = require("https");
const http = require("http");
const { model, Schema, models } = require("mongoose");

const WeatherCache = models.weathercache || model("weathercache", new Schema({
    key:        { type: String, required: true, unique: true },   // "pin:560076" or "ll:12.91,77.60"
    lat: Number, lon: Number, name: String,
    forecast:   { type: Schema.Types.Mixed, default: null },
    source:     { type: String, default: "" },
    geo_v:      { type: Number, default: 0 },                     // geocoder version the place was found with
    fetched_at: { type: Date, default: null },
}, { timestamps: true }));

const KEEP_MS = 3 * 3600e3;
const GEO_V = 2;
const owmBase = () => (process.env.OPENWEATHER_URL || "https://api.openweathermap.org").replace(/\/$/, "");
const gWeatherBase = () => (process.env.GOOGLE_WEATHER_URL || "https://weather.googleapis.com").replace(/\/$/, "");
const gGeoBase = () => (process.env.GOOGLE_GEOCODE_URL || "https://maps.googleapis.com").replace(/\/$/, "");
const google = () => !!process.env.GOOGLE_WEATHER_API_KEY;
const owm = () => !!process.env.OPENWEATHER_API_KEY;
const configured = () => google() || owm();

function getJson(url) {
    const lib = url.startsWith("http://") ? http : https;
    return new Promise((resolve, reject) => {
        const req = lib.get(url, { timeout: 20000 }, (res) => {
            let body = "";
            res.on("data", (c) => { body += c; });
            res.on("end", () => {
                // never echo the URL: it carries the key
                if (res.statusCode !== 200) {
                    let why = "";
                    try { const j = JSON.parse(body); why = (j.error && (j.error.status || j.error.message)) || j.message || ""; } catch (_) { /* not JSON */ }
                    return reject(new Error(`weather HTTP ${res.statusCode}${why ? ` (${String(why).slice(0, 80)})` : ""}`));
                }
                try { resolve(JSON.parse(body)); } catch (e) { reject(e); }
            });
        });
        req.on("timeout", () => req.destroy(new Error("weather timed out")));
        req.on("error", reject);
    });
}

/* ───────────────────────── where the site is ───────────────────────── */

async function geocodePin(pin) {
    if (google()) {
        const g = await getJson(`${gGeoBase()}/maps/api/geocode/json?components=${encodeURIComponent(`postal_code:${pin}|country:IN`)}&key=${process.env.GOOGLE_WEATHER_API_KEY}`);
        if (g.status !== "OK" || !g.results || !g.results[0]) {
            if (g.status && g.status !== "ZERO_RESULTS") throw new Error(`geocode ${g.status}`);
            return null;
        }
        const r = g.results[0];
        const part = (t) => (r.address_components || []).find((c) => (c.types || []).includes(t));
        const name = (part("sublocality") || part("locality") || part("administrative_area_level_3") || part("administrative_area_level_2") || {}).long_name
            || String(r.formatted_address || "").split(",")[0].replace(/\d{6}/, "").trim();
        return { lat: r.geometry.location.lat, lon: r.geometry.location.lng, name };
    }
    const g = await getJson(`${owmBase()}/geo/1.0/zip?zip=${pin},IN&appid=${process.env.OPENWEATHER_API_KEY}`);
    return g && g.lat != null ? { lat: g.lat, lon: g.lon, name: g.name || "" } : null;
}

/** Where to ask about: { key, lat, lon, name } or null. */
async function placeOf(project) {
    const c = project && project.location && project.location.coordinates;
    if (Array.isArray(c) && c.length === 2 && (c[0] !== 0 || c[1] !== 0)) {
        const [lon, lat] = c;
        return { key: `ll:${lat.toFixed(2)},${lon.toFixed(2)}`, lat, lon };
    }
    const pin = String((project && project.pincode) || "").replace(/\D/g, "");
    if (pin.length !== 6) return null;
    const key = `pin:${pin}`;
    const have = await WeatherCache.findOne({ key }).lean();
    // found once per geocoder version (v2 also names towns Google files under a district)
    if (have && have.lat != null && have.geo_v >= GEO_V) return { key, lat: have.lat, lon: have.lon, name: have.name };
    const g = await geocodePin(pin);
    if (!g) return null;
    await WeatherCache.updateOne({ key }, { $set: { lat: g.lat, lon: g.lon, name: g.name, geo_v: GEO_V } }, { upsert: true });
    return { key, ...g };
}

/* ───────────────────────── the forecast ───────────────────────── */

const istDay = (unix) => new Date(unix * 1000 + 5.5 * 3600e3).toISOString().slice(0, 10);
const istHour = (unix) => new Date(unix * 1000 + 5.5 * 3600e3).getUTCHours();

/** OpenWeather's 3-hourly list → slots. */
function owmSlots(raw) {
    return (raw.list || []).map((s) => ({
        t: s.dt, span: 3,
        temp: s.main ? s.main.temp : null, tmax: s.main ? s.main.temp_max : null, tmin: s.main ? s.main.temp_min : null,
        humidity: s.main ? s.main.humidity : null,
        pop: Math.round((s.pop || 0) * 100),
        rain: (s.rain && s.rain["3h"]) || 0,
        gust: Math.round(((s.wind && (s.wind.gust || s.wind.speed)) || 0) * 3.6),   // m/s → km/h
        what: s.weather && s.weather[0] ? s.weather[0].description : "",
    }));
}

/** Google's hourly forecast → slots (metric: °C, mm, km/h). */
function googleSlots(hours) {
    return (hours || []).map((h) => {
        const t = Math.floor(new Date(h.interval && h.interval.startTime).getTime() / 1000);
        const p = h.precipitation || {};
        const w = h.wind || {};
        return {
            t, span: 1,
            temp: h.temperature ? h.temperature.degrees : null, tmax: null, tmin: null,
            humidity: h.relativeHumidity ?? null,
            pop: p.probability ? Math.round(p.probability.percent || 0) : 0,
            rain: p.qpf ? Number(p.qpf.quantity) || 0 : 0,
            gust: Math.round((w.gust && w.gust.value) || (w.speed && w.speed.value) || 0),
            what: h.weatherCondition && h.weatherCondition.description ? h.weatherCondition.description.text : "",
        };
    }).filter((s) => isFinite(s.t));
}

/** Slots, folded into days (IST) with what a site cares about. */
function summarise(rawOrSlots) {
    const slots = (Array.isArray(rawOrSlots) ? rawOrSlots : owmSlots(rawOrSlots))
        .map((s) => ({ ...s, day: istDay(s.t), hour: istHour(s.t) }));
    const days = [];
    for (const d of [...new Set(slots.map((s) => s.day))]) {
        const ss = slots.filter((s) => s.day === d);
        const wet = ss.filter((s) => s.pop >= 50 || s.rain >= 1);
        days.push({
            date: d,
            max: Math.round(Math.max(...ss.map((s) => s.tmax ?? s.temp))),
            min: Math.round(Math.min(...ss.map((s) => s.tmin ?? s.temp))),
            rain_mm: Math.round(ss.reduce((a, s) => a + s.rain, 0) * 10) / 10,
            pop: Math.max(...ss.map((s) => s.pop)),
            gust_kmh: Math.max(...ss.map((s) => s.gust)),
            humidity: Math.max(...ss.map((s) => s.humidity || 0)),
            wet_hours: wet.map((s) => s.hour),
            span: ss[0].span || 3,
            what: (ss.find((s) => s.hour >= 11 && s.hour <= 14) || ss[0]).what,
        });
    }
    return { days, slots };
}

async function fetchGoogle(place) {
    const hours = [];
    let token = "";
    // 120 hours, 24 to a page (the API's page size)
    for (let page = 0; page < 5; page++) {
        const url = `${gWeatherBase()}/v1/forecast/hours:lookup?location.latitude=${place.lat}&location.longitude=${place.lon}&hours=120&pageSize=24${token ? `&pageToken=${encodeURIComponent(token)}` : ""}&key=${process.env.GOOGLE_WEATHER_API_KEY}`;
        const r = await getJson(url);
        hours.push(...(r.forecastHours || []));
        token = r.nextPageToken || "";
        if (!token) break;
    }
    return { ...summarise(googleSlots(hours)), source: "Google Weather" };
}

async function fetchOwm(place) {
    const raw = await getJson(`${owmBase()}/data/2.5/forecast?lat=${place.lat}&lon=${place.lon}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`);
    return { ...summarise(raw), source: "OpenWeather", name: raw.city && raw.city.name };
}

/** The forecast for a site: { place, days, slots, source, fetched_at } or null (no key / no location). */
async function forecastFor(project, { now = Date.now() } = {}) {
    if (!configured()) return null;
    const place = await placeOf(project);
    if (!place) return null;
    const have = await WeatherCache.findOne({ key: place.key }).lean();
    if (have && have.forecast && have.fetched_at && now - new Date(have.fetched_at).getTime() < KEEP_MS) {
        return { place: { name: place.name || have.name || "", lat: place.lat, lon: place.lon }, ...have.forecast, source: have.source || have.forecast.source, fetched_at: have.fetched_at };
    }
    let f;
    try {
        f = google() ? await fetchGoogle(place) : await fetchOwm(place);
    } catch (e) {
        // Google down or refusing, and OpenWeather is there too: use it
        if (google() && owm()) f = await fetchOwm(place);
        else throw e;
    }
    const name = place.name || f.name || "";
    const forecast = { days: f.days, slots: f.slots, source: f.source };
    await WeatherCache.updateOne({ key: place.key }, { $set: { lat: place.lat, lon: place.lon, name, forecast, source: f.source, fetched_at: new Date(now) } }, { upsert: true });
    return { place: { name, lat: place.lat, lon: place.lon }, ...forecast, fetched_at: new Date(now) };
}

module.exports = { forecastFor, summarise, googleSlots, owmSlots, placeOf, configured, WeatherCache };
