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
            const line = morningLine(await todayFor(b, { now }));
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
 * Urgent weather: when a site being worked on has a serious alert (heavy rain
 * on a pour, extreme heat, dangerous wind) for today or tomorrow, its builder
 * hears now — not at 8 tomorrow. Once per site per alert day; 6 am–8 pm IST
 * only. Quiet without OPENWEATHER_API_KEY.
 */
async function weatherRun({ now = Date.now(), force = false } = {}) {
    if (String(process.env.TODAY_PUSH || "").toLowerCase() === "off") return { sent: 0, skipped: "off" };
    const { configured } = require("./weather");
    if (!configured()) return { sent: 0, skipped: "no weather key" };
    const istHour = new Date(now + 5.5 * 3600e3).getUTCHours();
    if (!force && (istHour < 6 || istHour >= 20)) return { sent: 0, skipped: "night" };
    const { siteWeather } = require("../Controller/weather");
    const today = new Date(now + 5.5 * 3600e3).toISOString().slice(0, 10);
    const sites = await Project.find({ is_delete: 0, status: "active" }).select("name builder_id phases pincode location").lean();
    let sent = 0;
    for (const p of sites) {
        try {
            const w = await siteWeather(p, { now });
            const a = (w.alerts || []).find((x) => x.tone === "bad" && (x.day === today || x.when === "tomorrow"));
            if (!a || !p.builder_id) continue;
            const route = `/project/${p._id}?tab=feed&weather=${a.day}`;
            if (await ProjectNotification.exists({ user_id: p.builder_id, route })) continue;
            await notifyUsers([p.builder_id], { projectId: p._id, title: `${p.name}: ${a.title}`, body: a.do && a.do[0] ? a.do[0] : a.why, kind: "warning", route });
            sent++;
        } catch (e) { /* one site's forecast failing doesn't stop the rest */ }
    }
    return { sent, sites: sites.length };
}

let timer = null;
/** Look every 15 minutes; morningRun itself decides whether it's time and who's done. */
function start() {
    if (timer || process.env.NODE_ENV === "test") return;
    const tick = () => {
        morningRun().catch((e) => console.error("today push tick:", e.message));
        weatherRun().catch((e) => console.error("weather push tick:", e.message));
    };
    timer = setInterval(tick, 15 * 60 * 1000);
    if (timer.unref) timer.unref();
    setTimeout(tick, 60 * 1000).unref?.();
}

module.exports = { morningRun, weatherRun, start, ROUTE };
