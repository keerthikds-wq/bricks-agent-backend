const { model, Schema } = require("mongoose");

/** A file of a drawing set, gzipped. Only ever read through the site's own routes (Controller/drawings). */
const drawingFileSchema = new Schema(
    {
        set_id: { type: Schema.Types.ObjectId, ref: "drawing_set", required: true, index: true },
        project_id: { type: Schema.Types.ObjectId, ref: "project", required: true },
        kind: { type: String, enum: ["house.pdf", "house.dxf", "full.pdf", "full.dxf", "quantities.csv"], required: true },
        size: { type: Number, default: 0 },
        data: { type: Buffer, required: true },
    },
    { timestamps: true }
);
drawingFileSchema.index({ set_id: 1, kind: 1 }, { unique: true });

module.exports = model("drawing_file", drawingFileSchema);
