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
 *
 * Every line is a whole pattern written in the builder's language (Utils/i18n):
 * nothing is glued from English pieces, so Telugu can order it its own way.
 * Pass { lang } to workPlan; English is the default.
 */
const { t: tr, L } = require("./i18n");

// each activity's own whole lines — "Best days to " + "pour" can't be translated
const ACTIVITIES = {
    concrete:  { verb: "pour", noun: "pour", go: L("Good to pour"), only: L("Pour only {window}"), best: L("Best days to pour: {days}"), none: L("No clear day to pour in the next {n} days") },
    masonry:   { verb: "lay bricks", noun: "brickwork", go: L("Good for brickwork"), only: L("Brickwork only {window}"), best: L("Best days to lay bricks: {days}"), none: L("No clear day to lay bricks in the next {n} days"),
        covers: L("Brickwork — keep covers ready"), early: L("Brickwork early — hot") },
    plaster:   { verb: "plaster", noun: "plastering", go: L("Good for plastering"), only: L("Plastering only {window}"), best: L("Best days to plaster: {days}"), none: L("No clear day to plaster in the next {n} days"),
        covers: L("Plastering — keep covers ready"), early: L("Plastering early — hot") },
    finishing: { verb: "paint outside", noun: "exterior painting", go: L("Good for exterior paint"), only: L("Exterior paint only {window}"), best: L("Best days to paint outside: {days}"), none: L("No clear day to paint outside in the next {n} days") },
    earthwork: { verb: "dig", noun: "excavation", go: L("Good for digging"), only: L("Digging only {window}"), best: L("Best days to dig: {days}"), none: L("No clear day to dig in the next {n} days") },
    flooring:  { verb: "lay tiles", noun: "tiling", go: L("Good for tiling"), only: L("Tiling only {window}"), best: L("Best days to lay tiles: {days}"), none: L("No clear day to lay tiles in the next {n} days") },
    general:   { verb: "work", noun: "site work", go: L("Good working day"), only: L("Work only {window}"), best: L("Best days to work: {days}"), none: L("No clear day to work in the next {n} days") },
};
// the activity's name as a word on screen ("TODAY · BRICKWORK")
const NOUN = { pour: L("pour"), brickwork: L("brickwork"), plastering: L("plastering"), "exterior painting": L("exterior painting"), excavation: L("excavation"), tiling: L("tiling"), "site work": L("site work") };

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
const EN = (p, vars) => tr("en", p, vars);

/** One hour, for one activity. */
function hourVerdict(act, h, T = EN) {
    const hot = (h.feels ?? h.temp) >= 41;
    const temp = Math.round(h.temp);
    const rainy = () => (h.rain ? T("{pop}% rain, {mm} mm", { pop: h.pop, mm: h.rain }) : T("{pop}% rain", { pop: h.pop }));
    switch (act) {
        case "concrete":
            if (h.thunder >= 40) return v("stop", T("Thunderstorm"), T("No pour in a thunderstorm"));
            if (h.rain >= 1 || h.pop >= 60) return v("stop", T("Rain"), rainy());
            if (h.temp >= 40) return v("stop", T("Too hot"), T("{t}°C — concrete sets too fast", { t: temp }));
            if (h.temp <= 2) return v("stop", T("Freezing"), T("{t}°C — fresh concrete freezes", { t: temp }));
            if (h.temp >= 35) return v("care", T("Hot"), T("{t}°C — cool water, cure at once", { t: temp }));
            if (h.pop >= 30) return v("care", T("Rain chance"), T("{pop}% rain — covers ready", { pop: h.pop }));
            if (h.gust >= 40) return v("care", T("Windy"), T("gusts {g} km/h", { g: h.gust }));
            return v("go", T("Good"), "");
        case "masonry": case "plaster":
            if (h.thunder >= 50) return v("stop", T("Thunderstorm"), T("Stop work at height"));
            if (h.rain >= 1 || h.pop >= 70) return v("stop", T("Rain"), rainy());
            if (h.temp <= 2) return v("stop", T("Freezing"), T("Mortar freezes before it sets"));
            if (h.pop >= 40) return v("care", T("Rain chance"), T("{pop}% rain — cover new work", { pop: h.pop }));
            if (h.temp >= 38 || hot) return v("care", T("Hot"), T("Wet the bricks; shade for the team"));
            if (h.temp <= 5) return v("care", T("Cold"), T("Mortar sets slowly"));
            return v("go", T("Good"), "");
        case "finishing":
            if (h.rain > 0 || h.pop >= 40) return v("stop", T("Rain"), T("{pop}% rain", { pop: h.pop }));
            if ((h.humidity || 0) >= 85) return v("stop", T("Too damp"), T("{h}% humidity", { h: h.humidity }));
            if (h.pop >= 20 || (h.humidity || 0) >= 75) return v("care", T("Damp"), T("Paint may dry slowly"));
            return v("go", T("Good"), "");
        case "earthwork":
            if (h.thunder >= 50) return v("stop", T("Thunderstorm"), T("Stay out of the trench"));
            if (h.rain >= 2.5) return v("stop", T("Heavy rain"), T("{mm} mm — trench walls soften", { mm: h.rain }));
            if (h.pop >= 60 || h.rain >= 0.5) return v("care", T("Rain"), T("Keep the pump ready"));
            return v("go", T("Good"), "");
        case "flooring":
            if (h.temp >= 40 || hot) return v("care", T("Hot"), T("Too hot for the team"));
            return v("go", T("Good"), T("indoor work"));
        default:
            if (h.thunder >= 50 || h.gust >= 60) return v("stop", h.thunder >= 50 ? T("Thunderstorm") : T("Gale"), T("Stop work at height"));
            if (h.temp >= 42) return v("stop", T("Extreme heat"), T("Rest 12–3 pm"));
            if (h.rain >= 1 || h.temp >= 38 || hot || h.gust >= 45) return v("care", h.rain >= 1 ? T("Rain") : h.gust >= 45 ? T("Windy") : T("Hot"), "");
            return v("go", T("Good"), "");
    }
}

/** One day, for one activity, from the day's totals and peaks. */
function dayVerdict(act, d, T = EN) {
    const a = ACTIVITIES[act];
    const rain = d.rain_mm ? T("Rain {mm} mm, {pop}% chance", { mm: d.rain_mm, pop: d.pop }) : T("Rain {pop}% chance", { pop: d.pop });
    const fair = T("{max}° / {min}°, {pop}% rain", { max: d.max, min: d.min, pop: d.pop });
    const deg = (x) => T("{t}°C", { t: x });
    switch (act) {
        case "concrete":
            if (d.thunder >= 50) return v("stop", T("No pour — thunderstorms"), T("{p}% thunderstorm chance", { p: d.thunder }));
            if (d.rain_mm >= 10 || (d.pop >= 70 && d.rain_mm >= 3)) return v("stop", T("No pour — rain"), rain);
            if (d.max >= 40) return v("stop", T("No pour — too hot"), T("{t}°C (hot-weather concreting above 40°C)", { t: d.max }));
            if (d.max <= 5) return v("stop", T("No pour — freezing"), T("{t}°C at the warmest (cold-weather concreting, IS 7861 Part 2)", { t: d.max }));
            if (d.max >= 35) return v("care", T("Pour early — hot"), T("{t}°C by afternoon", { t: d.max }));
            if (d.pop >= 40) return v("care", T("Pour — keep covers ready"), rain);
            if (d.min <= 5) return v("care", T("Pour midday, cover overnight"), T("{t}°C at night", { t: d.min }));
            if (d.gust_kmh >= 45) return v("care", T("Pour — watch the wind"), T("Gusts {g} km/h", { g: d.gust_kmh }));
            return v("go", T(a.go), fair);
        case "masonry": case "plaster":
            if (d.rain_mm >= 15 || (d.pop >= 80 && d.rain_mm >= 5)) return v("stop", T("Rain — cover the walls"), rain);
            if (d.pop >= 50) return v("care", T(a.covers), rain);
            if (d.max >= 39) return v("care", T(a.early), deg(d.max));
            if (d.max <= 2) return v("stop", T("Too cold for mortar"), T("{t}°C at the warmest", { t: d.max }));
            if (d.min <= 4) return v("care", T("Start late — frost"), T("{t}°C at night", { t: d.min }));
            return v("go", T(a.go), fair);
        case "finishing":
            if (d.pop >= 50 || d.rain_mm >= 2) return v("stop", T("Paint inside today"), rain);
            if (d.pop >= 30 || d.humidity >= 85) return v("care", T("Paint — watch the sky"), rain);
            return v("go", T(a.go), fair);
        case "earthwork":
            if (d.rain_mm >= 25 || d.thunder >= 60) return v("stop", T("No digging — heavy rain"), rain);
            if (d.rain_mm >= 5 || d.pop >= 60) return v("care", T("Dig — keep the pump ready"), rain);
            return v("go", T(a.go), fair);
        case "flooring":
            if (d.max >= 40) return v("care", T("Tiling — protect the team from the heat"), deg(d.max));
            return v("go", T(a.go), T("indoor work"));
        default:
            if (d.thunder >= 60 || d.gust_kmh >= 60) return v("stop", T("Stop work at height"), d.thunder >= 60 ? T("Thunderstorms") : T("Gusts {g} km/h", { g: d.gust_kmh }));
            if (d.max >= 44) return v("stop", T("Extreme heat — short day"), deg(d.max));
            if (d.rain_mm >= 10 || d.max >= 39 || d.gust_kmh >= 45) {
                return v("care", d.rain_mm >= 10 ? T("Rain — plan indoor work") : d.max >= 39 ? T("Hot — start early") : T("Windy"),
                    d.rain_mm >= 10 ? rain : d.max >= 39 ? deg(d.max) : T("Gusts {g} km/h", { g: d.gust_kmh }));
            }
            return v("go", T(a.go), fair);
    }
}

const fmtHour = (h) => (h === 0 || h === 24 ? "12 am" : h === 12 ? "12 pm" : h < 12 ? `${h} am` : `${h - 12} pm`);
// "6–11 am", "9 am–3 pm" — figures, read the same in every language here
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

const WEEK = [L("Sun"), L("Mon"), L("Tue"), L("Wed"), L("Thu"), L("Fri"), L("Sat")];
const dayName = (date, today, T = EN) => {
    if (date === today) return T("today");
    const a = Date.parse(`${today}T00:00:00Z`), x = Date.parse(`${date}T00:00:00Z`);
    if (x - a === 864e5) return T("tomorrow");
    const d = new Date(x);
    return T("{weekday} {d}", { weekday: T(WEEK[d.getUTCDay()]), d: d.getUTCDate() });
};
const span = (dates, today, T = EN) => {
    if (dates.length === 1) return dayName(dates[0], today, T);
    return T("{from} – {to}", { from: dayName(dates[0], today, T), to: dayName(dates[dates.length - 1], today, T) });
};

const EVENTS = {
    rain_extreme: { tone: "bad", title: L("Extremely heavy rain"), note: L("204.5 mm or more in a day (IMD: extremely heavy)"), do: [L("Stop pours and close excavations"), L("Move cement, steel and tools to high, covered ground"), L("Clear site drains; keep pumps ready; keep the team off site at the peak")] },
    rain_very_heavy: { tone: "bad", title: L("Very heavy rain"), note: L("115.6–204.4 mm in a day (IMD: very heavy)"), do: [L("No pours or excavation on those days"), L("Stack cement on pallets under cover; cover sand and aggregate"), L("Clear site drains; keep a pump ready")] },
    rain_heavy: { tone: "warn", title: L("Heavy rain"), note: L("64.5–115.5 mm in a day (IMD: heavy)"), do: [L("Plan pours around it"), L("Cover cement, sand and fresh work"), L("Clear the drains around the site")] },
    heat_severe: { tone: "bad", title: L("Severe heat wave"), note: L("47 °C or more (IMD: severe heat wave)"), do: [L("Stop outdoor work 11 am–4 pm"), L("Water, ORS and shade for the team; watch for heat stroke"), L("No concreting except early morning")] },
    heat_wave: { tone: "bad", title: L("Heat wave"), note: L("45 °C or more (IMD: heat wave)"), do: [L("Work 6–11 am and after 4 pm; rest in shade 12–3 pm"), L("Water, ORS and shade for the team"), L("Pour only early morning; cure at once")] },
    cyclone_wind: { tone: "bad", title: L("Cyclone-strength winds"), note: L("62 km/h or more sustained (IMD: cyclonic storm strength)"), do: [L("Stop work at height and all lifting"), L("Lower and tie scaffolding sheets, shuttering and loose roofing"), L("Store cement and tools under cover; keep the team off site at the peak")] },
    gale: { tone: "bad", title: L("Very strong gusts"), note: L("gusts of 90 km/h or more"), do: [L("Stop work at height"), L("Tie down sheets, shuttering and loose material")] },
    thunder: { tone: "warn", title: L("Thunderstorms & lightning"), note: L("60%+ thunderstorm chance"), do: [L("Stop work at height and on metal scaffolding when it thunders"), L("Shelter in a building, not under trees or tin sheds"), L("Unplug site machines")] },
    cold: { tone: "warn", title: L("Very cold nights"), note: L("4 °C or below at night"), do: [L("Cover fresh concrete overnight"), L("Start mortar and plaster work after it warms up")] },
};

/** The big ones, from the forecast, in IMD's categories; consecutive days become one event. */
function forecastEvents(days, today, T = EN) {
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
    const out = [];
    for (const kind of Object.keys(EVENTS)) {
        const ds = hits.filter((h) => h.kind === kind).map((h) => h.d);
        if (!ds.length) continue;
        const def = EVENTS[kind];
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
            out.push({ kind, tone: def.tone, title: T(def.title), when: span(dates, today, T), dates, peak, why: T(def.note), do: def.do.map((x) => T(x)), source: T("Forecast, read with IMD categories"), official: false });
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
 * @param opts       { now, lang }
 * @returns { activity, today, tomorrow, days, best_days, best_days_text, events }
 */
function workPlan(stageName, forecast, { now = Date.now(), lang = "en" } = {}) {
    const T = (p, vars) => tr(lang, p, vars);
    const act = activityOf(stageName);
    const today = new Date(now + 5.5 * 3600e3).toISOString().slice(0, 10);
    const hours = (forecast.hours || forecast.slots || []).map((h) => ({ ...h, ...hourVerdict(act.key, h, T) }));
    const days = (forecast.days || []).filter((d) => d.date >= today).slice(0, 10).map((d) => ({ ...d, ...dayVerdict(act.key, d, T), name: dayName(d.date, today, T) }));
    const dayPlan = (date) => {
        const d = days.find((x) => x.date === date);
        if (!d) return null;
        const hs = hours.filter((h) => h.date === date && h.hour >= 6 && h.hour < 19);
        const window = hs.length ? bestWindow(hs) : null;
        // the headline for the day: the day's verdict, sharpened by its hours;
        // the best time also goes alone in `best`, so the app never has to cut the line apart
        let label = d.label, headline = d.label, best = null;
        if (window && d.verdict !== "go") {
            if (d.verdict === "stop" && window.to - window.from >= 3) { label = headline = T(act.only, { window: window.label }); }
            else { best = window.label; label = T("{label} · best {window}", { label: d.label, window: window.label }); }
        }
        // a clear day needs no window: "Good to pour" says it all
        return { date, name: d.name, verdict: d.verdict, label, headline, best, why: d.why, window, hours: hs.map((h) => ({ hour: h.hour, verdict: h.verdict, label: h.label, why: h.why, temp: h.temp, pop: h.pop, rain: h.rain, gust: h.gust, thunder: h.thunder, what: h.what })) };
    };
    const best = days.filter((d) => d.verdict === "go").slice(0, 4).map((d) => ({ date: d.date, name: d.name }));
    return {
        activity: { key: act.key, verb: act.verb, noun: act.noun, name: T(NOUN[act.noun] || act.noun), go: T(act.go) },
        today: dayPlan(today),
        tomorrow: dayPlan(new Date(Date.parse(`${today}T00:00:00Z`) + 864e5).toISOString().slice(0, 10)),
        days: days.map((d) => ({ date: d.date, name: d.name, verdict: d.verdict, label: d.label, why: d.why, max: d.max, min: d.min, rain_mm: d.rain_mm, pop: d.pop, gust_kmh: d.gust_kmh, thunder: d.thunder, what: d.what })),
        best_days: best,
        best_days_text: best.length ? T(act.best, { days: best.map((b) => b.name).join(", ") }) : T(act.none, { n: days.length }),
        events: forecastEvents(days, today, T),
    };
}

module.exports = { workPlan, activityOf, hourVerdict, dayVerdict, bestWindow, forecastEvents, ACTIVITIES, EVENTS };
