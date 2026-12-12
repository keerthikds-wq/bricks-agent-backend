const { model, Schema } = require("mongoose");

/**
 * One concrete element being cured — a footing, a column lift, a slab.
 *
 * Holds what IS 456 needs to say how long it must be kept wet and when its
 * shuttering can come out, the days it was actually watered (one mark per IST
 * day, so a supervisor tapping twice cannot inflate the count), and its cube
 * test results.
 */
const CubeSchema = new Schema(
    {
        age: { type: Number, enum: [7, 28], required: true },
        mpa: { type: [Number], default: [] }, // the 3 cubes of one sample
        tested_on: { type: Date, default: Date.now },
        by: { type: Schema.Types.ObjectId, ref: "user" },
    },
    { _id: false }
);

const curingLogSchema = new Schema(
    {
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },
        element: { type: String, required: true, trim: true, maxlength: 120 },
        element_type: {
            type: String,
            enum: ["footing", "column", "beam", "slab", "wall", "other"],
            default: "slab",
        },
        span_m: { type: Number, default: 0 },
        cement: { type: String, enum: ["opc", "ppc", "psc"], default: "opc" },
        grade: { type: String, default: "M20" },
        hot_weather: { type: Boolean, default: false },
        poured_on: { type: Date, required: true },
        // "YYYY-MM-DD" in IST, one per day watered.
        watered: { type: [String], default: [] },
        cubes: { type: [CubeSchema], default: [] },
        created_by: { type: Schema.Types.ObjectId, ref: "user" },
        is_delete: { type: Number, enum: [0, 1], default: 0 },   // older logs have no flag: read as live
    },
    { timestamps: true }
);

// edited and deleted with history, Undo-able (Utils/entryEdit)
curingLogSchema.plugin(require("./plugins/editable"));

module.exports = model("curing_log", curingLogSchema);
