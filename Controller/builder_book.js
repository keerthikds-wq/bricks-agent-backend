/**
 * The Builder Book and the estimate built on it (Utils/builderBook,
 * Utils/estimate) — the builder's own numbers, where a phone assistant has
 * only general ones.
 *
 *   GET  /api/builder-book                 the caller's book, across their sites
 *   GET  /api/projects/:pid/book           the book, with this site's own line
 *   POST /api/projects/:pid/estimate       a 3-tier estimate priced from the book
 *                                          (and measured from the floor plan when
 *                                          there is one); saved to the site
 *   POST /api/projects/:pid/estimate/adopt make one tier the site's budget:
 *                                          project.budget + a BOQ the site's
 *                                          spend is then checked against
 *
 * No model is called and no AI allowance is spent: every number is arithmetic
 * on the builder's records, with its source on it.
 */
const AiArtifact = require("../Model/AiArtifact");
const BOQ = require("../Model/BOQ");
const Project = require("../Model/Project");
const { callerId } = require("../Middleware/projectAccess");
const { bookFor } = require("../Utils/builderBook");
const { estimateFor } = require("../Utils/estimate");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

// GET /api/builder-book
exports.book = async (req, res) => {
    try {
        return ok(res, await bookFor(callerId(req)));
    } catch (err) {
        console.error("builder book error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/:pid/book
exports.projectBook = async (req, res) => {
    try {
        const book = await bookFor(req.project.builder_id);
        const site = book.cost_per_sqft.sites.find((s) => s.id === String(req.project._id)) || null;
        return ok(res, { ...book, this_site: site });
    } catch (err) {
        console.error("project book error:", err);
        return fail(res, 500, "Server error");
    }
};

/** The estimate for a site, priced from its builder's book; saved as the site's latest estimate. */
async function estimateForRequest(req) {
    const project = req.project;
    const { planBasis } = require("./project_ai")._planInternals;
    const [book, plan] = await Promise.all([bookFor(project.builder_id, { pincode: project.pincode }), planBasis(req).catch(() => null)]);
    const margin = req.body && req.body.margin_pct != null ? Math.max(0, Math.min(40, Number(req.body.margin_pct) || 0)) : 10;
    const overrides = req.body && req.body.overrides;
    const est = estimateFor(project, book, { plan, margin_pct: margin, overrides });
    const artifact = await AiArtifact.create({
        project_id: project._id, user_id: callerId(req), kind: "cost_estimate",
        input: { engine: "builder_book", built_up_sqft: est.basis.built_up_sqft, floors: est.basis.floors, from: est.basis.from, plan_id: plan ? plan.id : null, margin_pct: margin, ...(est.overrides ? { overrides: est.overrides } : {}) },
        result: est,
    });
    return { id: artifact._id, est };
}
exports.estimateForRequest = estimateForRequest;

// POST /api/projects/:pid/estimate
exports.estimate = async (req, res) => {
    try {
        const { id, est } = await estimateForRequest(req);
        return ok(res, { id, estimate: est });
    } catch (err) {
        if (err.status) return fail(res, err.status, err.message);
        console.error("estimate error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/estimate/adopt   { id, tier, budget? }
// The approved budget is locked: the figure agreed for this site (the builder's
// call — a little above or below the estimate), against the chosen tier. Its BOQ
// becomes the baseline what the site spends is checked against from now on.
// below_pct says how far under the estimate it is (the app warns past 5%).
exports.adopt = async (req, res) => {
    try {
        const tier = String(req.body.tier || "standard");
        if (!["economy", "standard", "premium"].includes(tier)) return fail(res, 400, "tier must be economy, standard or premium");
        const q = { project_id: req.project._id, kind: "cost_estimate", is_delete: 0, "input.engine": "builder_book" };
        if (req.body.id) q._id = req.body.id;
        const art = await AiArtifact.findOne(q).sort({ createdAt: -1 });
        if (!art) return fail(res, 404, "Make an estimate first.");
        const t = art.result && art.result.tiers && art.result.tiers[tier];
        if (!t) return fail(res, 400, "That estimate has no such tier.");

        const items = t.lines.map((l) => ({
            material: l.material, category: l.category, quantity: l.qty, unit: l.unit,
            rate: l.rate, total: l.amount, note: `${l.source}${l.note ? ` · ${l.note}` : ""}`,
        }));
        items.push({ material: "Labour", category: "Labour", quantity: art.result.basis.built_up_sqft, unit: "sq ft", rate: t.labour.per_sqft, total: t.labour.amount, note: t.labour.source });
        const boq = await BOQ.create({
            owner: callerId(req),
            ownerModel: req.user && req.user.isUser ? "user" : req.user && req.user.isMasonry ? "masonry" : "builder",   // as Controller/boq.js
            project_id: req.project._id,
            project_name: req.project.name,
            location: req.project.address || "",
            area_sqft: art.result.basis.built_up_sqft / Math.max(1, art.result.basis.floors),
            floors: art.result.basis.floors,
            construction_type: tier,
            items,
            grand_total: t.total_cost_inr - t.contingency_inr,
            contingency_pct: 5,
            final_estimate: t.total_cost_inr,
        });
        const asked = Number(req.body.budget);
        if (req.body.budget != null && !(asked > 0)) return fail(res, 400, "The approved budget must be an amount above zero.");
        const budget = asked > 0 ? Math.round(asked) : t.total_cost_inr;
        const below_pct = Math.round(((t.total_cost_inr - budget) / t.total_cost_inr) * 1000) / 10;
        await Project.updateOne({ _id: req.project._id }, { $set: {
            budget, budget_locked: true, budget_locked_at: new Date(),
            budget_basis: { tier, estimate_total: t.total_cost_inr, estimate_id: art._id, sqft: Math.round(Number(art.result?.basis?.built_up_sqft) || 0) },
        } });
        art.input = { ...(art.input || {}), baseline: true, baseline_tier: tier, boq_id: boq._id, adopted_at: new Date() };
        art.markModified("input");
        await art.save();
        return ok(res, { budget, tier, estimate_total: t.total_cost_inr, below_pct, locked: true, boq_id: boq._id, estimate_id: art._id });
    } catch (err) {
        if (err.name === "ValidationError") return fail(res, 400, err.message);
        console.error("adopt estimate error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/estimate/unlock
// Re-estimating: the approved budget stays as it is until a new one is locked.
exports.unlock = async (req, res) => {
    await Project.updateOne({ _id: req.project._id }, { $set: { budget_locked: false } });
    return ok(res, { locked: false });
};

// GET /api/projects/:pid/insights
// "From your sites": this site against the builder's others (Utils/insights).
exports.insights = async (req, res) => {
    try {
        const { insightsFor } = require("../Utils/insights");
        return ok(res, await insightsFor(req.project, { lang: require("../Utils/i18n").langOf(req) }));
    } catch (err) {
        console.error("insights error:", err);
        return fail(res, 500, "Server error");
    }
};
