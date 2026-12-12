/**
 * Editing and deleting entries — one set of rules for every kind of entry.
 *
 *   who      the builder can change anything on their site; site staff can
 *            change only what they entered themselves, for 24 hours; an owner
 *            only their own pending approval
 *   history  every edit is recorded on the entry (Model/plugins/editable):
 *            who, when, each field before → after — shown as "Edited" in the app
 *   delete   a soft delete, so the app's Undo brings it back (restore)
 *   confirm  an entry whose money has already moved (a paid bill, a payment the
 *            owner made) asks first: 409 with the reason, then again with confirm
 *
 * Whatever an entry feeds — wages, stock, the books, progress — is worked out
 * again by its controller after the change, never patched by hand.
 */
const STAFF_HOURS = 24;

const me = (req) => String((req.user && (req.user.id || req.user._id)) || "");

/** May this caller change this entry? `author` is the field holding who made it. */
function canChange(req, doc, author = "created_by") {
    const role = req.projectRole;
    if (role === "builder" || role === "admin") return null;
    const by = doc && doc[author];
    if (by && String(by) === me(req)) {
        const age = Date.now() - new Date(doc.createdAt || doc.created_at || 0).getTime();
        if (age <= STAFF_HOURS * 3600e3) return null;
        return { status: 403, message: "You can change your own entries for 24 hours — after that, ask the builder." };
    }
    return { status: 403, message: "Only the builder can change this entry." };
}

const same = (a, b) => {
    if (a instanceof Date || b instanceof Date) return a && b ? new Date(a).getTime() === new Date(b).getTime() : !a && !b;
    if (a && typeof a === "object") return JSON.stringify(a) === JSON.stringify(b);
    return String(a ?? "") === String(b ?? "");
};
const show = (v) => (v instanceof Date ? v.toISOString() : v && typeof v === "object" ? JSON.parse(JSON.stringify(v)) : v ?? null);

/**
 * Apply the allowed fields of `patch` to `doc` and record what changed.
 * `clean` (optional) turns each incoming value into what is stored (a Date, a
 * number), returning undefined to skip it. Returns the changes, or null if none.
 */
function applyEdit(doc, patch, allowed, req, clean = (k, v) => v) {
    const changes = {};
    for (const k of allowed) {
        if (!patch || !(k in patch)) continue;
        const v = clean(k, patch[k]);
        if (v === undefined) continue;
        const was = doc.get ? doc.get(k) : doc[k];
        if (same(was, v)) continue;
        changes[k] = [show(was), show(v)];
        if (doc.set) doc.set(k, v); else doc[k] = v;
    }
    if (!Object.keys(changes).length) return null;
    record(doc, changes, req);
    return changes;
}

/** Add a history line to the entry. */
function record(doc, changes, req) {
    const line = { at: new Date(), by: me(req) || null, by_name: (req.user && req.user.name) || "", changes };
    const log = [...((doc.get ? doc.get("edit_log") : doc.edit_log) || []), line].slice(-50);
    if (doc.set) { doc.set("edit_log", log); doc.set("edited_at", line.at); } else { doc.edit_log = log; doc.edited_at = line.at; }
    return line;
}

/** Soft delete (Undo brings it back). */
async function softRemove(doc, req) {
    doc.is_delete = 1;
    doc.deleted_at = new Date();
    doc.deleted_by = me(req) || null;
    await doc.save();
    return doc;
}

async function restore(doc) {
    doc.is_delete = 0;
    doc.deleted_at = null;
    doc.deleted_by = null;
    await doc.save();
    return doc;
}

/** Ask first: an entry whose money has moved, or a change with a knock-on, needs confirm. */
function needsConfirm(req, message) {
    const yes = (req.body && (req.body.confirm === true || req.body.confirm === "true")) || req.query.confirm === "1" || req.query.confirm === "true";
    return yes ? null : { status: 409, message, needs_confirm: true };
}

/** Send a refusal from canChange / needsConfirm. */
const refuse = (res, r) => res.status(r.status).json({ success: false, message: r.message, ...(r.needs_confirm ? { needs_confirm: true } : {}) });

module.exports = { canChange, applyEdit, record, softRemove, restore, needsConfirm, refuse, STAFF_HOURS };
