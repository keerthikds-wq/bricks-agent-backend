const { model, Schema } = require("mongoose");

/**
 * The official monthly price index for a building material — the Wholesale
 * Price Index published by the Office of Economic Adviser (Ministry of Commerce
 * and Industry), base 2022-23 = 100. One row per item per month.
 *
 * An index, not a price: it says how fast a material is getting dearer across
 * India, which is what a builder needs to time a purchase. The rupee figure
 * comes from builders' own bills (Utils/marketPrices).
 */
const materialIndexSchema = new Schema(
    {
        material: { type: String, required: true, index: true },   // our key: cement, steel, …
        item:     { type: String, required: true },                // the index's own item name
        code:     { type: String, required: true },                // the index's commodity code
        month:    { type: String, required: true },                // "2026-10"
        value:    { type: Number, required: true },
        source:   { type: String, default: "WPI, Office of Economic Adviser (base 2022-23 = 100)" },
        file:     { type: String, default: "" },                   // the release it came from
    },
    { timestamps: true }
);

materialIndexSchema.index({ material: 1, code: 1, month: 1 }, { unique: true });   // steel and TMT share an item
materialIndexSchema.index({ material: 1, month: -1 });

module.exports = model("materialindex", materialIndexSchema);
