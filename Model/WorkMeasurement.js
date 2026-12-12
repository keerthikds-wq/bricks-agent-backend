const { model, Schema } = require("mongoose");

/**
 * A measured part of a piece-rate contract — "412 sq ft done, 14 Dec". Its
 * value (qty × the contract rate) is booked as wages the mestri has earned on
 * that site, through the ledger mirror (source "piece_rate").
 */
const workMeasurementSchema = new Schema(
    {
        builder_id:  { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },
        project_id:  { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },
        contract_id: { type: Schema.Types.ObjectId, ref: "labour_contract", required: true, index: true },
        worker_id:   { type: Schema.Types.ObjectId, ref: "worker", required: true, index: true },

        qty: { type: Number, required: true, min: 0.01 },
        amount_paise: { type: Number, required: true, min: 0 },   // qty × rate, fixed when measured
        measured_on: { type: Date, required: true, index: true },
        note:   { type: String, default: "" },
        photos: { type: [String], default: [] },

        created_by: { type: Schema.Types.ObjectId, ref: "user" },
        is_delete:  { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

// edited and deleted with history, Undo-able (Utils/entryEdit)
workMeasurementSchema.plugin(require("./plugins/editable"));

module.exports = model("work_measurement", workMeasurementSchema);
