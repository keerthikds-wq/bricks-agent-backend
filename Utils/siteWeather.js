/**
 * What the weather means for this site, at the stage it is at.
 *
 * A forecast says "rain Thursday". A builder needs "don't pour the slab on
 * Thursday; if you must, have the tarpaulins on site". The rules below read
 * the forecast against the site's current stage (and recently cast concrete
 * still curing) and say what to do, citing the Indian Standard where there is
 * one — and calling it good site practice where there isn't, rather than
 * inventing a clause.
 *
 * Standards relied on:
 *   IS 7861 (Part 1):1975  hot weather concreting — applies above 40 °C
 *   IS 7861 (Part 2):1981  cold weather concreting
 *   IS 456:2000 cl 13.5.1  curing: at least 7 days (OPC), 10 days with blended
 *                          cement (PPC) / mineral admixtures, and not less
 *                          than 10 days in hot, dry weather
 *   IS 3764:1992           safety code for excavation work
 *   NDMA heat-wave guidelines — avoid strenuous outdoor work 12 noon–3 pm
 */

const { t: tr, L } = require("./i18n");

const STAGE = [
    { kind: "earthwork", re: /excavat|earth|footing|foundation|plinth/i },
    { kind: "concrete", re: /structure|slab|column|beam|roof|concrete|rcc|foundation|footing|plinth/i },
    { kind: "masonry", re: /brick|wall|masonry|block/i },
    { kind: "plaster", re: /plaster/i },
    { kind: "flooring", re: /floor|til/i },
    { kind: "finishing", re: /paint|finish/i },
];
const CONCRETE = /structure|slab|column|beam|roof|concrete|rcc|foundation|footing|plinth/i;

const DAY = 864e5;
const HEAVY_MM = 15;       // a day's rain that stops a pour
const RAIN_POP = 70;       // or a 70% chance with real rain in it
const HOT = 40;            // IS 7861 Part 1
const WARM_CURE = 35;      // hot enough that curing needs watching
const COLD = 5;            // IS 7861 Part 2
const GUST_WARN = 45, GUST_STOP = 60;   // km/h — good practice for work at height

/** The stage being worked on: the one in progress, else the next one due. */
function currentStage(project) {
    const ph = project.phases || [];
    let i = ph.findIndex((p) => p.status === "in_progress");
    if (i < 0) {
        const lastDone = ph.map((p) => p.status).lastIndexOf("completed");
        i = lastDone + 1 < ph.length ? lastDone + 1 : -1;
    }
    if (i < 0) return null;
    const name = ph[i].name;
    const kinds = STAGE.filter((s) => s.re.test(name)).map((s) => s.kind);
    return { index: i, name, kinds };
}

/** Concrete cast recently enough that it is still curing: the last concrete phase finished < 14 days ago. */
function stillCuring(project, now) {
    const done = (project.phases || []).filter((p) => p.status === "completed" && p.completed_at && CONCRETE.test(p.name))
        .map((p) => ({ name: p.name, at: new Date(p.completed_at).getTime() }))
        .sort((a, b) => b.at - a.at)[0];
    if (!done) return null;
    const days = Math.floor((now - done.at) / DAY);
    return days >= 0 && days < 14 ? { name: done.name, days } : null;
}

const DAY_EN = [L("Sunday"), L("Monday"), L("Tuesday"), L("Wednesday"), L("Thursday"), L("Friday"), L("Saturday")];
const dayName = (d, today, T) => {
    if (d === today) return T("today");
    const a = new Date(`${today}T00:00:00Z`).getTime(), x = new Date(`${d}T00:00:00Z`).getTime();
    if (x - a === DAY) return T("tomorrow");
    return T(DAY_EN[new Date(x).getUTCDay()]);
};
// "mostly 9 am–6 pm" — the wet hours, or null
const wetHours = (hs, span = 3) => {
    if (!hs || !hs.length) return null;
    const lo = Math.min(...hs), hi = Math.max(...hs) + span;
    const f = (h) => `${((h + 11) % 12) + 1} ${h < 12 || h === 24 ? "am" : "pm"}`;
    return { from: f(lo), to: f(Math.min(hi, 24)) };
};
// the same sentence with or without the wet hours — two whole patterns, never a glued tail
const withHours = (T, plain, mostly, d, vars) => {
    const h = wetHours(d.wet_hours, d.span);
    return h ? T(mostly, { ...vars, ...h }) : T(plain, vars);
};

/**
 * @param project   the site (phases, name)
 * @param forecast  Utils/weather forecastFor(...)
 * @param opts      { now, lang }
 * @returns { stage, curing, alerts: [{ kind, tone, day, when, title, why, do: [], standard }] }
 */
function alertsFor(project, forecast, { now = Date.now(), lang = "en" } = {}) {
    if (!forecast || !forecast.days || !forecast.days.length) return { stage: null, curing: null, alerts: [] };
    const T = (p, v) => tr(lang, p, v);
    const today = new Date(now + 5.5 * 3600e3).toISOString().slice(0, 10);
    const stage = currentStage(project);
    const kinds = new Set(stage ? stage.kinds : []);
    const curing = stillCuring(project, now);
    const pouring = kinds.has("concrete");
    // a stage's own name, in the language where the stage is one of the defaults
    const stageName = (n) => (lang === "en" ? n.toLowerCase() : T(n));
    const alerts = [];
    // the next three days are actionable; beyond that a 3-hour forecast is a guess
    const days = forecast.days.filter((d) => d.date >= today).slice(0, 3);

    for (const d of days) {
        const when = dayName(d.date, today, T);
        const wet = d.rain_mm >= HEAVY_MM || (d.pop >= RAIN_POP && d.rain_mm >= 5);
        const rainVars = { mm: d.rain_mm, pop: d.pop };

        if (wet && pouring) {
            alerts.push({
                kind: "rain", tone: "bad", day: d.date, when, sev: d.rain_mm,
                title: T("Heavy rain {when} — don't pour {stage} concrete then", { when, stage: stageName(stage.name) }),
                why: withHours(T, "{mm} mm of rain forecast, {pop}% chance.", "{mm} mm of rain forecast, {pop}% chance, mostly {from}–{to}.", d, rainVars),
                do: [T("Move the pour to a dry day, or finish well before the rain"), T("Keep tarpaulins / polythene on site to cover fresh concrete"), T("Never add water to the mix to keep it workable")],
                standard: T("Good site practice — rain on fresh concrete washes out cement and weakens the surface"),
            });
        } else if (wet && kinds.has("earthwork")) {
            alerts.push({
                kind: "rain", tone: "warn", day: d.date, when, sev: d.rain_mm,
                title: T("Heavy rain {when} — protect open trenches", { when }),
                why: withHours(T, "{mm} mm forecast, {pop}% chance.", "{mm} mm forecast, {pop}% chance, mostly {from}–{to}.", d, rainVars),
                do: [T("Don't leave excavations open; pump out water"), T("Keep spoil heaps back from the trench edge"), T("Shore trenches deeper than 1.5 m")],
                standard: T("IS 3764:1992 — safety code for excavation work"),
            });
        } else if (wet && (kinds.has("masonry") || kinds.has("plaster"))) {
            alerts.push({
                kind: "rain", tone: "warn", day: d.date, when, sev: d.rain_mm,
                title: kinds.has("plaster") ? T("Rain {when} — cover fresh plaster", { when }) : T("Rain {when} — cover fresh brickwork", { when }),
                why: withHours(T, "{mm} mm forecast, {pop}% chance.", "{mm} mm forecast, {pop}% chance, mostly {from}–{to}.", d, rainVars),
                do: [T("Cover the top of new walls before you leave"), T("Keep cement bags off the floor and under cover")],
                standard: T("Good site practice"),
            });
        } else if ((d.pop >= 60 || d.rain_mm >= 2) && kinds.has("finishing")) {
            alerts.push({
                kind: "rain", tone: "warn", day: d.date, when, sev: d.pop,
                title: T("Rain likely {when} — hold exterior painting", { when }),
                why: withHours(T, "{pop}% chance of rain.", "{pop}% chance of rain, mostly {from}–{to}.", d, rainVars),
                do: [T("Paint inside rooms instead"), T("Exterior paint needs a dry surface and a few dry hours after")],
                standard: T("Paint makers' instructions"),
            });
        }

        if (d.max >= HOT) {
            alerts.push({
                kind: "heat", tone: pouring ? "bad" : "warn", day: d.date, when, sev: d.max,
                title: pouring ? T("{t}°C {when} — hot-weather concreting", { t: d.max, when }) : T("{t}°C {when} — heat on site", { t: d.max, when }),
                why: pouring ? T("Above 40 °C concrete sets too fast and cracks as it dries.") : T("Heat stress is a real risk for the team."),
                do: [
                    ...(pouring ? [T("Pour early morning or after 4 pm"), T("Shade the aggregate and use cool water"), T("Start curing as soon as the surface is finished and keep it wet")] : []),
                    T("Heavy work before 12 noon or after 3 pm"), T("Water and shade for the team; rest breaks"),
                ],
                standard: pouring ? T("IS 7861 (Part 1) — hot weather concreting; NDMA heat-wave guidelines") : T("NDMA heat-wave guidelines"),
            });
        }
        if (d.min <= COLD && (pouring || curing)) {
            alerts.push({
                kind: "cold", tone: "warn", day: d.date, when, sev: -d.min,
                title: T("{t}°C {when} — protect fresh concrete from cold", { t: d.min, when }),
                why: T("Near freezing, concrete gains strength very slowly and can be damaged."),
                do: [T("Don't pour on frozen ground"), T("Cover fresh concrete overnight"), T("Allow longer before removing shuttering")],
                standard: T("IS 7861 (Part 2) — cold weather concreting"),
            });
        } else if (d.min <= 4 && (kinds.has("masonry") || kinds.has("plaster"))) {
            alerts.push({
                kind: "cold", tone: "warn", day: d.date, when, sev: -d.min,
                title: T("{t}°C {when} — protect fresh mortar from frost", { t: d.min, when }),
                why: T("Mortar and plaster that freeze before they set crumble and lose their bond."),
                do: [T("Lay bricks and plaster only after it warms up, mid-morning to afternoon"), T("Cover the day's work before evening"), T("Don't use frozen sand or water in the mix")],
                standard: T("Good site practice in cold weather"),
            });
        }
        if (d.gust_kmh >= GUST_WARN) {
            alerts.push({
                kind: "wind", tone: d.gust_kmh >= GUST_STOP ? "bad" : "warn", day: d.date, when, sev: d.gust_kmh,
                title: T("Gusts up to {g} km/h {when}", { g: d.gust_kmh, when }),
                why: T("Strong wind makes work at height and loose material dangerous."),
                do: [T("Stop work on scaffolding and roofs in the gusts"), T("Tie down sheets, shuttering and loose material"), T("No lifting of long or flat loads")],
                standard: T("Good site practice for work at height"),
            });
        }
    }

    // concrete cast in the last two weeks still needs its curing days
    if (curing) {
        const hotDry = days.some((d) => d.max >= WARM_CURE && d.pop < 40);
        // below freezing, water on curing concrete freezes and damages it: cover it instead
        const freezing = days.some((d) => d.min <= 2);
        const need = hotDry ? 10 : 7;
        if (curing.days < need) {
            alerts.push({
                kind: "curing", tone: hotDry || freezing ? "warn" : "info", day: today, when: "now",
                title: T("Keep curing {stage} — day {d} of at least {need}", { stage: stageName(curing.name), d: curing.days + 1, need }),
                why: freezing ? T("Freezing nights ahead: water curing would freeze on the concrete.") : hotDry ? T("Hot, dry days ahead dry concrete out fast.") : T("Concrete gains its strength while it is kept wet."),
                do: freezing
                    ? [T("Don't pond or spray water while it can freeze — use a curing compound"), T("Cover with tarpaulin and insulation (hessian, straw mats) to keep its heat in"), T("Keep the cover on longer — it gains strength slowly in the cold")]
                    : [T("Keep it continuously wet: ponding on slabs, wet hessian on columns and beams"), T("With PPC / blended cement, cure at least 10 days")],
                standard: T("IS 456:2000 cl. 13.5.1 — at least 7 days (OPC); 10 days with blended cement or in hot, dry weather"),
            });
        }
    }

    const order = { bad: 0, warn: 1, info: 2 };
    // one alert per kind of weather: the worst day leads, the other days are named
    // ("-23°C today", also tomorrow and Thursday) — not the same warning three times
    const merged = [];
    for (const a of alerts) {
        if (a.kind === "curing") { merged.push(a); continue; }
        const same = merged.find((m) => m.kind === a.kind);
        if (!same) { merged.push({ ...a, also: [] }); continue; }
        const aWorse = order[a.tone] < order[same.tone] || (order[a.tone] === order[same.tone] && (a.sev || 0) > (same.sev || 0));
        if (aWorse) {
            const keep = { ...a, also: [...same.also, same.when] };
            merged[merged.indexOf(same)] = keep;
        } else same.also.push(a.when);
    }
    for (const m of merged) {
        if (m.also && m.also.length) {
            const list = m.also.length === 1 ? m.also[0] : T("{list} and {last}", { list: m.also.slice(0, -1).join(", "), last: m.also[m.also.length - 1] });
            m.why = T("{why} Also {days}.", { why: m.why, days: list });
        }
        delete m.also; delete m.sev;
    }
    merged.sort((a, b) => order[a.tone] - order[b.tone] || a.day.localeCompare(b.day));
    return { stage, curing, alerts: merged };
}

module.exports = { alertsFor, currentStage, stillCuring };
