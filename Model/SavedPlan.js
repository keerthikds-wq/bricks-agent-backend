const { model, Schema } = require("mongoose");

/**
 * A design kept for later: a site plan, a floor plan and their 3D house that belong to
 * the builder, not to any site — a plot being looked at, a customer who hasn't signed,
 * an idea. Its drawings are AiArtifacts carrying `saved_plan_id` instead of a project_id,
 * so nothing here ever shows up as a site, in its money or in its reports.
 *
 * When the work comes through, the drawings are copied onto the site
 * (Controller/saved_plans use) and the saved plan stays as it was.
 *
 * It answers to the same names a project does (name, builder_id, floors, area_sqft,
 * address, elevation), so the planner and the 3D house draw both the same way.
 */
const savedPlanSchema = new Schema(
    {
        builder_id:  { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },
        name:        { type: String, required: true, trim: true, maxlength: 80 },
        client_name: { type: String, default: "", trim: true, maxlength: 60 },
        address:     { type: String, default: "", trim: true, maxlength: 160 },
        floors:      { type: Number, default: 1, min: 1, max: 4 },
        area_sqft:   { type: Number, default: 0 },
        elevation: {
            style:     { type: String, default: "" },
            overrides: { type: Object, default: undefined },
            source:    { type: String, enum: ["picker", "words", "photo", ""], default: "" },
            note:      { type: String, default: "" },
        },
        // the inside, as the builder changed it by hand in the 3D (Utils/decor)
        decor: { type: Object, default: undefined },
        // the sites it was used for, newest last
        used: { type: [{ _id: false, project_id: Schema.Types.ObjectId, name: String, at: Date }], default: [] },
        is_delete: { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

savedPlanSchema.index({ builder_id: 1, is_delete: 1, updatedAt: -1 });
savedPlanSchema.virtual("is_saved_plan").get(() => true);

module.exports = model("saved_plan", savedPlanSchema);
