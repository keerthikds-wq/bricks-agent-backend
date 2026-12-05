const { model, Schema } = require("mongoose");

/** Gap-free running numbers (receipt numbers per builder). Incremented atomically. */
const counterSchema = new Schema({ key: { type: String, required: true, unique: true }, seq: { type: Number, default: 0 } });

counterSchema.statics.next = async function (key) {
    const c = await this.findOneAndUpdate({ key }, { $inc: { seq: 1 } }, { upsert: true, new: true });
    return c.seq;
};

module.exports = model("counter", counterSchema);
