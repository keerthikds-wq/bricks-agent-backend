const { model, Schema } = require("mongoose");

/** The builder's letterhead: what goes at the top of receipts and stage letters. */
const businessProfileSchema = new Schema(
    {
        builder_id: { type: Schema.Types.ObjectId, ref: "user", required: true, unique: true },
        name:    { type: String, default: "", trim: true },   // business name
        person:  { type: String, default: "", trim: true },   // who signs
        phone:   { type: String, default: "", trim: true },
        email:   { type: String, default: "", trim: true },
        address: { type: String, default: "", trim: true },
        gstin:   { type: String, default: "", trim: true },
        logo_url: { type: String, default: "" },
    },
    { timestamps: true }
);

module.exports = model("business_profile", businessProfileSchema);
