const mongoose    = require("mongoose");
const CashFloat   = require("../Model/CashFloat");
const CashMove    = require("../Model/CashMove");
const Project     = require("../Model/Project");
const User        = require("../Model/User");
const LedgerEntry = require("../Model/LedgerEntry");
const money       = require("../Utils/money");
const { checkFiles, storeFiles, UploadError } = require("../Utils/upload");

const ok   = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });
const uid  = (req) => String(req.user?.id || req.user?._id);
const oid  = (v) => (mongoose.isValidObjectId(v) ? new mongoose.Types.ObjectId(String(v)) : null);

/**
 * Cash with staff — the supervisor's float.
 *
 * The builder hands ₹20,000 to the supervisor; it goes on nails, binding wire,
 * water, a lorry unloading. Each spend is logged with a photo of the bill and
 * the site it was for, and lands in that site's books at once. The builder
 * sees the balance, ticks spends as fine or asks about one, and when the cash
 * is counted the difference is recorded — not argued about later.
 *
 * Giving and returning cash is a transfer between the builder and his own
 * person, so it is not a site expense; only spends reach the ledger.
 */

const OUT = ["material_bill", "labour_wage", "transport", "equipment_rent", "permit_fee", "expense"];

function dayOf(s) {
    if (!s) {
        const n = new Date(Date.now() + 5.5 * 3600 * 1000);
        return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 12));
    }
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s).trim());
    if (!m) return null;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
    return d.getUTCMonth() === +m[2] - 1 && d.getTime() <= Date.now() + 18 * 3600 * 1000 ? d : null;
}
function paiseOf(v, what) {
    const p = money.toPaise(typeof v === "number" ? v : String(v ?? ""));
    if (p <= 0) throw new Error(`${what} must be more than zero`);
    return p;
}

/** Book balance and counts for a set of floats. */
async function balances(floatIds) {
    const rows = await CashMove.aggregate([
        { $match: { float_id: { $in: floatIds }, is_delete: 0 } },
        { $group: {
            _id: { f: "$float_id", k: "$kind" },
            paise: { $sum: "$amount_paise" }, diff: { $sum: "$difference_paise" },
            unreviewed: { $sum: { $cond: [{ $and: [{ $eq: ["$kind", "spent"] }, { $eq: ["$review.status", "pending"] }] }, 1, 0] } },
            queried: { $sum: { $cond: [{ $and: [{ $eq: ["$kind", "spent"] }, { $eq: ["$review.status", "query"] }] }, 1, 0] } },
            last: { $max: "$date" },
        } },
    ]);
    const m = new Map();
    for (const r of rows) {
        const k = String(r._id.f);
        if (!m.has(k)) m.set(k, { given: 0, spent: 0, returned: 0, difference: 0, unreviewed: 0, queried: 0, last: null });
        const b = m.get(k);
        if (r._id.k === "counted") b.difference += r.diff;
        else b[r._id.k] += r.paise;
        b.unreviewed += r.unreviewed; b.queried += r.queried;
        if (!b.last || r.last > b.last) b.last = r.last;
    }
    for (const b of m.values()) b.balance = b.given - b.spent - b.returned + b.difference;
    return m;
}

/** The float, if the caller is its builder or its holder. */
async function floatFor(req, id, { builderOnly = false } = {}) {
    const f = oid(id) && await CashFloat.findOne({ _id: id, is_delete: 0 }).lean();
    if (!f) return { error: [404, "Float not found"] };
    const me = uid(req);
    const isBuilder = String(f.builder_id) === me;
    const isHolder = f.holder_user_id && String(f.holder_user_id) === me;
    if (!isBuilder && !(isHolder && !builderOnly)) return { error: [403, builderOnly ? "Only the builder can do that." : "This isn't your float."] };
    return { f, isBuilder, isHolder };
}

const shape = (f, b) => ({
    id: f._id, holder_name: f.holder_name, holder_phone: f.holder_phone, holder_user_id: f.holder_user_id, active: f.active,
    given_paise: b?.given || 0, spent_paise: b?.spent || 0, returned_paise: b?.returned || 0, difference_paise: b?.difference || 0,
    balance_paise: b?.balance || 0, unreviewed: b?.unreviewed || 0, queried: b?.queried || 0, last_move: b?.last || null,
});

// GET /api/cash/floats — the builder sees every float; field staff see their own
exports.list = async (req, res) => {
    try {
        const me = uid(req);
        const q = req.user?.role === "builder" ? { builder_id: me, is_delete: 0 } : { holder_user_id: me, is_delete: 0 };
        const fs = await CashFloat.find(q).sort({ active: -1, holder_name: 1 }).lean();
        const b = await balances(fs.map((f) => f._id));
        const floats = fs.map((f) => shape(f, b.get(String(f._id))));
        return ok(res, {
            floats,
            total_with_staff_paise: floats.reduce((t, f) => t + f.balance_paise, 0),
            to_review: floats.reduce((t, f) => t + f.unreviewed, 0),
        });
    } catch (err) {
        console.error("cash list error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/cash/floats { holder_name, holder_phone?, holder_user_id? }   (builder)
exports.create = async (req, res) => {
    try {
        if (req.user?.role !== "builder") return fail(res, 403, "Only the builder gives out cash.");
        const b = req.body || {};
        const name = String(b.holder_name || "").trim().slice(0, 60);
        if (!name) return fail(res, 400, "Who is holding the cash?");
        let holderUser = null;
        if (b.holder_user_id) {
            holderUser = oid(b.holder_user_id) && await User.findById(b.holder_user_id).select("_id").lean();
            if (!holderUser) return fail(res, 400, "That team member wasn't found");
        }
        const dup = await CashFloat.findOne({ builder_id: uid(req), holder_name: name, is_delete: 0 }).lean();
        if (dup) return fail(res, 409, `${name} already has a float — add cash to it instead.`);
        const f = await CashFloat.create({
            builder_id: uid(req), holder_name: name, holder_phone: String(b.holder_phone || "").slice(0, 15),
            holder_user_id: holderUser?._id || null, created_by: uid(req),
        });
        return ok(res, shape(f.toObject(), null), 201);
    } catch (err) {
        console.error("cash create error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/cash/floats/:id?from=&to= — the statement both sides read
exports.statement = async (req, res) => {
    try {
        const r = await floatFor(req, req.params.id);
        if (r.error) return fail(res, ...r.error);
        const moves = await CashMove.find({ float_id: r.f._id, is_delete: 0 }).sort({ date: 1, createdAt: 1 }).lean();
        const names = new Map((await Project.find({ _id: { $in: moves.map((m) => m.project_id).filter(Boolean) } }).select("name").lean()).map((p) => [String(p._id), p.name]));
        let run = 0;
        const lines = moves.map((m) => {
            const delta = m.kind === "given" ? m.amount_paise : m.kind === "counted" ? m.difference_paise : -m.amount_paise;
            run += delta;
            return { ...m, project_name: m.project_id ? names.get(String(m.project_id)) || "" : "", delta_paise: delta, balance_paise: run };
        }).reverse();
        const b = (await balances([r.f._id])).get(String(r.f._id));
        return ok(res, { float: shape(r.f, b), lines, can_review: r.isBuilder });
    } catch (err) {
        console.error("cash statement error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/cash/floats/:id/give { amount, date?, mode?, note? }   (builder)
// POST /api/cash/floats/:id/return { amount, date?, note? }        (builder)
async function transfer(req, res, kind) {
    try {
        const r = await floatFor(req, req.params.id, { builderOnly: true });
        if (r.error) return fail(res, ...r.error);
        const b = req.body || {};
        let p;
        try { p = paiseOf(b.amount, "Amount"); } catch (e) { return fail(res, 400, e.message); }
        const day = dayOf(b.date);
        if (!day) return fail(res, 400, "date must be today or earlier, like 2026-12-04");
        if (kind === "returned") {
            const bal = (await balances([r.f._id])).get(String(r.f._id))?.balance || 0;
            if (p > bal) return fail(res, 409, `${r.f.holder_name} holds ${money.formatRupees(bal)} — can't return more than that.`);
        }
        const m = await CashMove.create({
            float_id: r.f._id, builder_id: r.f.builder_id, kind, amount_paise: p, date: day,
            payment_mode: ["cash", "upi", "bank_transfer"].includes(b.mode) ? b.mode : "cash",
            note: String(b.note || "").slice(0, 200), created_by: uid(req),
        });
        const bal = (await balances([r.f._id])).get(String(r.f._id));
        return ok(res, { move: m, float: shape(r.f, bal) }, 201);
    } catch (err) {
        console.error(`cash ${kind} error:`, err);
        return fail(res, 500, "Server error");
    }
}
exports.give = (req, res) => transfer(req, res, "given");
exports.giveBack = (req, res) => transfer(req, res, "returned");

/** Post a spend to its site's books (or retire it). */
async function mirrorSpend(m, f) {
    if (m.is_delete) {
        await LedgerEntry.updateOne({ source: "petty_cash", source_ref: m._id }, { $set: { is_delete: 1 } });
    } else {
        await LedgerEntry.findOneAndUpdate(
            { source: "petty_cash", source_ref: m._id },
            {
                $set: {
                    project_id: m.project_id, builder_id: m.builder_id, direction: "out", category: m.category, status: "settled",
                    amount_paise: m.amount_paise, amount: money.toRupees(m.amount_paise), party_name: f.holder_name,
                    description: `${m.note || "Site expense"} (cash with ${f.holder_name})`, occurred_on: m.date, settled_on: m.date,
                    payment_mode: "cash", attachments: m.photos || [], source: "petty_cash", source_ref: m._id, created_by: m.created_by, is_delete: 0,
                },
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
    }
    await require("./ledger").syncProjectSpent(m.project_id);
}

// POST /api/cash/floats/:id/spend { amount, project_id, category?, note, photos?, date? }   (holder or builder)
exports.spend = async (req, res) => {
    try {
        const r = await floatFor(req, req.params.id);
        if (r.error) return fail(res, ...r.error);
        const b = req.body || {};
        let p;
        try { p = paiseOf(b.amount, "Amount"); } catch (e) { return fail(res, 400, e.message); }
        const note = String(b.note || "").trim().slice(0, 200);
        if (!note) return fail(res, 400, 'Say what it was for, e.g. "Binding wire 5 kg"');
        const project = oid(b.project_id) && await Project.findOne({ _id: b.project_id, builder_id: r.f.builder_id, is_delete: 0 }).select("_id name").lean();
        if (!project) return fail(res, 400, "Pick the site it was spent on");
        const category = OUT.includes(b.category) ? b.category : "expense";
        const day = dayOf(b.date);
        if (!day) return fail(res, 400, "date must be today or earlier, like 2026-12-04");
        let photos;
        try { photos = checkFiles(b.photos, { max: 3 }); } catch (e) { if (e instanceof UploadError) return fail(res, 400, e.message); throw e; }
        const bal = (await balances([r.f._id])).get(String(r.f._id))?.balance || 0;
        // spending more than is held happens (own money first) — allowed, but flagged on the float
        const urls = await storeFiles(photos, `bricksagent/cash/${r.f._id}`);
        const m = await CashMove.create({
            float_id: r.f._id, builder_id: r.f.builder_id, kind: "spent", amount_paise: p, date: day,
            project_id: project._id, category, note, photos: urls, created_by: uid(req),
            review: { status: r.isBuilder ? "ok" : "pending", by: r.isBuilder ? uid(req) : undefined, at: r.isBuilder ? new Date() : undefined },
        });
        await mirrorSpend(m, r.f);
        const after = (await balances([r.f._id])).get(String(r.f._id));
        return ok(res, {
            move: m, float: shape(r.f, after),
            warning: p > bal ? `This is more than the ${money.formatRupees(bal)} ${r.f.holder_name} was holding — the float is now in minus.` : null,
        }, 201);
    } catch (err) {
        console.error("cash spend error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/cash/floats/:id/count { counted, note? } — the cash in hand was counted
exports.count = async (req, res) => {
    try {
        const r = await floatFor(req, req.params.id);
        if (r.error) return fail(res, ...r.error);
        let counted;
        try { counted = money.toPaise(String(req.body?.counted ?? "")); } catch (e) { return fail(res, 400, `Counted: ${e.message}`); }
        if (counted < 0) return fail(res, 400, "Counted cash can't be negative");
        const bal = (await balances([r.f._id])).get(String(r.f._id))?.balance || 0;
        const diff = counted - bal;
        const m = await CashMove.create({
            float_id: r.f._id, builder_id: r.f.builder_id, kind: "counted", amount_paise: counted, difference_paise: diff,
            date: dayOf(), note: String(req.body?.note || "").slice(0, 200), created_by: uid(req),
        });
        return ok(res, {
            move: m, book_paise: bal, counted_paise: counted, difference_paise: diff,
            message: diff === 0 ? "Cash matches the book." : diff < 0 ? `${money.formatRupees(-diff)} short of the book.` : `${money.formatRupees(diff)} more than the book.`,
        }, 201);
    } catch (err) {
        console.error("cash count error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /api/cash/moves/:mid/review { status: ok|query, note? }   (builder)
exports.review = async (req, res) => {
    try {
        const m = oid(req.params.mid) && await CashMove.findOne({ _id: req.params.mid, is_delete: 0 });
        if (!m || String(m.builder_id) !== uid(req)) return fail(res, 404, "Entry not found");
        if (m.kind !== "spent") return fail(res, 400, "Only spends are reviewed");
        const st = req.body?.status;
        if (!["ok", "query"].includes(st)) return fail(res, 400, "status must be ok or query");
        const note = String(req.body?.note || "").trim().slice(0, 200);
        if (st === "query" && !note) return fail(res, 400, "Say what you want to know about this spend");
        m.review = { status: st, note, by: uid(req), at: new Date() };
        await m.save();
        return ok(res, m);
    } catch (err) {
        console.error("cash review error:", err);
        return fail(res, 500, "Server error");
    }
};

// DELETE /api/cash/moves/:mid — a wrong entry (builder; or the holder, for their own unreviewed spend)
exports.remove = async (req, res) => {
    try {
        const m = oid(req.params.mid) && await CashMove.findOne({ _id: req.params.mid, is_delete: 0 });
        if (!m) return fail(res, 404, "Entry not found");
        const f = await CashFloat.findById(m.float_id).lean();
        const me = uid(req);
        const isBuilder = String(m.builder_id) === me;
        const ownSpend = String(m.created_by) === me && m.kind === "spent" && m.review?.status !== "ok";
        if (!isBuilder && !ownSpend) return fail(res, 403, "Only the builder can remove this.");
        m.is_delete = 1;
        await m.save();
        if (m.kind === "spent") await mirrorSpend(m, f);
        return ok(res, { removed: true });
    } catch (err) {
        console.error("cash remove error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.mirrorSpend = mirrorSpend;
module.exports.balances = balances;
