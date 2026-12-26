/**
 * Plans for later: designs that belong to the builder and to no site yet.
 *
 *   GET    /api/plans                 mine, newest first, each with its latest drawing in brief
 *   POST   /api/plans                 { name, client_name, address, floors, area_sqft }
 *   PATCH  /api/plans/:sid            the same fields
 *   DELETE /api/plans/:sid            and POST /:sid/restore to undo
 *   POST   /api/plans/:sid/use        { project_id } copy its drawings onto one of my sites
 *   …/ai/… the same drawing routes a site has (Routes/plans → Controller/project_ai)
 *
 * Everything here is the builder's own: another builder's plan is "not found".
 */
const mongoose = require("mongoose");
const SavedPlan = require("../Model/SavedPlan");
const AiArtifact = require("../Model/AiArtifact");
const Project = require("../Model/Project");
const { callerId, resolveProjectRole } = require("../Middleware/projectAccess");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });
const MOST = 200;

/** Loads :sid if it is the caller's, and stands it where a site would be for the drawing routes. */
exports.mine = async (req, res, next) => {
    try {
        const id = req.params.sid, me = callerId(req);
        const p = mongoose.isValidObjectId(id) ? await SavedPlan.findOne({ _id: id, builder_id: me, is_delete: 0 }) : null;
        if (!p) return fail(res, 404, "This plan is no longer saved.");
        req.project = p;
        req.projectRole = "builder";
        req.membership = null;
        req.callerId = me;
        return next();
    } catch (err) {
        console.error("saved plan error:", err);
        return fail(res, 500, "Server error");
    }
};

const text = (v, n) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);

function fields(b) {
    const out = {};
    if (b.name !== undefined) out.name = text(b.name, 80);
    if (b.client_name !== undefined) out.client_name = text(b.client_name, 60);
    if (b.address !== undefined) out.address = text(b.address, 160);
    if (Number.isFinite(Number(b.floors)) && Number(b.floors) >= 1) out.floors = Math.min(4, Math.floor(Number(b.floors)));
    if (Number.isFinite(Number(b.area_sqft)) && Number(b.area_sqft) >= 0) out.area_sqft = Math.min(200000, Number(b.area_sqft));
    return out;
}

/** A plan as the list shows it: what was drawn, never the drawings themselves. */
function brief(p, arts = {}) {
    const fp = arts.floor_plan, sp = arts.site_plan;
    const from = (sp && sp.input) || (fp && fp.input) || {};
    return {
        id: String(p._id), name: p.name, client_name: p.client_name, address: p.address,
        floors: (fp && fp.input && fp.input.floors) || p.floors, area_sqft: p.area_sqft,
        plot: from.plot_width && from.plot_length ? { width_ft: from.plot_width, depth_ft: from.plot_length } : null,
        facing: from.facing || "",
        type_label: (fp && fp.result && fp.result.type_label) || "",
        has: { floor_plan: !!fp, site_plan: !!sp },
        image_url: (fp && ((fp.result && fp.result.preview3d) || fp.image_url)) || (sp && sp.image_url) || "",
        used: (p.used || []).map((u) => ({ project_id: String(u.project_id), name: u.name, at: u.at })),
        created_at: p.createdAt,
        updated_at: [p.updatedAt, fp && fp.createdAt, sp && sp.createdAt].filter(Boolean).sort((a, b) => b - a)[0],
    };
}

/** The latest drawing of each kind for these plans, without the heavy parts. */
async function latestOf(ids) {
    const rows = await AiArtifact.aggregate([
        { $match: { saved_plan_id: { $in: ids }, kind: { $in: ["floor_plan", "site_plan"] }, is_delete: 0 } },
        { $project: { saved_plan_id: 1, kind: 1, createdAt: 1, input: 1, image_url: 1, "result.type_label": 1, "result.preview3d": 1 } },
        { $sort: { createdAt: -1 } },
        { $group: { _id: { p: "$saved_plan_id", k: "$kind" }, a: { $first: "$$ROOT" } } },
    ]);
    const by = {};
    for (const r of rows) (by[String(r._id.p)] = by[String(r._id.p)] || {})[r._id.k] = r.a;
    return by;
}

exports.list = async (req, res) => {
    try {
        const plans = await SavedPlan.find({ builder_id: callerId(req), is_delete: 0 }).sort({ updatedAt: -1 }).limit(MOST).lean();
        const by = await latestOf(plans.map((p) => p._id));
        return ok(res, plans.map((p) => brief(p, by[String(p._id)])).sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)));
    } catch (err) {
        console.error("saved plans list error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.create = async (req, res) => {
    try {
        const me = callerId(req);
        const f = fields(req.body || {});
        if (!f.name) return fail(res, 400, "Give the plan a name you will know it by.");
        if (await SavedPlan.countDocuments({ builder_id: me, is_delete: 0 }) >= MOST) return fail(res, 400, "You have 200 saved plans. Remove one you no longer need first.");
        const p = await SavedPlan.create({ ...f, builder_id: me });
        return ok(res, brief(p), 201);
    } catch (err) {
        console.error("saved plan create error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.edit = async (req, res) => {
    try {
        const f = fields(req.body || {});
        if (f.name === "") return fail(res, 400, "Give the plan a name you will know it by.");
        Object.assign(req.project, f);
        await req.project.save();
        const by = await latestOf([req.project._id]);
        return ok(res, brief(req.project, by[String(req.project._id)]));
    } catch (err) {
        console.error("saved plan edit error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.remove = async (req, res) => {
    try {
        await SavedPlan.updateOne({ _id: req.project._id }, { $set: { is_delete: 1 } });
        return ok(res, { removed: true, id: String(req.project._id) });
    } catch (err) {
        console.error("saved plan remove error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.restore = async (req, res) => {
    try {
        const id = req.params.sid;
        const p = mongoose.isValidObjectId(id) && await SavedPlan.findOneAndUpdate({ _id: id, builder_id: callerId(req), is_delete: 1 }, { $set: { is_delete: 0 } }, { new: true });
        if (!p) return fail(res, 404, "Nothing to bring back");
        const by = await latestOf([p._id]);
        return ok(res, brief(p, by[String(p._id)]));
    } catch (err) {
        console.error("saved plan restore error:", err);
        return fail(res, 500, "Server error");
    }
};

/**
 * The work came through: the latest site plan and floor plan (and the front chosen for the
 * house) are copied onto a site of the builder's. Copies, not a move — the saved plan stays,
 * and what the site already had stays under them in its history.
 */
exports.use = async (req, res) => {
    try {
        const me = callerId(req), pid = (req.body || {}).project_id;
        const project = mongoose.isValidObjectId(pid) ? await Project.findOne({ _id: pid, is_delete: 0 }) : null;
        const role = project ? (await resolveProjectRole(project, me, req.user)).role : null;
        if (role !== "builder" && role !== "admin") return fail(res, 404, "That site was not found.");
        const plan = req.project;
        const arts = [];
        for (const kind of ["site_plan", "floor_plan"]) {
            const a = await AiArtifact.findOne({ saved_plan_id: plan._id, kind, is_delete: 0 }).sort({ createdAt: -1 }).lean();
            if (a) arts.push(a);
        }
        if (!arts.length) return fail(res, 400, "Draw a floor plan or a site plan in it first.");
        const made = await AiArtifact.create(arts.map((a) => ({
            project_id: project._id, user_id: me, kind: a.kind,
            input: { ...a.input, from_saved_plan: String(plan._id) }, result: a.result, text: a.text,
            image_url: a.image_url, image_public_id: a.image_public_id, is_preliminary: a.is_preliminary,
        })));
        const front = plan.elevation && plan.elevation.style ? plan.elevation : null;
        const looks = { ...(front ? { elevation: { style: front.style, overrides: front.overrides || undefined, source: front.source, note: front.note } } : {}), ...(plan.decor ? { decor: plan.decor } : {}) };
        if (Object.keys(looks).length) await Project.updateOne({ _id: project._id }, { $set: looks });
        plan.used = [...(plan.used || []).filter((u) => String(u.project_id) !== String(project._id)), { project_id: project._id, name: project.name, at: new Date() }].slice(-20);
        await plan.save();
        return ok(res, { project_id: String(project._id), project_name: project.name, copied: made.map((m) => m.kind) }, 201);
    } catch (err) {
        console.error("saved plan use error:", err);
        return fail(res, 500, "Server error");
    }
};
