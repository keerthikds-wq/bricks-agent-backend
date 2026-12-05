const LedgerEntry   = require("../Model/LedgerEntry");
const WorkerPayment = require("../Model/WorkerPayment");
const money         = require("./money");

/**
 * Labour in the books — one rule, applied after every change.
 *
 * Wages are EARNED one way (a day's attendance, a daily log's headcount, or a
 * measured piece of contract work) and PAID another (an advance on Wednesday,
 * the settlement on Saturday). Earned and paid rarely line up day for day, so
 * neither side is allowed to edit the other:
 *
 *   • every payment is its own dated cash entry (source "wage_payment"),
 *     so cash charts show money on the day it left the builder's hand;
 *   • every earned entry keeps what it earned (`accrued_paise`) and shows
 *     only what is still UNPAID (`amount_paise`), oldest work paid first.
 *
 * So a site's labour cost = unpaid remainders + payments = earned (plus any
 * advance not yet worked off), "wages due" = the unpaid remainders, and
 * nothing is counted twice. Everything is recomputed from scratch per site,
 * so the result never depends on the order things were entered in.
 */

const ACCRUAL_SOURCES = ["attendance", "daily_log", "piece_rate"];

/** Post one WorkerPayment as its cash entry (or retire it when deleted). */
async function mirrorPayment(p, workerName = "") {
    if (p.is_delete) {
        await LedgerEntry.updateOne({ source: "wage_payment", source_ref: p._id }, { $set: { is_delete: 1 } });
        return;
    }
    const what = p.kind === "advance" ? "Advance" : "Wages";
    const fmt = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }) : "";
    const period = p.kind === "settlement" && p.period_from && p.period_to ? ` (${fmt(p.period_from)} – ${fmt(p.period_to)})` : "";
    await LedgerEntry.findOneAndUpdate(
        { source: "wage_payment", source_ref: p._id },
        {
            $set: {
                project_id: p.project_id, builder_id: p.builder_id,
                direction: "out", category: "labour_wage", status: "settled",
                amount_paise: p.amount_paise, amount: money.toRupees(p.amount_paise),
                party_name: workerName, description: `${what}${workerName ? ` — ${workerName}` : ""}${period}`,
                occurred_on: p.paid_on, settled_on: p.paid_on, payment_mode: p.payment_mode || "",
                source: "wage_payment", source_ref: p._id, created_by: p.created_by, is_delete: 0,
            },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
    );
}

/**
 * Re-apply all labour payments on a site to its earned wages, oldest first.
 * Returns { earned_paise, paid_paise, unpaid_paise, advance_paise }.
 */
async function reconcileLabour(projectId) {
    const [accruals, payments] = await Promise.all([
        LedgerEntry.find({
            project_id: projectId, source: { $in: ACCRUAL_SOURCES }, category: "labour_wage",
            is_delete: 0, status: { $ne: "cancelled" },
        }).sort({ occurred_on: 1, _id: 1 }).lean(),
        WorkerPayment.find({ project_id: projectId, is_delete: 0 }).select("amount_paise paid_on").sort({ paid_on: 1 }).lean(),
    ]);

    let pool = payments.reduce((a, p) => a + p.amount_paise, 0);
    const paid = pool;
    const lastPaid = payments.length ? payments[payments.length - 1].paid_on : null;
    let earned = 0, unpaid = 0;
    const ops = [];

    for (const e of accruals) {
        let accrued = e.accrued_paise;
        if (accrued == null) {
            // Written before this rule existed. One already marked settled by
            // hand was paid the old way — leave it exactly as it is.
            if (e.status === "settled") continue;
            accrued = e.amount_paise;
        }
        earned += accrued;
        const take = Math.min(pool, accrued);
        pool -= take;
        const left = accrued - take;
        unpaid += left;
        const status = left > 0 ? "pending" : "settled";
        if (e.amount_paise !== left || e.status !== status || e.accrued_paise !== accrued) {
            ops.push({
                updateOne: {
                    filter: { _id: e._id },
                    update: {
                        $set: {
                            accrued_paise: accrued, amount_paise: left, amount: money.toRupees(left), status,
                            settled_on: left > 0 ? null : (lastPaid || new Date()),
                        },
                    },
                },
            });
        }
    }
    if (ops.length) await LedgerEntry.bulkWrite(ops);

    // `spent` on the project is derived from settled outgoings
    await require("../Controller/ledger").syncProjectSpent(projectId);
    return { earned_paise: earned, paid_paise: paid, unpaid_paise: unpaid, advance_paise: pool };
}

module.exports = { reconcileLabour, mirrorPayment, ACCRUAL_SOURCES };
