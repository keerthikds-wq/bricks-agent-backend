/**
 * Model houses (Utils/modelHouses): complete designs to walk through and make your own.
 *
 *   GET  /api/models                         every model, in brief
 *   GET  /api/models/:mid/ai/plan-dollhouse  its 3D house (the same answer a site's plan gives)
 *   GET  /api/models/:mid/ai/plan-sheet      its floor plan as a drawing, ?floor=0
 *   POST /api/models/:mid/use                { project_id } onto one of my sites, or { name } as a plan
 *        for later; with { plot_width, plot_length, facing, … } the same idea is planned again on that plot
 */
const mongoose = require("mongoose");
const M = require("../Utils/modelHouses");
const SavedPlan = require("../Model/SavedPlan");
const Project = require("../Model/Project");
const { withWindows } = require("../Utils/planWindows");
const { sceneFor } = require("../Utils/elevation");
const planRender = require("../Utils/planRender");
const { drawFloorPlan } = require("./project_ai");
const { callerId, resolveProjectRole } = require("../Middleware/projectAccess");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });
const floorsOf = (m) => m.geometry.map((f) => ({ label: f.label, geometry: withWindows(f.geometry) }));

exports.list = (req, res) => ok(res, M.all().map(M.brief));

exports.one = (req, res, next) => {
    req.model = M.get(req.params.mid);
    return req.model ? next() : fail(res, 404, "This model house is no longer here.");
};

exports.scene = (req, res) => {
    try {
        const m = req.model;
        const opts = { name: m.name, kind: m.planned.type, plot: { width: m.plot.width, depth: m.plot.depth }, setbacks: m.setbacks };
        return ok(res, { scene: sceneFor(floorsOf(m), opts, { style: m.style, overrides: m.overrides, decor: M.decorOf(m) }), viewer: "/viewer3d/", elevation: { style: m.style, note: "" } });
    } catch (err) {
        console.error("model scene error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.sheet = (req, res) => {
    try {
        const m = req.model, floors = floorsOf(m), fi = Math.max(0, Math.min(floors.length - 1, parseInt(req.query.floor, 10) || 0));
        const g = { ...floors[fi].geometry, facing: floors[fi].geometry.facing || m.facing };
        const s = planRender.renderPlan(g, { style: "furnished", floorLabel: floors[fi].label, title: "Floor plan", plot: m.plot, project: m.name, builder: "", upper: fi > 0 });
        return ok(res, { svg: s.svg, floor: fi, floors: floors.map((f) => f.label), carpet_sqft: s.carpet_sqft, builtup_sqft: s.builtup_sqft, vastu: s.vastu });
    } catch (err) {
        console.error("model sheet error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.use = async (req, res) => {
    let made = null;
    try {
        const m = req.model, me = callerId(req), b = req.body || {};
        let home;
        if (b.project_id) {
            const p = mongoose.isValidObjectId(b.project_id) ? await Project.findOne({ _id: b.project_id, is_delete: 0 }) : null;
            const role = p ? (await resolveProjectRole(p, me, req.user)).role : null;
            if (role !== "builder" && role !== "admin") return fail(res, 404, "That site was not found.");
            home = p;
        } else {
            const name = String(b.name || m.name).replace(/\s+/g, " ").trim().slice(0, 80);
            if (await SavedPlan.countDocuments({ builder_id: me, is_delete: 0 }) >= 200) return fail(res, 400, "You have 200 saved plans. Remove one you no longer need first.");
            home = made = await SavedPlan.create({ builder_id: me, name, floors: m.floors, area_sqft: 0 });
        }
        // the same plot: the plan as it stands. Another plot: the same rooms and front, planned again to fit it.
        const given = b.plot_width !== undefined && b.plot_width !== "" && b.plot_length !== undefined && b.plot_length !== "";
        const said = (k) => b[k] !== undefined && b[k] !== "";
        const same = ["front_setback", "rear_setback", "side_setback"].every((k) => !said(k) || Number(b[k]) === m.asked[k]) && !said("left_setback") && !said("right_setback");
        const own = given && !(same && Number(b.plot_width) === m.plot.width && Number(b.plot_length) === m.plot.depth && (!b.facing || b.facing === m.facing));
        const body = { prompt: m.brief, type: m.type, floors: m.floors, plot_width: m.plot.width, plot_length: m.plot.depth, facing: m.facing, 
            ...(own ? { plot_width: b.plot_width, plot_length: b.plot_length, facing: b.facing || m.facing, front_setback: b.front_setback, rear_setback: b.rear_setback, side_setback: b.side_setback, left_setback: b.left_setback, right_setback: b.right_setback } : m.asked) };
        const drawn = await drawFloorPlan({ body, project: home, userId: me, ready: own ? null : JSON.parse(JSON.stringify(m.planned)) });
        const decor = M.decorOf(m);
        await home.constructor.updateOne({ _id: home._id }, { $set: { elevation: { style: m.style, overrides: Object.keys(m.overrides || {}).length ? m.overrides : undefined, source: "picker", note: "" }, ...(decor ? { decor } : {}) } });
        return ok(res, { home: made ? `plan:${home._id}` : String(home._id), name: home.name, plan_id: drawn.id, fitted: !!own, checks: drawn.checks, notes: drawn.notes }, 201);
    } catch (err) {
        // a plan for later that could not be drawn is not left behind empty
        if (made) await SavedPlan.deleteOne({ _id: made._id }).catch(() => {});
        if (!err.status) console.error("use model error:", err);
        return fail(res, err.status || 500, err.status ? err.message : "Server error");
    }
};
