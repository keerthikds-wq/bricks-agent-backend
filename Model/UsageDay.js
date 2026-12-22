const { model, Schema } = require("mongoose");

/**
 * How the app is used — counts only, one document per person per day (IST).
 *
 * Which screens were opened, which actions were finished, and how the daily close went
 * (started, saved, abandoned, how long it took). Never content: no text, no amounts,
 * no names, no site details — only the screen/action names the app itself defines.
 * Read back as totals by GET /api/usage/summary (admins only).
 */
const usageDaySchema = new Schema(
    {
        user_id:  { type: Schema.Types.ObjectId, ref: "user", required: true },
        date:     { type: String, required: true },        // YYYY-MM-DD, India
        role:     { type: String, default: "" },
        version:  { type: String, default: "" },
        opens:    { type: Number, default: 0 },
        screens:  { type: Map, of: Number, default: {} },
        actions:  { type: Map, of: Number, default: {} },
        close_day: {
            started:   { type: Number, default: 0 },
            saved:     { type: Number, default: 0 },
            abandoned: { type: Number, default: 0 },
            ms:        { type: [Number], default: [] },     // seconds from open to save, last 20
        },
    },
    { timestamps: true }
);
usageDaySchema.index({ user_id: 1, date: 1 }, { unique: true });
usageDaySchema.index({ date: 1 });

module.exports = model("usage_day", usageDaySchema);
