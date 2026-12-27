const mongoose = require("mongoose");
const zlib = require("zlib");
const DrawingSet = require("../Model/DrawingSet");
const DrawingFile = require("../Model/DrawingFile");
const MaterialNeed = require("../Model/MaterialNeed");
const AiArtifact = require("../Model/AiArtifact");
const BusinessProfile = require("../Model/BusinessProfile");
const User = require("../Model/User");
const { withWindows } = require("../Utils/planWindows");
const { callerId } = require("../Middleware/projectAccess");
const { MATERIALS } = require("../Utils/materialNorms");
const { notifyUsers } = require("../Utils/projectNotify");

/**
 * Working drawings for a site, made from its house plan by the engine in drawings/.
 *
 * Who sees what:
 *   - everyone on the site: the finished house plans (floors, section, front, doors)
 *   - the builder and site staff: the structural sheets, quantities and checks too, but only
 *     while they are switched on for this account (see structureFor)
 *   - only the builder makes, approves, uses or deletes a set
 * Every query carries the site's id, so a set can't be reached through another site.
 */
const ok = (res, data, status = 200) => res.status(status).json({ status, data, error: false });
const fail = (res, status, message, more = {}) => res.status(status).json({ status, message, error: true, ...more });
const MAX_SETS = 60, PER_DAY = 25, STALE = 8 * 60 * 1000;

/**
 * The structural sheets wait for a licensed engineer to compare the engine with a design of
 * their own. DRAWINGS_STRUCTURE on the server: unset or "off" = nobody, "on" = every builder,
 * or a list of phone numbers = only those accounts.
 */
async function structureFor(req) {
    if (!["builder", "field_staff", "admin"].includes(req.projectRole)) return false;
    const v = String(process.env.DRAWINGS_STRUCTURE || "off").trim().toLowerCase();
    if (v === "on") return true;
    const list = v.split(/[,;]+/).map((p) => p.replace(/\D/g, "").slice(-10)).filter((p) => p.length === 10);
    if (!list.length) return false;
    const owner = await User.findById(req.project.builder_id).select("phone").lean();
    return list.includes(String(owner?.phone || "").replace(/\D/g, "").slice(-10));
}

/** The site's floor plan as the engine wants it, or why there is none. */
async function planOf(req, id) {
    if (id && !mongoose.isValidObjectId(id)) return { status: 400, message: "Unknown plan" };
    const a = await AiArtifact.findOne({ project_id: req.project._id, kind: "floor_plan", is_delete: 0, ...(id ? { _id: id } : {}) }).sort({ createdAt: -1 }).select("result input createdAt").lean();
    const r = a?.result, floors = (r?.floors || []).filter((f) => f.geometry);
    if (!floors.length) return { status: 404, code: "PLAN", message: "Draw the floor plan first. The drawings are made from it." };
    if (r.type === "flat") return { status: 422, code: "FLAT", message: "This plan is one flat inside a bigger building. Working drawings are for a whole house." };
    if (!r.plot || !(r.plot.width_ft > 0)) return { status: 422, code: "PLOT", message: "This plan has no plot size. Draw the floor plan again with the plot's size." };
    return { id: a._id, at: a.createdAt, facing: a.input?.facing || "", type_label: r.type_label || "", plot: r.plot, setbacks: r.setbacks_ft || {}, floors: floors.map((f) => ({ label: f.label, geometry: withWindows(f.geometry) })) };
}
const today = () => new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
const text = (v, n) => String(v ?? "").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const FACING = ["North", "South", "East", "West", "North-East", "North-West", "South-East", "South-West"], ZONES = ["II", "III", "IV", "V"];

/** What the phone sees of a set. Structural facts are left out unless they are switched on. */
function view(s, structure, full) {
    const only = (c) => structure || (s.sheets || []).some((q) => q.no === c.sheet && q.kind === "arch");
    const o = {
        id: String(s._id), status: s.status, step: s.step, message: s.message, code: s.code, rev: s.rev == null ? null : `R${s.rev}`, at: s.createdAt, by: s.created_by_name, plan_id: s.plan_id ? String(s.plan_id) : null,
        approved: s.approved ? { at: s.approved.at, by: s.approved.by_name, engineer: s.approved.engineer } : null, structure,
        checks_count: { pass: 0, warning: 0, fail: 0, ...(s.checks || []).filter(only).reduce((t, c) => ({ ...t, [c.result]: (t[c.result] || 0) + 1 }), {}) },
        sheets_count: (s.sheets || []).filter((q) => structure || q.kind === "arch").length, sheets_kept: structure ? 0 : (s.sheets || []).filter((q) => q.kind !== "arch").length,
    };
    if (!full) return o;
    const { steel_kg, concrete_cum, steel_per_sqft, columns, footings, rooms, ...plain } = s.summary || {};
    return {
        ...o, form: s.form, engine: s.engine, sheets: (s.sheets || []).filter((q) => structure || q.kind === "arch"),
        checks: (s.checks || []).filter(only).map((c) => ({ id: c.id, name: c.name, result: c.result, message: c.message, sheet: c.sheet, where: c.where })).sort((a, b) => ["fail", "warning", "pass"].indexOf(a.result) - ["fail", "warning", "pass"].indexOf(b.result)),
        changes: (s.changes || []).filter((c) => structure || !/column|footing|steel|concrete/i.test(c)), summary: structure ? { ...plain, steel_kg, concrete_cum, steel_per_sqft, columns, footings } : plain,
        ...(structure && s.quantities ? { items: s.quantities.items } : {}),
    };
}
const find = (req, extra = {}) => DrawingSet.findOne({ _id: mongoose.isValidObjectId(req.params.did) ? req.params.did : null, project_id: req.project._id, is_delete: 0, ...extra });
/** A server that restarted leaves a job behind; say so instead of turning forever. */
const settle = (s) => (["waiting", "running"].includes(s.status) && Date.now() - new Date(s.updatedAt).getTime() > STALE && !busy.has(String(s._id)) ? Object.assign(s, { status: "failed", message: "The drawings did not finish. Please make them again." }) : s);
const busy = new Set();

// GET /api/projects/:pid/drawings
exports.list = async (req, res) => {
    try {
        const structure = await structureFor(req), sets = await DrawingSet.find({ project_id: req.project._id, is_delete: 0 }).sort({ createdAt: -1 }).limit(MAX_SETS).select("-building -calculations -quantities -summary").lean();
        const mine = ["builder", "admin"].includes(req.projectRole), used = structure ? await MaterialNeed.findOne({ project_id: req.project._id, is_delete: 0 }).sort({ createdAt: -1 }).select("rev set_id createdAt").lean() : null;
        // an attempt that made no drawings matters only to the builder, and only until the next one
        const shown = sets.map(settle).filter((s, i) => s.status === "ready" || (mine && i === 0));
        return ok(res, { sets: shown.map((s) => view(s, structure)), structure, can_make: mine, used: used ? { rev: `R${used.rev}`, set_id: String(used.set_id), at: used.createdAt } : null });
    } catch (err) { console.error("drawings list error:", err); return fail(res, 500, "Server error"); }
};

// GET /api/projects/:pid/drawings/start — what the form begins with, and what the plan already answers
exports.start = async (req, res) => {
    try {
        const p = await planOf(req, req.query.plan_id);
        if (p.status) return fail(res, p.status, p.message, { code: p.code });
        const [firm, me, last] = await Promise.all([BusinessProfile.findOne({ builder_id: req.project.builder_id }).lean(), User.findById(req.project.builder_id).select("name phone").lean(), DrawingSet.findOne({ project_id: req.project._id, is_delete: 0 }).sort({ createdAt: -1 }).select("form").lean()]);
        const rooms = p.floors.map((f) => ({ label: f.label, rooms: f.geometry.rooms.filter((r) => r.type !== "passage").map((r) => r.name) }));
        return ok(res, {
            plan: { id: String(p.id), at: p.at, type: p.type_label, plot: p.plot, facing: p.facing, floors: rooms },
            form: { firm: firm?.name || me?.name || "", firm_phone: firm?.phone || me?.phone || "", firm_address: firm?.address || "", client: req.project.client_name || "", address: req.project.address || "", facing: p.facing, ...(last?.form || {}) },
            // printed in the notes, so nothing is taken for granted silently
            assumed: ["Concrete M25 and steel Fe 500", "Every floor 10 ft high, plinth 2 ft, brick walls 9 and 4½ inches", "Footings 6 ft below the ground", "A 2,000 litre water tank on the roof"],
        });
    } catch (err) { console.error("drawings start error:", err); return fail(res, 500, "Server error"); }
};

/** The form, checked again here: { form, opts } or { bad: message }. */
function readForm(b, p, project) {
    const form = { firm: text(b.firm, 60), firm_phone: text(b.firm_phone, 20), firm_address: text(b.firm_address, 120), client: text(b.client, 60), address: text(b.address, 120), facing: FACING.includes(b.facing) ? b.facing : p.facing, zone: b.zone, soil: b.soil, sbc: b.soil === "tested" ? Number(b.sbc) : 150, coast: b.coast === true };
    if (!form.firm) return { bad: "Write your firm's name. It is printed on every sheet." };
    if (!FACING.includes(form.facing)) return { bad: "Pick the side the road is on." };
    if (!ZONES.includes(form.zone)) return { bad: "Pick the earthquake zone of the site's town." };
    if (!["tested", "assumed"].includes(form.soil)) return { bad: "Say if the soil has been tested." };
    if (form.soil === "tested" && !(form.sbc >= 20 && form.sbc <= 600)) return { bad: "Write the soil's safe capacity from the report, in kN/m² (1 tonne/m² is about 10)." };
    const opts = {
        siteId: String(project._id), name: text(project.name, 60) || "Residence", client: form.client, address: form.address, date: today(), facing: form.facing, firm: { name: form.firm, phone: form.firm_phone, address: form.firm_address },
        basis: { zone: form.zone, soil: form.soil, sbc: form.sbc, ...(form.coast ? { exposure: "severe", wind: 50 } : {}) },
    };
    return { form, opts };
}

// POST /api/projects/:pid/drawings — starts the work and answers at once; the app asks again for progress
exports.create = async (req, res) => {
    try {
        const p = await planOf(req, req.body.plan_id);
        if (p.status) return fail(res, p.status, p.message, { code: p.code });
        const r = readForm(req.body || {}, p, req.project);
        if (r.bad) return fail(res, 400, r.bad);
        const pid = req.project._id, all = await DrawingSet.find({ project_id: pid, is_delete: 0 }).select("status updatedAt createdAt").lean();
        if (all.some((s) => ["waiting", "running"].includes(settle(s).status))) return fail(res, 409, "This site's drawings are being made. They will be ready in a moment.");
        if (all.length >= MAX_SETS) return fail(res, 409, "This site has too many sets of drawings. Delete an old one first.");
        if ((await DrawingSet.countDocuments({ builder_id: req.project.builder_id, createdAt: { $gt: new Date(Date.now() - 24 * 3600 * 1000) } })) >= PER_DAY) return fail(res, 429, "You have made many drawings today. Please try again tomorrow.");
        const before = await DrawingSet.find({ project_id: pid, rev: { $ne: null } }).sort({ rev: 1 }).select("rev createdAt summary changes is_delete").lean(), last = before[before.length - 1], rev = last ? last.rev + 1 : 0;
        const me = await User.findById(callerId(req)).select("name").lean();
        const set = await DrawingSet.create({ project_id: pid, builder_id: req.project.builder_id, plan_id: p.id, form: r.form, created_by: callerId(req), created_by_name: me?.name || "" });
        const date = (d) => new Date(new Date(d).getTime() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
        const opts = { ...r.opts, drawingNo: `BA-${String(pid).slice(-6).toUpperCase()}`, revisions: [...before.slice(-4).map((q) => ({ rev: `R${q.rev}`, date: date(q.createdAt), note: q.rev ? text((q.changes || [])[0] || "Changed", 60) : "First issue for review" })), { rev: `R${rev}`, date: r.opts.date, note: rev ? "Drawn again" : "First issue for review" }] };
        make(set._id, { plan: { floors: p.floors, opts: { plot: { width: p.plot.width_ft, depth: p.plot.depth_ft }, setbacks: p.setbacks } }, opts }, { rev, last, project: req.project }).catch((e) => console.error("drawings job error:", e));
        return ok(res, view(set, await structureFor(req), true), 202);
    } catch (err) { console.error("drawings create error:", err); return fail(res, 500, "Server error"); }
};

async function make(id, drawing, { rev, last, project }) {
    const key = String(id), put = (v) => DrawingSet.updateOne({ _id: id }, { $set: v });
    busy.add(key);
    try {
        await put({ status: "running", step: "design" });
        const d = await require("../Utils/drawingWorker").drawInWorker(drawing, (step) => put({ step }).catch(() => {}));
        if (d.status === "failed") { console.error("drawings failed:", d.error); await put({ status: "failed", message: "The drawings could not be made this time. Please try again." }); return; }
        if (d.status === "refused") { await put({ status: "refused", code: d.code, message: d.message }); return; }
        const { files, ...rest } = d;
        for (const f of files) await DrawingFile.create({ set_id: id, project_id: project._id, kind: f.kind, size: f.size, data: Buffer.from(f.data) });
        await put({ ...rest, step: "", ...(d.status === "ready" ? { rev, changes: last ? changesBetween(last.summary, d.summary) : [] } : { message: "Some checks did not pass, so no drawings were made." }) });
        if (d.status === "ready") notifyUsers([project.builder_id], { projectId: project._id, title: "Drawings ready", body: `Drawing set R${rev} for ${project.name} is ready to open`, kind: "ai", route: `/project/${project._id}/drawings` });
    } catch (e) {
        await DrawingFile.deleteMany({ set_id: id }).catch(() => {});       // half a set is worse than none; these were just made here
        await put({ status: "failed", message: "The drawings could not be saved. Please try again." }).catch(() => {});
        throw e;
    } finally { busy.delete(key); }
}
/** What changed between two sets, in plain lines. */
function changesBetween(a, b) {
    if (!a || !b) return [];
    const out = [], say = (k, t, f = (v) => v) => { if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) out.push(`${t}: ${f(a[k])} → ${f(b[k])}`); };
    say("plot", "Plot"); say("building", "Building"); say("floors", "Floors"); say("soil", "Soil"); say("zone", "Earthquake zone");
    const ra = a.rooms || {}, rb = b.rooms || {}, gone = Object.keys(ra).filter((k) => !rb[k]), came = Object.keys(rb).filter((k) => !ra[k]);
    for (const k of Object.keys(ra)) if (rb[k] && rb[k] !== ra[k]) out.push(`${k}: ${ra[k]} → ${rb[k]}`);
    if (gone.length) out.push(`Taken out: ${gone.join(", ")}`); if (came.length) out.push(`Added: ${came.join(", ")}`);
    say("columns", "Columns"); say("footings", "Footings"); say("steel_kg", "Steel", (v) => `${v} kg`); say("concrete_cum", "Concrete", (v) => `${v} cu m`);
    return out.length ? out.slice(0, 30) : ["Nothing on the drawings changed"];
}
exports.changesBetween = changesBetween;

// GET /api/projects/:pid/drawings/:did
exports.get = async (req, res) => {
    try {
        const s = await find(req).lean();
        if (!s) return fail(res, 404, "These drawings were not found.");
        if (settle(s).status !== "ready" && !["builder", "admin"].includes(req.projectRole)) return fail(res, 404, "These drawings were not found.");
        return ok(res, view(s, await structureFor(req), true));
    } catch (err) { console.error("drawings get error:", err); return fail(res, 500, "Server error"); }
};

const TYPES = { pdf: "application/pdf", dxf: "application/dxf", csv: "text/csv; charset=utf-8" };
// GET /api/projects/:pid/drawings/:did/file/:kind — pdf | dxf | csv, whichever of them this person may see
exports.file = async (req, res) => {
    try {
        const k = req.params.kind;
        if (!Object.prototype.hasOwnProperty.call(TYPES, k)) return fail(res, 400, "Unknown file");
        const s = await find(req, { status: "ready" }).select("rev").lean();
        if (!s) return fail(res, 404, "These drawings were not found.");
        const structure = await structureFor(req);
        if (k === "csv" && !structure) return fail(res, 403, "Quantities come with the structural sheets. They open once an engineer has checked the design method.");
        const f = await DrawingFile.findOne({ set_id: s._id, project_id: req.project._id, kind: k === "csv" ? "quantities.csv" : `${structure ? "full" : "house"}.${k}` }).lean();
        if (!f) return fail(res, 404, "This file was not found.");
        const name = `${text(req.project.name, 40).replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "") || "House"}_R${s.rev}.${k}`;
        res.set({ "Content-Type": TYPES[k], "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" });
        return res.send(zlib.gunzipSync(Buffer.isBuffer(f.data) ? f.data : Buffer.from(f.data.buffer)));
    } catch (err) { console.error("drawings file error:", err); return fail(res, 500, "Server error"); }
};

// POST /api/projects/:pid/drawings/:did/approve { engineer?, licence? } — the check itself is done on paper
exports.approve = async (req, res) => {
    try {
        const s = await find(req, { status: "ready" });
        if (!s) return fail(res, 404, "These drawings were not found.");
        if (!(await structureFor(req))) return fail(res, 403, "The structural sheets of this set have not been opened yet, so an engineer can't have checked them.");
        const me = await User.findById(callerId(req)).select("name").lean();
        s.approved = { at: new Date(), by: callerId(req), by_name: me?.name || "", engineer: text(req.body?.engineer, 60), licence: text(req.body?.licence, 40) };
        await s.save();
        return ok(res, view(s.toObject(), true, true));
    } catch (err) { console.error("drawings approve error:", err); return fail(res, 500, "Server error"); }
};
exports.unapprove = async (req, res) => {
    try {
        const s = await find(req);
        if (!s) return fail(res, 404, "These drawings were not found.");
        s.approved = null; await s.save();
        return ok(res, view(s.toObject(), await structureFor(req), true));
    } catch (err) { console.error("drawings unapprove error:", err); return fail(res, 500, "Server error"); }
};

/** The set's quantities as the site's material list counts them. */
function needsOf(items) {
    const CFT = 35.3147, map = { steel: "steel", cement: "cement", sand: "sand", bricks: "bricks", stone: "aggregate" }, out = new Map();
    for (const i of items || []) {
        const kind = Object.keys(map).find((k) => String(i.key || "").startsWith(k)), m = kind && MATERIALS[map[kind]];
        const cft = m && m.unit === "cft" && i.unit === "cu m" ? CFT : 1;
        const key = m ? map[kind] : `other:${i.item.toLowerCase()}`, o = out.get(key) || { material: key, label: m ? m.label : i.item, unit: m ? m.unit : i.unit, qty: 0, net: 0, extra: i.extra, note: m && kind === "steel" ? "all sizes together" : i.note || "" };
        o.qty += i.order * cft; o.net += i.net * cft; out.set(key, o);
    }
    return [...out.values()].map((o) => ({ ...o, qty: Math.ceil(o.qty), net: Math.round(o.net) }));
}
exports.needsOf = needsOf;
// POST /api/projects/:pid/drawings/:did/use { confirm: true } — without confirm: only what it would add
exports.use = async (req, res) => {
    try {
        const s = await find(req, { status: "ready" }).lean();
        if (!s) return fail(res, 404, "These drawings were not found.");
        if (!(await structureFor(req))) return fail(res, 403, "Quantities come with the structural sheets. They open once an engineer has checked the design method.");
        const items = needsOf(s.quantities?.items), was = await MaterialNeed.findOne({ project_id: req.project._id, is_delete: 0 }).sort({ createdAt: -1 }).lean();
        if (req.body?.confirm !== true) return ok(res, { items, approved: !!s.approved, before: was ? { rev: `R${was.rev}`, items: was.items } : null });
        const n = await MaterialNeed.create({ project_id: req.project._id, set_id: s._id, rev: s.rev, items, created_by: callerId(req) });
        return ok(res, { id: String(n._id), rev: `R${s.rev}`, items }, 201);
    } catch (err) { console.error("drawings use error:", err); return fail(res, 500, "Server error"); }
};
// DELETE …/use — takes back the last time this set was used; an earlier one counts again
exports.unuse = async (req, res) => {
    try {
        const s = await find(req).select("_id").lean(), n = s && await MaterialNeed.findOneAndUpdate({ project_id: req.project._id, set_id: s._id, is_delete: 0 }, { $set: { is_delete: 1 } }, { sort: { createdAt: -1 } });
        return n ? ok(res, { undone: true }) : fail(res, 404, "Nothing to take back.");
    } catch (err) { console.error("drawings unuse error:", err); return fail(res, 500, "Server error"); }
};

exports.remove = async (req, res) => {
    try {
        const s = await find(req);
        if (!s) return fail(res, 404, "These drawings were not found.");
        if (busy.has(String(s._id))) return fail(res, 409, "These drawings are being made. Wait till they are ready.");
        s.is_delete = 1; await s.save();
        return ok(res, { deleted: true });
    } catch (err) { console.error("drawings remove error:", err); return fail(res, 500, "Server error"); }
};
exports.restore = async (req, res) => {
    try {
        const s = mongoose.isValidObjectId(req.params.did) && await DrawingSet.findOneAndUpdate({ _id: req.params.did, project_id: req.project._id, is_delete: 1 }, { $set: { is_delete: 0 } }, { new: true }).lean();
        return s ? ok(res, view(s, await structureFor(req))) : fail(res, 404, "These drawings were not found.");
    } catch (err) { console.error("drawings restore error:", err); return fail(res, 500, "Server error"); }
};
