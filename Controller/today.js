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

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

exports.today = async (req, res) => {
    try {
        const me = callerId(req);
        // the brief is about the sites you build — an owner's home shows their own site instead
        if (!(await Project.exists({ builder_id: me, is_delete: 0 }))) {
            return ok(res, { as_of: new Date().toISOString(), items: [], sites: [], facts: [], pulse: null, more: 0, builder: false });
        }
        return ok(res, { ...(await todayFor(me)), builder: true });
    } catch (err) {
        console.error("today error:", err);
        return fail(res, 500, "Server error");
    }
};

// where the money has gone, by kind of cost, biggest first
const LABEL = { material_bill: 'Materials', labour_wage: 'Labour', subcontractor: 'Subcontractors', equipment_rent: 'Equipment', transport: 'Transport', permit_fee: 'Permits & fees', expense: 'Site expenses' };

exports.profit = async (req, res) => {
    try {
        const LedgerEntry = require('../Model/LedgerEntry');
        const [p, cats] = await Promise.all([
            profitFor(req.project),
            LedgerEntry.aggregate([
                { $match: { project_id: req.project._id, is_delete: 0, direction: 'out', status: { $in: ['pending', 'settled'] } } },
                { $group: { _id: '$category', p: { $sum: '$amount_paise' } } },
            ]),
        ]);
        p.by_category = cats.filter((c) => c.p > 0).sort((a, b) => b.p - a.p)
            .map((c) => ({ category: c._id, label: LABEL[c._id] || c._id, inr: Math.round(c.p / 100) }));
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
        return ok(res, await require("../Utils/todayScheduler").morningRun({ force: req.query.force === "1" }));
    } catch (err) {
        console.error("morning run error:", err);
        return fail(res, 500, "Server error");
    }
};
