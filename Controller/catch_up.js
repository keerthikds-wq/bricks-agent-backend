const mongoose       = require("mongoose");
const Project        = require("../Model/Project");
const LedgerEntry    = require("../Model/LedgerEntry");
const ProjectPayment = require("../Model/ProjectPayment");
const ProjectDocument = require("../Model/ProjectDocument");
const money          = require("../Utils/money");
const ledger         = require("./ledger");
const { callerId }   = require("../Middleware/projectAccess");

const ok   = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });

/**
 * Bringing a site that is already under way into Bricks Agent.
 *
 * A builder's first week on the app is not a new project: it is five sites at
 * different stages, each with a year of money behind it. Asking him to re-enter
 * every bill would mean he never starts; starting from zero would mean every
 * balance is wrong for the life of the site. So one "catch-up" records the
 * position as of a day:
 *
 *   where the work is      → phases done / in progress, progress %, and the
 *                            workflow steps already done before (approved plan,
 *                            estimate…), so the app stops asking for them
 *   client money           → contract value, received so far, due now
 *   spent so far           → totals by category (or line by line if he has them)
 *   still owed             → suppliers, workers, contractors, by name
 *
 * Every rupee lands in the same ledger as everything else, so balances, site-by-
 * site finance and the client's view are right from day one — but marked
 * `opening` so the monthly charts don't show a year of history as one month.
 * A catch-up can be undone as a whole if it was entered wrong.
 */

const OUT_CATEGORIES = ["material_bill", "labour_wage", "subcontractor", "equipment_rent", "transport", "permit_fee", "expense"];
const CATEGORY_LABEL = {
    material_bill: "Materials", labour_wage: "Labour", subcontractor: "Contractors", equipment_rent: "Equipment hire",
    transport: "Transport", permit_fee: "Approvals & fees", expense: "Other",
};
const MODES = ["", "cash", "upi", "bank_transfer", "cheque"];

// Workflow steps a builder can say were done before (the rest are things the
// app itself records: daily logs, inspections, reports).
const PRIOR_STAGES = [
    ["location", "Location"], ["plot", "Plot dimensions"], ["site_plan", "Site plan"], ["site_visit", "Site photos"],
    ["site_analysis", "Site analysis"], ["floor_plan", "Floor plan"], ["home_design", "Interior design"],
    ["vastu", "Vastu check"], ["boq", "BOQ & estimate"], ["vendors", "Vendor roster"], ["rfq", "Material RFQs"],
    ["construction", "Construction started"],
];
const PRIOR_KEYS = new Set(PRIOR_STAGES.map(([k]) => k));

/** "YYYY-MM-DD" → that calendar day at noon UTC (never slips a day in IST). */
function parseDay(s) {
    if (s == null || s === "") return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s).trim());
    if (!m) return undefined;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
    return d.getUTCMonth() === +m[2] - 1 ? d : undefined;
}
const todayIST = () => {
    const n = new Date(Date.now() + 5.5 * 3600 * 1000);
    return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 12));
};

/** Everything a catch-up has put in the books for this project, totalled. */
async function openingTotals(projectId) {
    const rows = await LedgerEntry.aggregate([
        { $match: { project_id: projectId, opening: true, is_delete: 0, status: { $ne: "cancelled" } } },
        { $group: { _id: { d: "$direction", s: "$status", c: "$category" }, paise: { $sum: "$amount_paise" }, n: { $sum: 1 } } },
    ]);
    const t = { received_paise: 0, spent_paise: 0, owed_paise: 0, by_category: {}, entries: 0 };
    for (const r of rows) {
        t.entries += r.n;
        if (r._id.d === "in" && r._id.s === "settled") t.received_paise += r.paise;
        if (r._id.d === "out" && r._id.s === "settled") {
            t.spent_paise += r.paise;
            t.by_category[r._id.c] = (t.by_category[r._id.c] || 0) + r.paise;
        }
        if (r._id.d === "out" && r._id.s === "pending") t.owed_paise += r.paise;
    }
    const due = await ProjectPayment.find({ project_id: projectId, catch_up_id: { $exists: true }, is_delete: 0, status: "pending" }).select("amount").lean();
    t.client_due_paise = due.reduce((a, p) => a + money.toPaise(String(p.amount)), 0);
    return t;
}

// GET /api/projects/:pid/catch-up
exports.status = async (req, res) => {
    try {
        const p = req.project;
        const [opening, docs] = await Promise.all([
            openingTotals(p._id),
            ProjectDocument.aggregate([
                { $match: { project_id: p._id, is_delete: 0 } },
                { $group: { _id: "$doc_type", n: { $sum: 1 } } },
            ]),
        ]);
        return ok(res, {
            project: {
                name: p.name, status: p.status, progress: p.progress, budget: p.budget,
                start_date: p.start_date || null, client_name: p.client_name || "",
                phases: (p.phases || []).map((ph) => ({ name: ph.name, status: ph.status })),
            },
            catch_up: p.catch_up?.done_at ? p.catch_up : null,
            stages: PRIOR_STAGES.map(([key, label]) => ({ key, label, done_before: (p.catch_up?.prior_stages || []).includes(key) })),
            categories: OUT_CATEGORIES.map((key) => ({ key, label: CATEGORY_LABEL[key] })),
            opening,
            documents: Object.fromEntries(docs.map((d) => [d._id, d.n])),
        });
    } catch (err) {
        console.error("catch-up status error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/catch-up   (builder)
exports.record = async (req, res) => {
    try {
        const p = req.project;
        const uid = callerId(req);
        const b = req.body || {};
        const problems = [];
        const today = todayIST();

        const asOf = b.as_of ? parseDay(b.as_of) : today;
        if (!asOf) problems.push("as_of must be a date like 2026-11-30");
        else if (asOf > today) problems.push("as_of can't be in the future");
        const startDate = b.start_date ? parseDay(b.start_date) : null;
        if (startDate === undefined) problems.push("start_date must be a date like 2026-03-15");
        if (startDate && asOf && startDate > asOf) problems.push("work can't start after the day the books are brought up to date");

        const paise = (v, what) => {
            try {
                const x = money.toPaise(typeof v === "number" ? v : String(v));
                if (x <= 0) { problems.push(`${what} must be more than zero`); return 0; }
                return x;
            } catch (e) { problems.push(`${what}: ${e.message}`); return 0; }
        };
        const dayOr = (v, what) => {
            if (v == null || v === "") return asOf;
            const d = parseDay(v);
            if (!d) { problems.push(`${what} must be a date like 2026-11-30`); return asOf; }
            if (d > today) problems.push(`${what} can't be in the future`);
            return d;
        };
        const list = (v, what, max = 60) => {
            if (v == null) return [];
            if (!Array.isArray(v)) { problems.push(`${what} must be a list`); return []; }
            if (v.length > max) problems.push(`at most ${max} ${what} at a time`);
            return v.slice(0, max);
        };

        let contract = null;
        if (b.contract_value != null && b.contract_value !== "") contract = paise(b.contract_value, "contract value");

        // where the work is
        const phases = (p.phases || []).map((ph) => ph.toObject ? ph.toObject() : { ...ph });
        let current = null;
        if (b.current_phase != null && b.current_phase !== "") {
            current = typeof b.current_phase === "number" ? b.current_phase : phases.findIndex((ph) => ph.name === b.current_phase);
            if (!(current >= 0 && current < phases.length)) problems.push("current_phase must be one of the project's phases");
        }
        let progress = null;
        if (b.progress != null && b.progress !== "") {
            progress = Number(b.progress);
            if (!(progress >= 0 && progress <= 100)) problems.push("progress must be 0-100");
        }
        const stages = list(b.stages_done, "stages", 20).filter((k) => PRIOR_KEYS.has(k));

        // money
        const received = list(b.received, "received payments").map((r, i) => ({
            paise: paise(r?.amount, `received #${i + 1}`),
            day: dayOr(r?.date, `received #${i + 1} date`),
            mode: MODES.includes(r?.mode || "") ? r?.mode || "" : (problems.push(`received #${i + 1}: unknown payment mode`), ""),
            note: String(r?.note || "").slice(0, 200),
        }));
        const spent = list(b.spent, "spent lines").map((r, i) => {
            if (!OUT_CATEGORIES.includes(r?.category)) problems.push(`spent #${i + 1}: category must be one of ${OUT_CATEGORIES.join(", ")}`);
            return {
                category: r?.category, paise: paise(r?.amount, `spent #${i + 1}`), day: dayOr(r?.date, `spent #${i + 1} date`),
                party: String(r?.party || "").slice(0, 80), note: String(r?.note || "").slice(0, 200),
            };
        });
        const owe = list(b.owe, "people owed").map((r, i) => {
            const category = r?.category || "expense";
            if (!OUT_CATEGORIES.includes(category)) problems.push(`owed #${i + 1}: unknown category`);
            const party = String(r?.party || "").trim().slice(0, 80);
            if (!party) problems.push(`owed #${i + 1}: say who is owed`);
            const due = r?.due_date ? parseDay(r.due_date) : null;
            if (due === undefined) problems.push(`owed #${i + 1}: due date must be a date like 2026-12-31`);
            return { category, party, paise: paise(r?.amount, `owed #${i + 1}`), due, note: String(r?.note || "").slice(0, 200) };
        });
        const clientDue = list(b.client_due, "client dues", 20).map((r, i) => {
            const purpose = String(r?.purpose || "").trim().slice(0, 120);
            if (!purpose) problems.push(`client due #${i + 1}: say what it is for (e.g. "Slab stage")`);
            const due = r?.due_date ? parseDay(r.due_date) : null;
            if (due === undefined) problems.push(`client due #${i + 1}: due date must be a date like 2026-12-31`);
            return { purpose, paise: paise(r?.amount, `client due #${i + 1}`), due };
        });

        const nothing = !received.length && !spent.length && !owe.length && !clientDue.length &&
            contract == null && current == null && progress == null && !stages.length && !startDate;
        if (nothing) problems.push("nothing to record");
        if (problems.length) return fail(res, 400, problems[0], { problems });

        // A received total far beyond the contract is almost always a typo (an extra zero).
        const receivedSum = received.reduce((a, r) => a + r.paise, 0);
        const contractPaise = contract ?? money.toPaise(String(p.budget || 0));
        if (contractPaise > 0 && receivedSum > contractPaise * 1.5 && !b.confirm_over_contract) {
            return fail(res, 409, `Received ${money.formatRupees(receivedSum)} is far more than the contract (${money.formatRupees(contractPaise)}). Check for an extra zero, or confirm.`, { needs_confirm: "confirm_over_contract" });
        }

        // ── write ──
        const cid = new mongoose.Types.ObjectId();
        const base = { project_id: p._id, builder_id: p.builder_id, opening: true, catch_up_id: cid, source: "catch_up", created_by: uid };
        const docs = [
            ...received.map((r) => ({
                ...base, direction: "in", category: "client_payment", status: "settled",
                amount_paise: r.paise, amount: money.toRupees(r.paise),
                party_name: p.client_name || "", party_phone: p.client_phone || "",
                description: r.note || "Received before Bricks Agent", occurred_on: r.day, settled_on: r.day, payment_mode: r.mode,
            })),
            ...spent.map((r) => ({
                ...base, direction: "out", category: r.category, status: "settled",
                amount_paise: r.paise, amount: money.toRupees(r.paise), party_name: r.party,
                description: r.note || `${CATEGORY_LABEL[r.category]} before Bricks Agent`, occurred_on: r.day, settled_on: r.day,
            })),
            ...owe.map((r) => ({
                ...base, direction: "out", category: r.category, status: "pending",
                amount_paise: r.paise, amount: money.toRupees(r.paise), party_name: r.party,
                description: r.note || `Owed from before Bricks Agent`, occurred_on: asOf, due_date: r.due || undefined,
            })),
        ];
        if (docs.length) await LedgerEntry.insertMany(docs);

        for (const d of clientDue) {
            const pay = await ProjectPayment.create({
                project_id: p._id, amount: money.toRupees(d.paise), purpose: d.purpose,
                due_date: d.due || undefined, status: "pending", raised_by: uid, catch_up_id: cid,
            });
            await ledger.mirrorProjectPayment(pay, p);
        }

        // the project itself
        const set = {};
        if (current != null) {
            phases.forEach((ph, i) => {
                if (i < current) { ph.status = "completed"; ph.completed_at = ph.completed_at || asOf; }
                else if (i === current) { ph.status = "in_progress"; delete ph.completed_at; }
                else { ph.status = "pending"; delete ph.completed_at; }
            });
            set.phases = phases;
            if (progress == null) progress = Math.round(((current + 0.5) / phases.length) * 100);
        }
        if (progress != null) set.progress = Math.round(progress);
        if (contract != null) set.budget = money.toRupees(contract);
        if (startDate) set.start_date = startDate;
        if (p.status === "planning" && (current != null || received.length || spent.length)) set.status = "active";
        const prior = new Set([...(p.catch_up?.prior_stages || []), ...stages]);
        // money already spent on the build means construction began, even if unticked
        if (current != null && current >= 1) prior.add("construction");
        set.catch_up = { as_of: asOf, done_at: new Date(), prior_stages: [...prior], last_id: cid };
        await Project.updateOne({ _id: p._id }, { $set: set });
        await ledger.syncProjectSpent(p._id);

        const [opening, position] = await Promise.all([openingTotals(p._id), ledger.positionFor([p._id])]);
        return ok(res, {
            catch_up_id: cid,
            recorded: { received: received.length, spent: spent.length, owed: owe.length, client_due: clientDue.length },
            opening,
            // what he had in hand on the day, from this site alone
            in_hand_paise: opening.received_paise - opening.spent_paise,
            position,
        }, 201);
    } catch (err) {
        console.error("catch-up record error:", err);
        return fail(res, err.status || 500, err.message || "Server error");
    }
};

// DELETE /api/projects/:pid/catch-up/:cid   (builder) — undo one catch-up's money
exports.undo = async (req, res) => {
    try {
        const p = req.project;
        let cid;
        try { cid = new mongoose.Types.ObjectId(req.params.cid); } catch (_) { return fail(res, 400, "Unknown catch-up"); }
        const entries = await LedgerEntry.updateMany({ project_id: p._id, catch_up_id: cid, is_delete: 0 }, { $set: { is_delete: 1 } });
        // client dues it raised go too, unless the client has already paid them
        const dues = await ProjectPayment.find({ project_id: p._id, catch_up_id: cid, is_delete: 0, status: "pending" }).select("_id").lean();
        if (dues.length) {
            await ProjectPayment.updateMany({ _id: { $in: dues.map((d) => d._id) } }, { $set: { is_delete: 1 } });
            await LedgerEntry.updateMany({ source: "project_payment", source_ref: { $in: dues.map((d) => d._id) } }, { $set: { is_delete: 1 } });
        }
        if (!entries.modifiedCount && !dues.length) return fail(res, 404, "Nothing from that catch-up is left to undo.");
        await ledger.syncProjectSpent(p._id);
        return ok(res, { removed_entries: entries.modifiedCount, removed_client_dues: dues.length, opening: await openingTotals(p._id) });
    } catch (err) {
        console.error("catch-up undo error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.openingTotals = openingTotals;
module.exports.PRIOR_STAGES = PRIOR_STAGES;
