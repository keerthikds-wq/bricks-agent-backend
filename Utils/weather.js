/**
 * The forecast for a site — fetched once a day per place.
 *
 *   GOOGLE_WEATHER_API_KEY   Google Maps Platform Weather API — 10 days, plus
 *                            hour by hour for today and tomorrow — and the
 *                            Geocoding API (PIN code ↔ place, and the state)
 *   OPENWEATHER_API_KEY      optional fallback (5 days, 3-hourly)
 *   GOOGLE_WEATHER_URL, GOOGLE_GEOCODE_URL, OPENWEATHER_URL — host overrides (tests)
 *
 * Daily, not live: a place is fetched the first time it is asked for each day
 * (IST) and kept until midnight — three calls a place a day. Surprise events
 * between fetches come from the official alert feed (Utils/officialAlerts),
 * which is checked through the day.
 *
 * Where a site is: its map pin if it has one, else its PIN code. Its state is
 * kept too — it decides which official alerts are worth checking.
 */
const https = require("https");
const http = require("http");
const { model, Schema, models } = require("mongoose");

const WeatherCache = models.weathercache || model("weathercache", new Schema({
    key:        { type: String, required: true, unique: true },   // "pin:560076" or "ll:12.91,77.60"
    lat: Number, lon: Number, name: String, state: String,
    forecast:   { type: Schema.Types.Mixed, default: null },
    source:     { type: String, default: "" },
    geo_v:      { type: Number, default: 0 },                     // geocoder version the place was found with
    fetched_at: { type: Date, default: null },
}, { timestamps: true }));

const GEO_V = 6;
const FORECAST_V = 3;   // bump when the stored shape changes: places refetch at once, not tomorrow
const DAY = 864e5;
const owmBase = () => (process.env.OPENWEATHER_URL || "https://api.openweathermap.org").replace(/\/$/, "");
const gWeatherBase = () => (process.env.GOOGLE_WEATHER_URL || "https://weather.googleapis.com").replace(/\/$/, "");
const gGeoBase = () => (process.env.GOOGLE_GEOCODE_URL || "https://maps.googleapis.com").replace(/\/$/, "");
const google = () => !!process.env.GOOGLE_WEATHER_API_KEY;
const owm = () => !!process.env.OPENWEATHER_API_KEY;
const configured = () => google() || owm();
const istDate = (ms) => new Date(ms + 5.5 * 3600e3).toISOString().slice(0, 10);
const istHour = (ms) => new Date(ms + 5.5 * 3600e3).getUTCHours();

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

/** Town and state from Google's results: the first result that has each — a plus code ("29WM+2M9") is never a name. */
function fromGoogleResults(results) {
    const find = (types) => {
        for (const r of results) {
            const c = (r.address_components || []).find((x) => types.some((t) => (x.types || []).includes(t)) && !(x.types || []).includes("plus_code"));
            if (c) return c.long_name;
        }
        return "";
    };
    const named = results.find((r) => !(r.types || []).includes("plus_code")) || {};
    const name = find(["sublocality", "locality"]) || find(["administrative_area_level_3", "administrative_area_level_2"])
        || String(named.formatted_address || "").split(",")[0].replace(/\d{6}/, "").trim();
    const r0 = results[0];
    // a plus code ("29WM+2M9") is a map grid square, not a town
    const plus = /^[23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{0,3}/i.test(name);
    return { lat: r0.geometry.location.lat, lon: r0.geometry.location.lng, name: plus ? "" : name, state: find(["administrative_area_level_1"]) };
}

async function geocode({ pin = null, lat = null, lon = null, address = null }) {
    if (address && google()) {
        const g = await getJson(`${gGeoBase()}/maps/api/geocode/json?address=${encodeURIComponent(address)}&components=country:IN&key=${process.env.GOOGLE_WEATHER_API_KEY}`);
        if (g.status !== "OK" || !g.results || !g.results[0]) {
            if (g.status && g.status !== "ZERO_RESULTS") throw new Error(`geocode ${g.status}`);
            return null;
        }
        return fromGoogleResults(g.results);
    }
    if (google()) {
        const q = pin
            ? `components=${encodeURIComponent(`postal_code:${pin}|country:IN`)}`
            : `latlng=${lat},${lon}`;
        const g = await getJson(`${gGeoBase()}/maps/api/geocode/json?${q}&key=${process.env.GOOGLE_WEATHER_API_KEY}`);
        if (g.status !== "OK" || !g.results || !g.results[0]) {
            if (g.status && g.status !== "ZERO_RESULTS") throw new Error(`geocode ${g.status}`);
            return pin ? null : { lat, lon, name: "", state: "" };
        }
        const out = fromGoogleResults(g.results);
        if (pin && (!out.name || !out.state)) {
            // some PIN codes come back without a town or state: ask again by the point (once per place)
            const back = await geocode({ lat: out.lat, lon: out.lon }).catch(() => null);
            if (back) return { ...out, name: out.name || back.name, state: out.state || back.state };
        }
        return pin ? out : { ...out, lat, lon };   // a map pin stays where it was dropped
    }
    if (!pin) return { lat, lon, name: "", state: "" };
    const g = await getJson(`${owmBase()}/geo/1.0/zip?zip=${pin},IN&appid=${process.env.OPENWEATHER_API_KEY}`);
    return g && g.lat != null ? { lat: g.lat, lon: g.lon, name: g.name || "", state: "" } : null;
}

/** Where to ask about: { key, lat, lon, name, state } or null. */
async function placeOf(project) {
    const c = project && project.location && project.location.coordinates;
    let key, ask;
    if (Array.isArray(c) && c.length === 2 && (c[0] !== 0 || c[1] !== 0)) {
        const [lon, lat] = c;
        key = `ll:${lat.toFixed(2)},${lon.toFixed(2)}`;
        ask = { lat, lon };
    } else {
        // the PIN code field, else a PIN code written in the address ("… Bengaluru 560068")
        const typed = String((project && project.pincode) || "").replace(/\D/g, "");
        const inAddress = (String((project && project.address) || "").match(/\b[1-9]\d{5}\b/) || [])[0] || "";
        const pin = typed.length === 6 ? typed : inAddress;
        const addr = String((project && project.address) || "").replace(/\s+/g, " ").trim();
        if (pin) {
            key = `pin:${pin}`;
            ask = { pin };
        } else if (google() && addr.length >= 6) {
            // no PIN anywhere: find the place from the address the builder typed
            key = `addr:${addr.toLowerCase().slice(0, 160)}`;
            ask = { address: addr };
        } else return null;
    }
    const have = await WeatherCache.findOne({ key }).lean();
    if (have && have.lat != null && have.geo_v >= GEO_V) return { key, lat: have.lat, lon: have.lon, name: have.name || "", state: have.state || "" };
    const g = await geocode(ask);
    if (!g) return null;
    await WeatherCache.updateOne({ key }, { $set: { lat: g.lat, lon: g.lon, name: g.name, state: g.state, geo_v: GEO_V } }, { upsert: true });
    return { key, ...g };
}

/* ───────────────────────── the forecast ───────────────────────── */

const num = (v) => (v == null || !isFinite(Number(v)) ? null : Number(v));
const maxOf = (...xs) => { const v = xs.map(num).filter((x) => x != null); return v.length ? Math.max(...v) : null; };

/** Google's hourly forecast → hours (metric: °C, mm, km/h). */
function googleHours(list) {
    return (list || []).map((h) => {
        const ms = new Date(h.interval && h.interval.startTime).getTime();
        const p = h.precipitation || {}, w = h.wind || {}, wc = h.weatherCondition || {};
        return {
            t: Math.floor(ms / 1000), date: istDate(ms), hour: istHour(ms),
            temp: num(h.temperature && h.temperature.degrees),
            feels: num(h.heatIndex && h.heatIndex.degrees) ?? num(h.feelsLikeTemperature && h.feelsLikeTemperature.degrees),
            humidity: num(h.relativeHumidity),
            pop: Math.round(num(p.probability && p.probability.percent) || 0),
            rain: num(p.qpf && p.qpf.quantity) || 0,
            wind: Math.round(num(w.speed && w.speed.value) || 0),
            gust: Math.round(num(w.gust && w.gust.value) || num(w.speed && w.speed.value) || 0),
            thunder: Math.round(num(h.thunderstormProbability) || 0),
            type: wc.type || "",
            what: wc.description ? wc.description.text : "",
        };
    }).filter((s) => isFinite(s.t));
}

/** Google's daily forecast → days. */
function googleDays(list) {
    return (list || []).map((d) => {
        const dd = d.displayDate || {};
        const date = `${dd.year}-${String(dd.month).padStart(2, "0")}-${String(dd.day).padStart(2, "0")}`;
        const day = d.daytimeForecast || {}, night = d.nighttimeForecast || {};
        const prob = (x) => num(x.precipitation && x.precipitation.probability && x.precipitation.probability.percent);
        const qpf = (x) => num(x.precipitation && x.precipitation.qpf && x.precipitation.qpf.quantity) || 0;
        const gust = (x) => num(x.wind && x.wind.gust && x.wind.gust.value);
        const wind = (x) => num(x.wind && x.wind.speed && x.wind.speed.value);
        const wc = day.weatherCondition || {};
        return {
            date,
            max: Math.round(num(d.maxTemperature && d.maxTemperature.degrees)),
            min: Math.round(num(d.minTemperature && d.minTemperature.degrees)),
            feels_max: num(d.maxHeatIndex && d.maxHeatIndex.degrees) ?? num(d.feelsLikeMaxTemperature && d.feelsLikeMaxTemperature.degrees),
            rain_mm: Math.round((qpf(day) + qpf(night)) * 10) / 10,
            pop: Math.round(maxOf(prob(day), prob(night)) || 0),
            gust_kmh: Math.round(maxOf(gust(day), gust(night), wind(day), wind(night)) || 0),
            wind_kmh: Math.round(maxOf(wind(day), wind(night)) || 0),
            thunder: Math.round(maxOf(day.thunderstormProbability, night.thunderstormProbability) || 0),
            humidity: Math.round(maxOf(day.relativeHumidity, night.relativeHumidity) || 0),
            type: wc.type || "",
            what: wc.description ? wc.description.text : "",
            sunrise: d.sunEvents && d.sunEvents.sunriseTime ? d.sunEvents.sunriseTime : null,
            sunset: d.sunEvents && d.sunEvents.sunsetTime ? d.sunEvents.sunsetTime : null,
        };
    }).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d.date));
}

/** OpenWeather's 3-hourly list → hours, and days folded from them (the fallback). */
function owmHours(raw) {
    return (raw.list || []).map((s) => {
        const ms = s.dt * 1000;
        return {
            t: s.dt, date: istDate(ms), hour: istHour(ms), span: 3,
            temp: s.main ? s.main.temp : null, tmax: s.main ? s.main.temp_max : null, tmin: s.main ? s.main.temp_min : null,
            humidity: s.main ? s.main.humidity : null,
            pop: Math.round((s.pop || 0) * 100),
            rain: (s.rain && s.rain["3h"]) || 0,
            wind: Math.round(((s.wind && s.wind.speed) || 0) * 3.6),
            gust: Math.round(((s.wind && (s.wind.gust || s.wind.speed)) || 0) * 3.6),
            thunder: /thunder/i.test((s.weather && s.weather[0] && s.weather[0].main) || "") ? 70 : 0,
            type: "", what: s.weather && s.weather[0] ? s.weather[0].description : "",
        };
    });
}
function daysFromHours(hours) {
    const out = [];
    for (const date of [...new Set(hours.map((s) => s.date))]) {
        const ss = hours.filter((s) => s.date === date);
        out.push({
            date,
            max: Math.round(Math.max(...ss.map((s) => s.tmax ?? s.temp))),
            min: Math.round(Math.min(...ss.map((s) => s.tmin ?? s.temp))),
            rain_mm: Math.round(ss.reduce((a, s) => a + s.rain, 0) * 10) / 10,
            pop: Math.max(...ss.map((s) => s.pop)),
            gust_kmh: Math.max(...ss.map((s) => s.gust)),
            wind_kmh: Math.max(...ss.map((s) => s.wind || 0)),
            thunder: Math.max(...ss.map((s) => s.thunder || 0)),
            humidity: Math.max(...ss.map((s) => s.humidity || 0)),
            type: "", what: (ss.find((s) => s.hour >= 11 && s.hour <= 14) || ss[0]).what,
        });
    }
    return out;
}

/** Days + hours → the shape the rules read: each day knows its wet hours. */
function assemble(days, hours) {
    for (const d of days) {
        const hs = hours.filter((h) => h.date === d.date);
        d.span = hs[0] ? hs[0].span || 1 : 1;
        d.wet_hours = hs.filter((h) => h.pop >= 50 || h.rain >= 1).map((h) => h.hour);
        d.hourly = hs.length > 0;
    }
    return { days, hours };
}

/** Back-compat for callers and tests that pass OpenWeather's raw list or slots. */
function summarise(rawOrHours) {
    const hours = Array.isArray(rawOrHours) ? rawOrHours.map((h) => ({ ...h, date: h.date || istDate(h.t * 1000), hour: h.hour ?? istHour(h.t * 1000) })) : owmHours(rawOrHours);
    const r = assemble(daysFromHours(hours), hours);
    return { days: r.days, slots: r.hours, hours: r.hours };
}

async function fetchGoogle(place) {
    const ll = `location.latitude=${place.lat}&location.longitude=${place.lon}`;
    const key = `key=${process.env.GOOGLE_WEATHER_API_KEY}`;
    // 10 days, a page at a time (Google pages the daily forecast)
    const daysRaw = [];
    let dToken = "";
    for (let page = 0; page < 4; page++) {
        const r = await getJson(`${gWeatherBase()}/v1/forecast/days:lookup?${ll}&days=10&pageSize=10${dToken ? `&pageToken=${encodeURIComponent(dToken)}` : ""}&${key}`);
        daysRaw.push(...(r.forecastDays || []));
        dToken = r.nextPageToken || "";
        if (!dToken || daysRaw.length >= 10) break;
    }
    const hoursRaw = [];
    let token = "";
    for (let page = 0; page < 2; page++) {   // today and tomorrow, 24 hours to a page
        const r = await getJson(`${gWeatherBase()}/v1/forecast/hours:lookup?${ll}&hours=48&pageSize=24${token ? `&pageToken=${encodeURIComponent(token)}` : ""}&${key}`);
        hoursRaw.push(...(r.forecastHours || []));
        token = r.nextPageToken || "";
        if (!token) break;
    }
    const r = assemble(googleDays(daysRaw), googleHours(hoursRaw));
    return { ...r, source: "Google Weather" };
}

async function fetchOwm(place) {
    const raw = await getJson(`${owmBase()}/data/2.5/forecast?lat=${place.lat}&lon=${place.lon}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`);
    const hours = owmHours(raw);
    return { ...assemble(daysFromHours(hours), hours), source: "OpenWeather", name: raw.city && raw.city.name };
}

/**
 * The forecast for a site: { place, days (up to 10), hours (today + tomorrow),
 * source, fetched_at } — or null (no key / no location). Fetched once per IST day.
 */
async function forecastFor(project, { now = Date.now() } = {}) {
    if (!configured()) return null;
    const place = await placeOf(project);
    if (!place) return null;
    const have = await WeatherCache.findOne({ key: place.key }).lean();
    if (have && have.forecast && have.forecast.days && have.forecast.v === FORECAST_V && have.fetched_at && istDate(new Date(have.fetched_at).getTime()) === istDate(now)) {
        return { place: { name: place.name || have.name || "", state: place.state || "", lat: place.lat, lon: place.lon }, ...have.forecast, slots: have.forecast.hours, source: have.source, fetched_at: have.fetched_at };
    }
    let f;
    try {
        f = google() ? await fetchGoogle(place) : await fetchOwm(place);
    } catch (e) {
        if (google() && owm()) f = await fetchOwm(place);
        else if (have && have.forecast && have.forecast.days) {
            // today's fetch failed: yesterday's forecast, minus the days that have passed, beats nothing
            const today = istDate(now);
            return { place: { name: place.name || have.name || "", state: place.state || "", lat: place.lat, lon: place.lon }, days: have.forecast.days.filter((d) => d.date >= today), hours: (have.forecast.hours || []).filter((h) => h.date >= today), slots: [], source: have.source, fetched_at: have.fetched_at, stale: true };
        } else throw e;
    }
    const name = place.name || f.name || "";
    const forecast = { v: FORECAST_V, days: f.days, hours: f.hours };
    await WeatherCache.updateOne({ key: place.key }, { $set: { lat: place.lat, lon: place.lon, name, forecast, source: f.source, fetched_at: new Date(now) } }, { upsert: true });
    return { place: { name, state: place.state || "", lat: place.lat, lon: place.lon }, ...forecast, slots: f.hours, source: f.source, fetched_at: new Date(now) };
}

module.exports = { forecastFor, summarise, googleHours, googleDays, owmHours, placeOf, configured, WeatherCache, istDate, DAY };
