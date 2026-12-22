/**
 * GET  /api/today                   the builder's daily brief (Utils/today)
 * GET  /api/projects/:pid/profit    one site's margin (Utils/profit) — builder only
 * POST /api/today/morning-run       the 8 am push, for an outside cron
 *                                   (header x-cron-secret = CRON_SECRET)
 */
const crypto = require("crypto");
const Project = require("../Model/Project");
const { callerId } = require("../Middleware/projectAccess");
const { todayFor } = require("../Utils/today");
const { profitFor } = require("../Utils/profit");
const { t: tr, L, langOf } = require("../Utils/i18n");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

exports.today = async (req, res) => {
    try {
        const me = callerId(req);
        // the brief is about the sites you build — an owner's home shows their own site instead
        if (!(await Project.exists({ builder_id: me, is_delete: 0 }))) {
            return ok(res, { as_of: new Date().toISOString(), items: [], close_today: [], sites: [], facts: [], pulse: null, more: 0, builder: false });
        }
        return ok(res, { ...(await todayFor(me, { lang: langOf(req) })), builder: true });
    } catch (err) {
        console.error("today error:", err);
        return fail(res, 500, "Server error");
    }
};

// where the money has gone, by kind of cost, biggest first
const LABEL = { material_bill: L('Materials'), labour_wage: L('Labour'), subcontractor: L('Subcontractors'), equipment_rent: L('Equipment'), transport: L('Transport'), permit_fee: L('Permits & fees'), expense: L('Site expenses') };

/**
 * The adopted estimate, part by part, beside what each part has cost so far —
 * so the card can always show the breakup and the builder can open it to change it.
 */
async function estimateAgainstSpend(pid, cats, lang = "en") {
    const T = (x, v) => tr(lang, x, v);
    const AiArtifact = require('../Model/AiArtifact');
    const a = await AiArtifact.findOne({ project_id: pid, kind: 'cost_estimate', is_delete: 0, 'input.baseline': true })
        .sort({ createdAt: -1 }).select('input result.tiers result.basis createdAt').lean();
    const tier = a && a.input && a.input.baseline_tier;
    const t = tier && a.result && a.result.tiers && a.result.tiers[tier];
    if (!t) return null;
    const spent = (...keys) => Math.round(cats.filter((c) => keys.includes(c._id)).reduce((s, c) => s + c.p, 0) / 100);
    return {
        id: a._id,
        tier,
        total_inr: t.total_cost_inr,
        cost_inr: t.total_cost_inr - (t.builder_margin_inr || 0),
        margin_inr: t.builder_margin_inr || 0,
        margin_pct: a.result.basis ? a.result.basis.margin_pct : null,
        adopted_at: a.input.adopted_at || a.createdAt,
        parts: [
            { key: 'materials', label: T('Materials & finishing'), plan_inr: (t.material_cost_inr || 0) + (t.finishing_cost_inr || 0), spent_inr: spent('material_bill') },
            { key: 'labour', label: T('Labour'), plan_inr: t.labour_cost_inr || 0, spent_inr: spent('labour_wage', 'subcontractor') },
            { key: 'equipment', label: T('Equipment'), plan_inr: t.equipment_cost_inr || 0, spent_inr: spent('equipment_rent') },
            { key: 'other', label: T('Transport, fees & extras'), plan_inr: t.contingency_inr || 0, spent_inr: spent('transport', 'permit_fee', 'expense') },
        ],
    };
}

exports.profit = async (req, res) => {
    try {
        const LedgerEntry = require('../Model/LedgerEntry');
        const [p, cats] = await Promise.all([
            profitFor(req.project, null, { lang: langOf(req) }),
            LedgerEntry.aggregate([
                { $match: { project_id: req.project._id, is_delete: 0, direction: 'out', status: { $in: ['pending', 'settled'] } } },
                { $group: { _id: '$category', p: { $sum: '$amount_paise' } } },
            ]),
        ]);
        p.by_category = cats.filter((c) => c.p > 0).sort((a, b) => b.p - a.p)
            .map((c) => ({ category: c._id, label: LABEL[c._id] ? tr(langOf(req), LABEL[c._id]) : c._id, inr: Math.round(c.p / 100) }));
        p.estimate = await estimateAgainstSpend(req.project._id, cats, langOf(req));
        return ok(res, p);
    } catch (err) {
        console.error("profit error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.morningRun = async (req, res) => {
    const want = process.env.CRON_SECRET || "";
    const got = String(req.get("x-cron-secret") || "");
    const same = want && got.length === want.length && crypto.timingSafeEqual(Buffer.from(got), Buffer.from(want));
    if (!same) return fail(res, 403, "Forbidden");
    try {
        // the same outside cron wakes the evening nudge too; each run checks its own hour
        const sch = require("../Utils/todayScheduler");
        const force = req.query.force === "1";
        const morning = await sch.morningRun({ force: force && req.query.run !== "evening" });
        const evening = await sch.eveningRun({ force: force && req.query.run === "evening" });
        return ok(res, { ...morning, evening });
    } catch (err) {
        console.error("morning run error:", err);
        return fail(res, 500, "Server error");
    }
};
