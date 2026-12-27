const { model, Schema } = require("mongoose");

/**
 * One set of working drawings for a site, made by the drawing engine (drawings/) from the
 * site's house plan. A set that is ready is never changed again: changing the house makes a new
 * revision beside it (R0, R1, …), and the old one stays as it was, with the model it was drawn
 * from and the engine's version. The files are in Model/DrawingFile.
 */
const drawingSetSchema = new Schema(
    {
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },
        builder_id: { type: Schema.Types.ObjectId, ref: "user", required: true },
        // waiting | running | ready | blocked (a check failed) | refused (not a house it can design) | failed
        status: { type: String, enum: ["waiting", "running", "ready", "blocked", "refused", "failed"], default: "waiting", index: true },
        step:   { type: String, default: "" },
        message: { type: String, default: "" },            // why it was refused, in plain words
        code:    { type: String, default: "" },
        rev:     { type: Number, default: null },          // only a ready set has a number
        engine:  { type: String, default: "" },
        plan_id: { type: Schema.Types.ObjectId, ref: "aiartifact" },
        form:    { type: Schema.Types.Mixed, default: {} },   // what the builder answered
        building: { type: Schema.Types.Mixed },              // the building model: the only source of the drawings
        sheets:  { type: [{ _id: false, no: String, title: String, kind: String, scale: String }], default: [] },
        checks:  { type: Schema.Types.Mixed, default: [] },
        quantities:   { type: Schema.Types.Mixed },
        calculations: { type: Schema.Types.Mixed },
        summary: { type: Schema.Types.Mixed },               // the few numbers two revisions are compared by
        changes: { type: [String], default: [] },            // against the revision before
        // the engineer's own check happens on paper; this only records that the builder says it is done
        approved: { type: new Schema({ at: Date, by: Schema.Types.ObjectId, by_name: String, engineer: String, licence: String }, { _id: false }), default: null },
        created_by: { type: Schema.Types.ObjectId, ref: "user" },
        created_by_name: { type: String, default: "" },
        is_delete: { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true, minimize: false }
);
drawingSetSchema.index({ project_id: 1, is_delete: 1, createdAt: -1 });
drawingSetSchema.index({ project_id: 1, rev: 1 }, { unique: true, partialFilterExpression: { rev: { $type: "number" } } });

module.exports = model("drawing_set", drawingSetSchema);
