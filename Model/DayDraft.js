const { model, Schema } = require("mongoose");

/**
 * A day's report sent by site staff from their day link (/s/<token>) — no app, no
 * sign-in. It waits as a DRAFT until the builder approves it; approving saves it
 * through Close today (Controller/day_close) and locks it. A second report for the
 * same day from the same link replaces the pending one ("superseded"), so a
 * correction is a new version and the old one stays readable.
 */
const dayDraftSchema = new Schema(
    {
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },
        link_id:    { type: Schema.Types.ObjectId, ref: "share_link", required: true },
        from_name:  { type: String, default: "" },
        date:       { type: String, required: true },             // YYYY-MM-DD, the site's day
        body:       { type: Schema.Types.Mixed, default: {} },    // the Close today body
        status:     { type: String, enum: ["pending", "approved", "rejected", "superseded"], default: "pending", index: true },
        decided_by: { type: Schema.Types.ObjectId, ref: "user", default: null },
        decided_at: { type: Date, default: null },
        reason:     { type: String, default: "" },
        result:     { type: Schema.Types.Mixed, default: null },  // the parts Close today saved
    },
    { timestamps: true }
);
dayDraftSchema.index({ project_id: 1, status: 1, date: -1 });

module.exports = model("day_draft", dayDraftSchema);
