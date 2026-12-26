/**
 * A site's life in the list: put away, brought back, deleted, brought back again.
 *
 *   GET  /api/projects/:pid/contents    what is in it, so "Delete" can say what goes
 *   POST /api/projects/:pid/archive     off the home, the pickers and the reminders; everything kept
 *   POST /api/projects/:pid/unarchive   back as it was (needs a place in the plan, like a new site)
 *   DELETE /api/projects/:pid           gone from every list, for everyone on it; nothing is erased
 *   GET  /api/projects/deleted          my deleted sites
 *   POST /api/projects/:pid/restore     Undo, or any day later
 *
 * A deleted site's records stay attached to it and come back with it. While it is deleted
 * nobody can open it, its shared links stop, and its wages leave the labour balances.
 */
const mongoose = require("mongoose");
const Project = require("../Model/Project");
const { callerId } = require("../Middleware/projectAccess");
const { emitToProject } = require("../Utils/realtime");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });
const LIVE = ["planning", "active", "on_hold"];
const wrap = (what, fn) => async (req, res) => {
    try { return await fn(req, res); } catch (err) { console.error(`${what} error:`, err); return fail(res, 500, "Server error"); }
};

exports.contents = wrap("project contents", async (req, res) => {
    const pid = req.project._id, M = (n) => require(`../Model/${n}`), live = { project_id: pid, is_delete: { $ne: 1 } };
    const [logs, posts, money, payments, drawings, people] = await Promise.all([
        M("DailyLog").countDocuments(live), M("ProjectUpdate").countDocuments(live), M("LedgerEntry").countDocuments(live),
        M("ProjectPayment").countDocuments({ ...live, status: "paid" }), M("AiArtifact").countDocuments({ ...live, kind: { $in: ["site_plan", "floor_plan"] } }),
        M("ProjectMember").countDocuments({ project_id: pid, status: { $in: ["active", "invited"] } }),
    ]);
    return ok(res, { logs, posts, money, payments, drawings, people });
});

exports.archive = wrap("archive project", async (req, res) => {
    if (req.project.status === "archived") return ok(res, { status: "archived" });
    await Project.updateOne({ _id: req.project._id }, { $set: { status: "archived", archived_from: req.project.status, archived_at: new Date() } });
    emitToProject(req.project._id, "project:updated", { status: "archived" });
    return ok(res, { status: "archived", from: req.project.status });
});

/** Is there a place in the builder's plan for one more running site? */
async function hasPlace(builderId) {
    const user = await require("../Model/User").findById(builderId);
    if (!user) return false;
    const s = await require("../Utils/subscription").getStatus(user);
    return s.status === "active" && !!s.can_create_project;
}

exports.unarchive = wrap("unarchive project", async (req, res) => {
    const p = req.project;
    if (p.status !== "archived") return ok(res, { status: p.status });
    const back = [...LIVE, "completed"].includes(p.archived_from) ? p.archived_from : "active";
    // a finished site takes no place in the plan; a running one does, exactly like a new one
    if (LIVE.includes(back) && !(await hasPlace(p.builder_id))) {
        return res.status(402).json({ status: 402, error: true, paywall: true, reason: "limit", message: "Your plan has no free place for another running site. Finish or archive one first, or upgrade." });
    }
    await Project.updateOne({ _id: p._id }, { $set: { status: back }, $unset: { archived_from: 1, archived_at: 1 } });
    emitToProject(p._id, "project:updated", { status: back });
    return ok(res, { status: back });
});

exports.remove = wrap("delete project", async (req, res) => {
    await Project.updateOne({ _id: req.project._id }, { $set: { is_delete: 1, deleted_at: new Date() } });
    emitToProject(req.project._id, "project:deleted", {});
    return ok(res, { deleted: true, id: String(req.project._id), name: req.project.name });
});

exports.deleted = wrap("deleted projects", async (req, res) => {
    const list = await Project.find({ builder_id: callerId(req), is_delete: 1 }).sort({ deleted_at: -1, updatedAt: -1 }).limit(100)
        .select("name address status progress cover_image project_type deleted_at updatedAt").lean();
    return ok(res, list.map((p) => ({ ...p, deleted_at: p.deleted_at || p.updatedAt })));
});

exports.restore = wrap("restore project", async (req, res) => {
    const id = req.params.pid;
    const p = mongoose.isValidObjectId(id) ? await Project.findOne({ _id: id, builder_id: callerId(req), is_delete: 1 }).lean() : null;
    if (!p) return fail(res, 404, "Nothing to bring back");
    // never refused: with no free place in the plan it comes back archived, with all its records
    const running = LIVE.includes(p.status), full = running && !(await hasPlace(p.builder_id));
    await Project.updateOne({ _id: p._id }, { $set: { is_delete: 0, ...(full ? { status: "archived", archived_from: p.status, archived_at: new Date() } : {}) }, $unset: { deleted_at: 1 } });
    return ok(res, { id: String(p._id), name: p.name, status: full ? "archived" : p.status, archived: full, ...(full ? { message: "Your plan has no free place for another running site, so it is in Archived." } : {}) });
});

/** The ids of a builder's deleted sites: their wages are in nobody's balance. */
exports.deletedIds = async (builderId) => Project.find({ builder_id: builderId, is_delete: 1 }).distinct("_id");
