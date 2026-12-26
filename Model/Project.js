const { model, Schema } = require("mongoose");

/**
 * Project — the spine of the builder-centric model.
 *
 * A builder owns the project. Everyone else (client/owner, field staff,
 * vendors) is LINKED to it through ProjectMember. Access is resolved by
 * Middleware/projectAccess.js — never check ownership inline in a controller.
 *
 * Ported from Bricks_agent_v2 (backend/routers/projects.py) and merged with
 * the phase list already used by ProjectTimeline so existing Construction
 * Tracking data maps across cleanly.
 */

// One stage of the build (Utils/stagePlan): the site's stage list is the phases array.
const PhaseEditSchema = new Schema({ at: Date, by: Schema.Types.ObjectId, changes: Schema.Types.Mixed }, { _id: false });
/**
 * A work step inside a stage (Utils/stageWork): shuttering → steel → conduits →
 * the engineer's check → the pour → curing → de-shuttering. A "gate" step holds
 * the steps after it until it is signed; the stage is done when the last step is.
 */
const StepSchema = new Schema(
    {
        key:      { type: String, required: true },
        name:     { type: String, required: true },
        kind:     { type: String, enum: ["work", "gate", "pour", "curing"], default: "work" },
        days:     { type: Number, default: 1 },
        why:      { type: String, default: null },          // a key of stageWork.WHY
        status:   { type: String, enum: ["pending", "done", "skipped"], default: "pending" },
        planned:  { type: Date, default: null },
        done_at:  { type: Date, default: null },
        done_by:  { type: Schema.Types.ObjectId, default: null },
        note:     { type: String, default: "" },
        photos:   { type: [String], default: undefined },
        update_id: { type: Schema.Types.ObjectId, default: null },   // the feed post the tick made
        auto:     { type: String, default: "" },            // ticked from the site's records: why
    },
    { _id: false }
);

const StagePersonSchema = new Schema(
    {
        role:    { type: String, enum: ["supervisor", "subcontractor", "engineer", "other"], default: "other" },
        name:    { type: String, required: true },
        phone:   { type: String, default: "" },
        user_id: { type: Schema.Types.ObjectId, default: null },
        note:    { type: String, default: "" },               // "shuttering at ₹38 a sq ft"
    },
    { _id: false }
);

const PhaseSchema = new Schema(
    {
        steps:   { type: [StepSchema], default: undefined },
        // slab-day things only a person can know: mixer and vibrator booked, crew told, pooja things
        prep:    { type: Schema.Types.Mixed, default: undefined },
        pour_at: { type: Date, default: null },
        people:  { type: [StagePersonSchema], default: undefined },
        alerts:  { type: Schema.Types.Mixed, default: undefined },   // { slip, eve_pour, morning_tasks, owner_done }
        crews:   { type: Number, default: 1 },                       // mason teams at once (Win back days)
        key:          { type: String, default: "" },        // stable: payments link to it
        name:         { type: String, required: true },
        group:        { type: String, default: "" },        // Foundation, Structure, Walls, Services, Finishes, Handover
        floor:        { type: Number, default: null },
        weight:       { type: Number, default: 5 },         // typical days; progress is weighted by it
        look:         { type: String, default: null },      // photo yardstick (Utils/stageCriteria)
        checklist:    { type: String, default: "" },        // the site check that proves it (data/siteChecks)
        curing:       { type: String, default: "" },        // a curing log of this element means it was cast
        status:       { type: String, enum: ["pending", "in_progress", "completed"], default: "pending" },
        notes:        { type: String, default: "" },
        planned_start: { type: Date, default: null },
        planned_end:   { type: Date, default: null },
        started_at:   { type: Date, default: null },
        completed_at: { type: Date },
        completed_by: { type: Schema.Types.ObjectId, default: null },
        custom:       { type: Boolean, default: false },    // added by the builder
        edit_log:     { type: [PhaseEditSchema], default: undefined },
    },
    { _id: false }
);

const DEFAULT_PHASES = () => [
    { name: "Planning & Design",     status: "pending" },
    { name: "Foundation",            status: "pending" },
    { name: "Structure",             status: "pending" },
    { name: "Brickwork & Walls",     status: "pending" },
    { name: "Roofing",               status: "pending" },
    { name: "Electrical & Plumbing", status: "pending" },
    { name: "Plastering",            status: "pending" },
    { name: "Flooring & Tiling",     status: "pending" },
    { name: "Painting & Finishing",  status: "pending" },
    { name: "Handover",              status: "pending" },
];

const projectSchema = new Schema(
    {
        // ── Ownership ────────────────────────────────────────────────────────
        builder_id: { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },

        // Client (owner) may be linked before they ever sign up — we match on
        // phone at registration time and backfill client_id. Same trick v2 used
        // with email, adapted to phone because auth here is OTP-based.
        client_id:    { type: Schema.Types.ObjectId, ref: "user", default: null, index: true },
        client_phone: { type: String, default: "" },
        client_name:  { type: String, default: "" },

        // ── Identity ─────────────────────────────────────────────────────────
        name:        { type: String, required: true, trim: true },
        description: { type: String, default: "" },
        address:     { type: String, default: "" },
        pincode:     { type: String, default: "" },
        cover_image: { type: String, default: "" },   // Cloudinary secure_url

        project_type: {
            type: String,
            enum: ["residential", "commercial", "industrial", "renovation", "infrastructure"],
            default: "residential",
        },

        // ── Geo (reuses the [lng, lat] convention from Builder/Masonry) ──────
        location: {
            type:        { type: String, default: "Point" },
            coordinates: { type: [Number], default: [0, 0] },
        },

        // ── Scope ────────────────────────────────────────────────────────────
        area_sqft: { type: Number, default: 0 },
        // the site's size as the builder declared it: built-up area, ALL floors (Utils/siteSize)
        built_up_sqft: { type: Number, default: 0 },
        floors:    { type: Number, default: 1 },

        // ── Money (all INR) ──────────────────────────────────────────────────
        budget: { type: Number, default: 0 },
        // the approved budget, locked against an estimate: once locked the site
        // works to it, and the estimate is history (Controller/builder_book adopt)
        budget_locked:    { type: Boolean, default: false },
        budget_locked_at: { type: Date, default: null },
        budget_basis: {
            tier:           { type: String, default: "" },
            estimate_total: { type: Number, default: 0 },
            estimate_id:    { type: Schema.Types.ObjectId, default: null },
            sqft:           { type: Number, default: 0 },     // the size the estimate was made for
        },
        // an approval made before the lock existed has been looked at (Controller/project getProject)
        budget_carried: { type: Boolean, default: false },

        // ── The outside of the house (Utils/elevation): a style and what was changed from it ──
        elevation: {
            style:     { type: String, default: "" },
            overrides: { type: Object, default: undefined },
            source:    { type: String, enum: ["picker", "words", "photo", ""], default: "" },
            note:      { type: String, default: "" },   // why this style, in a line (from a description or a photo)
        },
        // ── The inside, as the builder changed it by hand in the 3D (Utils/decor) ──
        decor: { type: Object, default: undefined },
        spent:  { type: Number, default: 0 },   // maintained by payment mark-paid

        // ── Schedule ─────────────────────────────────────────────────────────
        start_date:        { type: Date },
        expected_end_date: { type: Date },

        // ── Progress ─────────────────────────────────────────────────────────
        // Recomputed from milestone completion; see project_collab.recomputeProgress
        progress: { type: Number, default: 0, min: 0, max: 100 },
        phases:   { type: [PhaseSchema], default: DEFAULT_PHASES },

        status: {
            type: String,
            enum: ["planning", "active", "on_hold", "completed", "archived"],
            default: "planning",
            index: true,
        },

        // ── Provenance ───────────────────────────────────────────────────────
        // Set when a legacy ProjectTimeline row was migrated into this project.
        migrated_from_timeline: { type: Schema.Types.ObjectId, ref: "ProjectTimeline", default: null },

        /**
         * A site that was already under way when the builder started on Bricks
         * Agent. `prior_stages` are workflow steps done before (approved plan,
         * estimate…) so the app doesn't ask for a site plan on a half-built house;
         * `as_of` is the day the books were brought up to date.
         */
        // For the bank's stage letter when the owner builds on a home loan
        bank: {
            name:         { type: String, default: "" },
            branch:       { type: String, default: "" },
            loan_account: { type: String, default: "" },
        },
        plan_approval_no: { type: String, default: "" },

        catch_up: {
            as_of:        { type: Date },
            done_at:      { type: Date },
            prior_stages: { type: [String], default: [] },
            last_id:      { type: Schema.Types.ObjectId },
        },

        // The builder's say on the site's journey (Controller/project_workflow):
        // steps this site doesn't need, and steps done outside the app.
        workflow: {
            skipped: { type: [String], default: [] },
            marked:  { type: [String], default: [] },
        },

        // the stage list was made from the site (Utils/stagePlan) — once, then the builder's own
        stages_v2: { type: Boolean, default: false },

        // put away by the builder (Controller/project_life): what it was, so it comes back as that
        archived_from: { type: String, default: undefined },
        archived_at:   { type: Date, default: undefined },
        deleted_at:    { type: Date, default: undefined },

        is_delete: { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

projectSchema.index({ builder_id: 1, status: 1 });
projectSchema.index({ location: "2dsphere" });

// Counts toward a builder's plan limit only while genuinely live.
projectSchema.statics.activeCountForBuilder = function (builderId) {
    return this.countDocuments({
        builder_id: builderId,
        is_delete:  0,
        status:     { $nin: ["archived", "completed"] },
    });
};

module.exports = model("project", projectSchema);
module.exports.DEFAULT_PHASES = DEFAULT_PHASES;
