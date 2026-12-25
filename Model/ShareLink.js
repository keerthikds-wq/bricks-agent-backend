const { model, Schema } = require("mongoose");

/**
 * A design shared outside the app: one unguessable link (/d/<token>) that
 * opens a page anyone can read on a phone — the 3D house in its front style,
 * the floor plans, the site plan, and (only if the builder chose) the
 * quotation. Never the builder's own costs.
 *
 * The link points at what was shared (the plan, site plan and quotation of
 * that moment) but the 3D house and its front stay live: restyle the front
 * and the link shows the new one.
 */
const shareLinkSchema = new Schema(
    {
        token:      { type: String, required: true, unique: true },
        // "design": the house, plans and quotation (/d/<token>); "film": one stage's film for the owner (/f/<token>);
        // "day": a site person's link to report the day without the app (/s/<token>, Controller/day_link)
        kind:       { type: String, enum: ["design", "film", "day"], default: "design", index: true },
        to_phone:   { type: String, default: "" },
        last_sent_at: { type: Date, default: null },        // a day link: the last report sent from it
        stage_key:  { type: String, default: "" },
        project_id: { type: Schema.Types.ObjectId, ref: "project", index: true, required: function () { return !this.saved_plan_id; } },
        saved_plan_id: { type: Schema.Types.ObjectId, ref: "saved_plan", index: true, default: undefined },   // a plan kept for later, on no site
        created_by: { type: Schema.Types.ObjectId, ref: "user", required: true },
        include: {
            house3d:    { type: Boolean, default: true },
            floorPlans: { type: Boolean, default: true },
            sitePlan:   { type: Boolean, default: true },
            price:      { type: Boolean, default: false },   // the quotation only
            contact:    { type: Boolean, default: true },    // the builder's name and phone
        },
        // what was shared, pinned
        floor_plan_id: { type: Schema.Types.ObjectId, default: null },
        site_plan_id:  { type: Schema.Types.ObjectId, default: null },
        quotation_id:  { type: Schema.Types.ObjectId, default: null },
        cover_url:  { type: String, default: "" },          // a 3D snapshot, else the plan's picture
        message:    { type: String, default: "" },
        lang:       { type: String, default: "en" },        // the page opens in the builder's language
        to_name:    { type: String, default: "" },
        expires_at: { type: Date, default: null },
        revoked:    { type: Boolean, default: false },
        views:      { type: Number, default: 0 },
        last_viewed_at: { type: Date, default: null },
        last_told_at:   { type: Date, default: null },      // when the builder was last told it was opened
        // a link for yourself — "open the 3D house in the browser": never listed with
        // the shared links, never counted, no "someone opened it" message
        self:       { type: Boolean, default: false },
    },
    { timestamps: true }
);

module.exports = model("share_link", shareLinkSchema);
