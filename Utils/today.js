/**
 * Today — the builder's morning, across every site, in a few lines.
 *
 * A builder with four sites gets forty signals a day: a late payment here, a
 * stage finished there, wages piling up, a site quietly losing money. The app
 * already knows each of them (health, the payment plan, the cash forecast,
 * per-site profit) on separate screens. This ranks them into the handful that
 * matter most today, each with the reason and the one thing to do — and adds
 * a few things worth knowing from the builder's own history.
 *
 * Deterministic: every item is a rule over the builder's records, ranked by a
 * fixed weight plus the money at stake. No model is asked what matters.
 * Builder-only — margins and costs are never shown to an owner.
 */
const mongoose = require("mongoose");
const Project = require("../Model/Project");
const ProjectPayment = require("../Model/ProjectPayment");
const DayDraft = require("../Model/DayDraft");
const DailyLog = require("../Model/DailyLog");
const { healthFor } = require("../Controller/intelligence");
const { buildForecast } = require("../Controller/forecast");
const { profitForSites, lakh } = require("./profit");
const { bookFor } = require("./builderBook");
const { siteWeather } = require("../Controller/weather");
const { pricesFor } = require("../Controller/prices");
const { t: tr, L } = require("./i18n");
const MON = [L("Jan"), L("Feb"), L("Mar"), L("Apr"), L("May"), L("Jun"), L("Jul"), L("Aug"), L("Sep"), L("Oct"), L("Nov"), L("Dec")];

const DAY = 864e5;
const MAX_ITEMS = 5;
const PER_SITE = 2;

// how much each kind of thing matters, before the money at stake is added
const WEIGHT = {
    overdue: 90, raise: 86, loss: 84, short: 80, slip: 68, approvals: 64,
    schedule: 56, budget: 52, wages: 46, quiet: 34, lever: 30,
    weather: 82, price: 42, day_report: 88, no_report: 62,
};
const TONE = {
    overdue: "bad", raise: "money", loss: "bad", short: "bad", slip: "warn", approvals: "warn",
    schedule: "warn", budget: "warn", wages: "warn", quiet: "info", lever: "good",
    weather: "bad", price: "warn", day_report: "warn", no_report: "info",
};

// "7 Dec", the month in the language
const fmtDay = (d, T = (x) => x) => { const x = new Date(new Date(d).getTime() + 5.5 * 3600e3); return `${x.getUTCDate()} ${T(MON[x.getUTCMonth()])}`; };
const istMidnight = (now = Date.now()) => {
    const ist = new Date(now + 5.5 * 3600e3);
    return new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) - 5.5 * 3600e3);
};
const rupees = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function item(kind, { site = null, title, why, amount = 0, action, tone = null, detail = null, standard = null, tag = "" }) {
    const boost = amount > 0 ? Math.min(9, Math.log10(amount)) : 0;
    return {
        key: `${kind}:${site ? site.id : "all"}:${tag || (action && (action.payment_id || action.type)) || ""}`,
        kind, tone: tone || TONE[kind] || "info", site, title, why,
        amount_inr: amount > 0 ? Math.round(amount) : null,
        ...(detail ? { detail } : {}), ...(standard ? { standard } : {}),
        action, score: Math.round((WEIGHT[kind] + boost) * 10) / 10,
    };
}

// which materials a stage is about to need — for "prices are rising, buy now"
const NEEDS = [
    [/foundation|footing|plinth|structure|slab|column|beam|roof/i, ["steel", "cement", "aggregate", "sand"]],
    [/brick|wall|masonry|block/i, ["bricks", "cement", "sand"]],
    [/plaster/i, ["cement", "sand"]],
    [/floor|til/i, ["tiles", "cement"]],
    [/paint|finish/i, ["paint"]],
];
const needsOf = (stageName) => (NEEDS.find(([re]) => re.test(stageName || "")) || [null, []])[1];

/** Things worth knowing from the builder's own records — never the market sample. */
function factsFrom(book, profits, dayIndex, T = (x, v) => tr("en", x, v)) {
    const facts = [];
    if (book) {
        for (const m of Object.values(book.materials)) {
            if (!m.rate || m.rate.source !== "your bills") continue;
            const s = m.suppliers || [];
            if (s.length >= 2 && s[s.length - 1].rate > s[0].rate) {
                const gap = Math.round(((s[s.length - 1].rate - s[0].rate) / s[s.length - 1].rate) * 100);
                if (gap >= 3) facts.push({ kind: "supplier", text: T("{supplier} is your cheapest for {material} — ₹{rate}/{unit}, {pct}% under {other}.", { supplier: s[0].name, material: T(m.material), rate: s[0].rate, unit: m.unit, pct: gap, other: s[s.length - 1].name }), source: "your bills", n: m.rate.n });
            }
        }
        const stages = (book.stages || []).filter((x) => x.days && x.days.value != null).sort((a, b) => b.days.value - a.days.value);
        if (stages[0]) facts.push({ kind: "stage", text: T("{stage} is your longest stage — {days} days, typically.", { stage: T(stages[0].phase), days: stages[0].days.value }), source: "your sites", n: stages[0].days.n });
        const all = book.cost_per_sqft && book.cost_per_sqft.all_in;
        if (all && all.value != null && all.source === "your sites") facts.push({ kind: "cost", text: T("Your sites cost {amount} a sq ft, everything included.", { amount: rupees(all.value) }), source: "your sites", n: all.n });
        const lab = book.cost_per_sqft && book.cost_per_sqft.labour;
        if (all && lab && all.value > 0 && lab.value != null && lab.source === "your sites" && all.source === "your sites") {
            facts.push({ kind: "labour_share", text: T("Labour is {pct}% of what your sites cost.", { pct: Math.round((lab.value / all.value) * 100) }), source: "your sites", n: lab.n });
        }
        const trades = (book.labour && book.labour.trades) || [];
        const mason = trades.find((t) => /mason/i.test(t.trade) && t.day_rate && t.day_rate.value != null);
        if (mason) facts.push({ kind: "wage", text: T("You pay a mason {amount} a day.", { amount: rupees(mason.day_rate.value) }), source: "your wage rates", n: mason.day_rate.n });
    }
    const ranked = profits.filter((p) => p.projected_margin_pct != null && p.state !== "unknown").sort((a, b) => b.projected_margin_pct - a.projected_margin_pct);
    if (ranked.length >= 2 && ranked[0].projected_margin_pct > 0) facts.push({ kind: "best_site", text: T("{site} is your best margin right now — {pct}%.", { site: ranked[0].name, pct: ranked[0].projected_margin_pct }), source: "your sites", n: ranked.length });
    if (!facts.length) return [];
    // a different few each day, the same all day
    const start = dayIndex % facts.length;
    return [...facts.slice(start), ...facts.slice(0, start)].slice(0, 3);
}

/**
 * @param builderId
 * @param opts.now   for tests
 */
async function todayFor(builderId, { now = Date.now(), lang = "en" } = {}) {
    const T = (x, v) => tr(lang, x, v);
    const day = (d) => fmtDay(d, T);
    const b = new mongoose.Types.ObjectId(String(builderId));
    const projects = await Project.find({ builder_id: b, is_delete: 0, status: { $in: ["planning", "active", "on_hold"] } })
        .select("name budget status progress phases start_date area_sqft built_up_sqft floors builder_id client_name pincode location address").lean();
    const midnight = istMidnight(now);
    const dayIndex = Math.floor((midnight.getTime() + 5.5 * 3600e3) / DAY);
    if (!projects.length) return { as_of: new Date(now).toISOString(), sites: [], items: [], close_today: [], more: 0, pulse: null, facts: [] };

    const ids = projects.map((p) => p._id);
    const site = (p) => ({ id: String(p._id), name: p.name });
    const byId = new Map(projects.map((p) => [String(p._id), p]));

    const [health, profits, forecast, payments, book, weather, prices] = await Promise.all([
        Promise.all(projects.map((p) => healthFor(p, { builder: true, lang }).catch(() => null))),
        profitForSites(projects, { lang }),
        buildForecast(b, { weeks: 4, lang }).catch(() => null),
        ProjectPayment.find({ project_id: { $in: ids }, is_delete: 0, status: { $in: ["scheduled", "pending"] } })
            .select("project_id status amount purpose stage_name phase_index due_date raised_at").lean(),
        bookFor(b).catch(() => null),
        // the weather at sites being worked on (quiet when no key is set)
        Promise.all(projects.map((p) => (p.status === "active" ? siteWeather(p, { now, lang }).catch(() => null) : null))),
        pricesFor(b, { lang }).catch(() => null),
    ]);

    const items = [];

    // ── money owed: owner payments past their due date ──
    for (const p of payments.filter((x) => x.status === "pending" && x.due_date && new Date(x.due_date) < midnight)) {
        const pr = byId.get(String(p.project_id));
        // calendar days in India, not hours: due on the 27th is 10 days late on the 7th
        const late = Math.max(1, Math.round((midnight - istMidnight(new Date(p.due_date).getTime())) / DAY));
        items.push(item("overdue", {
            site: site(pr), amount: p.amount,
            title: late > 1 ? T("{amount} is {n} days late", { amount: rupees(p.amount), n: late }) : T("{amount} is {n} day late", { amount: rupees(p.amount), n: late }),
            why: pr.client_name
                ? T("{stage} at {site} was due {date} from {client}.", { stage: p.stage_name || p.purpose, site: pr.name, date: day(p.due_date), client: pr.client_name })
                : T("{stage} at {site} was due {date}.", { stage: p.stage_name || p.purpose, site: pr.name, date: day(p.due_date) }),
            action: { type: "remind", label: T("Send reminder"), project_id: String(pr._id), payment_id: String(p._id) },
        }));
        // later ones rank a little higher
        items[items.length - 1].score += Math.min(6, late / 5);
    }

    // ── money waiting to be asked for: the stage is done, the payment isn't raised ──
    for (const p of payments.filter((x) => x.status === "scheduled" && x.phase_index != null)) {
        const pr = byId.get(String(p.project_id));
        const ph = (pr.phases || [])[p.phase_index];
        if (!ph || ph.status !== "completed") continue;
        items.push(item("raise", {
            site: site(pr), amount: p.amount,
            title: T("Ask for {amount} — {stage} is done", { amount: rupees(p.amount), stage: T(ph.name) }),
            why: ph.completed_at
                ? T("{stage} at {site} was finished on {date}; the {payment} payment hasn't been asked for.", { stage: T(ph.name), site: pr.name, date: day(ph.completed_at), payment: p.stage_name || T("stage") })
                : T("{stage} at {site} was finished; the {payment} payment hasn't been asked for.", { stage: T(ph.name), site: pr.name, payment: p.stage_name || T("stage") }),
            action: { type: "raise", label: T("Ask the owner"), project_id: String(pr._id), payment_id: String(p._id) },
        }));
    }

    // ── where the margin is heading ──
    const marginFlagged = new Set();
    for (const pf of profits) {
        if (pf.state !== "bad" && pf.state !== "warn") continue;
        const pr = byId.get(String(pf.project_id));
        marginFlagged.add(String(pf.project_id));
        items.push(item(pf.state === "bad" ? "loss" : "slip", {
            site: site(pr), amount: pf.state === "bad" ? -pf.projected_margin_inr : Math.max(0, (pf.revenue_inr || 0) * ((pf.quoted_margin_pct || 0) - (pf.projected_margin_pct || 0)) / 100),
            title: pf.state === "bad" ? T("{site} is heading for a loss", { site: pr.name }) : T("{site}'s margin is slipping", { site: pr.name }),
            why: pf.reason,
            action: { type: "site_money", label: T("See where it goes"), project_id: String(pr._id) },
        }));
    }

    // ── the site health problems that aren't money already counted above ──
    health.forEach((h, i) => {
        if (!h) return;
        const pr = projects[i];
        for (const r of h.recommendations || []) {
            if (r.state !== "bad" && r.state !== "warn" && !(r.dimension === "labour" && r.state === "unknown")) continue;
            if (r.dimension === "cash") continue;                                       // late money is listed as itself
            if (r.dimension === "budget" && marginFlagged.has(String(pr._id))) continue;   // the margin item says it better
            if (r.dimension === "labour" && pr.status !== "active") continue;
            const kind = r.dimension === "approvals" ? "approvals" : r.dimension === "schedule" ? "schedule" : r.dimension === "budget" ? "budget" : "quiet";
            const it = item(kind, {
                site: site(pr),
                title: r.action,
                why: T("{site}: {reason}.", { site: pr.name, reason: r.reason }).replace(/\.\.$/, "."),
                action: { type: kind === "approvals" ? "approvals" : kind === "quiet" ? "site_log" : kind === "budget" ? "site_money" : "site_stages", label: T("Open the site"), project_id: String(pr._id) },
            });
            if (r.state === "bad") it.score += 6;
            items.push(it);
        }
    });

    // ── the weather, at the stage each site is at — one item per site, the most pressing:
    //    an official warning first, then a big event in the forecast, then the stage's own alert ──
    weather.forEach((w, i) => {
        if (!w || !w.located) return;
        const pr = projects[i];
        const ev = (w.events || []).find((e) => e.tone === "bad") || null;
        const top = (w.alerts || []).find((a) => a.tone === "bad" || a.tone === "warn") || null;
        const plan = w.today;
        let it = null;
        if (ev) {
            it = item("weather", {
                site: site(pr), tone: "bad", tag: ev.official ? `official:${ev.id}` : `${ev.kind}:${(ev.dates || [""])[0]}`,
                title: ev.official ? T("{title} — official warning", { title: ev.title }) : T("{title} {when}", { title: ev.title, when: ev.when }),
                why: ev.official ? (ev.headline || ev.source) : ev.peak ? T("{peak}. {why}.", { peak: ev.peak, why: ev.why }) : T("{why}.", { why: ev.why }),
                detail: ev.do, standard: ev.source,
                action: { type: "site_weather", label: T("What to do"), project_id: String(pr._id) },
            });
            if (ev.official) it.score += 10;    // a warning from IMD outranks everything else on the list
        } else if (top) {
            it = item("weather", {
                site: site(pr), tone: top.tone, tag: `${top.kind}:${top.day}`,
                title: top.title, why: top.why, detail: top.do, standard: top.standard,
                action: { type: "site_weather", label: T("What to do"), project_id: String(pr._id) },
            });
            if (top.tone === "warn") it.score -= 30;     // a warning ranks with the schedule, not above late money
            if (top.day === new Date(now + 5.5 * 3600e3).toISOString().slice(0, 10)) it.score += 4;
        }
        if (it) {
            // the day's work plan rides along: "Pour only 6–11 am"
            if (plan) it.plan = { verdict: plan.verdict, label: plan.label };
            items.push(it);
        }
    });

    // ── prices: paying over the going rate, or a material the next stage needs is getting dearer ──
    if (prices) {
        const stageNeeds = new Set(projects.filter((p) => p.status === "active").flatMap((p) => {
            const ph = (p.phases || []).find((x) => x.status === "in_progress") || (p.phases || []).find((x) => x.status !== "completed");
            return ph ? needsOf(ph.name) : [];
        }));
        for (const m of prices.materials) {
            if (m.gap_pct != null && m.gap_pct >= 8) {
                const v = m.verdict.find((x) => x.tone === "warn" && x.action) || m.verdict[0];
                items.push(item("price", { title: T("You pay {pct}% over the going rate for {material}", { pct: m.gap_pct, material: lang === "en" ? m.name.toLowerCase() : m.name }), why: v.text, detail: v.action ? [v.action] : null, tag: `gap:${m.material}`, action: { type: "prices", label: T("Compare prices") } }));
            } else if (m.trend && m.trend.signal === "rising" && m.trend.change_3m_pct >= 5 && stageNeeds.has(m.material)) {
                const v = m.verdict.find((x) => x.kind === "index");
                items.push(item("price", { title: T("{material} prices are rising — buy for the next stage now", { material: m.name }), why: v ? v.text : "", detail: v && v.action ? [v.action] : null, tag: `rise:${m.material}`, action: { type: "prices", label: T("Compare prices") } }));
            }
        }
    }

    // ── cash across all sites ──
    if (forecast) {
        for (const ins of forecast.insights || []) {
            if (ins.kind === "short") items.push(item("short", { title: T("Cash runs short soon"), why: ins.text, action: { type: "forecast", label: T("See the weeks ahead") } }));
            if (ins.kind === "wages") items.push(item("wages", { title: T("Wages earned, not paid"), why: ins.text, action: { type: "labour", label: T("Pay the team") } }));
            if (ins.kind === "lever") items.push(item("lever", { title: T("The biggest payment within reach"), why: ins.text, action: { type: "forecast", label: T("See the plan") } }));
        }
    }

    // ── the day's reports: staff reports waiting, and (after 5 pm) sites with none ──
    const drafts = await DayDraft.find({ project_id: { $in: ids }, status: "pending" }).sort({ createdAt: -1 }).limit(10).lean();
    for (const d of drafts) {
        const pr = byId.get(String(d.project_id));
        if (!pr) continue;
        const b = d.body || {};
        const n = (b.labour || []).reduce((a, l) => a + (Number(l.count) || 0), 0) || (b.attendance || []).length;
        items.push(item("day_report", {
            site: site(pr), tag: String(d._id),
            title: T("{name} sent the report for {date}", { name: d.from_name || T("Site staff"), date: day(d.date) }),
            why: [T("{site}: {n} on site.", { site: pr.name, n }), b.work_done ? String(b.work_done).slice(0, 140) : ""].filter(Boolean).join(" "),
            action: { type: "approve_day", label: T("Approve"), project_id: String(pr._id), draft_id: String(d._id) },
        }));
    }
    // its own lane, not ranked against money and risks: a reminder must never push those out
    const closeToday = [];
    const istHour = new Date(now + 5.5 * 3600e3).getUTCHours();
    if (istHour >= 17) {
        const active = projects.filter((p) => p.status === "active");
        const logged = new Set((await DailyLog.find({ project_id: { $in: active.map((p) => p._id) }, log_date: { $gte: new Date(midnight.getTime() - 5.5 * 3600e3), $lt: new Date(midnight.getTime() + DAY) }, is_delete: 0 }).distinct("project_id")).map(String));
        const waiting = new Set(drafts.map((d) => String(d.project_id)));
        for (const pr of active) {
            if (logged.has(String(pr._id)) || waiting.has(String(pr._id))) continue;
            closeToday.push(item("no_report", {
                site: site(pr), tag: "today",
                title: T("Close today at {site}", { site: pr.name }),
                why: T("Nothing recorded for today yet — who came, what got done. It takes a minute."),
                action: { type: "close_day", label: T("Close today"), project_id: String(pr._id) },
            }));
        }
    }

    // ── rank: weight + money, no more than two from one site, five in all ──
    items.sort((a, b) => b.score - a.score);
    const top = [], perSite = new Map();
    for (const it of items) {
        if (top.length >= MAX_ITEMS) break;
        const k = it.site ? it.site.id : "all";
        if ((perSite.get(k) || 0) >= PER_SITE) continue;
        perSite.set(k, (perSite.get(k) || 0) + 1);
        top.push(it);
    }

    // ── the pulse: this week in one line of numbers ──
    const w0 = forecast && forecast.weeks && forecast.weeks[0];
    const overdueIn = items.filter((i) => i.kind === "overdue").reduce((a, i) => a + (i.amount_inr || 0), 0);
    const readyToAsk = items.filter((i) => i.kind === "raise").reduce((a, i) => a + (i.amount_inr || 0), 0);
    const known = profits.filter((p) => p.projected_margin_inr != null);
    const rev = known.reduce((a, p) => a + (p.revenue_inr || 0), 0);
    const mar = known.reduce((a, p) => a + p.projected_margin_inr, 0);

    return {
        as_of: new Date(now).toISOString(),
        items: top,
        close_today: closeToday,
        more: items.length - top.length,
        all_clear: items.filter((i) => i.tone === "bad" || i.tone === "warn" || i.tone === "money").length === 0,
        pulse: {
            sites: projects.length,
            active: projects.filter((p) => p.status === "active").length,
            overdue_inr: overdueIn,
            ready_to_ask_inr: readyToAsk,
            week_in_inr: w0 ? Math.round(w0.in_paise / 100) : null,
            week_out_inr: w0 ? Math.round(w0.out_paise / 100) : null,
            margin_inr: known.length ? mar : null,
            margin_pct: known.length && rev > 0 ? Math.round((mar / rev) * 1000) / 10 : null,
            margin_sites: known.length,
        },
        sites: projects.map((p, i) => {
            const pf = profits[i];
            return {
                id: String(p._id), name: p.name, status: p.status, progress: pf.progress,
                health: health[i] ? health[i].score : null,
                margin: { state: pf.state, pct: pf.projected_margin_pct, inr: pf.projected_margin_inr, reason: pf.reason },
            };
        }),
        facts: factsFrom(book, profits, dayIndex, T),
    };
}

/** The push line for the morning: the most important thing, and how many more. */
function morningLine(brief, lang = "en") {
    const T = (x, v) => tr(lang, x, v);
    if (!brief || !brief.items.length) return null;
    const n = brief.items.length + (brief.more || 0);
    const urgent = brief.items.filter((i) => i.tone === "bad" || i.tone === "money" || i.tone === "warn").length;
    if (!urgent) return null;   // nothing worth waking a phone for
    return {
        title: n === 1 ? T("One thing for today") : T("{n} things across your sites today", { n: Math.min(n, 9) }),
        body: brief.items[0].site ? T("{what} · {site}", { what: brief.items[0].title, site: brief.items[0].site.name }) : brief.items[0].title,
    };
}

module.exports = { todayFor, morningLine, istMidnight, factsFrom, lakh };
