const ProjectPayment  = require("../Model/ProjectPayment");
const ProjectUpdate   = require("../Model/ProjectUpdate");
const Project         = require("../Model/Project");
const User            = require("../Model/User");
const BusinessProfile = require("../Model/BusinessProfile");
const money           = require("../Utils/money");
const { rupeesInWords } = require("../Utils/amountWords");
const { notifyProject } = require("../Utils/projectNotify");
const { callerId }    = require("../Middleware/projectAccess");

const ok   = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });

/**
 * Getting paid by the owner — the payment plan, raising a stage payment,
 * receipts, and the bank's stage letter.
 *
 * A house contract in India is paid in stages: an advance, then a share at
 * plinth, each slab, brickwork, plaster, finishing, handover. Here the plan is
 * set once from the contract value; each stage payment waits (scheduled, not
 * owed, not in the books) until its phase is marked complete — then it is
 * raised automatically, the owner is notified and the builder gets a WhatsApp
 * message ready to send. When the money comes in it gets a numbered receipt.
 * Owners building on a home loan get a stage letter for their bank: banks
 * release each tranche only against proof of the stage reached.
 *
 * The receipt and letter are DATA here; the app lays them out as PDFs, so the
 * figures come from one place and the documents work offline once fetched.
 */

const TEMPLATE = [
    { stage_name: "Booking advance",            percent: 10, phase_index: null, due_now: true, kind: "advance" },
    { stage_name: "Foundation & plinth",        percent: 15, phase_index: 1 },
    { stage_name: "Structure — columns & slab", percent: 20, phase_index: 2 },
    { stage_name: "Brickwork",                  percent: 10, phase_index: 3 },
    { stage_name: "Roof slab",                  percent: 15, phase_index: 4 },
    { stage_name: "Electrical & plumbing",      percent: 5,  phase_index: 5 },
    { stage_name: "Plastering",                 percent: 10, phase_index: 6 },
    { stage_name: "Flooring & tiling",          percent: 5,  phase_index: 7 },
    { stage_name: "Painting & finishing",       percent: 5,  phase_index: 8 },
    { stage_name: "Handover",                   percent: 5,  phase_index: 9 },
];

/**
 * The template for THIS site: each stage payment linked to the site's own stage
 * (Utils/stagePlan) — "Structure — columns & slab" to the first slab, "Roof slab"
 * to the top one — by index into its stage list, with the key alongside.
 */
function templateFor(project) {
    const { legacyKey, OLD_DEFAULT } = require("../Utils/stagePlan");
    const phases = project.phases || [];
    return TEMPLATE.map((x) => {
        if (x.phase_index == null) return { ...x };
        const key = phases.some((s) => s.key) ? legacyKey(OLD_DEFAULT[x.phase_index], phases) : null;
        const i = key ? phases.findIndex((s) => s.key === key) : x.phase_index < phases.length ? x.phase_index : -1;
        return { ...x, phase_index: i >= 0 ? i : null, phase_key: i >= 0 ? phases[i].key || null : null };
    });
}

const paiseOf = (rupees) => money.toPaise(String(rupees ?? 0));
const label = (p) => p.stage_name || p.purpose;

/** The builder's letterhead, from their saved profile or their account. */
async function letterheadFor(builderId) {
    const [bp, u] = await Promise.all([
        BusinessProfile.findOne({ builder_id: builderId }).lean(),
        User.findById(builderId).select("name phone email").lean(),
    ]);
    let legacy = null;
    if (u?.phone) {
        try { legacy = await require("../Model/Builder").findOne({ phone: u.phone }).select("company_name gstin").lean(); } catch (_) { /* optional */ }
    }
    return {
        name: bp?.name || legacy?.company_name || u?.name || "",
        person: bp?.person || u?.name || "",
        phone: bp?.phone || u?.phone || "",
        email: bp?.email || u?.email || "",
        address: bp?.address || "",
        gstin: bp?.gstin || legacy?.gstin || "",
        logo_url: bp?.logo_url || "",
        complete: Boolean(bp?.name && bp?.address),
    };
}

/** "98450 12345" / "+91-9845012345" → "919845012345", or "" */
function waNumber(phone) {
    const d = String(phone || "").replace(/\D/g, "");
    if (d.length === 10) return `91${d}`;
    if (d.length === 12 && d.startsWith("91")) return d;
    return "";
}

function dueMessage(project, items, letterhead) {
    const total = items.reduce((t, p) => t + paiseOf(p.amount), 0);
    const lines = items.map((p) => `• ${label(p)}: ${money.formatRupees(paiseOf(p.amount))}`).join("\n");
    const due = items[0]?.due_date ? new Date(items[0].due_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }) : "";
    return `Namaste ${project.client_name || ""},\n\nThe ${label(items[0]).toLowerCase()} stage of ${project.name} is complete. ` +
        `As per our agreement the following is now due${due ? ` by ${due}` : ""}:\n${lines}\nTotal: ${money.formatRupees(total)}\n\n` +
        `Photos and details are in the Bricks Agent app.\n— ${letterhead.person || letterhead.name}`;
}

/**
 * Raise scheduled payments: they become owed (pending, in the books), extras
 * waiting for "the next stage" come along, and the owner is told.
 */
async function raise(project, items, { dueDate = null, by = null } = {}) {
    const due = dueDate || new Date(Date.now() + 7 * 864e5);
    const ledger = require("./ledger");
    const raised = [];
    const list = [...items];
    if (items.some((p) => p.kind !== "extra")) {
        const extras = await ProjectPayment.find({ project_id: project._id, status: "scheduled", with_next_stage: true, is_delete: 0 });
        list.push(...extras.filter((e) => !list.some((x) => String(x._id) === String(e._id))));
    }
    for (const p of list) {
        if (p.status !== "scheduled") continue;
        p.status = "pending";
        p.raised_at = new Date();
        p.due_date = p.due_date || due;
        p.with_next_stage = false;
        await p.save();
        await ledger.mirrorProjectPayment(p, project);
        raised.push(p);
    }
    if (raised.length) {
        // look at the latest site photos for each stage just asked for (never blocks the raise)
        require("./ai_stage").checkInBackground(project, raised);
        const total = raised.reduce((t, p) => t + paiseOf(p.amount), 0);
        await notifyProject(project._id, {
            title: "Payment due",
            body: `${label(raised[0])}${raised.length > 1 ? ` + ${raised.length - 1} more` : ""} — ${money.formatRupees(total)}`,
            kind: "payment",
            route: `/project/${project._id}?tab=payments`,
            excludeUserId: by,
        });
    }
    return raised;
}

async function planView(project) {
    const items = await ProjectPayment.find({ project_id: project._id, is_delete: 0, status: { $ne: "cancelled" } })
        .sort({ sort: 1, createdAt: 1 }).lean();
    const sum = (st) => items.filter((p) => st.includes(p.status)).reduce((t, p) => t + paiseOf(p.amount), 0);
    const contract = paiseOf(project.budget || 0);
    const planned = items.reduce((t, p) => t + paiseOf(p.amount), 0);
    const position = await require("./ledger").positionFor([project._id]);
    return {
        contract_paise: contract,
        items: items.map((p) => ({ ...p, amount_paise: paiseOf(p.amount), phase_name: p.phase_index != null ? project.phases?.[p.phase_index]?.name || "" : "" })),
        totals: {
            scheduled_paise: sum(["scheduled"]), due_paise: sum(["pending"]), paid_paise: sum(["paid"]),
            planned_paise: planned, unplanned_paise: Math.max(0, contract - planned),
            // received counts money from before the app too (catch-up)
            received_to_date_paise: position.received_paise,
        },
        phases: (project.phases || []).map((ph, i) => ({ index: i, key: ph.key || "", name: ph.name, status: ph.status })),
        template: templateFor(project),
        owner_phone: project.client_phone || "",
    };
}

// GET /api/projects/:pid/payment-plan
exports.getPlan = async (req, res) => {
    try {
        const { ensureStages } = require("../Utils/stageStore");
        const p = await ensureStages(req.project);
        return ok(res, await planView(p));
    } catch (err) {
        console.error("payment plan error:", err);
        return fail(res, 500, "Server error");
    }
};

// PUT /api/projects/:pid/payment-plan
// { contract_value?, items: [{ stage_name, percent? | amount?, phase_index?, due_now?, auto_raise? }] }
// Replaces the stages not yet raised; raised and paid ones stay as they are.
exports.setPlan = async (req, res) => {
    try {
        const p = await require("../Utils/stageStore").ensureStages(req.project);
        const b = req.body || {};
        let contract = paiseOf(p.budget || 0);
        if (b.contract_value != null && b.contract_value !== "") {
            try { contract = money.toPaise(String(b.contract_value)); } catch (e) { return fail(res, 400, `Contract value: ${e.message}`); }
        }
        const items = Array.isArray(b.items) ? b.items.slice(0, 30) : [];
        if (!items.length) return fail(res, 400, "Add at least one stage");
        const usesPercent = items.some((x) => x.percent != null && x.percent !== "");
        if (usesPercent && !(contract > 0)) return fail(res, 400, "Set the contract value to plan by percentage");

        const kept = await ProjectPayment.find({ project_id: p._id, is_delete: 0, status: { $in: ["pending", "paid"] } }).lean();
        const keptPaise = kept.reduce((t, x) => t + paiseOf(x.amount), 0);

        const rows = [];
        for (const [i, x] of items.entries()) {
            const name = String(x.stage_name || "").trim().slice(0, 80);
            if (!name) return fail(res, 400, `Stage ${i + 1}: give it a name`);
            const pi = x.phase_index == null || x.phase_index === "" ? null : Number(x.phase_index);
            if (pi != null && !(Number.isInteger(pi) && pi >= 0 && pi < (p.phases || []).length)) return fail(res, 400, `${name}: pick one of the project's phases`);
            let paise;
            if (x.amount != null && x.amount !== "") {
                try { paise = money.toPaise(String(x.amount)); } catch (e) { return fail(res, 400, `${name}: ${e.message}`); }
            } else {
                const pct = Number(x.percent);
                if (!(pct > 0 && pct <= 100)) return fail(res, 400, `${name}: give a percentage or an amount`);
                paise = Math.round((contract * pct) / 100);
            }
            if (paise <= 0) return fail(res, 400, `${name}: amount must be more than zero`);
            rows.push({ name, pi, paise, pct: x.percent != null && x.percent !== "" ? Number(x.percent) : null, dueNow: !!x.due_now, auto: x.auto_raise !== false, kind: x.kind === "advance" ? "advance" : "stage" });
        }
        const total = rows.reduce((t, r) => t + r.paise, 0);
        if (contract > 0 && total + keptPaise > contract + 100) {
            return fail(res, 400, `The plan (${money.formatRupees(total + keptPaise)} with what's already raised) is more than the contract (${money.formatRupees(contract)}).`);
        }

        // the old plan's untouched stages go; raised and paid ones stay
        await ProjectPayment.updateMany({ project_id: p._id, status: "scheduled", kind: { $in: ["stage", "advance"] }, is_delete: 0 }, { $set: { is_delete: 1 } });
        if (contract !== paiseOf(p.budget || 0)) await Project.updateOne({ _id: p._id }, { $set: { budget: money.toRupees(contract) } });
        const project = await Project.findById(p._id);

        const created = [];
        for (const [i, r] of rows.entries()) {
            created.push(await ProjectPayment.create({
                project_id: p._id, amount: money.toRupees(r.paise), purpose: r.name, stage_name: r.name, percent: r.pct,
                phase_index: r.pi, phase_key: r.pi != null ? project.phases[r.pi]?.key || null : null, auto_raise: r.auto, kind: r.kind, sort: i + 1, status: "scheduled", raised_by: callerId(req),
            }));
        }
        // a stage whose phase is already complete is owed now, as is anything marked due now
        const dueNow = created.filter((c, i) => rows[i].dueNow || (c.phase_index != null && project.phases[c.phase_index]?.status === "completed"));
        const raised = dueNow.length ? await raise(project, dueNow, { by: callerId(req) }) : [];
        const view = await planView(project);
        return ok(res, { ...view, raised_now: raised.map((x) => x._id), whatsapp: raised.length ? await whatsappFor(project, raised) : null }, 201);
    } catch (err) {
        console.error("set payment plan error:", err);
        return fail(res, 500, "Server error");
    }
};

async function whatsappFor(project, items) {
    const lh = await letterheadFor(project.builder_id);
    const text = dueMessage(project, items, lh);
    const n = waNumber(project.client_phone);
    return { phone: n, text, url: n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}` };
}

// POST /api/projects/:pid/payments/:payId/raise { due_date? }
exports.raiseNow = async (req, res) => {
    try {
        const p = await ProjectPayment.findOne({ _id: req.params.payId, project_id: req.project._id, is_delete: 0 });
        if (!p) return fail(res, 404, "Payment not found");
        if (p.status !== "scheduled") return fail(res, 409, p.status === "paid" ? "This has already been paid" : "This is already raised");
        let due = null;
        if (req.body?.due_date) {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(String(req.body.due_date))) return fail(res, 400, "due_date must be like 2026-12-15");
            due = new Date(`${req.body.due_date}T12:00:00Z`);
        }
        const raised = await raise(req.project, [p], { dueDate: due, by: callerId(req) });
        return ok(res, { raised, whatsapp: await whatsappFor(req.project, raised) });
    } catch (err) {
        console.error("raise payment error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/:pid/payments/:payId/reminder — the WhatsApp message for a due payment
exports.reminder = async (req, res) => {
    try {
        const p = await ProjectPayment.findOne({ _id: req.params.payId, project_id: req.project._id, is_delete: 0, status: "pending" }).lean();
        if (!p) return fail(res, 404, "No payment is due here");
        return ok(res, await whatsappFor(req.project, [p]));
    } catch (err) {
        console.error("payment reminder error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/:pid/payments/:payId/receipt
exports.receipt = async (req, res) => {
    try {
        const p = await ProjectPayment.findOne({ _id: req.params.payId, project_id: req.project._id, is_delete: 0 }).lean();
        if (!p) return fail(res, 404, "Payment not found");
        if (p.status !== "paid") return fail(res, 409, "A receipt is made once the payment is received");
        const project = req.project;
        const position = await require("./ledger").positionFor([project._id]);
        const contract = paiseOf(project.budget || 0);
        const amount = paiseOf(p.amount);
        return ok(res, {
            letterhead: await letterheadFor(project.builder_id),
            receipt_no: p.receipt_no || null,
            date: p.paid_at,
            received_from: project.client_name || "",
            project: { name: project.name, address: project.address || "" },
            towards: label(p),
            amount_paise: amount,
            amount_words: rupeesInWords(amount),
            mode: p.razorpay_payment_id ? "razorpay" : p.paid_mode || "cash",
            reference: p.razorpay_payment_id || p.paid_ref || "",
            contract_paise: contract,
            received_to_date_paise: position.received_paise,
            balance_paise: Math.max(0, contract - position.received_paise),
        });
    } catch (err) {
        console.error("receipt error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/:pid/stage-letter?payment_id=
// The letter an owner gives the bank to release the next loan tranche.
exports.stageLetter = async (req, res) => {
    try {
        const project = req.project;
        let p = null;
        if (req.query.payment_id) {
            p = await ProjectPayment.findOne({ _id: req.query.payment_id, project_id: project._id, is_delete: 0 }).lean();
            if (!p) return fail(res, 404, "Payment not found");
        } else {
            // banks finance construction stages, so the stage payment is the claim — not an extra
            p = await ProjectPayment.findOne({ project_id: project._id, is_delete: 0, status: "pending", kind: { $in: ["stage", "advance"] } }).sort({ raised_at: -1, sort: -1 }).lean()
                || await ProjectPayment.findOne({ project_id: project._id, is_delete: 0, status: "pending" }).sort({ raised_at: -1, createdAt: -1 }).lean();
        }
        const done = (project.phases || []).filter((ph) => ph.status === "completed");
        const updates = await ProjectUpdate.find({ project_id: project._id, is_delete: 0, images: { $exists: true, $ne: [] } })
            .sort({ createdAt: -1 }).limit(6).select("images createdAt").lean();
        const photos = updates.flatMap((u) => (u.images || []).map((url) => ({ url, date: u.createdAt }))).slice(0, 4);
        const position = await require("./ledger").positionFor([project._id]);
        return ok(res, {
            letterhead: await letterheadFor(project.builder_id),
            date: new Date(),
            bank: project.bank || {},
            plan_approval_no: project.plan_approval_no || "",
            owner: project.client_name || "",
            property: { name: project.name, address: project.address || "" },
            progress: project.progress || 0,
            phases: (project.phases || []).map((ph) => ({ name: ph.name, status: ph.status, completed_at: ph.completed_at || null })),
            stage_reached: done.length ? done[done.length - 1].name : null,
            claim: p ? { towards: label(p), amount_paise: paiseOf(p.amount), amount_words: rupeesInWords(paiseOf(p.amount)), due_date: p.due_date || null } : null,
            stage_check: p?.stage_check && p.stage_check.verdict !== "no_photos" ? { verdict: p.stage_check.verdict, sentence: p.stage_check.sentence, checked_at: p.stage_check.checked_at } : null,
            contract_paise: paiseOf(project.budget || 0),
            received_to_date_paise: position.received_paise,
            photos,
            missing: [
                !project.bank?.name && "the bank's name",
                !project.bank?.loan_account && "the loan account number",
                !project.address && "the property address",
            ].filter(Boolean),
        });
    } catch (err) {
        console.error("stage letter error:", err);
        return fail(res, 500, "Server error");
    }
};

// PUT /api/projects/:pid/bank { name?, branch?, loan_account?, plan_approval_no? }
exports.setBank = async (req, res) => {
    try {
        const b = req.body || {};
        const set = {};
        for (const k of ["name", "branch", "loan_account"]) if (b[k] != null) set[`bank.${k}`] = String(b[k]).trim().slice(0, 80);
        if (b.plan_approval_no != null) set.plan_approval_no = String(b.plan_approval_no).trim().slice(0, 60);
        if (!Object.keys(set).length) return fail(res, 400, "Nothing to save");
        const p = await Project.findByIdAndUpdate(req.project._id, { $set: set }, { new: true }).select("bank plan_approval_no").lean();
        return ok(res, p);
    } catch (err) {
        console.error("set bank error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET / PUT /api/business-profile   (builder)
exports.getProfile = async (req, res) => {
    try { return ok(res, await letterheadFor(String(req.user.id || req.user._id))); }
    catch (err) { console.error("business profile error:", err); return fail(res, 500, "Server error"); }
};
exports.setProfile = async (req, res) => {
    try {
        const b = req.body || {};
        const set = {};
        for (const k of ["name", "person", "phone", "email", "address", "gstin"]) if (b[k] != null) set[k] = String(b[k]).trim().slice(0, k === "address" ? 240 : 80);
        if (set.gstin && !/^[0-9A-Z]{15}$/.test(set.gstin.toUpperCase())) return fail(res, 400, "GSTIN is 15 letters and numbers");
        if (set.gstin) set.gstin = set.gstin.toUpperCase();
        const builder = String(req.user.id || req.user._id);
        await BusinessProfile.findOneAndUpdate({ builder_id: builder }, { $set: set, $setOnInsert: { builder_id: builder } }, { upsert: true });
        return ok(res, await letterheadFor(builder));
    } catch (err) {
        console.error("set business profile error:", err);
        return fail(res, 500, "Server error");
    }
};

/**
 * Hooks used elsewhere:
 *   onPhaseCompleted — the phase's scheduled stage payments are raised
 *   onVariationApproved — approved extra work becomes a payment
 */
exports.onPhaseCompleted = async (project, phaseIndex, by) => {
    try {
        const items = await ProjectPayment.find({ project_id: project._id, status: "scheduled", phase_index: phaseIndex, auto_raise: true, is_delete: 0 });
        if (!items.length) return [];
        return await raise(project, items, { by });
    } catch (err) {
        console.error("auto-raise on phase failed:", err.message);
        return [];
    }
};

exports.onVariationApproved = async (project, approval, by) => {
    try {
        const delta = Math.round(Number(approval.cost_delta) * 100);
        if (!delta) return null;
        if (delta < 0) {
            // work taken out: the last planned stage comes down by that much (never below zero)
            const last = await ProjectPayment.findOne({ project_id: project._id, status: "scheduled", kind: { $in: ["stage", "advance"] }, is_delete: 0 }).sort({ sort: -1 });
            if (last) {
                last.amount = money.toRupees(Math.max(0, paiseOf(last.amount) + delta));
                last.notes = `${last.notes ? `${last.notes}\n` : ""}Reduced for "${approval.title}"`;
                await last.save();
            }
            return last;
        }
        const handover = Math.max(0, (project.phases || []).length - 1);
        const pay = await ProjectPayment.create({
            project_id: project._id, amount: money.toRupees(delta), purpose: `Extra work: ${approval.title}`,
            stage_name: `Extra work: ${approval.title}`, kind: "extra", variation_id: approval._id, sort: 999,
            status: "scheduled", with_next_stage: approval.bill_with === "next_stage",
            phase_index: approval.bill_with === "handover" ? handover : null, raised_by: by,
        });
        if (approval.bill_with === "now") await raise(project, [pay], { by });
        return pay;
    } catch (err) {
        console.error("variation billing failed:", err.message);
        return null;
    }
};

// the standard stage plan, for a quotation laid out from an estimate (Controller/project_ai)
module.exports.TEMPLATE = TEMPLATE;
module.exports.templateFor = templateFor;
