/**
 * What a site is making: the contract, what has come in, what has gone out,
 * and where the margin is heading at the rate the money is being spent.
 *
 * A builder finds out a site lost money when the last bill is paid. This says
 * so at 30% done, while there is still time to do something about it, and it
 * says which numbers it used:
 *
 *   contract     the site's contract value (project.budget, set when a
 *                quotation is accepted or an estimate is made the budget)
 *   revenue      the contract without the GST on it, when it came from a
 *                quotation (GST is collected for the government, not earned)
 *   spent        every cost booked on the site — paid and still owed
 *   projected    what the whole site will cost: once a fifth of the work is
 *                done, spent ÷ share done (the site's own pace); before that,
 *                the estimate the builder adopted (cost = its total − margin)
 *   quoted       the margin the builder planned: from the adopted estimate
 *
 * Nothing is guessed. A site with no contract value, or too early to project
 * with no estimate behind it, says "unknown" and what would fill it in.
 *
 * Builder-only — the builder's margin is never shown to an owner.
 */
const { t: tr } = require("./i18n");
const LedgerEntry = require("../Model/LedgerEntry");
const AiArtifact = require("../Model/AiArtifact");
const { progressOf } = require("./builderBook");

const MIN_PROGRESS = 20;      // below this, spent ÷ progress is mostly the first lorry of steel
const SLIP_POINTS = 3;        // projected margin this many points under the quoted one = a warning
const THIN_PCT = 5;           // with no quoted margin to compare, under this is a warning

const inr = (paise) => Math.round(paise / 100);
const pctOf = (part, whole) => (whole > 0 ? Math.round((part / whole) * 1000) / 10 : null);
const lakh = (v) => {
    const a = Math.abs(v);
    const s = a >= 1e5 ? `₹${(a / 1e5).toFixed(a >= 1e7 ? 0 : 1).replace(/\.0$/, "")}L` : `₹${Math.round(a).toLocaleString("en-IN")}`;
    return v < 0 ? `-${s}` : s;
};

/**
 * @param project  a Project (lean) with budget, progress, status
 * @param pre      optional preloaded { rows, baseline, quote } (for many sites at once)
 */
async function profitFor(project, pre = null, { lang = "en" } = {}) {
    const T = (p, v) => tr(lang, p, v);
    const pid = project._id;
    const [rows, baseline, quote] = pre ? [pre.rows, pre.baseline, pre.quote] : await Promise.all([
        LedgerEntry.aggregate([
            { $match: { project_id: pid, is_delete: 0, status: { $in: ["pending", "settled"] } } },
            { $group: { _id: { d: "$direction", s: "$status" }, p: { $sum: "$amount_paise" } } },
        ]),
        AiArtifact.findOne({ project_id: pid, kind: "cost_estimate", is_delete: 0, "input.baseline": true }).sort({ createdAt: -1 }).select("input result").lean(),
        AiArtifact.findOne({ project_id: pid, kind: "quotation", is_delete: 0, "input.accepted": true }).sort({ createdAt: -1 }).select("result").lean(),
    ]);

    let collected = 0, toCollect = 0, paid = 0, owed = 0;
    for (const r of rows || []) {
        const { d, s } = r._id;
        if (d === "in" && s === "settled") collected += r.p;
        if (d === "in" && s === "pending") toCollect += r.p;
        if (d === "out" && s === "settled") paid += r.p;
        if (d === "out" && s === "pending") owed += r.p;
    }
    const spent = inr(paid + owed);
    const progress = progressOf(project);
    const contract = Math.round(Number(project.budget) || 0);

    // GST on an accepted quotation is not the builder's money
    const q = quote && quote.result;
    const tax = q && q.total_inr && Math.abs(q.total_inr - contract) <= 1 ? Math.round(q.tax_inr || 0) : 0;
    const revenue = contract - tax;

    // the plan: the adopted estimate's cost (its total less the builder's margin)
    const tier = baseline && baseline.result && baseline.result.tiers && baseline.result.tiers[baseline.input.baseline_tier];
    const plannedCost = tier ? Math.round(tier.total_cost_inr - (tier.builder_margin_inr || 0)) : null;
    const quotedPct = tier && tier.total_cost_inr > 0 ? pctOf(tier.builder_margin_inr || 0, tier.total_cost_inr) : null;

    let projected = null, basis = null;
    if (project.status === "completed") { projected = spent; basis = "final"; }
    else if (progress >= MIN_PROGRESS && spent > 0) { projected = Math.round(spent * 100 / progress); basis = "pace"; }
    else if (plannedCost != null) { projected = Math.max(plannedCost, spent); basis = "estimate"; }

    const out = {
        project_id: pid,
        name: project.name,
        progress,
        contract_inr: contract || null,
        gst_inr: tax || 0,
        revenue_inr: contract ? revenue : null,
        collected_inr: inr(collected),
        to_collect_inr: inr(toCollect),
        spent_inr: spent,
        paid_inr: inr(paid),
        owed_inr: inr(owed),
        // the builder's own money sitting in the site (negative = carrying it)
        cash_in_site_inr: inr(collected - paid),
        planned_cost_inr: plannedCost,
        quoted_margin_pct: quotedPct,
        projected_cost_inr: projected,
        projected_basis: basis,
        projected_margin_inr: null,
        projected_margin_pct: null,
        state: "unknown",
        reason: "",
        fix: null,
    };

    if (!contract) {
        out.reason = T("No contract value yet — accept a quotation, or set an estimate as the budget, to see the margin.");
        out.fix = "estimate";
        return out;
    }
    if (projected == null) {
        out.reason = T("Too early to tell at {progress}% done — set an estimate as the budget to track the margin from day one.", { progress });
        out.fix = "estimate";
        return out;
    }
    const margin = revenue - projected;
    out.projected_margin_inr = margin;
    out.projected_margin_pct = pctOf(margin, revenue);

    // two whole clauses, never English pieces: how the cost is known, against the contract — then the verdict
    const cv = { spent: lakh(spent), progress, cost: lakh(projected), revenue: lakh(revenue) };
    const how = basis === "pace"
        ? (tax ? T("{spent} spent at {progress}% done — at this pace the site will cost {cost} for an income of {revenue} (before GST)", cv) : T("{spent} spent at {progress}% done — at this pace the site will cost {cost} for an income of {revenue}", cv))
        : basis === "final"
            ? (tax ? T("the site cost {cost} for an income of {revenue} (before GST)", cv) : T("the site cost {cost} for an income of {revenue}", cv))
            : (tax ? T("your estimate puts the cost at {cost} for an income of {revenue} (before GST)", cv) : T("your estimate puts the cost at {cost} for an income of {revenue}", cv));
    const said = (verdict) => T("{how}: {verdict}", { how, verdict });
    if (margin < 0) {
        out.state = "bad";
        out.reason = said(T("a {loss} loss.", { loss: lakh(-margin) }));
    } else if (quotedPct != null && out.projected_margin_pct < quotedPct - SLIP_POINTS) {
        out.state = "warn";
        out.reason = said(T("{pct}% margin, you planned {planned}%.", { pct: out.projected_margin_pct, planned: quotedPct }));
    } else if (quotedPct == null && out.projected_margin_pct < THIN_PCT) {
        out.state = "warn";
        out.reason = said(T("only {pct}% margin.", { pct: out.projected_margin_pct }));
    } else {
        out.state = "good";
        out.reason = said(quotedPct != null ? T("{pct}% margin, you planned {planned}%.", { pct: out.projected_margin_pct, planned: quotedPct }) : T("{pct}% margin.", { pct: out.projected_margin_pct }));
    }
    return out;
}

/** Every site of a builder at once — three queries, not three per site. */
async function profitForSites(projects, { lang = "en" } = {}) {
    const ids = projects.map((p) => p._id);
    if (!ids.length) return [];
    const [rows, baselines, quotes] = await Promise.all([
        LedgerEntry.aggregate([
            { $match: { project_id: { $in: ids }, is_delete: 0, status: { $in: ["pending", "settled"] } } },
            { $group: { _id: { pid: "$project_id", d: "$direction", s: "$status" }, p: { $sum: "$amount_paise" } } },
        ]),
        AiArtifact.find({ project_id: { $in: ids }, kind: "cost_estimate", is_delete: 0, "input.baseline": true }).sort({ createdAt: -1 }).select("project_id input result").lean(),
        AiArtifact.find({ project_id: { $in: ids }, kind: "quotation", is_delete: 0, "input.accepted": true }).sort({ createdAt: -1 }).select("project_id result").lean(),
    ]);
    const first = (list, pid) => list.find((a) => String(a.project_id) === String(pid)) || null;
    return Promise.all(projects.map((p) => profitFor(p, {
        rows: rows.filter((r) => String(r._id.pid) === String(p._id)).map((r) => ({ _id: { d: r._id.d, s: r._id.s }, p: r.p })),
        baseline: first(baselines, p._id),
        quote: first(quotes, p._id),
    }, { lang })));
}

module.exports = { profitFor, profitForSites, lakh, MIN_PROGRESS };
