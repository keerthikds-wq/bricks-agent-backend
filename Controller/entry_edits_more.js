/**
 * Edit, delete and Undo — the rest of the entries (same rules as
 * Controller/entry_edits, Utils/entryEdit):
 *
 *   cash with staff   a spend or a hand-over: amount, date, note, site; its book line follows
 *   labour pay        an advance or a settlement: amount, date, how, note; wages reconcile
 *   contracts         removed with their measurements (asks first if work was measured)
 *   measurements      quantity, date, note — the earning is qty × the contract's rate
 *   approvals         the one who raised it can change or withdraw it while it's pending
 *   documents         name, kind, whether the owner sees it
 *   site checks       a check run can be removed
 *   curing logs       element, grade, pour date…; cube results corrected or removed
 */
const mongoose = require("mongoose");
const CashMove = require("../Model/CashMove");
const CashFloat = require("../Model/CashFloat");
const WorkerPayment = require("../Model/WorkerPayment");
const LabourContract = require("../Model/LabourContract");
const WorkMeasurement = require("../Model/WorkMeasurement");
const LedgerEntry = require("../Model/LedgerEntry");
const Approval = require("../Model/Approval");
const ProjectDocument = require("../Model/ProjectDocument");
const SiteCheck = require("../Model/SiteCheck");
const CuringLog = require("../Model/CuringLog");
const money = require("../Utils/money");
const { reconcileLabour, mirrorPayment } = require("../Utils/labourBooks");
const { canChange, applyEdit, record, softRemove, restore, needsConfirm, refuse } = require("../Utils/entryEdit");
const { t: tr, langOf } = require("../Utils/i18n");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });
const T = (req, p, v) => tr(langOf(req), p, v);
const oid = (x) => mongoose.isValidObjectId(x);
const uid = (req) => String((req.user && (req.user.id || req.user._id)) || "");
const dayOf = (v) => {
    if (v == null || v === "") return undefined;
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v));
    if (!m) return null;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
    return d.getTime() > Date.now() + 18 * 3600e3 ? null : d;
};
const paise = (v) => { const p = money.toPaise(String(v)); if (!(p > 0)) throw new Error("Amount must be more than zero"); return p; };

/* ───────────────────────────── cash with staff ───────────────────────────── */

async function cashMove(req, deleted = false) {
    const m = oid(req.params.mid) && await CashMove.findOne({ _id: req.params.mid, is_delete: deleted ? 1 : 0 });
    if (!m) return { error: [404, "Entry not found"] };
    const isBuilder = String(m.builder_id) === uid(req);
    const ownSpend = String(m.created_by) === uid(req) && m.kind === "spent" && m.review?.status !== "ok";
    if (!isBuilder && !ownSpend) return { error: [403, "Only the builder can change this."] };
    return { m, f: await CashFloat.findById(m.float_id).lean() };
}

exports.editCashMove = async (req, res) => {
    try {
        const r = await cashMove(req);
        if (r.error) return fail(res, ...r.error);
        const { m, f } = r;
        if (m.kind === "counted") return fail(res, 409, T(req, "A count is what was in hand that day — count again instead."));
        const b = req.body || {};
        let amount;
        if (b.amount != null && b.amount !== "") { try { amount = paise(b.amount); } catch (e) { return fail(res, 400, e.message); } }
        const day = dayOf(b.date);
        if (day === null) return fail(res, 400, "date must be today or earlier, like 2026-12-04");
        if (b.project_id != null && m.kind === "spent") {
            const Project = require("../Model/Project");
            const p = oid(b.project_id) && await Project.findOne({ _id: b.project_id, builder_id: m.builder_id, is_delete: 0 }).select("_id").lean();
            if (!p) return fail(res, 400, "Pick one of your sites");
        }
        const changes = applyEdit(m, { ...b, amount_paise: amount, date: day }, ["amount_paise", "date", "note", "category", ...(m.kind === "spent" ? ["project_id"] : [])], req, (k, v) => {
            if (k === "amount_paise" || k === "date") return v || undefined;
            if (k === "project_id") return v ? new mongoose.Types.ObjectId(String(v)) : undefined;
            return v == null ? undefined : String(v).trim().slice(0, 200);
        });
        if (changes) {
            await m.save();
            if (m.kind === "spent") await require("./petty_cash").mirrorSpend(m, f);
        }
        return ok(res, m);
    } catch (err) {
        console.error("edit cash move error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreCashMove = async (req, res) => {
    try {
        const r = await cashMove(req, true);
        if (r.error) return fail(res, ...r.error);
        await restore(r.m);
        if (r.m.kind === "spent") await require("./petty_cash").mirrorSpend(r.m, r.f);
        return ok(res, r.m);
    } catch (err) {
        console.error("restore cash move error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── labour pay ───────────────────────────── */

exports.editLabourPayment = async (req, res) => {
    try {
        const p = oid(req.params.id) && await WorkerPayment.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 0 });
        if (!p) return fail(res, 404, "Payment not found");
        const b = req.body || {};
        let amount;
        if (b.amount != null && b.amount !== "") { try { amount = paise(b.amount); } catch (e) { return fail(res, 400, e.message); } }
        const day = dayOf(b.paid_on);
        if (day === null) return fail(res, 400, "date must be today or earlier, like 2026-12-04");
        const changes = applyEdit(p, { ...b, amount_paise: amount, paid_on: day }, ["amount_paise", "paid_on", "payment_mode", "note"], req, (k, v) => {
            if (k === "amount_paise" || k === "paid_on") return v || undefined;
            if (k === "payment_mode") return ["", "cash", "upi", "bank_transfer", "cheque"].includes(v) ? v : undefined;
            return v == null ? undefined : String(v).trim().slice(0, 200);
        });
        if (changes) {
            await p.save();
            await mirrorPayment(p);
            await reconcileLabour(p.project_id);
        }
        return ok(res, p);
    } catch (err) {
        console.error("edit labour payment error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreLabourPayment = async (req, res) => {
    try {
        const p = oid(req.params.id) && await WorkerPayment.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 1 });
        if (!p) return fail(res, 404, "Nothing to bring back");
        await restore(p);
        await mirrorPayment(p);
        await reconcileLabour(p.project_id);
        return ok(res, p);
    } catch (err) {
        console.error("restore labour payment error:", err);
        return fail(res, 500, "Server error");
    }
};

/** A measurement's earning on the books: qty × the contract's rate, as an accrual. */
async function mirrorMeasurement(m, c, req) {
    if (m.is_delete) {
        await LedgerEntry.updateOne({ source: "piece_rate", source_ref: m._id }, { $set: { is_delete: 1 } });
    } else {
        const Worker = require("../Model/Worker");
        const w = await Worker.findById(c.worker_id).select("name").lean();
        await LedgerEntry.findOneAndUpdate(
            { source: "piece_rate", source_ref: m._id },
            { $set: {
                project_id: c.project_id, builder_id: c.builder_id, direction: "out", category: "labour_wage",
                amount_paise: m.amount_paise, amount: money.toRupees(m.amount_paise), accrued_paise: m.amount_paise, status: "pending",
                party_name: w?.name || "", description: `${c.work} — ${m.qty} ${c.unit}`,
                occurred_on: m.measured_on, source: "piece_rate", source_ref: m._id, created_by: m.created_by || uid(req), is_delete: 0,
            } },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
    }
    await reconcileLabour(c.project_id);
}

exports.editMeasurement = async (req, res) => {
    try {
        const m = oid(req.params.id) && await WorkMeasurement.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 0 });
        if (!m) return fail(res, 404, "Measurement not found");
        const c = await LabourContract.findById(m.contract_id).lean();
        const b = req.body || {};
        if (b.qty != null && !(Number(b.qty) > 0 && Number(b.qty) <= 1e6)) return fail(res, 400, "Quantity must be more than zero");
        const day = dayOf(b.date);
        if (day === null) return fail(res, 400, "date must be today or earlier, like 2026-12-04");
        const changes = applyEdit(m, { ...b, measured_on: day }, ["qty", "measured_on", "note"], req, (k, v) => {
            if (k === "qty") return v == null ? undefined : Math.round(Number(v) * 100) / 100;
            if (k === "measured_on") return v || undefined;
            return v == null ? undefined : String(v).slice(0, 200);
        });
        if (changes) {
            if (changes.qty) m.amount_paise = Math.round(m.qty * c.rate_paise);
            await m.save();
            await mirrorMeasurement(m, c, req);
        }
        return ok(res, m);
    } catch (err) {
        console.error("edit measurement error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreMeasurement = async (req, res) => {
    try {
        const m = oid(req.params.id) && await WorkMeasurement.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 1 });
        if (!m) return fail(res, 404, "Nothing to bring back");
        await restore(m);
        await mirrorMeasurement(m, await LabourContract.findById(m.contract_id).lean(), req);
        return ok(res, m);
    } catch (err) {
        console.error("restore measurement error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.removeContract = async (req, res) => {
    try {
        const c = oid(req.params.id) && await LabourContract.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 0 });
        if (!c) return fail(res, 404, "Contract not found");
        const meas = await WorkMeasurement.find({ contract_id: c._id, is_delete: 0 });
        if (meas.length) {
            const no = needsConfirm(req, T(req, "{n} measurement(s) of work on this contract go too, and their earnings come off the books. Delete?", { n: meas.length }));
            if (no) return refuse(res, no);
        }
        const at = new Date();
        for (const m of meas) { m.is_delete = 1; m.deleted_at = at; m.deleted_by = uid(req); await m.save(); await LedgerEntry.updateOne({ source: "piece_rate", source_ref: m._id }, { $set: { is_delete: 1 } }); }
        c.is_delete = 1; c.deleted_at = at; c.deleted_by = uid(req);
        await c.save();
        await reconcileLabour(c.project_id);
        return ok(res, { removed: true, id: c._id });
    } catch (err) {
        console.error("remove contract error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreContract = async (req, res) => {
    try {
        const c = oid(req.params.id) && await LabourContract.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 1 });
        if (!c) return fail(res, 404, "Nothing to bring back");
        const meas = await WorkMeasurement.find({ contract_id: c._id, is_delete: 1, deleted_at: c.deleted_at });
        await restore(c);
        for (const m of meas) { await restore(m); await mirrorMeasurement(m, c, req); }
        await reconcileLabour(c.project_id);
        return ok(res, c);
    } catch (err) {
        console.error("restore contract error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── approvals ───────────────────────────── */

async function approvalFor(req) {
    const a = oid(req.params.aid) && await Approval.findOne({ _id: req.params.aid, project_id: req.project._id, is_delete: 0 });
    if (!a) return { error: [404, "Approval not found"] };
    if (req.projectRole !== "builder" && String(a.raised_by) !== uid(req)) return { error: [403, "Only whoever raised it (or the builder) can change it."] };
    return { a };
}

exports.editApproval = async (req, res) => {
    try {
        const r = await approvalFor(req);
        if (r.error) return fail(res, ...r.error);
        if (r.a.status !== "pending") return fail(res, 409, T(req, "It has been decided — raise a new one for a change."));
        const changes = applyEdit(r.a, req.body, ["title", "description", "cost_delta", "days_delta", "bill_with", "needed_by"], req, (k, v) => {
            if (k === "title") { const s = String(v || "").trim().slice(0, 160); return s || undefined; }
            if (k === "cost_delta" || k === "days_delta") return v == null || v === "" || isNaN(Number(v)) ? undefined : Number(v);
            if (k === "bill_with") return ["now", "next_stage", "handover"].includes(v) ? v : undefined;
            if (k === "needed_by") return v ? (isNaN(Date.parse(v)) ? undefined : new Date(v)) : null;
            return v == null ? undefined : String(v).slice(0, 2000);
        });
        if (changes) await r.a.save();
        return ok(res, r.a);
    } catch (err) {
        console.error("edit approval error:", err);
        return fail(res, 500, "Server error");
    }
};

// DELETE /:pid/approvals/:aid — withdraw it while it's pending (Undo puts it back)
exports.withdrawApproval = async (req, res) => {
    try {
        const r = await approvalFor(req);
        if (r.error) return fail(res, ...r.error);
        if (r.a.status !== "pending") return fail(res, 409, T(req, "It has been decided — it can't be withdrawn."));
        record(r.a, { status: ["pending", "withdrawn"] }, req);
        r.a.status = "withdrawn";
        await r.a.save();
        return ok(res, { withdrawn: true, id: r.a._id });
    } catch (err) {
        console.error("withdraw approval error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreApproval = async (req, res) => {
    try {
        const r = await approvalFor(req);
        if (r.error) return fail(res, ...r.error);
        if (r.a.status !== "withdrawn") return ok(res, r.a);
        record(r.a, { status: ["withdrawn", "pending"] }, req);
        r.a.status = "pending";
        await r.a.save();
        return ok(res, r.a);
    } catch (err) {
        console.error("restore approval error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── documents ───────────────────────────── */

exports.editDocument = async (req, res) => {
    try {
        const d = oid(req.params.docId) && await ProjectDocument.findOne({ _id: req.params.docId, project_id: req.project._id, is_delete: 0 });
        if (!d) return fail(res, 404, "Document not found");
        const no = canChange(req, d, "uploaded_by");
        if (no) return refuse(res, no);
        const changes = applyEdit(d, req.body, ["name", "doc_type", "visible_to_client"], req, (k, v) => {
            if (k === "name") { const s = String(v || "").trim().slice(0, 120); return s || undefined; }
            if (k === "visible_to_client") return v == null ? undefined : !!v;
            return v == null ? undefined : String(v);
        });
        if (changes) {
            try { await d.save(); } catch (e) { if (e.name === "ValidationError") return fail(res, 400, "Pick one of the document kinds."); throw e; }
        }
        return ok(res, d);
    } catch (err) {
        console.error("edit document error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreDocument = async (req, res) => {
    try {
        const d = oid(req.params.docId) && await ProjectDocument.findOne({ _id: req.params.docId, project_id: req.project._id, is_delete: 1 });
        if (!d) return fail(res, 404, "Nothing to bring back");
        await restore(d);
        return ok(res, d);
    } catch (err) {
        console.error("restore document error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── site checks and curing ───────────────────────────── */

const live = { is_delete: { $ne: 1 } };

exports.removeCheck = async (req, res) => {
    try {
        const run = oid(req.params.cid) && await SiteCheck.findOne({ _id: req.params.cid, project_id: req.project._id, ...live });
        if (!run) return fail(res, 404, "Check not found");
        const no = canChange(req, run, "started_by");
        if (no) return refuse(res, no);
        await softRemove(run, req);
        return ok(res, { removed: true, id: run._id });
    } catch (err) {
        console.error("remove check error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreCheck = async (req, res) => {
    try {
        const run = oid(req.params.cid) && await SiteCheck.findOne({ _id: req.params.cid, project_id: req.project._id, is_delete: 1 });
        if (!run) return fail(res, 404, "Nothing to bring back");
        await restore(run);
        return ok(res, run);
    } catch (err) {
        console.error("restore check error:", err);
        return fail(res, 500, "Server error");
    }
};

async function curingFor(req, deleted = false) {
    const log = oid(req.params.lid) && await CuringLog.findOne({ _id: req.params.lid, project_id: req.project._id, ...(deleted ? { is_delete: 1 } : live) });
    if (!log) return { error: [404, "Curing log not found"] };
    const no = canChange(req, log);
    if (no) return { error: [no.status, no.message] };
    return { log };
}

exports.editCuring = async (req, res) => {
    try {
        const r = await curingFor(req);
        if (r.error) return fail(res, ...r.error);
        const changes = applyEdit(r.log, req.body, ["element", "element_type", "grade", "cement", "poured_on", "span_m", "hot_weather"], req, (k, v) => {
            if (k === "element") { const s = String(v || "").trim().slice(0, 120); return s || undefined; }
            if (k === "element_type") return ["footing", "column", "beam", "slab", "wall", "other"].includes(v) ? v : undefined;
            if (k === "cement") return ["opc", "ppc", "psc"].includes(v) ? v : undefined;
            if (k === "poured_on") { const d = dayOf(v); return d || undefined; }
            if (k === "span_m") return v == null || isNaN(Number(v)) ? undefined : Math.max(0, Number(v));
            if (k === "hot_weather") return v == null ? undefined : !!v;
            return v == null ? undefined : String(v).trim().slice(0, 20);
        });
        if (changes) await r.log.save();
        return ok(res, r.log);
    } catch (err) {
        console.error("edit curing error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.removeCuring = async (req, res) => {
    try {
        const r = await curingFor(req);
        if (r.error) return fail(res, ...r.error);
        await softRemove(r.log, req);
        return ok(res, { removed: true, id: r.log._id });
    } catch (err) {
        console.error("remove curing error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restoreCuring = async (req, res) => {
    try {
        const r = await curingFor(req, true);
        if (r.error) return fail(res, ...r.error);
        await restore(r.log);
        return ok(res, r.log);
    } catch (err) {
        console.error("restore curing error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /:pid/curing/:lid/cubes/:i { mpa: [n, n, n] }   ·   DELETE …/cubes/:i
exports.editCube = async (req, res) => {
    try {
        const r = await curingFor(req);
        if (r.error) return fail(res, ...r.error);
        const i = Number(req.params.i);
        const cube = r.log.cubes[i];
        if (!cube) return fail(res, 404, "Cube result not found");
        const mpa = Array.isArray(req.body && req.body.mpa) ? req.body.mpa.map(Number).filter((x) => x > 0 && x < 100).slice(0, 3) : null;
        if (!mpa || !mpa.length) return fail(res, 400, "Give the cube strengths in N/mm²");
        record(r.log, { [`cube_${cube.age}_day`]: [cube.mpa, mpa] }, req);
        r.log.cubes[i].mpa = mpa;
        r.log.markModified("cubes");
        await r.log.save();
        return ok(res, r.log);
    } catch (err) {
        console.error("edit cube error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.removeCube = async (req, res) => {
    try {
        const r = await curingFor(req);
        if (r.error) return fail(res, ...r.error);
        const i = Number(req.params.i);
        const cube = r.log.cubes[i];
        if (!cube) return fail(res, 404, "Cube result not found");
        record(r.log, { [`cube_${cube.age}_day`]: [cube.mpa, null] }, req);
        const removed = r.log.cubes.splice(i, 1)[0];
        r.log.markModified("cubes");
        await r.log.save();
        return ok(res, { removed: true, cube: removed, index: i });
    } catch (err) {
        console.error("remove cube error:", err);
        return fail(res, 500, "Server error");
    }
};
