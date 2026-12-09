const mongoose       = require("mongoose");
const Project        = require("../Model/Project");
const ProjectPayment = require("../Model/ProjectPayment");
const LedgerEntry    = require("../Model/LedgerEntry");
const Attendance     = require("../Model/Attendance");
const WorkMeasurement = require("../Model/WorkMeasurement");
const CashMove       = require("../Model/CashMove");
const money          = require("../Utils/money");
const aiProvider     = require("../Utils/aiProvider");

const ok   = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });
const uid  = (req) => String(req.user?.id || req.user?._id);

/**
 * Cash flow, the next few weeks, across every site.
 *
 * Small builders don't go under because a site loses money — they go under
 * because wages are due on Saturday and the owner's slab payment comes in on
 * the 20th. This puts the next weeks side by side:
 *
 *   coming in   stage payments already asked for (by due date; overdue = now),
 *               and planned stages whose phase should finish in the window at
 *               the pace this site has actually kept (marked "if work keeps pace")
 *   going out   wages not yet paid (now), each site's weekly wage run-rate,
 *               unpaid bills by due date (no date = now), site cash spending
 *
 * Every figure is computed here. Advice (?advice=1) is the model phrasing
 * these figures — it gets nothing else, and is told not to add numbers.
 */

const DAY = 864e5;
const WEEK = 7 * DAY;
const DEFAULT_PHASE_DAYS = 30;

const paise = (rupees) => money.toPaise(String(rupees ?? 0));
const rs = (p) => money.formatRupees(p).replace(/\.00$/, "");
const { t: tr, L, langOf } = require("../Utils/i18n");
const MON = [L("Jan"), L("Feb"), L("Mar"), L("Apr"), L("May"), L("Jun"), L("Jul"), L("Aug"), L("Sep"), L("Oct"), L("Nov"), L("Dec")];

/** Days a phase takes at this site, from the phases it has already completed. */
function paceOf(project) {
    const done = (project.phases || []).filter((p) => p.status === "completed" && p.completed_at).map((p) => new Date(p.completed_at).getTime()).sort((a, b) => a - b);
    const start = project.start_date ? new Date(project.start_date).getTime() : null;
    const marks = start ? [start, ...done] : done;
    if (marks.length >= 2) {
        const days = (marks[marks.length - 1] - marks[0]) / DAY / (marks.length - 1);
        if (days >= 3 && days <= 180) return { days: Math.round(days), from: "this site" };
    }
    return { days: DEFAULT_PHASE_DAYS, from: "a typical pace (this site has no finished phases yet)" };
}

/** When each not-yet-done phase is likely to finish. */
function phaseEtas(project, now) {
    const pace = paceOf(project);
    const phases = project.phases || [];
    const lastDone = phases.filter((p) => p.status === "completed" && p.completed_at).map((p) => new Date(p.completed_at).getTime()).sort((a, b) => b - a)[0];
    let t = Math.max(lastDone || (project.start_date ? new Date(project.start_date).getTime() : now), now - pace.days * DAY);
    const eta = {};
    phases.forEach((p, i) => {
        if (p.status === "completed") return;
        t = Math.max(t + pace.days * DAY, now);
        eta[i] = t;
    });
    return { eta, pace };
}

/** Whole days from a to b, ignoring clock time — the same rule as cashflow.js. */
function daysBetween(a, b) {
    const x = new Date(a); x.setHours(0, 0, 0, 0);
    const y = new Date(b); y.setHours(0, 0, 0, 0);
    return Math.round((y - x) / DAY);
}

/**
 * Two layers over the same weeks, so this never disagrees with the Cash flow
 * screen (cashflow.js):
 *
 *   firm     pending ledger entries with a date, bucketed exactly as
 *            cashflow.js does; overdue and undated money kept OFF the weeks
 *            and reported apart — they are not a forecast
 *   likely   what the ledger can't know yet: planned stage payments whose
 *            phase should finish in the window at this site's own pace, each
 *            site's weekly wage run-rate, and site cash spending at its
 *            recent pace — each line says why it is there
 *
 * The balance counts both (plus any cash in hand the builder types), and the
 * insights say which layer a number came from.
 */
async function buildForecast(builderId, { weeks = 8, projectId = null, cashInHand = 0, lang = "en" } = {}) {
    const T = (x, v) => tr(lang, x, v);
    const now = Date.now();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const b = new mongoose.Types.ObjectId(String(builderId));
    const pq = { builder_id: b, is_delete: 0, status: { $in: ["planning", "active", "on_hold"] } };
    if (projectId) pq._id = new mongoose.Types.ObjectId(String(projectId));
    const projects = await Project.find(pq).select("name phases start_date status").lean();
    const ids = projects.map((p) => p._id);
    const name = new Map(projects.map((p) => [String(p._id), p.name]));
    const W = Array.from({ length: weeks }, (_, i) => ({
        week: i, from: new Date(today.getTime() + i * WEEK), to: new Date(today.getTime() + i * WEEK + 6 * DAY),
        firm_in_paise: 0, firm_out_paise: 0, likely_in_paise: 0, likely_out_paise: 0, in: [], out: [],
    }));
    const weekOf = (t) => { const d = daysBetween(today, t); return d < 0 ? null : W[Math.floor(d / 7)] || null; };
    const add = (layer, dir, t, p, item) => {
        const w = weekOf(t);
        if (!w || p <= 0) return false;
        w[`${layer}_${dir}_paise`] += p;
        w[dir].push({ ...item, layer, amount_paise: p });
        return true;
    };
    const overdue = { in: [], out: [] }, unscheduled = { in_paise: 0, out_paise: 0 };

    // ── firm: the ledger, by the same rules as the Cash flow screen ──
    const pending = await LedgerEntry.find({ project_id: { $in: ids }, status: "pending", is_delete: 0 })
        .select("project_id direction category amount_paise due_date party_name description").lean();
    let wagesOwed = 0;
    for (const e of pending) {
        const dir = e.direction === "in" ? "in" : "out";
        const item = { site: name.get(String(e.project_id)), what: dir === "in" ? e.description || T("Owner payment") : e.party_name || e.description || T("Bill") };
        if (e.category === "labour_wage" && !e.due_date) wagesOwed += e.amount_paise;
        if (!e.due_date) { unscheduled[`${dir}_paise`] += e.amount_paise; continue; }
        if (daysBetween(today, e.due_date) < 0) { overdue[dir].push({ ...item, amount_paise: e.amount_paise, due: e.due_date }); continue; }
        add("firm", dir, e.due_date, e.amount_paise, { ...item, sure: dir === "in" ? "asked for" : "due" });
    }

    // ── likely: planned stages at this site's pace ──
    const etas = new Map(projects.map((p) => [String(p._id), phaseEtas(p, now)]));
    const planned = await ProjectPayment.find({ project_id: { $in: ids }, is_delete: 0, status: "scheduled", phase_index: { $ne: null } }).lean();
    for (const p of planned) {
        const e = etas.get(String(p.project_id))?.eta[p.phase_index];
        if (!e) continue;
        const proj = projects.find((x) => String(x._id) === String(p.project_id));
        // asked for when the phase completes; owners pay about a week after
        add("likely", "in", e + WEEK, paise(p.amount), { site: name.get(String(p.project_id)), what: p.stage_name || p.purpose, phase: proj?.phases?.[p.phase_index]?.name, sure: T("if work keeps pace") });
    }

    // ── likely: wages and site cash at their recent pace (last 4 weeks) ──
    const since = new Date(now - 4 * WEEK);
    const [att, meas, cash] = await Promise.all([
        Attendance.aggregate([{ $match: { project_id: { $in: ids }, is_delete: 0, date: { $gte: since } } }, { $group: { _id: "$project_id", p: { $sum: "$amount_paise" } } }]),
        WorkMeasurement.aggregate([{ $match: { project_id: { $in: ids }, is_delete: 0, measured_on: { $gte: since } } }, { $group: { _id: "$project_id", p: { $sum: "$amount_paise" } } }]),
        CashMove.aggregate([{ $match: { builder_id: b, kind: "spent", is_delete: 0, date: { $gte: since }, ...(projectId ? { project_id: { $in: ids } } : {}) } }, { $group: { _id: null, p: { $sum: "$amount_paise" } } }]),
    ]);
    const rate = new Map();
    for (const r of [...att, ...meas]) rate.set(String(r._id), (rate.get(String(r._id)) || 0) + r.p);
    for (const [pid, p] of rate) {
        const weekly = Math.round(p / 4);
        for (let i = 0; i < weeks; i++) add("likely", "out", W[i].from.getTime() + 5 * DAY, weekly, { site: name.get(pid), what: T("Wages for the week (recent pace)"), sure: T("expected") });
    }
    const cashWeekly = Math.round((cash[0]?.p || 0) / 4);
    for (let i = 0; i < weeks; i++) add("likely", "out", W[i].from.getTime() + 3 * DAY, cashWeekly, { what: T("Site cash spending (recent pace)"), sure: T("expected") });

    // ── running balances: firm alone, and firm + likely ──
    let firm = cashInHand, all = cashInHand;
    for (const w of W) {
        w.in_paise = w.firm_in_paise + w.likely_in_paise;
        w.out_paise = w.firm_out_paise + w.likely_out_paise;
        firm += w.firm_in_paise - w.firm_out_paise;
        all += w.in_paise - w.out_paise;
        w.firm_closing_paise = firm;
        w.closing_paise = all;
    }

    // "7 Dec": the month in the language
    const day = (d) => { const x = new Date(new Date(d).getTime() + 5.5 * 3600e3); return `${x.getUTCDate()} ${T(MON[x.getUTCMonth()])}`; };
    const insights = [];
    const short = W.find((w) => w.closing_paise < 0);
    if (short) insights.push({ kind: "short", week: short.week, text: cashInHand ? T("Counting likely wages and stage payments, the week of {date} ends about {amount} short.", { date: day(short.from), amount: rs(-short.closing_paise) }) : T("Counting likely wages and stage payments, the week of {date} ends about {amount} short (before the cash you already have).", { date: day(short.from), amount: rs(-short.closing_paise) }) });
    const lateIn = overdue.in.reduce((t, x) => t + x.amount_paise, 0);
    if (lateIn) insights.push({ kind: "chase", text: T("{amount} is overdue from owners — {list}.", { amount: rs(lateIn), list: overdue.in.slice(0, 3).map((x) => `${x.what}${x.site ? ` (${x.site})` : ""}`).join(", ") }) });
    const lever = W.flatMap((w) => w.in).filter((x) => x.sure === "if work keeps pace").sort((a, c) => c.amount_paise - a.amount_paise)[0];
    if (lever) insights.push({ kind: "lever", text: T("Finishing {stage} at {site} brings {amount} — the biggest payment within reach.", { stage: lever.phase || lever.what, site: lever.site, amount: rs(lever.amount_paise) }) });
    if (wagesOwed) insights.push({ kind: "wages", text: T("{amount} of wages already earned isn't paid yet.", { amount: rs(wagesOwed) }) });

    return {
        weeks: W, cash_in_hand_paise: cashInHand, insights,
        overdue: { in_paise: lateIn, out_paise: overdue.out.reduce((t, x) => t + x.amount_paise, 0), in: overdue.in.slice(0, 10), out: overdue.out.slice(0, 10) },
        unscheduled,
        totals: { in_paise: W.reduce((t, w) => t + w.in_paise, 0), out_paise: W.reduce((t, w) => t + w.out_paise, 0) },
        pace: Object.fromEntries([...etas].map(([k, v]) => [name.get(k), v.pace])),
    };
}

// GET /api/finance/forecast?weeks=4&project_id=&cash_in_hand=&advice=1
exports.forecast = async (req, res) => {
    try {
        if (req.user?.role !== "builder") return fail(res, 403, "Cash flow is for the builder.");
        const weeks = Math.max(2, Math.min(26, parseInt(req.query.weeks, 10) || 8));
        let cash = 0;
        if (req.query.cash_in_hand) {
            try { cash = money.toPaise(String(req.query.cash_in_hand)); } catch (e) { return fail(res, 400, `cash_in_hand: ${e.message}`); }
        }
        if (req.query.project_id && !mongoose.isValidObjectId(req.query.project_id)) return fail(res, 400, "Unknown site");
        const f = await buildForecast(uid(req), { weeks, projectId: req.query.project_id || null, cashInHand: cash, lang: langOf(req) });

        if (req.query.advice === "1" && aiProvider.configured()) {
            const facts = [
                ...f.weeks.map((w) => `Week ${w.week + 1} (${w.from.toISOString().slice(0, 10)}): firm in ${rs(w.firm_in_paise)}, firm out ${rs(w.firm_out_paise)}, likely in ${rs(w.likely_in_paise)}, likely out ${rs(w.likely_out_paise)}, balance after ${rs(w.closing_paise)}`),
                `Overdue: owners owe ${rs(f.overdue.in_paise)}, bills past due ${rs(f.overdue.out_paise)}. No agreed date: to collect ${rs(f.unscheduled.in_paise)}, to pay ${rs(f.unscheduled.out_paise)}.`,
                ...f.insights.map((i) => i.text),
            ].join("\n");
            try {
                const out = await aiProvider.chat({
                    messages: [
                        { role: "system", content: "You advise an Indian house builder on the next few weeks' cash. Use ONLY the facts given. Never add, change or estimate any number; quote amounts exactly as given. Give 2 or 3 short, practical sentences — what to chase, what to time, what to hold back. No headings, no lists, no markdown." },
                        { role: "user", content: facts },
                    ],
                    maxTokens: 300, temperature: 0.3,
                });
                // a sentence carrying an amount the facts don't contain is dropped, not shown
                const known = new Set((facts.match(/₹[\d,]+/g) || []).map((x) => x.replace(/,/g, "")));
                f.advice = out.text.split(/(?<=[.!?])\s+/)
                    .filter((s) => (s.match(/₹[\d,]+/g) || []).every((x) => known.has(x.replace(/,/g, ""))))
                    .join(" ").slice(0, 600);
            } catch (e) {
                f.advice = null;
            }
        }
        return ok(res, f);
    } catch (err) {
        console.error("forecast error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.buildForecast = buildForecast;
module.exports.paceOf = paceOf;
