const { model, Schema } = require("mongoose");

/**
 * Money handed to a worker or a mestri: an advance during the week, or the
 * settlement at the end of it (Controller/labour.js).
 *
 * One document per site the money is booked to — a settlement for a mason who
 * worked on two sites is split by what he earned on each, all sharing a
 * batch_id, so each site's books carry their own share.
 *
 * What a worker is owed is never stored: it is earned (attendance + measured
 * piece-rate work) minus these payments, recomputed every time, so the
 * builder's and the worker's view of the balance cannot drift apart.
 */
const workerPaymentSchema = new Schema(
    {
        builder_id: { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },
        worker_id:  { type: Schema.Types.ObjectId, ref: "worker", required: true, index: true },
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },

        kind: { type: String, enum: ["advance", "settlement"], required: true },
        amount_paise: {
            type: Number, required: true, min: 1,
            validate: { validator: Number.isInteger, message: "amount_paise must be whole paise" },
        },
        paid_on: { type: Date, required: true, index: true },
        payment_mode: { type: String, enum: ["", "cash", "upi", "bank_transfer", "cheque"], default: "cash" },
        note: { type: String, default: "", trim: true },

        // settlement only: the week it closed, and what it was worked out from
        period_from: { type: Date },
        period_to:   { type: Date },
        earned_paise: { type: Number },   // earned in the period, all sites
        due_paise:    { type: Number },   // what was due before paying

        batch_id:   { type: Schema.Types.ObjectId, index: true },
        created_by: { type: Schema.Types.ObjectId, ref: "user" },
        is_delete:  { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

workerPaymentSchema.index({ worker_id: 1, paid_on: 1, is_delete: 1 });

// edited and deleted with history, Undo-able (Utils/entryEdit)
workerPaymentSchema.plugin(require("./plugins/editable"));

module.exports = model("worker_payment", workerPaymentSchema);
