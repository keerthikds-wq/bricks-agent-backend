const { model, Schema } = require("mongoose");

/**
 * One movement of a float:
 *   given     builder → holder (cash or UPI top-up)
 *   spent     holder pays for something on a site (lands in that site's books)
 *   returned  holder → builder
 *   counted   the cash was counted; the difference to the book balance is kept
 *             here (shortage negative, excess positive) so nothing is hidden
 */
const cashMoveSchema = new Schema(
    {
        float_id:   { type: Schema.Types.ObjectId, ref: "cash_float", required: true, index: true },
        builder_id: { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },
        kind: { type: String, enum: ["given", "spent", "returned", "counted"], required: true },

        amount_paise: { type: Number, required: true, min: 0, validate: { validator: Number.isInteger, message: "whole paise" } },
        difference_paise: { type: Number, default: 0 },   // "counted" only: counted − book balance
        date: { type: Date, required: true, index: true },
        payment_mode: { type: String, default: "" },

        // spent only
        project_id: { type: Schema.Types.ObjectId, ref: "project", index: true },
        category:   { type: String, default: "" },
        note:       { type: String, default: "", trim: true },
        photos:     { type: [String], default: [] },
        review: {
            status: { type: String, enum: ["pending", "ok", "query"], default: "pending" },
            note:   { type: String, default: "" },
            by:     { type: Schema.Types.ObjectId, ref: "user" },
            at:     { type: Date },
        },

        created_by: { type: Schema.Types.ObjectId, ref: "user" },
        is_delete:  { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);

// edited and deleted with history, Undo-able (Utils/entryEdit)
cashMoveSchema.plugin(require("./plugins/editable"));

module.exports = model("cash_move", cashMoveSchema);
