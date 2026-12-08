const { model, Schema } = require("mongoose");

/**
 * One app line in one language, as the pipeline left it (Utils/i18n/pipeline).
 * Translated once: the job never re-translates a line already here.
 * status: pass (served) | review (a reader decides) | error (retried next run).
 * A reader's word lives in i18n/<lang>.review.json in the repo and always wins.
 */
const translationSchema = new Schema(
    {
        key:  { type: String, required: true },     // the English line or pattern
        lang: { type: String, required: true, enum: ["te", "kn", "hi"] },
        text: { type: String, default: "" },
        status: { type: String, enum: ["pass", "review", "error"], required: true },
        kind: { type: String, default: "sentence" },
        engine: { type: String, default: "" },
        back: { type: String, default: "" },
        meaning: { type: Number },
        natural: { type: Number },
        suggestion: { type: String },
        why: { type: [String], default: [] },
        error: { type: String },
        v: { type: Number, default: 1 },   // which prompt version wrote it (Utils/i18n/pipeline PROMPT_VERSION)
    },
    { timestamps: true }
);
translationSchema.index({ key: 1, lang: 1 }, { unique: true });
translationSchema.index({ lang: 1, status: 1 });

module.exports = model("translation", translationSchema);
