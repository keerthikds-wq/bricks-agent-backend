/**
 * Which site is this for?
 *
 * A builder running five sites records money, attendance and logs all day,
 * and every one of those belongs to exactly one site (or, for a shared bill,
 * to several in stated shares). This controller answers the two questions
 * that make that easy and correct:
 *
 *   GET  /api/projects/site-context   the caller's running sites, with what
 *        the app needs to suggest the right one and say why — distance from
 *        the phone, what the owner still owes, who the owner is, and when the
 *        caller last recorded something there.
 *
 *   POST /api/finance/split-entry     one bill shared by several sites (a
 *        truck of cement dropped at three, a supervisor's month, the office
 *        rent spread over the running sites), saved as one ledger entry per
 *        site, tied together so the split can be read back. The shares must
 *        add up to the bill to the paisa.
 */
const mongoose = require("mongoose");
const Project = require("../Model/Project");
const LedgerEntry = require("../Model/LedgerEntry");
const Attendance = require("../Model/Attendance");
const DailyLog = require("../Model/DailyLog");
const money = require("../Utils/money");
const { visibleProjectFilter, callerId } = require("../Middleware/projectAccess");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });

/** Great-circle distance in metres. */
function metresBetween([lng1, lat1], [lng2, lat2]) {
    const R = 6371000, toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1), dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.sqrt(a)));
}
const hasPoint = (p) => {
    const c = p?.location?.coordinates;
    return Array.isArray(c) && c.length === 2 && (c[0] !== 0 || c[1] !== 0);
};

// GET /api/projects/site-context?lat=&lng=
exports.siteContext = async (req, res) => {
    try {
        const userId = callerId(req);
        const filter = await visibleProjectFilter(userId, req.user);
        // Running sites only: a finished or archived site is not where today's
        // money or labour goes, and offering it invites mistakes.
        const projects = await Project.find({ ...filter, status: { $in: ["planning", "active", "on_hold"] } })
            .select("name address client_name client_phone builder_id status location cover_image budget")
            .lean();
        if (!projects.length) return ok(res, { sites: [] });

        const ids = projects.map((p) => p._id);
        const lat = Number(req.query.lat), lng = Number(req.query.lng);
        const here = Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0) ? [lng, lat] : null;
        const uid = new mongoose.Types.ObjectId(String(userId));

        const [owed, lastMoney, lastAtt, lastLog] = await Promise.all([
            LedgerEntry.aggregate([
                { $match: { project_id: { $in: ids }, is_delete: 0, direction: "in", status: "pending" } },
                { $group: { _id: "$project_id", total: { $sum: "$amount_paise" }, count: { $sum: 1 } } },
            ]),
            LedgerEntry.aggregate([
                { $match: { project_id: { $in: ids }, created_by: uid, is_delete: 0 } },
                { $group: { _id: "$project_id", at: { $max: "$createdAt" } } },
            ]),
            Attendance.aggregate([
                { $match: { project_id: { $in: ids }, marked_by: uid, is_delete: 0 } },
                { $group: { _id: "$project_id", at: { $max: "$updatedAt" } } },
            ]),
            DailyLog.aggregate([
                { $match: { project_id: { $in: ids }, author_id: uid } },
                { $group: { _id: "$project_id", at: { $max: "$createdAt" } } },
            ]),
        ]);
        const by = (rows) => new Map(rows.map((r) => [String(r._id), r]));
        const owedBy = by(owed), mBy = by(lastMoney), aBy = by(lastAtt), lBy = by(lastLog);

        const sites = projects.map((p) => {
            const k = String(p._id);
            const isBuilder = String(p.builder_id) === String(userId);
            const o = owedBy.get(k);
            return {
                id: p._id,
                name: p.name,
                address: p.address || "",
                status: p.status,
                cover_image: p.cover_image || "",
                client_name: p.client_name || "",
                client_phone: isBuilder ? p.client_phone || "" : "",
                // What the owner still owes this builder; only the builder sees it.
                receivable_paise: isBuilder ? o?.total || 0 : null,
                receivable_count: isBuilder ? o?.count || 0 : null,
                distance_m: here && hasPoint(p) ? metresBetween(here, p.location.coordinates) : null,
                has_location: hasPoint(p),
                last_money_at: mBy.get(k)?.at || null,
                last_attendance_at: aBy.get(k)?.at || null,
                last_log_at: lBy.get(k)?.at || null,
                is_builder: isBuilder,
            };
        });
        return ok(res, { sites });
    } catch (err) {
        console.error("siteContext error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/finance/split-entry
// { direction, category, amount, status, party_name, description, occurred_on,
//   payment_mode, reference_no,
//   splits: [{ project_id, amount }]          — stated shares, or
//   equal_between: [project_id, ...]          — the bill divided equally }
exports.splitEntry = async (req, res) => {
    try {
        const userId = callerId(req);
        const b = req.body || {};
        if (!["in", "out"].includes(b.direction)) return fail(res, 400, "direction must be 'in' or 'out'");
        if (!b.category) return fail(res, 400, "category is required");

        let total;
        try { total = money.toPaise(b.amount); } catch (e) { return fail(res, 400, e.message); }
        if (total <= 0) return fail(res, 400, "amount must be greater than zero");

        // Work out each site's share in paise.
        let shares = [];
        if (Array.isArray(b.equal_between) && b.equal_between.length) {
            const ids = [...new Set(b.equal_between.map(String))];
            const each = Math.floor(total / ids.length);
            const extra = total - each * ids.length; // the odd paise go to the first sites
            shares = ids.map((id, i) => ({ project_id: id, paise: each + (i < extra ? 1 : 0) }));
        } else if (Array.isArray(b.splits) && b.splits.length) {
            try {
                shares = b.splits.map((s) => ({ project_id: String(s.project_id), paise: money.toPaise(s.amount) }));
            } catch (e) { return fail(res, 400, e.message); }
            if (new Set(shares.map((s) => s.project_id)).size !== shares.length) {
                return fail(res, 400, "Each site can appear once in a split");
            }
        } else {
            return fail(res, 400, "Say which sites share this bill");
        }
        if (shares.length < 2) return fail(res, 400, "A split needs at least two sites — record it on the one site instead");
        if (shares.some((s) => s.paise <= 0)) return fail(res, 400, "Every site's share must be more than zero");
        const sum = shares.reduce((a, s) => a + s.paise, 0);
        if (sum !== total) {
            return fail(res, 400, `The shares add up to ${money.toRupees(sum)}, but the bill is ${money.toRupees(total)}`);
        }

        // Every site must be this builder's own, and still on the books.
        const projects = await Project.find({ _id: { $in: shares.map((s) => s.project_id) }, is_delete: 0 })
            .select("name builder_id").lean();
        if (projects.length !== shares.length) return fail(res, 404, "One of those sites was not found");
        // Money is the builder's book: every site in the split must be theirs.
        if (projects.some((p) => String(p.builder_id) !== String(userId))) {
            return fail(res, 403, "Only the builder of every site in the split can record it");
        }
        const nameOf = new Map(projects.map((p) => [String(p._id), p.name]));

        const group = new mongoose.Types.ObjectId();
        const n = shares.length;
        const docs = shares.map((s, i) => ({
            project_id: s.project_id,
            builder_id: userId,
            direction: b.direction,
            category: b.category,
            amount_paise: s.paise,
            status: ["pending", "settled"].includes(b.status) ? b.status : "pending",
            party_name: b.party_name || "",
            party_phone: b.party_phone || "",
            description: [b.description || "", `Shared bill ${money.toRupees(total)} — ${i + 1} of ${n} sites`]
                .filter(Boolean).join(" · "),
            occurred_on: b.occurred_on ? new Date(b.occurred_on) : new Date(),
            due_date: b.due_date ? new Date(b.due_date) : undefined,
            payment_mode: b.payment_mode || "",
            reference_no: b.reference_no || "",
            source: "manual",
            created_by: userId,
            split_group: group,
            split_total_paise: total,
        }));
        const saved = await LedgerEntry.insertMany(docs);

        const { syncProjectSpent } = require("./ledger");
        await Promise.all(shares.map((s) => syncProjectSpent(new mongoose.Types.ObjectId(s.project_id))));

        return ok(res, {
            split_group: group,
            total_paise: total,
            entries: saved.map((e) => ({
                _id: e._id,
                project_id: e.project_id,
                project_name: nameOf.get(String(e.project_id)) || "",
                amount_paise: e.amount_paise,
            })),
        }, 201);
    } catch (err) {
        if (err.name === "ValidationError") {
            return fail(res, 400, Object.values(err.errors).map((e) => e.message).join("; "));
        }
        console.error("splitEntry error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.metresBetween = metresBetween;
