/**
 * Weather as work: every hour (today, tomorrow) and every day (10 days)
 * judged for the work this site is actually doing.
 *
 * A builder doesn't want "28°, 40% rain". They want "good to pour, best 6–11
 * am", "no pour Thursday — rain", "best days to cast the slab: Fri, Sat". So
 * the site's stage decides the activity (pour, brickwork, plaster, exterior
 * paint, digging, tiling), and the activity decides what weather stops it,
 * what needs care, and what is fine:
 *
 *   go     nothing in the weather stops this work
 *   care   do it, with a precaution (pour early, keep covers ready…)
 *   stop   don't — and the reason
 *
 * Events are the big ones, read from the forecast with the India Meteorological
 * Department's own categories — heavy / very heavy / extremely heavy rain
 * (64.5 / 115.6 / 204.5 mm a day), heat wave (45 °C and above, severe at 47),
 * cyclone-strength wind (62 km/h and above, a cyclonic storm) — plus
 * thunderstorms. Official warnings (IMD / state disaster authorities) come from
 * Utils/officialAlerts and are added to these by the caller.
 */

const ACTIVITIES = {
    concrete:  { verb: "pour", noun: "pour", go: "Good to pour" },
    masonry:   { verb: "lay bricks", noun: "brickwork", go: "Good for brickwork" },
    plaster:   { verb: "plaster", noun: "plastering", go: "Good for plastering" },
    finishing: { verb: "paint outside", noun: "exterior painting", go: "Good for exterior paint" },
    earthwork: { verb: "dig", noun: "excavation", go: "Good for digging" },
    flooring:  { verb: "lay tiles", noun: "tiling", go: "Good for tiling" },
    general:   { verb: "work", noun: "site work", go: "Good working day" },
};

/** The work a stage is about — concrete first: a foundation stage is mostly its pour. */
function activityOf(stageName) {
    const n = String(stageName || "");
    const key = /structure|slab|column|beam|roof|concrete|rcc|foundation|footing|plinth/i.test(n) ? "concrete"
        : /plaster/i.test(n) ? "plaster"
        : /brick|wall|masonry|block/i.test(n) ? "masonry"
        : /paint|finish/i.test(n) ? "finishing"
        : /floor|til/i.test(n) ? "flooring"
        : /excavat|earth/i.test(n) ? "earthwork"
        : "general";
    return { key, ...ACTIVITIES[key] };
}

const v = (verdict, label, why) => ({ verdict, label, why });

/** One hour, for one activity. */
function hourVerdict(act, h) {
    const hot = (h.feels ?? h.temp) >= 41;
    switch (act) {
        case "concrete":
            if (h.thunder >= 40) return v("stop", "Thunderstorm", "No pour in a thunderstorm");
            if (h.rain >= 1 || h.pop >= 60) return v("stop", "Rain", `${h.pop}% rain${h.rain ? `, ${h.rain} mm` : ""}`);
            if (h.temp >= 40) return v("stop", "Too hot", `${Math.round(h.temp)}°C — concrete sets too fast`);
            if (h.temp <= 2) return v("stop", "Freezing", `${Math.round(h.temp)}°C — fresh concrete freezes`);
            if (h.temp >= 35) return v("care", "Hot", `${Math.round(h.temp)}°C — cool water, cure at once`);
            if (h.pop >= 30) return v("care", "Rain chance", `${h.pop}% rain — covers ready`);
            if (h.gust >= 40) return v("care", "Windy", `gusts ${h.gust} km/h`);
            return v("go", "Good", "");
        case "masonry": case "plaster":
            if (h.thunder >= 50) return v("stop", "Thunderstorm", "Stop work at height");
            if (h.rain >= 1 || h.pop >= 70) return v("stop", "Rain", `${h.pop}% rain${h.rain ? `, ${h.rain} mm` : ""}`);
            if (h.temp <= 2) return v("stop", "Freezing", "Mortar freezes before it sets");
            if (h.pop >= 40) return v("care", "Rain chance", `${h.pop}% rain — cover new work`);
            if (h.temp >= 38 || hot) return v("care", "Hot", "Wet the bricks; shade for the team");
            if (h.temp <= 5) return v("care", "Cold", "Mortar sets slowly");
            return v("go", "Good", "");
        case "finishing":
            if (h.rain > 0 || h.pop >= 40) return v("stop", "Rain", `${h.pop}% rain`);
            if ((h.humidity || 0) >= 85) return v("stop", "Too damp", `${h.humidity}% humidity`);
            if (h.pop >= 20 || (h.humidity || 0) >= 75) return v("care", "Damp", "Paint may dry slowly");
            return v("go", "Good", "");
        case "earthwork":
            if (h.thunder >= 50) return v("stop", "Thunderstorm", "Out of the trench");
            if (h.rain >= 2.5) return v("stop", "Heavy rain", `${h.rain} mm — trench walls soften`);
            if (h.pop >= 60 || h.rain >= 0.5) return v("care", "Rain", "Keep the pump ready");
            return v("go", "Good", "");
        case "flooring":
            if (h.temp >= 40 || hot) return v("care", "Hot", "Heat for the team");
            return v("go", "Good", "indoor work");
        default:
            if (h.thunder >= 50 || h.gust >= 60) return v("stop", h.thunder >= 50 ? "Thunderstorm" : "Gale", "Stop work at height");
            if (h.temp >= 42) return v("stop", "Extreme heat", "Rest 12–3 pm");
            if (h.rain >= 1 || h.temp >= 38 || hot || h.gust >= 45) return v("care", h.rain >= 1 ? "Rain" : h.gust >= 45 ? "Windy" : "Hot", "");
            return v("go", "Good", "");
    }
}

/** One day, for one activity, from the day's totals and peaks. */
function dayVerdict(act, d) {
    const a = ACTIVITIES[act];
    const rain = `${d.rain_mm ? `${d.rain_mm} mm, ` : ""}${d.pop}% chance`;
    switch (act) {
        case "concrete":
            if (d.thunder >= 50) return v("stop", "No pour — thunderstorms", `${d.thunder}% thunderstorm chance`);
            if (d.rain_mm >= 10 || (d.pop >= 70 && d.rain_mm >= 3)) return v("stop", "No pour — rain", `Rain ${rain}`);
            if (d.max >= 40) return v("stop", "No pour — too hot", `${d.max}°C (hot-weather concreting above 40°C)`);
            if (d.max <= 5) return v("stop", "No pour — freezing", `${d.max}°C at the warmest (cold-weather concreting, IS 7861 Part 2)`);
            if (d.max >= 35) return v("care", "Pour early — hot", `${d.max}°C by afternoon`);
            if (d.pop >= 40) return v("care", "Pour, keep covers ready", `Rain ${rain}`);
            if (d.min <= 5) return v("care", "Pour midday, cover overnight", `${d.min}°C at night`);
            if (d.gust_kmh >= 45) return v("care", "Pour, watch the wind", `Gusts ${d.gust_kmh} km/h`);
            return v("go", a.go, `${d.max}° / ${d.min}°, ${d.pop}% rain`);
        case "masonry": case "plaster":
            if (d.rain_mm >= 15 || (d.pop >= 80 && d.rain_mm >= 5)) return v("stop", `Rain — cover the walls`, `Rain ${rain}`);
            if (d.pop >= 50) return v("care", `${a.noun[0].toUpperCase()}${a.noun.slice(1)}, covers ready`, `Rain ${rain}`);
            if (d.max >= 39) return v("care", `${a.noun[0].toUpperCase()}${a.noun.slice(1)} early — hot`, `${d.max}°C`);
            if (d.max <= 2) return v("stop", "Too cold for mortar", `${d.max}°C at the warmest`);
            if (d.min <= 4) return v("care", "Start late — frost", `${d.min}°C at night`);
            return v("go", a.go, `${d.max}° / ${d.min}°, ${d.pop}% rain`);
        case "finishing":
            if (d.pop >= 50 || d.rain_mm >= 2) return v("stop", "Paint inside today", `Rain ${rain}`);
            if (d.pop >= 30 || d.humidity >= 85) return v("care", "Paint, watch the sky", `Rain ${rain}`);
            return v("go", a.go, `${d.max}° / ${d.min}°, ${d.pop}% rain`);
        case "earthwork":
            if (d.rain_mm >= 25 || d.thunder >= 60) return v("stop", "No digging — heavy rain", `Rain ${rain}`);
            if (d.rain_mm >= 5 || d.pop >= 60) return v("care", "Dig, keep the pump ready", `Rain ${rain}`);
            return v("go", a.go, `${d.max}° / ${d.min}°, ${d.pop}% rain`);
        case "flooring":
            if (d.max >= 40) return v("care", "Tile — heat for the team", `${d.max}°C`);
            return v("go", a.go, "indoor work");
        default:
            if (d.thunder >= 60 || d.gust_kmh >= 60) return v("stop", "Stop work at height", d.thunder >= 60 ? "Thunderstorms" : `Gusts ${d.gust_kmh} km/h`);
            if (d.max >= 44) return v("stop", "Extreme heat — short day", `${d.max}°C`);
            if (d.rain_mm >= 10 || d.max >= 39 || d.gust_kmh >= 45) return v("care", d.rain_mm >= 10 ? "Rain — plan indoor work" : d.max >= 39 ? "Hot — start early" : "Windy", d.rain_mm >= 10 ? `Rain ${rain}` : d.max >= 39 ? `${d.max}°C` : `Gusts ${d.gust_kmh} km/h`);
            return v("go", a.go, `${d.max}° / ${d.min}°, ${d.pop}% rain`);
    }
}

const fmtHour = (h) => (h === 0 || h === 24 ? "12 am" : h === 12 ? "12 pm" : h < 12 ? `${h} am` : `${h - 12} pm`);
// "6–11 am", "9 am–3 pm"
const range = (a, b) => { const A = fmtHour(a), B = fmtHour(b); return A.slice(-2) === B.slice(-2) ? `${A.slice(0, -3)}–${B}` : `${A}–${B}`; };

/** The longest stretch of working hours (6 am–7 pm) with nothing stopping the work. */
function bestWindow(hours) {
    const work = hours.filter((h) => h.hour >= 6 && h.hour < 19).sort((a, b) => a.hour - b.hour);
    let best = null, run = null;
    for (const h of work) {
        if (h.verdict === "go" || h.verdict === "care") {
            if (!run || h.hour !== run.to) run = { from: h.hour, to: h.hour + 1, go: 0 };
            else run.to = h.hour + 1;
            if (h.verdict === "go") run.go++;
            const score = (r) => r.go * 2 + (r.to - r.from);
            if (!best || score(run) > score(best)) best = { ...run };
        } else run = null;
    }
    return best && best.to - best.from >= 2 ? { from: best.from, to: best.to, label: range(best.from, best.to) } : null;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dayName = (date, today) => {
    if (date === today) return "today";
    const t = Date.parse(`${today}T00:00:00Z`), x = Date.parse(`${date}T00:00:00Z`);
    if (x - t === 864e5) return "tomorrow";
    const d = new Date(x);
    return `${WEEK[d.getUTCDay()]} ${d.getUTCDate()}`;
};
const span = (dates, today) => {
    if (dates.length === 1) return dayName(dates[0], today);
    return `${dayName(dates[0], today)} – ${dayName(dates[dates.length - 1], today)}`;
};

/** The big ones, from the forecast, in IMD's categories; consecutive days become one event. */
function forecastEvents(days, today) {
    const hits = [];
    for (const d of days) {
        if (d.rain_mm >= 204.5) hits.push({ kind: "rain_extreme", d });
        else if (d.rain_mm >= 115.6) hits.push({ kind: "rain_very_heavy", d });
        else if (d.rain_mm >= 64.5) hits.push({ kind: "rain_heavy", d });
        if (d.max >= 47) hits.push({ kind: "heat_severe", d });
        else if (d.max >= 45) hits.push({ kind: "heat_wave", d });
        if ((d.wind_kmh || 0) >= 62) hits.push({ kind: "cyclone_wind", d });
        else if (d.gust_kmh >= 90) hits.push({ kind: "gale", d });
        if (d.thunder >= 60) hits.push({ kind: "thunder", d });
        if (d.min <= 4) hits.push({ kind: "cold", d });
    }
    const DEF = {
        rain_extreme: { tone: "bad", title: "Extremely heavy rain", note: "204.5 mm or more in a day (IMD: extremely heavy)", do: ["Stop pours and close excavations", "Move cement, steel and tools to high, covered ground", "Clear site drains; keep pumps ready; keep the team off site at the peak"] },
        rain_very_heavy: { tone: "bad", title: "Very heavy rain", note: "115.6–204.4 mm in a day (IMD: very heavy)", do: ["No pours or excavation on those days", "Stack cement on pallets under cover; cover sand and aggregate", "Clear site drains; keep a pump ready"] },
        rain_heavy: { tone: "warn", title: "Heavy rain", note: "64.5–115.5 mm in a day (IMD: heavy)", do: ["Plan pours around it", "Cover cement, sand and fresh work", "Clear the drains around the site"] },
        heat_severe: { tone: "bad", title: "Severe heat wave", note: "47 °C or more (IMD: severe heat wave)", do: ["Stop outdoor work 11 am–4 pm", "Water, ORS and shade for the team; watch for heat stroke", "No concreting except early morning"] },
        heat_wave: { tone: "bad", title: "Heat wave", note: "45 °C or more (IMD: heat wave)", do: ["Work 6–11 am and after 4 pm; rest in shade 12–3 pm", "Water, ORS and shade for the team", "Pour only early morning; cure at once"] },
        cyclone_wind: { tone: "bad", title: "Cyclone-strength winds", note: "62 km/h or more sustained (IMD: cyclonic storm strength)", do: ["Stop work at height and all lifting", "Lower and tie scaffolding sheets, shuttering and loose roofing", "Store cement and tools under cover; keep the team off site at the peak"] },
        gale: { tone: "bad", title: "Very strong gusts", note: "gusts of 90 km/h or more", do: ["Stop work at height", "Tie down sheets, shuttering and loose material"] },
        thunder: { tone: "warn", title: "Thunderstorms & lightning", note: "60%+ thunderstorm chance", do: ["Stop work at height and on metal scaffolding when it thunders", "Shelter in a building, not under trees or tin sheds", "Unplug site machines"] },
        cold: { tone: "warn", title: "Very cold nights", note: "4 °C or below at night", do: ["Cover fresh concrete overnight", "Start mortar and plaster work after it warms up"] },
    };
    const out = [];
    for (const kind of Object.keys(DEF)) {
        const ds = hits.filter((h) => h.kind === kind).map((h) => h.d);
        if (!ds.length) continue;
        // consecutive days are one event
        let group = [ds[0]];
        const flush = () => {
            const dates = group.map((x) => x.date);
            const peak = kind.startsWith("rain") ? Math.max(...group.map((x) => x.rain_mm)) + " mm"
                : kind.startsWith("heat") ? Math.max(...group.map((x) => x.max)) + "°C"
                : kind === "cyclone_wind" ? Math.max(...group.map((x) => x.wind_kmh)) + " km/h"
                : kind === "gale" ? Math.max(...group.map((x) => x.gust_kmh)) + " km/h"
                : kind === "cold" ? Math.min(...group.map((x) => x.min)) + "°C"
                : Math.max(...group.map((x) => x.thunder)) + "%";
            out.push({ kind, tone: DEF[kind].tone, title: DEF[kind].title, when: span(dates, today), dates, peak, why: DEF[kind].note, do: DEF[kind].do, source: "Forecast, read with IMD categories", official: false });
        };
        for (let i = 1; i < ds.length; i++) {
            const gap = (Date.parse(ds[i].date) - Date.parse(ds[i - 1].date)) / 864e5;
            if (gap === 1) group.push(ds[i]); else { flush(); group = [ds[i]]; }
        }
        flush();
    }
    const order = { bad: 0, warn: 1, info: 2 };
    return out.sort((a, b) => order[a.tone] - order[b.tone] || a.dates[0].localeCompare(b.dates[0]));
}

/**
 * @param stageName  the stage the site is at
 * @param forecast   Utils/weather forecastFor(...)
 * @returns { activity, today, tomorrow, days, best_days, events }
 */
function workPlan(stageName, forecast, { now = Date.now() } = {}) {
    const act = activityOf(stageName);
    const today = new Date(now + 5.5 * 3600e3).toISOString().slice(0, 10);
    const hours = (forecast.hours || forecast.slots || []).map((h) => ({ ...h, ...hourVerdict(act.key, h) }));
    const days = (forecast.days || []).filter((d) => d.date >= today).slice(0, 10).map((d) => ({ ...d, ...dayVerdict(act.key, d), name: dayName(d.date, today) }));
    const dayPlan = (date) => {
        const d = days.find((x) => x.date === date);
        if (!d) return null;
        const hs = hours.filter((h) => h.date === date && h.hour >= 6 && h.hour < 19);
        const window = hs.length ? bestWindow(hs) : null;
        // the headline for the day: the day's verdict, sharpened by its hours
        let label = d.label;
        if (window && d.verdict !== "go") { const what = act.go.replace(/^Good (to|for) /, ""); label = d.verdict === "stop" && window.to - window.from >= 3 ? `${what[0].toUpperCase()}${what.slice(1)} only ${window.label}` : `${d.label} · best ${window.label}`; }
        // a clear day needs no window: "Good to pour" says it all
        return { date, name: d.name, verdict: d.verdict, label, why: d.why, window, hours: hs.map((h) => ({ hour: h.hour, verdict: h.verdict, label: h.label, why: h.why, temp: h.temp, pop: h.pop, rain: h.rain, gust: h.gust, thunder: h.thunder, what: h.what })) };
    };
    const best = days.filter((d) => d.verdict === "go").slice(0, 4).map((d) => ({ date: d.date, name: d.name }));
    return {
        activity: { key: act.key, verb: act.verb, noun: act.noun },
        today: dayPlan(today),
        tomorrow: dayPlan(new Date(Date.parse(`${today}T00:00:00Z`) + 864e5).toISOString().slice(0, 10)),
        days: days.map((d) => ({ date: d.date, name: d.name, verdict: d.verdict, label: d.label, why: d.why, max: d.max, min: d.min, rain_mm: d.rain_mm, pop: d.pop, gust_kmh: d.gust_kmh, thunder: d.thunder, what: d.what })),
        best_days: best,
        best_days_text: best.length ? `Best days to ${act.verb}: ${best.map((b) => b.name).join(", ")}` : `No clear day to ${act.verb} in the next ${days.length} days`,
        events: forecastEvents(days, today),
    };
}

module.exports = { workPlan, activityOf, hourVerdict, dayVerdict, bestWindow, forecastEvents, ACTIVITIES };
