const { model, Schema } = require("mongoose");

/**
 * One inspection run of one checklist on one project.
 *
 * Items are COPIED from the template when the run starts, so editing the
 * library later never rewrites a past inspection — an inspection is a record
 * of what was checked that day, against what was asked that day.
 */
const ItemSchema = new Schema(
    {
        key: { type: String, required: true },
        label: { type: String, required: true },
        how: { type: String, default: "" },
        ref: { type: String, default: "" },
        critical: { type: Boolean, default: false },
        // null until answered; "na" is a real answer, not a skip.
        result: { type: String, enum: ["pass", "fail", "na", null], default: null },
        note: { type: String, default: "", maxlength: 500 },
        answered_by: { type: Schema.Types.ObjectId, ref: "user", default: null },
        answered_at: { type: Date, default: null },
    },
    { _id: false }
);

const siteCheckSchema = new Schema(
    {
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },
        template_key: { type: String, required: true },
        stage: { type: String, default: "" },
        title: { type: String, required: true },
        // Where on site, for checks that repeat ("First floor slab").
        location: { type: String, default: "", maxlength: 120 },
        items: { type: [ItemSchema], default: [] },
        status: { type: String, enum: ["open", "done"], default: "open" },
        started_by: { type: Schema.Types.ObjectId, ref: "user" },
        completed_by: { type: Schema.Types.ObjectId, ref: "user", default: null },
        completed_at: { type: Date, default: null },
        // removed by mistake? Undo (Controller/entry_edits_more). Older runs have no flag: read as live
        is_delete: { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

siteCheckSchema.index({ project_id: 1, createdAt: -1 });

// edited and deleted with history, Undo-able (Utils/entryEdit)
siteCheckSchema.plugin(require("./plugins/editable"));

module.exports = model("site_check", siteCheckSchema);
