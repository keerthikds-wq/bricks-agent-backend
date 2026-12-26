const mongoose        = require("mongoose");
const Worker          = require("../Model/Worker");
const Attendance      = require("../Model/Attendance");
const Project         = require("../Model/Project");
const WorkerPayment   = require("../Model/WorkerPayment");
const LabourContract  = require("../Model/LabourContract");
const WorkMeasurement = require("../Model/WorkMeasurement");
const LedgerEntry     = require("../Model/LedgerEntry");
const money           = require("../Utils/money");
const { reconcileLabour, mirrorPayment } = require("../Utils/labourBooks");

const ok   = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });
const uid  = (req) => String(req.user?.id || req.user?._id);
const oid  = (v) => (mongoose.isValidObjectId(v) ? new mongoose.Types.ObjectId(String(v)) : null);

/**
 * Labour money — advances, the weekly settlement, and piece-rate work.
 *
 * The way Indian sites actually run: workers take an advance mid-week, the
 * builder settles on Saturday, and a mestri doing brickwork is paid by the
 * square foot. Nothing here applies a rule about how much may be recovered —
 * the builder decides each time, and both sides can see exactly how the number
 * was reached: what was earned (day by day, site by site), what was paid, and
 * what is carried forward. A worker's statement is the same figures the
 * builder sees.
 *
 * Earned  = attendance amounts + measured piece-rate work   (never stored)
 * Paid    = WorkerPayment rows (advances + settlements)
 * Balance = earned − paid   (positive: builder owes; negative: advance carried)
 *
 * Site books follow through Utils/labourBooks.reconcileLabour after every change.
 */

/* ─────────────────────────────── helpers ─────────────────────────────── */

/** "YYYY-MM-DD" → that day at 00:00 UTC (how attendance stores a day). */
function dayStart(s) {
    if (!s) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s).trim());
    if (!m) return undefined;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.getUTCMonth() === +m[2] - 1 ? d : undefined;
}
const DAY = 864e5;
const todayIST = () => {
    const n = new Date(Date.now() + 5.5 * 3600 * 1000);
    return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()));
};
const noon = (d) => new Date(d.getTime() + 12 * 3600 * 1000);   // a payment's day, safe from tz edges

function toPaise(v, what, problems) {
    try {
        const p = money.toPaise(typeof v === "number" ? v : String(v ?? ""));
        if (p <= 0) { problems.push(`${what} must be more than zero`); return 0; }
        return p;
    } catch (e) { problems.push(`${what}: ${e.message}`); return 0; }
}

/** Earned and paid per worker × project, optionally within [from, to). */
async function ledgerOf(builderId, { workerIds = null, from = null, to = null } = {}) {
    const b = oid(builderId);
    const range = (field) => (from || to ? { [field]: { ...(from ? { $gte: from } : {}), ...(to ? { $lt: to } : {}) } } : {});
    // a deleted site's days and payments are in nobody's balance (they come back with it)
    const gone = await require("./project_life").deletedIds(b);
    const wf = { ...(workerIds ? { worker_id: { $in: workerIds } } : {}), ...(gone.length ? { project_id: { $nin: gone } } : {}) };
    const [att, piece, paid] = await Promise.all([
        Attendance.aggregate([
            { $match: { builder_id: b, is_delete: 0, status: { $ne: "absent" }, ...wf, ...range("date") } },
            { $group: { _id: { w: "$worker_id", p: "$project_id" }, paise: { $sum: "$amount_paise" },
                days: { $sum: { $cond: [{ $eq: ["$status", "half_day"] }, 0.5, 1] } } } },
        ]),
        WorkMeasurement.aggregate([
            { $match: { builder_id: b, is_delete: 0, ...wf, ...range("measured_on") } },
            { $group: { _id: { w: "$worker_id", p: "$project_id" }, paise: { $sum: "$amount_paise" } } },
        ]),
        WorkerPayment.aggregate([
            { $match: { builder_id: b, is_delete: 0, ...wf, ...range("paid_on") } },
            { $group: { _id: { w: "$worker_id", p: "$project_id", k: "$kind" }, paise: { $sum: "$amount_paise" }, last: { $max: "$paid_on" } } },
        ]),
    ]);
    const acc = new Map();   // workerId → { earned, paid, advances, days, by_project: Map }
    const get = (w) => {
        const k = String(w);
        if (!acc.has(k)) acc.set(k, { earned: 0, piece: 0, paid: 0, advances: 0, days: 0, last_paid_on: null, by_project: new Map() });
        return acc.get(k);
    };
    const proj = (a, p) => {
        const k = String(p);
        if (!a.by_project.has(k)) a.by_project.set(k, { earned: 0, paid: 0 });
        return a.by_project.get(k);
    };
    for (const r of att) { const a = get(r._id.w); a.earned += r.paise; a.days += r.days; proj(a, r._id.p).earned += r.paise; }
    for (const r of piece) { const a = get(r._id.w); a.earned += r.paise; a.piece += r.paise; proj(a, r._id.p).earned += r.paise; }
    for (const r of paid) {
        const a = get(r._id.w);
        a.paid += r.paise;
        if (r._id.k === "advance") a.advances += r.paise;
        proj(a, r._id.p).paid += r.paise;
        if (!a.last_paid_on || r.last > a.last_paid_on) a.last_paid_on = r.last;
    }
    return acc;
}

async function namesOf(projectIds) {
    const ps = await Project.find({ _id: { $in: projectIds } }).select("name").lean();
    return new Map(ps.map((p) => [String(p._id), p.name]));
}

async function ownWorker(req, id) {
    const w = oid(id) && await Worker.findOne({ _id: id, builder_id: uid(req), is_delete: 0 }).lean();
    return w || null;
}
async function ownProject(req, id) {
    const p = oid(id) && await Project.findOne({ _id: id, builder_id: uid(req), is_delete: 0 }).select("name builder_id").lean();
    return p || null;
}

/* ─────────────────────────────── summary ─────────────────────────────── */

// GET /api/labour/summary?project_id=
exports.summary = async (req, res) => {
    try {
        const workers = await Worker.find({ builder_id: uid(req), is_delete: 0 }).select("name trade phone active project_ids daily_rate").lean();
        let list = workers;
        if (req.query.project_id) list = workers.filter((w) => (w.project_ids || []).map(String).includes(String(req.query.project_id)));
        const acc = await ledgerOf(uid(req), { workerIds: list.map((w) => w._id) });
        const rows = list.map((w) => {
            const a = acc.get(String(w._id)) || { earned: 0, paid: 0, advances: 0, days: 0, piece: 0, last_paid_on: null };
            return {
                worker_id: w._id, name: w.name, trade: w.trade, phone: w.phone || "", active: w.active !== false,
                earned_paise: a.earned, piece_paise: a.piece, paid_paise: a.paid, advances_paise: a.advances,
                balance_paise: a.earned - a.paid, days: a.days, last_paid_on: a.last_paid_on,
            };
        }).sort((x, y) => Math.abs(y.balance_paise) - Math.abs(x.balance_paise) || x.name.localeCompare(y.name));
        const sum = (k) => rows.reduce((t, r) => t + r[k], 0);
        return ok(res, {
            workers: rows,
            totals: {
                owed_to_workers_paise: rows.reduce((t, r) => t + Math.max(0, r.balance_paise), 0),
                advances_out_paise: rows.reduce((t, r) => t + Math.max(0, -r.balance_paise), 0),
                earned_paise: sum("earned_paise"), paid_paise: sum("paid_paise"),
            },
        });
    } catch (err) {
        console.error("labour summary error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ────────────────────────────── statement ────────────────────────────── */

// GET /api/labour/workers/:wid/statement?from=&to=
// Every line both sides need to agree on a balance: day by day, site by site.
exports.statement = async (req, res) => {
    try {
        const w = await ownWorker(req, req.params.wid);
        if (!w) return fail(res, 404, "Worker not found");
        const to = req.query.to ? dayStart(req.query.to) : todayIST();
        const from = req.query.from ? dayStart(req.query.from) : new Date(to.getTime() - 30 * DAY);
        if (!from || !to) return fail(res, 400, "from / to must be dates like 2026-12-01");
        const end = new Date(to.getTime() + DAY);

        const before = (await ledgerOf(uid(req), { workerIds: [w._id], to: from })).get(String(w._id));
        const opening = before ? before.earned - before.paid : 0;

        const [att, meas, pays] = await Promise.all([
            Attendance.find({ worker_id: w._id, is_delete: 0, status: { $ne: "absent" }, date: { $gte: from, $lt: end } }).sort({ date: 1 }).lean(),
            WorkMeasurement.find({ worker_id: w._id, is_delete: 0, measured_on: { $gte: from, $lt: end } }).sort({ measured_on: 1 }).lean(),
            WorkerPayment.find({ worker_id: w._id, is_delete: 0, paid_on: { $gte: from, $lt: end } }).sort({ paid_on: 1 }).lean(),
        ]);
        const contracts = await LabourContract.find({ _id: { $in: meas.map((m) => m.contract_id) } }).lean();
        const cmap = new Map(contracts.map((c) => [String(c._id), c]));
        const names = await namesOf([...att, ...meas, ...pays].map((x) => x.project_id));

        const lines = [
            ...att.map((a) => ({
                date: a.date, kind: "work", project_id: a.project_id, project_name: names.get(String(a.project_id)) || "",
                detail: a.status === "half_day" ? "Half day" : a.overtime_hours ? `Full day + ${a.overtime_hours} h overtime` : "Full day",
                earned_paise: a.amount_paise || 0, paid_paise: 0,
            })),
            ...meas.map((m) => {
                const c = cmap.get(String(m.contract_id));
                return {
                    date: m.measured_on, kind: "piece", measurement_id: m._id, project_id: m.project_id, project_name: names.get(String(m.project_id)) || "",
                    detail: c ? `${c.work}: ${m.qty} ${c.unit} × ${money.formatRupees(c.rate_paise)}` : `${m.qty} measured`,
                    earned_paise: m.amount_paise, paid_paise: 0,
                };
            }),
            ...pays.map((p) => ({
                date: p.paid_on, kind: p.kind, payment_id: p._id, project_id: p.project_id, project_name: names.get(String(p.project_id)) || "",
                detail: (p.kind === "advance" ? "Advance" : "Settlement") + (p.note ? ` — ${p.note}` : "") + (p.payment_mode ? ` (${p.payment_mode.replace("_", " ")})` : ""),
                earned_paise: 0, paid_paise: p.amount_paise,
            })),
        ].sort((x, y) => new Date(x.date) - new Date(y.date) || (x.kind === "work" || x.kind === "piece" ? -1 : 1));

        let run = opening;
        for (const l of lines) { run += l.earned_paise - l.paid_paise; l.balance_paise = run; }
        const earned = lines.reduce((t, l) => t + l.earned_paise, 0);
        const paid = lines.reduce((t, l) => t + l.paid_paise, 0);
        return ok(res, {
            worker: { id: w._id, name: w.name, trade: w.trade, phone: w.phone || "" },
            from, to, opening_paise: opening, earned_paise: earned, paid_paise: paid, closing_paise: opening + earned - paid,
            days: att.reduce((t, a) => t + (a.status === "half_day" ? 0.5 : 1), 0),
            lines,
        });
    } catch (err) {
        console.error("labour statement error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ─────────────────────────────── advances ────────────────────────────── */

// POST /api/labour/advance  { worker_id, project_id, amount, date?, mode?, note? }
exports.advance = async (req, res) => {
    try {
        const b = req.body || {};
        const problems = [];
        const w = await ownWorker(req, b.worker_id);
        if (!w) problems.push("Pick a worker from your roster");
        const p = await ownProject(req, b.project_id);
        if (!p) problems.push("Pick the site this advance is for");
        const paise = toPaise(b.amount, "Advance", problems);
        const day = b.date ? dayStart(b.date) : todayIST();
        if (!day) problems.push("date must be like 2026-12-04");
        else if (day > todayIST()) problems.push("An advance can't be dated in the future");
        if (problems.length) return fail(res, 400, problems[0], { problems });

        const pay = await WorkerPayment.create({
            builder_id: uid(req), worker_id: w._id, project_id: p._id, kind: "advance", amount_paise: paise,
            paid_on: noon(day), payment_mode: ["cash", "upi", "bank_transfer", "cheque"].includes(b.mode) ? b.mode : "cash",
            note: String(b.note || "").slice(0, 200), created_by: uid(req),
        });
        await mirrorPayment(pay, w.name);
        const books = await reconcileLabour(p._id);
        const acc = (await ledgerOf(uid(req), { workerIds: [w._id] })).get(String(w._id));
        return ok(res, { payment: pay, balance_paise: acc.earned - acc.paid, site: books }, 201);
    } catch (err) {
        console.error("labour advance error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ──────────────────────────── weekly settlement ──────────────────────── */

/** What each worker is due for a period: brought forward + earned − already paid in it. */
async function settlementRows(req, from, end, projectId) {
    const workers = await Worker.find({ builder_id: uid(req), is_delete: 0 }).select("name trade phone project_ids").lean();
    const ids = workers.map((w) => w._id);
    const [before, within] = await Promise.all([
        ledgerOf(uid(req), { workerIds: ids, to: from }),
        ledgerOf(uid(req), { workerIds: ids, from, to: end }),
    ]);
    const projIds = new Set();
    const rows = [];
    for (const w of workers) {
        const b = before.get(String(w._id));
        const n = within.get(String(w._id));
        const opening = b ? b.earned - b.paid : 0;
        const earned = n ? n.earned : 0;
        const paidIn = n ? n.paid : 0;
        if (!opening && !earned && !paidIn) continue;
        const byProject = n ? [...n.by_project.entries()].map(([pid, v]) => ({ project_id: pid, earned_paise: v.earned, paid_paise: v.paid })) : [];
        if (projectId && !byProject.some((x) => x.project_id === String(projectId)) && !(w.project_ids || []).map(String).includes(String(projectId))) continue;
        byProject.forEach((x) => projIds.add(x.project_id));
        rows.push({
            worker_id: w._id, name: w.name, trade: w.trade, phone: w.phone || "",
            opening_paise: opening, earned_paise: earned, days: n ? n.days : 0, piece_paise: n ? n.piece : 0,
            paid_in_period_paise: paidIn, due_paise: opening + earned - paidIn,
            by_project: byProject,
        });
    }
    const names = await namesOf([...projIds]);
    rows.forEach((r) => r.by_project.forEach((x) => { x.project_name = names.get(x.project_id) || ""; }));
    rows.sort((a, b) => b.due_paise - a.due_paise || a.name.localeCompare(b.name));
    return rows;
}

// GET /api/labour/settlement?from=&to=&project_id=
exports.settlementPreview = async (req, res) => {
    try {
        const to = req.query.to ? dayStart(req.query.to) : todayIST();
        const from = req.query.from ? dayStart(req.query.from) : new Date(to.getTime() - 6 * DAY);
        if (!from || !to || from > to) return fail(res, 400, "from / to must be dates like 2026-12-01, from first");
        const rows = await settlementRows(req, from, new Date(to.getTime() + DAY), req.query.project_id);
        return ok(res, {
            from, to, rows,
            total_due_paise: rows.reduce((t, r) => t + Math.max(0, r.due_paise), 0),
        });
    } catch (err) {
        console.error("labour settlement preview error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/labour/settle  { from, to, date?, mode?, payments: [{ worker_id, amount, note?, project_id? }] }
// The builder decides each amount — pay the full due, keep part of an advance
// for next week, or pay a little extra. The statement shows it either way.
exports.settle = async (req, res) => {
    try {
        const b = req.body || {};
        const problems = [];
        const to = b.to ? dayStart(b.to) : todayIST();
        const from = b.from ? dayStart(b.from) : to && new Date(to.getTime() - 6 * DAY);
        if (!from || !to || from > to) problems.push("from / to must be dates like 2026-12-01, from first");
        const day = b.date ? dayStart(b.date) : todayIST();
        if (!day) problems.push("date must be like 2026-12-06");
        else if (day > todayIST()) problems.push("A settlement can't be dated in the future");
        const list = Array.isArray(b.payments) ? b.payments.filter((x) => x && String(x.amount ?? "").trim() !== "" && Number(String(x.amount).replace(/[₹,\s]/g, "")) !== 0) : [];
        if (!list.length) problems.push("Nothing to pay — enter an amount for at least one worker");
        if (list.length > 100) problems.push("At most 100 workers at a time");
        const mode = ["cash", "upi", "bank_transfer", "cheque"].includes(b.mode) ? b.mode : "cash";
        if (problems.length) return fail(res, 400, problems[0], { problems });

        const rows = await settlementRows(req, from, new Date(to.getTime() + DAY));
        const rowOf = new Map(rows.map((r) => [String(r.worker_id), r]));
        const plan = [];
        for (const [i, x] of list.entries()) {
            const w = await ownWorker(req, x.worker_id);
            if (!w) { problems.push(`Payment #${i + 1}: worker not found`); continue; }
            const paise = toPaise(x.amount, `${w.name}'s amount`, problems);
            const r = rowOf.get(String(w._id));
            // split across the sites he earned on this period, by what he earned on each
            let shares = (r?.by_project || []).filter((s) => s.earned_paise > 0);
            if (x.project_id) {
                const p = await ownProject(req, x.project_id);
                if (!p) { problems.push(`${w.name}: pick one of your sites`); continue; }
                shares = [{ project_id: String(p._id), earned_paise: 1 }];
            }
            if (!shares.length) {
                const fallback = (w.project_ids || [])[0];
                if (!fallback) { problems.push(`${w.name} has no site this week — say which site to book it to`); continue; }
                shares = [{ project_id: String(fallback), earned_paise: 1 }];
            }
            const parts = money.allocate(paise, shares.map((s) => s.earned_paise));
            plan.push({ w, paise, r, shares, parts, note: String(x.note || "").slice(0, 200) });
        }
        if (problems.length) return fail(res, 400, problems[0], { problems });

        const batch = new mongoose.Types.ObjectId();
        const touched = new Set();
        const out = [];
        for (const { w, paise, r, shares, parts, note } of plan) {
            for (let k = 0; k < shares.length; k++) {
                if (!parts[k]) continue;
                const pay = await WorkerPayment.create({
                    builder_id: uid(req), worker_id: w._id, project_id: shares[k].project_id, kind: "settlement",
                    amount_paise: parts[k], paid_on: noon(day), payment_mode: mode, note,
                    period_from: from, period_to: to, earned_paise: r?.earned_paise || 0, due_paise: r?.due_paise || 0,
                    batch_id: batch, created_by: uid(req),
                });
                await mirrorPayment(pay, w.name);
                touched.add(String(shares[k].project_id));
            }
            const due = r?.due_paise || 0;
            out.push({ worker_id: w._id, name: w.name, due_paise: due, paid_paise: paise, carried_paise: due - paise });
        }
        for (const pid of touched) await reconcileLabour(pid);
        return ok(res, { batch_id: batch, from, to, paid: out, total_paid_paise: out.reduce((t, x) => t + x.paid_paise, 0) }, 201);
    } catch (err) {
        console.error("labour settle error:", err);
        return fail(res, 500, "Server error");
    }
};

// DELETE /api/labour/payments/:id — a payment entered by mistake
exports.removePayment = async (req, res) => {
    try {
        const p = oid(req.params.id) && await WorkerPayment.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 0 });
        if (!p) return fail(res, 404, "Payment not found");
        p.is_delete = 1;
        await p.save();
        await mirrorPayment(p);
        await reconcileLabour(p.project_id);
        return ok(res, { removed: true });
    } catch (err) {
        console.error("labour remove payment error:", err);
        return fail(res, 500, "Server error");
    }
};

/* ───────────────────────────── piece-rate work ─────────────────────────── */

const UNITS = ["sqft", "rft", "sqm", "cum", "nos", "lumpsum"];

async function contractView(c) {
    const meas = await WorkMeasurement.find({ contract_id: c._id, is_delete: 0 }).sort({ measured_on: -1 }).lean();
    const done = meas.reduce((t, m) => t + m.qty, 0);
    return {
        ...c,
        done_qty: Math.round(done * 100) / 100,
        earned_paise: meas.reduce((t, m) => t + m.amount_paise, 0),
        progress_pct: c.est_qty > 0 ? Math.min(100, Math.round((done / c.est_qty) * 100)) : null,
        measurements: meas,
    };
}

// GET /api/labour/contracts?project_id=&status=
exports.listContracts = async (req, res) => {
    try {
        const q = { builder_id: uid(req), is_delete: 0 };
        if (req.query.project_id) q.project_id = req.query.project_id;
        if (req.query.status) q.status = req.query.status;
        const cs = await LabourContract.find(q).sort({ status: 1, createdAt: -1 }).lean();
        const [workers, names] = await Promise.all([
            Worker.find({ _id: { $in: cs.map((c) => c.worker_id) } }).select("name trade").lean(),
            namesOf(cs.map((c) => c.project_id)),
        ]);
        const wn = new Map(workers.map((w) => [String(w._id), w]));
        const out = [];
        for (const c of cs) {
            out.push({ ...(await contractView(c)), worker_name: wn.get(String(c.worker_id))?.name || "", project_name: names.get(String(c.project_id)) || "" });
        }
        return ok(res, out);
    } catch (err) {
        console.error("labour contracts error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/labour/contracts { project_id, worker_id, work, unit, rate, est_qty?, notes? }
exports.addContract = async (req, res) => {
    try {
        const b = req.body || {};
        const problems = [];
        const w = await ownWorker(req, b.worker_id);
        if (!w) problems.push("Pick the mestri or worker from your roster");
        const p = await ownProject(req, b.project_id);
        if (!p) problems.push("Pick the site");
        const work = String(b.work || "").trim().slice(0, 120);
        if (!work) problems.push('Say what the work is, e.g. "Brickwork — ground floor"');
        if (!UNITS.includes(b.unit)) problems.push(`unit must be one of ${UNITS.join(", ")}`);
        const rate = toPaise(b.rate, "Rate", problems);
        const est = b.est_qty == null || b.est_qty === "" ? 0 : Number(b.est_qty);
        if (!(est >= 0)) problems.push("Estimated quantity must be a number");
        if (problems.length) return fail(res, 400, problems[0], { problems });
        const c = await LabourContract.create({
            builder_id: uid(req), project_id: p._id, worker_id: w._id, work, unit: b.unit, rate_paise: rate,
            est_qty: est, notes: String(b.notes || "").slice(0, 300), created_by: uid(req),
        });
        // the mestri belongs to that site's crew from now on
        await Worker.updateOne({ _id: w._id }, { $addToSet: { project_ids: p._id } });
        return ok(res, { ...(await contractView(c.toObject())), worker_name: w.name, project_name: p.name }, 201);
    } catch (err) {
        console.error("labour add contract error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /api/labour/contracts/:id { status?, est_qty?, notes? }   (rate is fixed once work is measured)
exports.updateContract = async (req, res) => {
    try {
        const c = oid(req.params.id) && await LabourContract.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 0 });
        if (!c) return fail(res, 404, "Contract not found");
        const b = req.body || {};
        if (b.status && !["open", "closed"].includes(b.status)) return fail(res, 400, "status must be open or closed");
        if (b.status) c.status = b.status;
        if (b.est_qty != null && b.est_qty !== "") {
            if (!(Number(b.est_qty) >= 0)) return fail(res, 400, "Estimated quantity must be a number");
            c.est_qty = Number(b.est_qty);
        }
        if (b.notes != null) c.notes = String(b.notes).slice(0, 300);
        if (b.rate != null && b.rate !== "") {
            const measured = await WorkMeasurement.countDocuments({ contract_id: c._id, is_delete: 0 });
            if (measured) return fail(res, 409, "The rate can't change after work is measured — close this and start a new one at the new rate.");
            const problems = [];
            c.rate_paise = toPaise(b.rate, "Rate", problems);
            if (problems.length) return fail(res, 400, problems[0]);
        }
        await c.save();
        return ok(res, await contractView(c.toObject()));
    } catch (err) {
        console.error("labour update contract error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/labour/contracts/:id/measurements { qty, date?, note?, photos? }
exports.addMeasurement = async (req, res) => {
    try {
        const c = oid(req.params.id) && await LabourContract.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 0 });
        if (!c) return fail(res, 404, "Contract not found");
        if (c.status === "closed") return fail(res, 409, "This contract is closed");
        const b = req.body || {};
        const qty = Number(b.qty);
        if (!(qty > 0) || !Number.isFinite(qty)) return fail(res, 400, "Quantity must be more than zero");
        if (qty > 1e6) return fail(res, 400, "That quantity is too large");
        const day = b.date ? dayStart(b.date) : todayIST();
        if (!day) return fail(res, 400, "date must be like 2026-12-04");
        if (day > todayIST()) return fail(res, 400, "Work can't be measured in the future");
        const amount = Math.round(qty * c.rate_paise);
        const photos = Array.isArray(b.photos) ? b.photos.filter((u) => /^https:\/\//.test(String(u))).slice(0, 6) : [];
        const m = await WorkMeasurement.create({
            builder_id: c.builder_id, project_id: c.project_id, contract_id: c._id, worker_id: c.worker_id,
            qty, amount_paise: amount, measured_on: noon(day), note: String(b.note || "").slice(0, 200), photos, created_by: uid(req),
        });
        const w = await Worker.findById(c.worker_id).select("name").lean();
        // earned on that site: an accrual the labour books pay down like any other wage
        await LedgerEntry.findOneAndUpdate(
            { source: "piece_rate", source_ref: m._id },
            {
                $set: {
                    project_id: c.project_id, builder_id: c.builder_id, direction: "out", category: "labour_wage",
                    amount_paise: amount, amount: money.toRupees(amount), accrued_paise: amount, status: "pending",
                    party_name: w?.name || "", description: `${c.work} — ${qty} ${c.unit}`,
                    occurred_on: m.measured_on, source: "piece_rate", source_ref: m._id, created_by: uid(req), is_delete: 0,
                },
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        await reconcileLabour(c.project_id);
        return ok(res, { measurement: m, contract: await contractView(c.toObject()) }, 201);
    } catch (err) {
        console.error("labour add measurement error:", err);
        return fail(res, 500, "Server error");
    }
};

// DELETE /api/labour/measurements/:id
exports.removeMeasurement = async (req, res) => {
    try {
        const m = oid(req.params.id) && await WorkMeasurement.findOne({ _id: req.params.id, builder_id: uid(req), is_delete: 0 });
        if (!m) return fail(res, 404, "Measurement not found");
        m.is_delete = 1;
        await m.save();
        await LedgerEntry.updateOne({ source: "piece_rate", source_ref: m._id }, { $set: { is_delete: 1 } });
        await reconcileLabour(m.project_id);
        return ok(res, { removed: true });
    } catch (err) {
        console.error("labour remove measurement error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.ledgerOf = ledgerOf;
