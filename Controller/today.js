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

exports.profit = async (req, res) => {
    try {
        return ok(res, await profitFor(req.project));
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
