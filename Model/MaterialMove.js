const { model, Schema } = require("mongoose");

/**
 * One movement of material on a site: received from a supplier, used in a
 * piece of work, moved to another site, wasted, or returned.
 *
 * Stock is never stored — it is received + moved in − used − moved out −
 * wasted − returned, so it cannot disagree with the history that explains it.
 * A "used" entry may carry the work it went into; then the expected quantity
 * (Utils/materialNorms) is kept beside it so over-use is visible.
 */
const materialMoveSchema = new Schema(
    {
        builder_id: { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },

        material: { type: String, required: true, trim: true, index: true },   // cement | steel | … | other:<name>
        label: { type: String, default: "" },
        unit:  { type: String, required: true },
        qty:   { type: Number, required: true, min: 0.001 },
        kind:  { type: String, enum: ["received", "used", "moved_in", "moved_out", "wasted", "returned"], required: true, index: true },
        date:  { type: Date, required: true, index: true },

        party:      { type: String, default: "", trim: true },   // supplier / other site
        challan_no: { type: String, default: "", trim: true },
        note:       { type: String, default: "", trim: true },
        photos:     { type: [String], default: [] },

        // for "used": the work it went into, and what that work should take
        work: {
            type:     { type: String },
            label:    { type: String },
            batch_id: { type: Schema.Types.ObjectId, index: true },   // one work, several materials
        },
        expected_qty: { type: Number },

        pair_id:         { type: Schema.Types.ObjectId, index: true },   // a move between two sites
        other_project_id: { type: Schema.Types.ObjectId, ref: "project" },
        ledger_entry_id: { type: Schema.Types.ObjectId, ref: "ledger_entry" },   // the supplier bill, if added

        created_by: { type: Schema.Types.ObjectId, ref: "user" },
        is_delete:  { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

materialMoveSchema.index({ project_id: 1, material: 1, is_delete: 1 });

// edited and deleted with history, Undo-able (Utils/entryEdit)
materialMoveSchema.plugin(require("./plugins/editable"));

module.exports = model("material_move", materialMoveSchema);
