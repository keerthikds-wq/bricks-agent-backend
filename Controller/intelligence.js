const Project = require("../Model/Project");
const Milestone = require("../Model/Milestone");
const LedgerEntry = require("../Model/LedgerEntry");
const DailyLog = require("../Model/DailyLog");
const Approval = require("../Model/Approval");
const { visibleProjectFilter, callerId } = require("../Middleware/projectAccess");
const money = require("../Utils/money");
const AiArtifact = require("../Model/AiArtifact");
const { t: tr, L, langOf } = require("../Utils/i18n");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

/**
 * Construction Intelligence — what needs attention, and why.
 *
 * Not a score for its own sake. Each dimension is a question a builder already
 * asks, answered from data the app holds, with the reason attached — a health
 * number without a reason is decoration, and nobody acts on decoration.
 *
 *   Budget    is committed cost overtaking the budget?
 *   Schedule  are milestones slipping?
 *   Labour    is anyone reporting from site?
 *   Cash      is more owed to us than we owe, and is it moving?
 *   Approvals is a decision blocking work?
 *
 * ── Where a dimension has no data ────────────────────────────────────────────
 *
 * It returns `unknown`, not a default of "good". A site with no daily logs is
 * not a healthy site — it is a site nobody is reporting from, which is arguably
 * worse, and scoring it 100% would hide exactly the project most likely to be
 * in trouble.
 */

const GOOD = "good";
const WARN = "warn";
const BAD = "bad";
const UNKNOWN = "unknown";

/** Weights sum to 1. Cash and schedule dominate because they end projects. */
const WEIGHTS = { budget: 0.25, schedule: 0.25, labour: 0.15, cash: 0.25, approvals: 0.10 };
const SCORE = { [GOOD]: 1, [WARN]: 0.55, [BAD]: 0.15, [UNKNOWN]: 0.5 };

/** @param opts.builder  false for the owner/site staff: no comparison with the builder's own estimate */
async function healthFor(project, { builder = true, lang = "en" } = {}) {
    const T = (p, v) => tr(lang, p, v);
    const rs = (paise) => money.formatRupees(paise);
    const pid = project._id;
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 864e5);

    const [milestones, ledgerRows, recentLogs, pendingApprovals] = await Promise.all([
        Milestone.find({ project_id: pid, is_delete: 0 }).lean(),
        LedgerEntry.aggregate([
            { $match: { project_id: pid, is_delete: 0, status: { $in: ["pending", "settled"] } } },
            { $group: { _id: { d: "$direction", s: "$status" }, paise: { $sum: "$amount_paise" } } },
        ]),
        DailyLog.countDocuments({ project_id: pid, is_delete: 0, log_date: { $gte: weekAgo } }),
        Approval.countDocuments({ project_id: pid, is_delete: 0, status: "pending" }),
    ]);

    let received = 0, receivable = 0, paid = 0, payable = 0;
    for (const r of ledgerRows) {
        const { d, s } = r._id;
        if (d === "in" && s === "settled") received += r.paise;
        if (d === "in" && s === "pending") receivable += r.paise;
        if (d === "out" && s === "settled") paid += r.paise;
        if (d === "out" && s === "pending") payable += r.paise;
    }

    const dims = {};

    /* ── Budget: committed cost against the budget ─────────────────────── */
    const budgetPaise = money.toPaise(project.budget || 0);
    const committed = paid + payable;
    if (!budgetPaise) {
        dims.budget = { state: UNKNOWN, reason: T("No budget set for this project") };
    } else {
        const used = committed / budgetPaise;
        dims.budget = used > 1
            ? { state: BAD, reason: T("Committed cost is {pct}% of budget", { pct: Math.round(used * 100) }) }
            : used > 0.85
                ? { state: WARN, reason: T("{pct}% of budget committed", { pct: Math.round(used * 100) }) }
                : { state: GOOD, reason: T("{pct}% of budget committed", { pct: Math.round(used * 100) }) };
    }

    /* ── Budget, line by line: spend against the adopted estimate, for the work done ──
     * With an estimate made the site's budget (Controller/builder_book adopt),
     * each cost is checked against what the estimate expects by now — the
     * planned amount × the share of the work done — so an overrun shows while
     * there is still time to act, and says where it is. */
    const baseline = !builder ? null : await AiArtifact.findOne({ project_id: pid, kind: "cost_estimate", is_delete: 0, "input.baseline": true })
        .sort({ createdAt: -1 }).select("input result").lean().catch(() => null);
    const tier = baseline && baseline.result && baseline.result.tiers && baseline.result.tiers[baseline.input.baseline_tier];
    if (tier) {
        const progress = project.status === "completed" ? 100 : Math.max(0, Math.min(100, Number(project.progress) || 0));
        const byCat = await LedgerEntry.aggregate([
            { $match: { project_id: pid, is_delete: 0, direction: "out", status: { $in: ["pending", "settled"] } } },
            { $group: { _id: "$category", paise: { $sum: "$amount_paise" } } },
        ]);
        const spentOf = (cats) => byCat.filter((r) => cats.includes(r._id)).reduce((a, r) => a + r.paise, 0);
        const lines = [
            { label: T("Materials"), planned: tier.material_cost_inr + tier.finishing_cost_inr, cats: ["material_bill", "transport"] },
            { label: T("Labour"), planned: tier.labour_cost_inr, cats: ["labour_wage", "subcontractor"] },
        ].map((g) => {
            const spent = spentOf(g.cats) / 100, expected = g.planned * progress / 100;
            return { label: g.label, planned_inr: g.planned, spent_inr: spent, expected_now_inr: Math.round(expected), over_pct: expected > 0 ? Math.round(((spent - expected) / expected) * 100) : null };
        });
        dims.budget.lines = lines;
        dims.budget.baseline_tier = baseline.input.baseline_tier;
        // only once enough work is done to compare, and only for a real sum of money
        const worst = progress >= 10 ? lines.filter((l) => l.over_pct != null && l.over_pct > 15 && l.spent_inr - l.expected_now_inr > 25000).sort((a, b) => b.over_pct - a.over_pct)[0] : null;
        if (worst) {
            const state = worst.over_pct > 35 ? BAD : WARN;
            const reason = T("{what}: {spent} spent at {progress}% done — your estimate expects {expected} by now (+{over}%)", { what: worst.label, spent: rs(Math.round(worst.spent_inr * 100)), progress, expected: rs(worst.expected_now_inr * 100), over: worst.over_pct });
            const rank = { [BAD]: 0, [WARN]: 1, [UNKNOWN]: 2, [GOOD]: 3 };
            if (rank[state] <= rank[dims.budget.state]) { dims.budget.state = state; dims.budget.reason = reason; }
            else dims.budget.reason = `${dims.budget.reason} · ${reason}`;
        }
    }

    /* ── Schedule: milestones slipping ─────────────────────────────────── */
    const overdue = milestones.filter(
        (m) => !m.completed && m.due_date && new Date(m.due_date) < now);
    if (!milestones.length) {
        dims.schedule = { state: UNKNOWN, reason: T("No milestones set, so nothing to track against") };
    } else {
        dims.schedule = overdue.length >= 3
            ? { state: BAD, reason: T("{n} milestones overdue", { n: overdue.length }) }
            : overdue.length > 0
                ? { state: WARN, reason: overdue.length === 1 ? T("{n} milestone overdue", { n: 1 }) : T("{n} milestones overdue", { n: overdue.length }) }
                : { state: GOOD, reason: T("All milestones on schedule") };
    }

    /* ── Labour: is anyone reporting? ──────────────────────────────────── */
    dims.labour = recentLogs === 0
        ? { state: UNKNOWN, reason: T("No daily log in the last 7 days — nobody is reporting from site") }
        : recentLogs < 3
            ? { state: WARN, reason: recentLogs === 1 ? T("Only {n} daily log this week", { n: 1 }) : T("Only {n} daily logs this week", { n: recentLogs }) }
            : { state: GOOD, reason: T("{n} daily logs this week", { n: recentLogs }) };

    /* ── Cash: position and direction ──────────────────────────────────── */
    if (!received && !paid && !receivable && !payable) {
        dims.cash = { state: UNKNOWN, reason: T("No money recorded on this project yet") };
    } else {
        const net = received - paid;
        dims.cash = net < 0 && payable > receivable
            ? { state: BAD, reason: T("Spent {amount} more than received, and you owe more than you are owed", { amount: rs(-net) }) }
            : receivable > 0 && receivable > received
                ? { state: WARN, reason: T("{amount} outstanding from the client", { amount: rs(receivable) }) }
                : { state: GOOD, reason: T("{amount} net position", { amount: rs(net) }) };
    }

    /* ── Approvals: decisions blocking work ────────────────────────────── */
    dims.approvals = pendingApprovals === 0
        ? { state: GOOD, reason: T("Nothing waiting on a decision") }
        : pendingApprovals > 2
            ? { state: BAD, reason: T("{n} approvals blocking work", { n: pendingApprovals }) }
            : { state: WARN, reason: T("{n} awaiting a decision", { n: pendingApprovals }) };

    /* ── Roll up ───────────────────────────────────────────────────────── */
    let score = 0;
    for (const [k, w] of Object.entries(WEIGHTS)) {
        score += (SCORE[dims[k].state] ?? 0.5) * w;
    }

    // What to do about it, worst first. Recommendations come from the same
    // reasons rather than a separate rule set, so the score and the advice can
    // never contradict each other.
    const order = { [BAD]: 0, [WARN]: 1, [UNKNOWN]: 2, [GOOD]: 3 };
    const recommendations = Object.entries(dims)
        .filter(([, v]) => v.state === BAD || v.state === WARN || v.state === UNKNOWN)
        .sort((a, b) => order[a[1].state] - order[b[1].state])
        .map(([k, v]) => ({ dimension: k, state: v.state, reason: v.reason, action: ACTIONS[k]?.[v.state] ? T(ACTIONS[k][v.state]) : null }))
        .filter((r) => r.action);

    return {
        project_id: pid,
        project_name: project.name,
        score: Math.round(score * 100),
        dimensions: dims,
        recommendations,
    };
}

/** The one thing worth doing about each state. Kept short — it is a nudge. */
const ACTIONS = {
    budget: {
        [BAD]: L("Review committed costs before approving more spend"),
        [WARN]: L("Check remaining bills against the budget"),
        [UNKNOWN]: L("Set a budget so overruns can be caught early"),
    },
    schedule: {
        [BAD]: L("Reschedule or close out the overdue milestones"),
        [WARN]: L("Chase the overdue milestone"),
        [UNKNOWN]: L("Add milestones so slippage is visible"),
    },
    labour: {
        [WARN]: L("Ask the site team to post daily logs"),
        [UNKNOWN]: L("Nobody has posted from this site in a week — check on it"),
    },
    cash: {
        [BAD]: L("Collect outstanding payments before settling more bills"),
        [WARN]: L("Follow up the client on the outstanding amount"),
        [UNKNOWN]: L("Record payments and bills to see the cash position"),
    },
    approvals: {
        [BAD]: L("Clear the pending approvals — they are blocking work"),
        [WARN]: L("One decision is waiting on you"),
    },
};

/** GET /api/projects/:pid/health */
exports.projectHealth = async (req, res) => {
    try {
        return ok(res, await healthFor(req.project, { builder: ["builder", "admin"].includes(req.projectRole), lang: langOf(req) }));
    } catch (err) {
        console.error("projectHealth error:", err);
        return fail(res, 500, "Server error");
    }
};

/**
 * GET /api/intelligence/attention
 *
 * Every project the caller can see, worst first — the answer to "which site has
 * a problem?" without opening any of them.
 */
exports.needsAttention = async (req, res) => {
    try {
        const filter = await visibleProjectFilter(callerId(req), req.user);
        const projects = await Project.find(filter)
            .select("_id name budget status progress builder_id").lean();

        const health = await Promise.all(projects.map((p) => healthFor(p, { builder: String(p.builder_id) === String(callerId(req)), lang: langOf(req) })));
        health.sort((a, b) => a.score - b.score);

        return ok(res, {
            projects: health,
            worst: health[0] || null,
            needing_attention: health.filter((h) => h.score < 70).length,
        });
    } catch (err) {
        console.error("needsAttention error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.healthFor = healthFor;
