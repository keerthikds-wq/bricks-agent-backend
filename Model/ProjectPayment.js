const { model, Schema } = require("mongoose");

/**
 * ProjectPayment — the money ledger between builder and client.
 *
 * Distinct from Order (marketplace material purchases) and from
 * SubscriptionLog (what the builder pays US). This is stage-payment
 * tracking on a build: "Foundation complete — ₹2,00,000 due".
 *
 * Marking one paid increments Project.spent.
 */
const projectPaymentSchema = new Schema(
    {
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },

        amount:  { type: Number, required: true, min: 0 },
        purpose: { type: String, required: true, trim: true },
        notes:   { type: String, default: "" },

        due_date: { type: Date },

        status: {
            type: String,
            // scheduled: part of the payment plan, not asked for yet (not owed, not in
            // the books); raising it — by hand or when its phase completes — makes it pending
            enum: ["scheduled", "pending", "paid", "cancelled"],
            default: "pending",
            index: true,
        },

        // ── Razorpay (real, not mocked — reuses the live keys) ───────────────
        razorpay_order_id:   { type: String, default: "" },
        razorpay_payment_id: { type: String, default: "" },
        paid_at:             { type: Date },
        paid_offline:        { type: Boolean, default: false },   // builder marked it received in cash

        // ── the payment plan (Controller/billing.js) ─────────────────────────
        kind:        { type: String, enum: ["stage", "advance", "extra", "other"], default: "other" },
        stage_name:  { type: String, default: "" },
        percent:     { type: Number },
        phase_index: { type: Number, default: null },     // raised when this phase is completed
        // the stage it is linked to, by key (Utils/stagePlan) — phase_index is kept in step with it
        phase_key:   { type: String, default: null },
        auto_raise:  { type: Boolean, default: true },
        with_next_stage: { type: Boolean, default: false },   // an extra billed with the next stage
        sort:        { type: Number, default: 0 },
        raised_at:   { type: Date },
        variation_id: { type: Schema.Types.ObjectId, ref: "approval" },

        // proof of stage: what the latest site photos show (Controller/ai_stage.js)
        stage_check: { type: Schema.Types.Mixed, default: null },

        // ── the receipt ───────────────────────────────────────────────────────
        receipt_no: { type: Number },
        paid_mode:  { type: String, default: "" },
        paid_ref:   { type: String, default: "" },

        raised_by: { type: Schema.Types.ObjectId, ref: "user" },
        catch_up_id: { type: Schema.Types.ObjectId, index: true },   // raised while bringing an existing site in
        is_delete: { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

projectPaymentSchema.index({ project_id: 1, status: 1 });

// edited and deleted with history, Undo-able (Utils/entryEdit)
projectPaymentSchema.plugin(require("./plugins/editable"));

module.exports = model("projectpayment", projectPaymentSchema);
