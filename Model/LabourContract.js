const { model, Schema } = require("mongoose");

/**
 * Work given to a mestri or a gang at a rate per unit — "brickwork, ground
 * floor, ₹38 a sq ft" — instead of daily wages. What is earned comes from
 * measurements (Model/WorkMeasurement), never from attendance.
 */
const labourContractSchema = new Schema(
    {
        builder_id: { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },
        worker_id:  { type: Schema.Types.ObjectId, ref: "worker", required: true, index: true },

        work: { type: String, required: true, trim: true },   // "Brickwork — ground floor"
        unit: { type: String, enum: ["sqft", "rft", "sqm", "cum", "nos", "lumpsum"], required: true },
        rate_paise: {
            type: Number, required: true, min: 1,
            validate: { validator: Number.isInteger, message: "rate_paise must be whole paise" },
        },
        est_qty: { type: Number, default: 0, min: 0 },
        status:  { type: String, enum: ["open", "closed"], default: "open", index: true },
        notes:   { type: String, default: "" },

        created_by: { type: Schema.Types.ObjectId, ref: "user" },
        is_delete:  { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

// edited and deleted with history, Undo-able (Utils/entryEdit)
labourContractSchema.plugin(require("./plugins/editable"));

module.exports = model("labour_contract", labourContractSchema);
