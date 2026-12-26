/**
 * Put right who is on the books — a worker, whoever holds cash — and a decision
 * tapped by mistake. The rest of the entries are in Controller/entry_edits(_more).
 *
 *   workers    removed (asks first when wages are still owed) and brought back
 *   cash       the holder's name and number; taken off the list (asks first when cash
 *              is still with them); what they spent stays in each site's books
 *   approvals  whoever decided can take it back for 24 hours, unless its extra work
 *              has been paid for
 */
const mongoose = require("mongoose");
const Worker = require("../Model/Worker");
const CashFloat = require("../Model/CashFloat");
const Approval = require("../Model/Approval");
const Project = require("../Model/Project");
const ProjectPayment = require("../Model/ProjectPayment");
const { needsConfirm, refuse, record, softRemove, STAFF_HOURS } = require("../Utils/entryEdit");
const { t: tr, langOf } = require("../Utils/i18n");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });
const T = (req, p, v) => tr(langOf(req), p, v);
const oid = (x) => mongoose.isValidObjectId(x);
const uid = (req) => String((req.user && (req.user.id || req.user._id)) || "");
const wrap = (what, fn) => async (req, res) => {
    try { return await fn(req, res); } catch (err) { console.error(`${what} error:`, err); return fail(res, 500, "Server error"); }
};
const rupees = (p) => `₹${Math.round(Math.abs(p) / 100).toLocaleString("en-IN")}`;

/* ───────────────────────────── workers ───────────────────────────── */

exports.removeWorker = wrap("remove worker", async (req, res) => {
    const w = oid(req.params.id) && await Worker.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 0 });
    if (!w) return fail(res, 404, "Worker not found.");
    const a = (await require("./labour").ledgerOf(uid(req), { workerIds: [w._id] })).get(String(w._id));
    const owed = a ? a.earned - a.paid : 0;
    if (owed) {
        const no = needsConfirm(req, owed > 0
            ? T(req, "{name} is still owed {x}. Remove them from the list? What they earned and were paid stays in the books.", { name: w.name, x: rupees(owed) })
            : T(req, "{name} still has {x} of advance to work off. Remove them from the list? It stays in the books.", { name: w.name, x: rupees(owed) }));
        if (no) return refuse(res, no);
    }
    w.is_delete = 1; w.active = false;
    await w.save();
    return ok(res, { removed: true, id: w._id });
});

exports.restoreWorker = wrap("restore worker", async (req, res) => {
    const w = oid(req.params.id) && await Worker.findOneAndUpdate({ _id: req.params.id, builder_id: uid(req), is_delete: 1 }, { $set: { is_delete: 0, active: true } }, { new: true }).lean();
    return w ? ok(res, w) : fail(res, 404, "Nothing to bring back");
});

/* ───────────────────────────── cash with staff ───────────────────────────── */

const myFloat = async (req, deleted = 0) => (req.user?.role === "builder" && oid(req.params.id) ? CashFloat.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: deleted }) : null);

exports.editFloat = wrap("edit cash holder", async (req, res) => {
    const f = await myFloat(req);
    if (!f) return fail(res, 404, "Float not found");
    const b = req.body || {};
    if (b.holder_name !== undefined) {
        const name = String(b.holder_name).trim().slice(0, 60);
        if (!name) return fail(res, 400, "Who is holding the cash?");
        if (await CashFloat.exists({ builder_id: f.builder_id, holder_name: name, is_delete: 0, _id: { $ne: f._id } })) return fail(res, 409, T(req, "{name} already has cash on the list.", { name }));
        f.holder_name = name;
    }
    if (b.holder_phone !== undefined) f.holder_phone = String(b.holder_phone).trim().slice(0, 15);
    await f.save();
    return ok(res, f);
});

exports.removeFloat = wrap("remove cash holder", async (req, res) => {
    const f = await myFloat(req);
    if (!f) return fail(res, 404, "Float not found");
    const b = (await require("./petty_cash").balances([f._id])).get(String(f._id));
    if (b && b.balance) {
        const no = needsConfirm(req, T(req, "The book says {x} is with {name}. Remove them from the list? What they spent stays in the site's books.", { x: `${b.balance < 0 ? "−" : ""}${rupees(b.balance)}`, name: f.holder_name }));
        if (no) return refuse(res, no);
    }
    f.is_delete = 1;
    await f.save();
    return ok(res, { removed: true, id: f._id });
});

exports.restoreFloat = wrap("restore cash holder", async (req, res) => {
    const f = await myFloat(req, 1);
    if (!f) return fail(res, 404, "Nothing to bring back");
    if (await CashFloat.exists({ builder_id: f.builder_id, holder_name: f.holder_name, is_delete: 0 })) return fail(res, 409, T(req, "{name} already has cash on the list.", { name: f.holder_name }));
    f.is_delete = 0;
    await f.save();
    return ok(res, f);
});

/* ───────────────────────────── a decision taken back ───────────────────────────── */

// POST /api/projects/:pid/approvals/:aid/reopen
exports.reopenApproval = wrap("reopen approval", async (req, res) => {
    const a = oid(req.params.aid) && await Approval.findOne({ _id: req.params.aid, project_id: req.project._id, is_delete: 0 });
    if (!a) return fail(res, 404, "Approval not found");
    if (!["approved", "rejected"].includes(a.status)) return ok(res, a);
    if (String(a.decided_by) !== uid(req)) return fail(res, 403, T(req, "Only whoever decided it can take it back."));
    if (Date.now() - new Date(a.decided_at || 0).getTime() > STAFF_HOURS * 3600e3) return fail(res, 409, T(req, "A decision can be taken back for 24 hours. Raise a new approval for a change now."));
    const was = a.status;
    if (was === "approved" && a.cost_delta) {
        if (a.cost_delta < 0) return fail(res, 409, T(req, "The saving is already taken off the payment plan. Raise a new approval to change it."));
        const pays = await ProjectPayment.find({ project_id: req.project._id, variation_id: a._id, is_delete: 0 });
        if (pays.some((p) => p.status === "paid")) return fail(res, 409, T(req, "The owner has already paid for this extra work, so it can't be taken back."));
        for (const p of pays) { await softRemove(p, req); await require("./ledger").mirrorProjectPayment(p, req.project); }
        await Project.updateOne({ _id: req.project._id }, { $inc: { budget: -a.cost_delta } });
        await require("./ledger").syncProjectSpent(req.project._id);
    }
    record(a, { status: [was, "pending"] }, req);
    Object.assign(a, { status: "pending", decided_by: null, decided_at: null, decision_note: "" });
    await a.save();
    require("../Utils/realtime").emitToProject(req.project._id, "approval:decided", { approval: a });
    return ok(res, a);
});

/* ───────────────────────────── a supplier, a wage rate: Undo ───────────────────────────── */

const bringBack = (model) => wrap("bring back", async (req, res) => {
    const d = oid(req.params.id) && await require(`../Model/${model}`).findOneAndUpdate({ _id: req.params.id, builder_id: uid(req), is_delete: 1 }, { $set: { is_delete: 0 } }, { new: true }).lean();
    return d ? ok(res, d) : fail(res, 404, "Nothing to bring back");
});
exports.restoreVendor = bringBack("VendorLink");
exports.restoreWageRate = bringBack("WageRate");
