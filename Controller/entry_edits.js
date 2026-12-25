/**
 * Edit, delete and Undo for the entries a builder (or their site staff) makes —
 * one set of rules (Utils/entryEdit), each entry's knock-ons worked out again:
 *
 *   daily log      its feed post is rewritten; its wages re-priced (or taken off)
 *   feed post      text and photos (a daily log's post is changed through the log)
 *   owner payment  amount, due date, name, stage link, "not paid after all";
 *                  its line in the books follows
 *   money entry    every field, with history; a bill split across sites changes
 *                  together; an entry made from something else (wages, a stage
 *                  payment, a delivery's bill) is changed at its source
 *   stock entry    quantity, date, supplier, challan, note; a delivery's bill follows
 *   attendance     clear a day — its wages come off, a daily log's count takes over
 *   AI document    a plan, estimate, report or quotation can be removed
 *
 * Every change is recorded on the entry (who, when, before → after); a delete is
 * soft, and POST …/restore is the app's Undo.
 */
const mongoose = require("mongoose");
const DailyLog = require("../Model/DailyLog");
const ProjectUpdate = require("../Model/ProjectUpdate");
const ProjectPayment = require("../Model/ProjectPayment");
const LedgerEntry = require("../Model/LedgerEntry");
const MaterialMove = require("../Model/MaterialMove");
const AiArtifact = require("../Model/AiArtifact");
const Attendance = require("../Model/Attendance");
const money = require("../Utils/money");
const { canChange, applyEdit, record, softRemove, restore, needsConfirm, refuse } = require("../Utils/entryEdit");
const { t: tr, langOf } = require("../Utils/i18n");
const { emitToProject } = require("../Utils/realtime");
const { planHome } = require("../Utils/planHome");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });
const T = (req, p, v) => tr(langOf(req), p, v);
const ledger = () => require("./ledger");

/** The entry on this project, or null. `deleted` finds a soft-deleted one (for Undo). */
async function find(Model, req, id, { deleted = false } = {}) {
    if (!mongoose.isValidObjectId(id)) return null;
    return Model.findOne({ _id: id, ...planHome(req.project), is_delete: deleted ? 1 : 0 });
}
const dateOf = (v) => (v == null || v === "" ? undefined : !isNaN(Date.parse(v)) ? new Date(v) : undefined);
const str = (n) => (v) => (v == null ? undefined : String(v).trim().slice(0, n));

/* ───────────────────────────── daily logs ───────────────────────────── */

const LOG_FIELDS = ["weather", "labour", "materials", "work_done", "issues", "images", "stage"];

/** The daily log's post on the feed, written again from the log. */
async function rewriteLogPost(log) {
    const day = new Date(log.log_date).toISOString().slice(0, 10);
    const trades = (log.labour || []).filter((l) => l.count).map((l) => `${l.trade} × ${l.count}`).join(", ") || "no labour recorded";
    const parts = [log.work_done || `Daily log for ${day}.`, `Weather: ${log.weather}. Labour: ${trades} (${log.total_workers || 0} workers).`];
    if ((log.materials || []).length) parts.push("Materials: " + log.materials.map((m) => `${m.name} ${m.quantity}`.trim()).join(", "));
    if (log.issues) parts.push(`Issues: ${log.issues}`);
    await ProjectUpdate.updateOne({ daily_log_id: log._id }, { $set: {
        title: `Daily log — ${day}`, description: parts.join("\n"), images: log.images || [],
        category: log.issues || ["rain", "storm"].includes(log.weather) ? "delay" : "progress",
        is_delete: log.is_delete ? 1 : 0,
    } });
}

/** The log's wages, priced again (taken off first, so a log with no labour left books nothing). */
async function repriceLog(log, project) {
    await LedgerEntry.updateOne({ source: "daily_log", source_ref: log._id }, { $set: { is_delete: 1 } });
    const wages = log.is_delete ? null : await ledger().accrueWagesForLog(log, project);
    await require("../Utils/labourBooks").reconcileLabour(project._id);
    await ledger().syncProjectSpent(project._id);
    return wages;
}

exports.editLog = async (req, res) => {
    try {
        const log = await find(DailyLog, req, req.params.lid);
        if (!log) return fail(res, 404, "Log not found");
        const no = canChange(req, log, "author_id");
        if (no) return refuse(res, no);
        const changes = applyEdit(log, req.body, LOG_FIELDS, req, (k, v) => {
            if (k === "labour" || k === "materials" || k === "images") return Array.isArray(v) ? v : undefined;
            return v == null ? undefined : String(v).slice(0, 4000);
        });
        if (!changes) return ok(res, log);
        await log.save();
        await rewriteLogPost(log);
        const wages = await repriceLog(log, req.project);
        emitToProject(req.project._id, "log:edited", { id: log._id });
        return ok(res, { ...log.toObject(), wages });
    } catch (err) {
        console.error("edit log error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.removeLog = async (req, res) => {
    try {
        const log = await find(DailyLog, req, req.params.lid);
        if (!log) return fail(res, 404, "Log not found");
        const no = canChange(req, log, "author_id");
        if (no) return refuse(res, no);
        await softRemove(log, req);
        await rewriteLogPost(log);
        await repriceLog(log, req.project);
        return ok(res, { removed: true, id: log._id });
    } catch (err) {
        console.error("remove log error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreLog = async (req, res) => {
    try {
        const log = await find(DailyLog, req, req.params.lid, { deleted: true });
        if (!log) return fail(res, 404, "Nothing to bring back");
        const no = canChange(req, log, "author_id");
        if (no) return refuse(res, no);
        const clash = await DailyLog.findOne({ project_id: log.project_id, log_date: log.log_date, author_id: log.author_id, is_delete: 0 }).select("_id").lean();
        if (clash) return fail(res, 409, "A log for that day has been posted since — edit that one.");
        await restore(log);
        await rewriteLogPost(log);
        const wages = await repriceLog(log, req.project);
        return ok(res, { ...log.toObject(), wages });
    } catch (err) {
        console.error("restore log error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── feed posts ───────────────────────────── */

exports.editUpdate = async (req, res) => {
    try {
        const u = await find(ProjectUpdate, req, req.params.uid);
        if (!u) return fail(res, 404, "Post not found");
        if (u.daily_log_id) return fail(res, 409, T(req, "This post is the daily log's — edit the log and it follows."), { source: "daily_log", source_id: u.daily_log_id });
        const no = canChange(req, u, "author_id");
        if (no) return refuse(res, no);
        const changes = applyEdit(u, req.body, ["title", "description", "category", "images"], req, (k, v) => {
            if (k === "images") return Array.isArray(v) ? v.filter((x) => (u.images || []).includes(x)) : undefined;   // photos can be taken out, not swapped
            if (k === "title") { const s = String(v || "").trim().slice(0, 160); return s || undefined; }
            if (k === "category") return ["progress", "delay", "issue", "milestone", "general"].includes(v) ? v : undefined;
            return v == null ? undefined : String(v).slice(0, 4000);
        });
        if (changes) { await u.save(); emitToProject(req.project._id, "update:edited", { update: u }); }
        return ok(res, u);
    } catch (err) {
        console.error("edit update error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.removeUpdate = async (req, res) => {
    try {
        const u = await find(ProjectUpdate, req, req.params.uid);
        if (!u) return fail(res, 404, "Post not found");
        if (u.daily_log_id) return fail(res, 409, T(req, "This post is the daily log's — delete the log and it goes too."), { source: "daily_log", source_id: u.daily_log_id });
        const no = canChange(req, u, "author_id");
        if (no) return refuse(res, no);
        await softRemove(u, req);
        emitToProject(req.project._id, "update:removed", { id: u._id });
        return ok(res, { removed: true, id: u._id });
    } catch (err) {
        console.error("remove update error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreUpdate = async (req, res) => {
    try {
        const u = await find(ProjectUpdate, req, req.params.uid, { deleted: true });
        if (!u) return fail(res, 404, "Nothing to bring back");
        const no = canChange(req, u, "author_id");
        if (no) return refuse(res, no);
        await restore(u);
        return ok(res, u);
    } catch (err) {
        console.error("restore update error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── owner payments ───────────────────────────── */

exports.editPayment = async (req, res) => {
    try {
        const p = await find(ProjectPayment, req, req.params.payId);
        if (!p) return fail(res, 404, "Payment not found");
        const b = req.body || {};
        // "not paid after all": back to asked-for, the receipt kept in the history
        if (b.undo_paid) {
            if (p.status !== "paid") return fail(res, 409, "This payment isn't marked paid.");
            const c = needsConfirm(req, T(req, "Mark {amount} as not received? The receipt stays in this payment's history.", { amount: money.formatRupees(money.toPaise(String(p.amount))) }));
            if (c) return refuse(res, c);
            record(p, { status: ["paid", "pending"], paid_at: [p.paid_at || null, null], paid_mode: [p.paid_mode || "", ""], paid_ref: [p.paid_ref || "", ""] }, req);
            p.status = "pending"; p.paid_at = undefined; p.paid_offline = false; p.paid_mode = ""; p.paid_ref = "";
            await p.save();
            await ledger().mirrorProjectPayment(p, req.project);
            await ledger().syncProjectSpent(req.project._id);
            return ok(res, p);
        }
        let amountTo;
        if (b.amount != null) {
            try { amountTo = money.toRupees(money.toPaise(String(b.amount))); } catch (e) { return fail(res, 400, e.message); }
            if (!(amountTo > 0)) return fail(res, 400, "Amount must be more than zero.");
            if (p.status === "paid" && amountTo !== p.amount) {
                const c = needsConfirm(req, T(req, "The owner has already paid this. Change the amount on the receipt anyway?"));
                if (c) return refuse(res, c);
            }
        }
        let phaseIndex;
        if ("phase_key" in b) {
            const phases = req.project.phases || [];
            const i = b.phase_key ? phases.findIndex((s) => s.key === b.phase_key) : -1;
            if (b.phase_key && i < 0) return fail(res, 400, "Pick one of the site's stages.");
            phaseIndex = i >= 0 ? i : null;
        }
        const changes = applyEdit(p, { ...b, amount: amountTo, phase_index: phaseIndex }, ["amount", "due_date", "purpose", "stage_name", "notes", "phase_key", "phase_index", "auto_raise"], req, (k, v) => {
            if (k === "amount") return v;
            if (k === "due_date") return dateOf(v);
            if (k === "purpose" || k === "stage_name") { const s = String(v || "").trim().slice(0, 80); return s || undefined; }
            if (k === "notes") return v == null ? undefined : String(v).slice(0, 500);
            if (k === "phase_key") return v || null;
            if (k === "phase_index") return v === undefined ? undefined : v;
            if (k === "auto_raise") return v == null ? undefined : !!v;
            return v;
        });
        if (changes) {
            await p.save();
            await ledger().mirrorProjectPayment(p, req.project);
            await ledger().syncProjectSpent(req.project._id);
        }
        return ok(res, p);
    } catch (err) {
        console.error("edit payment error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.removePayment = async (req, res) => {
    try {
        const p = await find(ProjectPayment, req, req.params.payId);
        if (!p) return fail(res, 404, "Payment not found");
        if (p.status === "paid") {
            const c = needsConfirm(req, T(req, "The owner has paid this — deleting takes the money received out of the books. Delete anyway?"));
            if (c) return refuse(res, c);
        }
        await softRemove(p, req);
        await ledger().mirrorProjectPayment(p, req.project);
        await ledger().syncProjectSpent(req.project._id);
        return ok(res, { removed: true, id: p._id });
    } catch (err) {
        console.error("remove payment error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restorePayment = async (req, res) => {
    try {
        const p = await find(ProjectPayment, req, req.params.payId, { deleted: true });
        if (!p) return fail(res, 404, "Nothing to bring back");
        await restore(p);
        await ledger().mirrorProjectPayment(p, req.project);
        await ledger().syncProjectSpent(req.project._id);
        return ok(res, p);
    } catch (err) {
        console.error("restore payment error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── money entries ───────────────────────────── */

const SOURCE_SAYS = {
    daily_log: "These wages come from a daily log — edit the log and they follow.",
    attendance: "These wages come from attendance — change the day's attendance and they follow.",
    piece_rate: "These wages come from a measured work contract — change it in Labour.",
    project_payment: "This is an owner payment — change it in the payment plan.",
    material_receipt: "This bill came with a delivery — edit the delivery in Site stock and it follows.",
    catch_up: "This came in with the opening balances — change it from the site's catch-up.",
    wage_payment: "This is a wage payment — change it in Labour → Pay.",
    petty_cash: "This came from cash with staff — change it there.",
};
const ENTRY_FIELDS = ["category", "amount_paise", "status", "party_name", "party_phone", "description", "line_items", "occurred_on", "due_date", "payment_mode", "reference_no", "settled_on"];

exports.editEntry = async (req, res) => {
    try {
        const e = await find(LedgerEntry, req, req.params.entryId);
        if (!e) return fail(res, 404, "Entry not found");
        if (e.source && e.source !== "manual") return fail(res, 409, T(req, SOURCE_SAYS[e.source] || "This entry comes from another record — change it there."), { source: e.source, source_id: e.source_ref || null });
        const b = { ...(req.body || {}) };
        if (b.amount != null && b.amount !== "") {
            try { b.amount_paise = money.toPaise(String(b.amount)); } catch (err) { return fail(res, 400, err.message); }
            if (!(b.amount_paise > 0)) return fail(res, 400, "amount must be greater than zero");
        }
        if (e.split_group && b.amount_paise != null && b.amount_paise !== e.amount_paise) {
            return fail(res, 409, T(req, "This bill is split across sites — delete it and split it again with the new amount."));
        }
        const moneyMoved = e.status === "settled" && ((b.amount_paise != null && b.amount_paise !== e.amount_paise) || (b.status && b.status !== "settled"));
        if (moneyMoved) {
            const c = needsConfirm(req, T(req, "This money has already moved. Change it anyway? The change is kept in its history."));
            if (c) return refuse(res, c);
        }
        const clean = (k, v) => {
            if (k === "amount_paise") return v == null ? undefined : v;
            if (k === "status") return ["pending", "settled", "cancelled"].includes(v) ? v : undefined;
            if (k === "occurred_on" || k === "due_date" || k === "settled_on") return dateOf(v);
            if (k === "line_items") return Array.isArray(v) ? v : undefined;
            return v == null ? undefined : String(v).trim().slice(0, 500);
        };
        const changes = applyEdit(e, b, ENTRY_FIELDS, req, clean);
        if (changes) {
            if (changes.amount_paise) e.amount = money.toRupees(e.amount_paise);
            if (changes.status && e.status === "settled" && !e.settled_on) e.settled_on = new Date();
            await e.save();
            // the other sites' parts of a split bill take the same words and dates
            if (e.split_group) {
                const shared = Object.fromEntries(Object.keys(changes).filter((k) => !["amount_paise", "line_items"].includes(k)).map((k) => [k, e[k]]));
                if (Object.keys(shared).length) {
                    const parts = await LedgerEntry.find({ split_group: e.split_group, _id: { $ne: e._id }, is_delete: 0 });
                    for (const part of parts) { Object.assign(part, shared); record(part, Object.fromEntries(Object.keys(shared).map((k) => [k, changes[k]])), req); await part.save(); await ledger().syncProjectSpent(part.project_id); }
                }
            }
            await ledger().syncProjectSpent(req.project._id);
        }
        return ok(res, e);
    } catch (err) {
        if (err.name === "ValidationError") return fail(res, 400, Object.values(err.errors).map((x) => x.message).join("; "));
        console.error("edit entry error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.removeEntry = async (req, res) => {
    try {
        const e = await find(LedgerEntry, req, req.params.entryId);
        if (!e) return fail(res, 404, "Entry not found");
        if (e.source && e.source !== "manual") return fail(res, 409, T(req, SOURCE_SAYS[e.source] || "This entry comes from another record — change it there."), { source: e.source, source_id: e.source_ref || null });
        const parts = e.split_group ? await LedgerEntry.find({ split_group: e.split_group, is_delete: 0 }) : [e];
        if (e.status === "settled" || parts.length > 1) {
            const c = needsConfirm(req, parts.length > 1
                ? T(req, "This bill is split across {n} sites — deleting removes it from all of them. Delete?", { n: parts.length })
                : T(req, "This money has already moved — deleting takes it out of the books. Delete anyway?"));
            if (c) return refuse(res, c);
        }
        for (const part of parts) { await softRemove(part, req); await ledger().syncProjectSpent(part.project_id); }
        return ok(res, { removed: true, ids: parts.map((x) => x._id) });
    } catch (err) {
        console.error("remove entry error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreEntry = async (req, res) => {
    try {
        const e = await find(LedgerEntry, req, req.params.entryId, { deleted: true });
        if (!e) return fail(res, 404, "Nothing to bring back");
        const parts = e.split_group ? await LedgerEntry.find({ split_group: e.split_group, is_delete: 1, deleted_at: e.deleted_at }) : [e];
        for (const part of parts) { await restore(part); await ledger().syncProjectSpent(part.project_id); }
        return ok(res, e);
    } catch (err) {
        console.error("restore entry error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── stock entries ───────────────────────────── */

exports.editMove = async (req, res) => {
    try {
        const m = await find(MaterialMove, req, req.params.mid);
        if (!m) return fail(res, 404, "Entry not found");
        const no = canChange(req, m);
        if (no) return refuse(res, no);
        const b = req.body || {};
        if (b.qty != null && !(Number(b.qty) > 0 && Number(b.qty) <= 1e7)) return fail(res, 400, "Quantity must be more than zero");
        const day = b.date != null ? (/^\d{4}-\d{2}-\d{2}$/.test(String(b.date)) ? new Date(`${b.date}T12:00:00Z`) : null) : undefined;
        if (day === null) return fail(res, 400, "date must be like 2026-12-04");
        if (day && day.getTime() > Date.now() + 18 * 3600e3) return fail(res, 400, "That date is in the future");
        // the delivery's bill follows its quantity, at the same rate (or the new amount given)
        const bill = m.ledger_entry_id ? await LedgerEntry.findOne({ _id: m.ledger_entry_id, is_delete: 0 }) : null;
        let billPaise = null;
        if (bill && (b.qty != null || (b.bill_amount != null && b.bill_amount !== ""))) {
            try {
                billPaise = b.bill_amount != null && b.bill_amount !== "" ? money.toPaise(String(b.bill_amount))
                    : Math.round((bill.amount_paise / m.qty) * Number(b.qty));
            } catch (e) { return fail(res, 400, `Bill: ${e.message}`); }
            if (req.projectRole !== "builder" && billPaise !== bill.amount_paise) return fail(res, 403, "Only the builder changes the supplier's bill.");
            if (bill.status === "settled" && billPaise !== bill.amount_paise) {
                const c = needsConfirm(req, T(req, "This delivery's bill is already paid — change the bill to {amount}?", { amount: money.formatRupees(billPaise) }));
                if (c) return refuse(res, c);
            }
        }
        const changes = applyEdit(m, { ...b, date: day }, ["qty", "date", "party", "challan_no", "note"], req, (k, v) => {
            if (k === "qty") return v == null ? undefined : Math.round(Number(v) * 1000) / 1000;
            if (k === "date") return v || undefined;
            return v == null ? undefined : String(v).trim().slice(0, k === "note" ? 200 : 80);
        });
        if (changes) {
            await m.save();
            // a move between two sites: the other side moves the same
            if (m.pair_id) {
                const other = await MaterialMove.findOne({ pair_id: m.pair_id, _id: { $ne: m._id }, is_delete: 0 });
                if (other) { const c2 = {}; for (const k of ["qty", "date", "note"]) if (changes[k]) { other[k] = m[k]; c2[k] = changes[k]; } if (Object.keys(c2).length) { record(other, c2, req); await other.save(); } }
            }
        }
        if (bill && (billPaise != null || changes)) {
            const bc = {};
            if (billPaise != null && billPaise !== bill.amount_paise) {
                bc.amount_paise = [bill.amount_paise, billPaise];
                bill.amount_paise = billPaise; bill.amount = money.toRupees(billPaise);
                bill.line_items = [{ name: m.label, qty: m.qty, unit: m.unit, rate_paise: Math.round(billPaise / m.qty), amount_paise: billPaise, rate: money.toRupees(Math.round(billPaise / m.qty)), amount: money.toRupees(billPaise) }];
            }
            if (changes && changes.party) { bc.party_name = [bill.party_name, m.party]; bill.party_name = m.party; }
            if (changes && changes.date) { bc.occurred_on = [bill.occurred_on, m.date]; bill.occurred_on = m.date; }
            bill.description = `${m.label} — ${m.qty} ${m.unit}${m.challan_no ? ` (DC ${m.challan_no})` : ""}`;
            if (Object.keys(bc).length) record(bill, bc, req);
            await bill.save();
            await ledger().syncProjectSpent(req.project._id);
        }
        return ok(res, { move: m, bill: bill ? { amount: bill.amount, status: bill.status } : null });
    } catch (err) {
        console.error("edit move error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreMove = async (req, res) => {
    try {
        const m = await find(MaterialMove, req, req.params.mid, { deleted: true });
        if (!m) return fail(res, 404, "Nothing to bring back");
        const q = m.pair_id ? { pair_id: m.pair_id } : m.work?.batch_id ? { "work.batch_id": m.work.batch_id } : { _id: m._id };
        await MaterialMove.updateMany({ ...q, is_delete: 1 }, { $set: { is_delete: 0, deleted_at: null, deleted_by: null } });
        if (m.ledger_entry_id) {
            await LedgerEntry.updateOne({ _id: m.ledger_entry_id, is_delete: 1, status: "pending" }, { $set: { is_delete: 0, deleted_at: null } });
            await ledger().syncProjectSpent(req.project._id);
        }
        return ok(res, { restored: true, id: m._id });
    } catch (err) {
        console.error("restore move error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── attendance ───────────────────────────── */

// DELETE /:pid/attendance/:date   (YYYY-MM-DD) — clear the day: its wages come off,
// and a daily log's headcount for that day counts instead
exports.clearAttendanceDay = async (req, res) => {
    try {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(req.params.date));
        if (!m) return fail(res, 400, "date must be like 2026-12-04");
        const from = new Date(`${req.params.date}T00:00:00+05:30`), to = new Date(from.getTime() + 864e5);
        const marks = await Attendance.find({ project_id: req.project._id, date: { $gte: from, $lt: to }, is_delete: 0 });
        if (!marks.length) return fail(res, 404, "No attendance on that day");
        if (req.projectRole !== "builder") {
            const mine = marks.every((x) => String(x.marked_by || x.created_by || "") === String(req.user.id || req.user._id) && Date.now() - new Date(x.createdAt).getTime() <= 24 * 3600e3);
            if (!mine) return fail(res, 403, "Only the builder can clear this day.");
        }
        await Attendance.updateMany({ _id: { $in: marks.map((x) => x._id) } }, { $set: { is_delete: 1 } });
        const { accrueAttendanceFor } = require("./attendance");
        await accrueAttendanceFor(req.project._id, req.project.builder_id, marks[0].date, req.user.id || req.user._id);
        for (const log of await DailyLog.find({ project_id: req.project._id, log_date: { $gte: from, $lt: to }, is_delete: 0 })) await repriceLog(log, req.project);
        return ok(res, { cleared: marks.length, ids: marks.map((x) => x._id) });
    } catch (err) {
        console.error("clear attendance error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /:pid/attendance/restore { ids } — Undo of a cleared day
exports.restoreAttendance = async (req, res) => {
    try {
        const ids = (Array.isArray(req.body && req.body.ids) ? req.body.ids : []).filter((x) => mongoose.isValidObjectId(x));
        const marks = await Attendance.find({ _id: { $in: ids }, project_id: req.project._id, is_delete: 1 });
        if (!marks.length) return fail(res, 404, "Nothing to bring back");
        // a mark re-made since the day was cleared wins over the old one
        for (const x of marks) await Attendance.updateOne({ _id: x._id }, { $set: { is_delete: 0 } }).catch(() => {});
        const { accrueAttendanceFor } = require("./attendance");
        await accrueAttendanceFor(req.project._id, req.project.builder_id, marks[0].date, req.user.id || req.user._id);
        const from = new Date(new Date(marks[0].date).getTime() - 12 * 3600e3), to = new Date(from.getTime() + 864e5);
        for (const log of await DailyLog.find({ project_id: req.project._id, log_date: { $gte: from, $lt: to }, is_delete: 0 })) await repriceLog(log, req.project);
        return ok(res, { restored: marks.length });
    } catch (err) {
        console.error("restore attendance error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── AI documents ───────────────────────────── */

exports.removeArtifact = async (req, res) => {
    try {
        const a = await find(AiArtifact, req, req.params.aid);
        if (!a) return fail(res, 404, "Document not found");
        if (a.kind === "cost_estimate" && a.input && a.input.baseline && req.project.budget_locked) {
            const c = needsConfirm(req, T(req, "The approved budget was locked against this estimate. Remove it anyway? The budget stays."));
            if (c) return refuse(res, c);
        }
        await softRemove(a, req);
        return ok(res, { removed: true, id: a._id });
    } catch (err) {
        console.error("remove artifact error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreArtifact = async (req, res) => {
    try {
        const a = await find(AiArtifact, req, req.params.aid, { deleted: true });
        if (!a) return fail(res, 404, "Nothing to bring back");
        await restore(a);
        return ok(res, a);
    } catch (err) {
        console.error("restore artifact error:", err);
        return fail(res, 500, "Server error");
    }
};
