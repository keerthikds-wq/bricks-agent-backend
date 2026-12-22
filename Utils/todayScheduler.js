/**
 * The morning push: at 8 in the morning (IST), each builder with a live site
 * and something worth acting on gets one notification — the top item of their
 * Today (Utils/today) and how many more there are.
 *
 * At most one a day per builder, whoever triggers it: a builder's push is
 * skipped if today's (IST) "Today" notification already exists. That makes it
 * safe to run from the in-process ticker below AND from an outside cron hitting
 * POST /api/today/morning-run (needed on a host that sleeps when idle).
 *
 * Nothing is sent when nothing is urgent — a phone that buzzes every morning
 * to say "all fine" gets its notifications turned off.
 *
 * Off switch: TODAY_PUSH=off.
 */
const Project = require("../Model/Project");
const ProjectNotification = require("../Model/ProjectNotification");
const { todayFor, morningLine, istMidnight } = require("./today");
const { notifyUsers } = require("./projectNotify");
const User = require("../Model/User");
const { t: tr } = require("./i18n");

// each builder's saved language — pushes go out in it
async function languagesOf(ids) {
    const users = await User.find({ _id: { $in: ids } }).select("language").lean().catch(() => []);
    return new Map(users.map((u) => [String(u._id), u.language || "en"]));
}

const ROUTE = "/today";
const HOUR_IST = 8;

async function morningRun({ now = Date.now(), force = false } = {}) {
    if (String(process.env.TODAY_PUSH || "").toLowerCase() === "off") return { sent: 0, skipped: "off" };
    const istHour = new Date(now + 5.5 * 3600e3).getUTCHours();
    if (!force && (istHour < HOUR_IST || istHour >= 12)) return { sent: 0, skipped: "not morning" };

    const since = istMidnight(now);
    const builders = await Project.distinct("builder_id", { is_delete: 0, status: { $in: ["planning", "active", "on_hold"] } });
    let sent = 0, quiet = 0, already = 0;
    for (const b of builders) {
        if (!b) continue;
        if (await ProjectNotification.exists({ user_id: b, route: ROUTE, createdAt: { $gte: since } })) { already++; continue; }
        try {
            const lang = (await languagesOf([b])).get(String(b)) || "en";
            const line = morningLine(await todayFor(b, { now, lang }), lang);
            if (!line) { quiet++; continue; }
            await notifyUsers([b], { title: line.title, body: line.body, kind: "info", route: ROUTE });
            sent++;
        } catch (e) {
            console.error("today push failed for a builder:", e.message);
        }
    }
    return { sent, quiet, already, builders: builders.length };
}

/**
 * Weather notifications — few, and only when they change what happens on site.
 *
 *   official warning   an IMD / state disaster authority warning (cyclone,
 *                      thunderstorm, heat wave, flood…) covering a builder's
 *                      active site: sent at once, once per warning per site —
 *                      the one kind that may come at any hour 6 am–10 pm
 *   everything else    the worst weather problem across the builder's sites
 *                      for today or tomorrow (rain on a pour, a heat wave…):
 *                      at most ONE weather notification per account per day
 *
 * Also keeps the official warning feed fresh (every 30 minutes). Quiet without
 * a weather key; TODAY_PUSH=off silences it.
 */
async function weatherRun({ now = Date.now(), force = false } = {}) {
    if (String(process.env.TODAY_PUSH || "").toLowerCase() === "off") return { sent: 0, skipped: "off" };
    const { configured, WeatherCache } = require("./weather");
    if (!configured()) return { sent: 0, skipped: "no weather key" };
    const { refreshOfficial } = require("./officialAlerts");
    const states = (await WeatherCache.distinct("state")).filter(Boolean);
    await refreshOfficial({ states, now, force }).catch(() => null);

    const istHour = new Date(now + 5.5 * 3600e3).getUTCHours();
    if (!force && (istHour < 6 || istHour >= 22)) return { sent: 0, skipped: "night" };
    const { siteWeather } = require("../Controller/weather");
    const today = new Date(now + 5.5 * 3600e3).toISOString().slice(0, 10);
    const tomorrow = new Date(Date.parse(`${today}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);
    const sites = await Project.find({ is_delete: 0, status: "active" }).select("name builder_id phases pincode location address").lean();
    let official = 0, daily = 0;
    const langs = await languagesOf([...new Set(sites.map((p) => String(p.builder_id)).filter(Boolean))]);
    const worst = new Map();   // builder → the worst routine problem across their sites
    for (const p of sites) {
        if (!p.builder_id) continue;
        let w;
        const lang = langs.get(String(p.builder_id)) || "en";
        try { w = await siteWeather(p, { now, lang }); } catch (e) { continue; }
        if (!w || !w.located) continue;
        // official warnings: at once, each once
        for (const o of (w.events || []).filter((e) => e.official && e.tone === "bad")) {
            const route = `/project/${p._id}?tab=feed&alert=${o.id}`;
            if (await ProjectNotification.exists({ user_id: p.builder_id, route })) continue;
            await notifyUsers([p.builder_id], { projectId: p._id, title: `⚠ ${tr(lang, "{title} — {site}", { title: o.title, site: p.name })}`, body: o.do[0] || o.headline || "", kind: "warning", route });
            official++;
        }
        if (!(istHour >= 6 && istHour < 20) && !force) continue;
        // routine: the worst for today or tomorrow, kept per builder
        const ev = (w.events || []).find((e) => !e.official && e.tone === "bad" && (e.dates || []).some((d) => d === today || d === tomorrow));
        const al = (w.alerts || []).find((a) => a.tone === "bad" && (a.day === today || a.day === tomorrow));
        const pick = ev ? { title: tr(lang, "{title} {when}", { title: ev.title, when: ev.when }), body: ev.do[0] } : al ? { title: al.title, body: al.do && al.do[0] ? al.do[0] : al.why } : null;
        if (!pick) continue;
        const k = String(p.builder_id);
        const cur = worst.get(k);
        if (!cur) worst.set(k, { ...pick, site: p, more: 0, lang });
        else cur.more++;
    }
    for (const [b, x] of worst) {
        const route = `/today?weather=${today}`;
        if (await ProjectNotification.exists({ user_id: b, route })) continue;   // one a day per account
        await notifyUsers([b], {
            projectId: x.site._id,
            title: tr(x.lang, "{site}: {what}", { site: x.site.name, what: x.title }),
            body: !x.more ? x.body : tr(x.lang, x.more > 1 ? "{what} · weather affects {n} more sites" : "{what} · weather affects {n} more site", { what: x.body, n: x.more }),
            kind: "warning", route,
        });
        daily++;
    }
    return { sent: official + daily, official, daily, sites: sites.length };
}

/**
 * The evening nudge: at 6 pm (IST), a builder with active sites that have no report for
 * today — no daily log, no staff report waiting — gets one push naming them, so the day
 * is recorded while it's fresh. At most one a day per builder; quiet when every site is
 * done. Opening it lands on the home, where each site shows "Close today".
 */
async function eveningRun({ now = Date.now(), force = false } = {}) {
    if (String(process.env.TODAY_PUSH || "").toLowerCase() === "off") return { sent: 0, skipped: "off" };
    const istHour = new Date(now + 5.5 * 3600e3).getUTCHours();
    if (!force && (istHour < 18 || istHour >= 21)) return { sent: 0, skipped: "not evening" };
    const DailyLog = require("../Model/DailyLog");
    const DayDraft = require("../Model/DayDraft");
    const today = new Date(now + 5.5 * 3600e3).toISOString().slice(0, 10);
    const since = istMidnight(now);
    const route = `/today?evening=${today}`;
    const sites = await Project.find({ is_delete: 0, status: "active" }).select("name builder_id").lean();
    const ids = sites.map((p) => p._id);
    const logged = new Set((await DailyLog.find({ project_id: { $in: ids }, is_delete: 0, log_date: { $gte: new Date(since.getTime() - 5.5 * 3600e3), $lt: new Date(since.getTime() + 864e5) } }).distinct("project_id")).map(String));
    const waiting = new Set((await DayDraft.find({ project_id: { $in: ids }, status: "pending", date: today }).distinct("project_id")).map(String));
    const missing = new Map();
    for (const p of sites) {
        if (!p.builder_id || logged.has(String(p._id)) || waiting.has(String(p._id))) continue;
        const k = String(p.builder_id);
        missing.set(k, [...(missing.get(k) || []), p]);
    }
    const langs = await languagesOf([...missing.keys()]);
    let sent = 0;
    for (const [b, list] of missing) {
        if (await ProjectNotification.exists({ user_id: b, route })) continue;
        const lang = langs.get(b) || "en";
        const title = list.length === 1
            ? tr(lang, "No report yet for {site} today", { site: list[0].name })
            : tr(lang, "{n} sites have no report today", { n: list.length });
        await notifyUsers([b], { projectId: list[0]._id, title, body: tr(lang, "Close today while it's fresh — or send your supervisor the day link."), kind: "info", route });
        sent++;
    }
    return { sent, builders: missing.size };
}

let timer = null;
/** Look every 15 minutes; morningRun itself decides whether it's time and who's done. */
function start() {
    if (timer || process.env.NODE_ENV === "test") return;
    const tick = () => {
        morningRun().catch((e) => console.error("today push tick:", e.message));
        weatherRun().catch((e) => console.error("weather push tick:", e.message));
        eveningRun().catch((e) => console.error("evening push tick:", e.message));
    };
    timer = setInterval(tick, 15 * 60 * 1000);
    if (timer.unref) timer.unref();
    setTimeout(tick, 60 * 1000).unref?.();
}

module.exports = { morningRun, weatherRun, eveningRun, start, ROUTE };
