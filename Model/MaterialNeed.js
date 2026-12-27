const { model, Schema } = require("mongoose");

/**
 * What a site's drawings say it will take, once the builder has agreed to use it. Each time is a
 * new record beside the old ones; the newest counts. It never touches stock, bills or anything
 * typed by hand (Controller/drawings use → Controller/site_materials overview).
 */
const materialNeedSchema = new Schema(
    {
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true, index: true },
        set_id: { type: Schema.Types.ObjectId, ref: "drawing_set", required: true },
        rev:    { type: Number, required: true },
        items:  { type: [{ _id: false, material: String, label: String, unit: String, qty: Number, net: Number, extra: Number, note: String }], default: [] },
        created_by: { type: Schema.Types.ObjectId, ref: "user" },
        is_delete:  { type: Number, enum: [0, 1], default: 0 },
    },
    { timestamps: true }
);
module.exports = model("material_need", materialNeedSchema);
