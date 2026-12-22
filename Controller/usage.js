/**
 * Usage counts (Model/UsageDay): what gets used, where people drop off, how long the
 * daily close takes — so product changes are judged by use, not by guess.
 *
 *   POST /api/usage/batch      the app's batched events (signed in)
 *   GET  /api/usage/summary    totals over the last N days (admins only)
 *
 * Events carry a type and a name the app defines ("screen" home, "action" close_day…)
 * and, for the daily close, a duration. Anything else is dropped: no free text, no
 * amounts, no ids of anything but the caller.
 */
const UsageDay = require("../Model/UsageDay");
const { callerId } = require("../Middleware/projectAccess");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });
const IST = 5.5 * 3600e3;
const todayIST = () => new Date(Date.now() + IST).toISOString().slice(0, 10);
const NAME = /^[a-z0-9_-]{1,48}$/;

exports.batch = async (req, res) => {
    try {
        const me = callerId(req);
        if (!me) return fail(res, 401, "You are not authenticated.");
        const b = req.body || {};
        const events = Array.isArray(b.events) ? b.events.slice(0, 300) : [];
        // a batch may hold yesterday's events (sent the next morning) — each counts on its own day
        const byDay = new Map();
        const today = todayIST();
        for (const e of events) {
            if (!e || typeof e !== "object") continue;
            const day = typeof e.d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(e.d) && e.d <= today ? e.d : today;
            if (!byDay.has(day)) byDay.set(day, { $inc: {}, push: [] });
            const u = byDay.get(day);
            const name = String(e.n || "");
            if (e.t === "open") u.$inc.opens = (u.$inc.opens || 0) + 1;
            else if (e.t === "screen" && NAME.test(name)) u.$inc[`screens.${name}`] = (u.$inc[`screens.${name}`] || 0) + 1;
            else if (e.t === "action" && NAME.test(name)) u.$inc[`actions.${name}`] = (u.$inc[`actions.${name}`] || 0) + 1;
            else if (e.t === "close" && ["started", "saved", "abandoned"].includes(name)) {
                u.$inc[`close_day.${name}`] = (u.$inc[`close_day.${name}`] || 0) + 1;
                if (name === "saved" && Number(e.s) > 0) u.push.push(Math.min(3600, Math.round(Number(e.s))));
            }
        }
        const role = String((req.user && req.user.role) || "").slice(0, 20);
        const version = String(b.version || "").slice(0, 20);
        for (const [date, u] of byDay) {
            if (!Object.keys(u.$inc).length) continue;
            const update = { $inc: u.$inc, $set: { role, ...(version ? { version } : {}) } };
            if (u.push.length) update.$push = { "close_day.ms": { $each: u.push, $slice: -20 } };
            await UsageDay.updateOne({ user_id: me, date }, update, { upsert: true });
        }
        return ok(res, { counted: events.length });
    } catch (err) {
        console.error("usage batch error:", err);
        return fail(res, 500, "Server error");
    }
};

const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };

exports.summary = async (req, res) => {
    try {
        if (!(req.user && req.user.isAdmin)) return fail(res, 403, "Admins only.");
        const days = Math.max(1, Math.min(90, Number(req.query.days) || 28));
        const from = new Date(Date.now() + IST - (days - 1) * 864e5).toISOString().slice(0, 10);
        const docs = await UsageDay.find({ date: { $gte: from } }).lean();
        const daily = new Map(), screens = {}, actions = {}, roles = {}, people = new Set(), week = new Set();
        const weekFrom = new Date(Date.now() + IST - 6 * 864e5).toISOString().slice(0, 10);
        const close = { started: 0, saved: 0, abandoned: 0, ms: [] };
        for (const d of docs) {
            daily.set(d.date, (daily.get(d.date) || 0) + 1);
            people.add(String(d.user_id));
            if (d.date >= weekFrom) week.add(String(d.user_id));
            roles[d.role || "unknown"] = (roles[d.role || "unknown"] || 0) + 1;
            for (const [k, v] of Object.entries(d.screens || {})) screens[k] = (screens[k] || 0) + v;
            for (const [k, v] of Object.entries(d.actions || {})) actions[k] = (actions[k] || 0) + v;
            const c = d.close_day || {};
            close.started += c.started || 0; close.saved += c.saved || 0; close.abandoned += c.abandoned || 0;
            close.ms.push(...(c.ms || []));
        }
        const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 30).map(([name, n]) => ({ name, n }));
        return ok(res, {
            days, from,
            daily_active: [...daily.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([date, n]) => ({ date, n })),
            weekly_active: week.size, people: people.size, roles,
            screens: top(screens), actions: top(actions),
            close_day: { ...close, ms: undefined, completion: close.started ? Math.round((close.saved / close.started) * 100) : null, median_seconds: median(close.ms) },
        });
    } catch (err) {
        console.error("usage summary error:", err);
        return fail(res, 500, "Server error");
    }
};
