const { Schema } = require("mongoose");

/**
 * Every entry a builder makes can be edited or deleted — and none of it is
 * silent. This adds to a model:
 *
 *   edit_log    [{ at, by, changes: { field: [before, after] } }] — the last 50
 *   edited_at   when it was last changed
 *   deleted_at, deleted_by   a soft delete (is_delete = 1), so Undo can bring it back
 *
 * Used through Utils/entryEdit.
 */
const EditSchema = new Schema({ at: Date, by: Schema.Types.ObjectId, by_name: String, changes: Schema.Types.Mixed }, { _id: false });

module.exports = function editable(schema) {
    schema.add({
        edit_log:   { type: [EditSchema], default: undefined },
        edited_at:  { type: Date, default: null },
        deleted_at: { type: Date, default: null },
        deleted_by: { type: Schema.Types.ObjectId, default: null },
    });
};
