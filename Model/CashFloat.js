const { model, Schema } = require("mongoose");

/**
 * Cash the builder has handed to someone on site — a supervisor's float.
 * The holder may be an app user (field staff spends from their own phone) or
 * just a name (the builder records spends for them). Balance is never stored:
 * it is worked out from the moves (Model/CashMove).
 */
const cashFloatSchema = new Schema(
    {
        builder_id:     { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },
        holder_user_id: { type: Schema.Types.ObjectId, ref: "user", default: null, index: true },
        holder_name:    { type: String, required: true, trim: true },
        holder_phone:   { type: String, default: "", trim: true },
        active:         { type: Boolean, default: true },
        created_by:     { type: Schema.Types.ObjectId, ref: "user" },
        is_delete:      { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

module.exports = model("cash_float", cashFloatSchema);
