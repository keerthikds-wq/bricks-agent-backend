/**
 * The site's one stage list (Utils/stagePlan, Utils/stageStore, Controller/stages).
 *
 *   node tests/stages.test.js
 *
 * What must hold: a site's stages are the real Indian build sequence for its
 * floors; planned dates follow the start and handover; an old site's ten phases
 * carry over (what was done stays done) and its owner payments follow their
 * stage by key; finishing a stage raises its payment and undoing takes it back;
 * the site's own records suggest the next move; progress is weighted by stage;
 * the owner reads the stages and can't change them; staff may only start/finish.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
process.env.TZ = "UTC";

const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = "") => (c ? ok(n) : bad(n, d));
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

(async () => {
    console.log("\nStages tests\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "stage_secret", SESSION_SECRET: "stage_session", NODE_ENV: "test", ALLOWED_ORIGINS: "" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const ProjectMember = require(path.join(REPO, "Model/ProjectMember"));
    const ProjectPayment = require(path.join(REPO, "Model/ProjectPayment"));
    const SiteCheck = require(path.join(REPO, "Model/SiteCheck"));
    const CuringLog = require(path.join(REPO, "Model/CuringLog"));
    const DailyLog = require(path.join(REPO, "Model/DailyLog"));
    const { library, plan, progressOf } = require(path.join(REPO, "Utils/stagePlan"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log("\n--- the stage library ---");
    const g1 = library({ floors: 2, project_type: "residential" }).map((s) => s.key);
    eq("G+1: footings to handover, columns and a slab for each floor", g1, ["marking", "footings", "plinth", "columns_0", "slab_0", "columns_1", "slab_1", "brickwork_0", "brickwork_1", "parapet", "services", "plaster_int", "plaster_ext", "waterproof", "flooring", "doors", "painting", "handover"]);
    eq("ground only: 15 stages", library({ floors: 1 }).length, 15);
    check("the top slab is checked as the roof", library({ floors: 2 }).find((s) => s.key === "slab_1").look === "Roofing" && library({ floors: 2 }).find((s) => s.key === "slab_0").look === "Structure");
    check("a renovation is its own shorter list", library({ project_type: "renovation" }).length === 8 && library({ project_type: "renovation" })[0].key === "prep");

    console.log("\n--- planned dates ---");
    const planned = plan(library({ floors: 2 }), { start: "2026-01-05" });
    eq("the first stage starts on the start date", planned[0].planned_start.toISOString().slice(0, 10), "2026-01-05");
    check("each stage starts the day after the one before", planned.every((s, i) => i === 0 || s.planned_start.getTime() === planned[i - 1].planned_end.getTime() + 864e5));
    const fitted = plan(library({ floors: 2 }), { start: "2026-01-05", handover: "2026-12-31" });
    const lastEnd = fitted[fitted.length - 1].planned_end.toISOString().slice(0, 10);
    check("with a handover date the plan ends on it (within a few days)", Math.abs(Date.parse(lastEnd) - Date.parse("2026-12-31")) <= 6 * 864e5, lastEnd);

    console.log("\n--- an old site's ten phases carry over ---");
    const B = await User.create({ name: "Builder", phone: "9700000001", pincode: "560001", role: "builder" });
    const O = await User.create({ name: "Owner", phone: "9700000002", pincode: "560001", role: "client" });
    const ST = await User.create({ name: "Supervisor", phone: "9700000003", pincode: "560001", role: "client" });
    const old = await Project.create({ builder_id: B._id, client_id: O._id, name: "Old site", floors: 2, status: "active", start_date: new Date("2026-01-05"), budget: 5000000 });
    await Project.updateOne({ _id: old._id }, { $set: { "phases.1.status": "completed", "phases.1.completed_at": new Date("2026-02-20"), "phases.2.status": "in_progress" } });
    const payF = await ProjectPayment.create({ project_id: old._id, amount: 750000, purpose: "Foundation & plinth", stage_name: "Foundation & plinth", phase_index: 1, status: "paid", kind: "stage" });
    const payS = await ProjectPayment.create({ project_id: old._id, amount: 1000000, purpose: "Structure — columns & slab", stage_name: "Structure — columns & slab", phase_index: 2, status: "scheduled", kind: "stage" });
    const payR = await ProjectPayment.create({ project_id: old._id, amount: 750000, purpose: "Roof slab", stage_name: "Roof slab", phase_index: 4, status: "scheduled", kind: "stage" });
    await ProjectMember.create({ project_id: old._id, user_id: ST._id, role: "field_staff", staff_type: "supervisor", can_log_progress: true, status: "active" });
    const P = `/api/projects/${old._id}`;
    const g = await api.get(`${P}/stages`).set(tok(B));
    eq("the site's stages open", g.status, 200);
    const S = g.body.data;
    const st = (k) => S.stages.find((s) => s.key === k);
    eq("its list is the real build sequence for 2 floors", S.stages.length, 18);
    eq("foundation done → marking, footings, plinth done", ["marking", "footings", "plinth"].map((k) => st(k).status), ["completed", "completed", "completed"]);
    eq("structure under way → the first slab is under way", st("slab_0").status, "in_progress");
    const pays = await ProjectPayment.find({ project_id: old._id }).sort({ amount: 1, createdAt: 1 }).lean();
    const byId = (id) => pays.find((x) => String(x._id) === String(id));
    eq("payments follow their stage by key", [byId(payF._id).phase_key, byId(payS._id).phase_key, byId(payR._id).phase_key], ["plinth", "slab_0", "slab_1"]);
    eq("…and their phase_index follows the key", [byId(payF._id).phase_index, byId(payS._id).phase_index, byId(payR._id).phase_index], [2, 4, 6]);
    check("each stage shows its payment", st("slab_0").payments.length === 1 && st("slab_0").payments[0].amount === 1000000);
    check("planned dates are spread from the start", st("marking").planned_start && st("handover").planned_end && new Date(st("handover").planned_end) > new Date(st("marking").planned_start));
    const again = await api.get(`${P}/stages`).set(tok(B));
    eq("made once — a second read changes nothing", again.body.data.stages.length, 18);
    const pr = (await Project.findById(old._id).lean()).progress;
    eq("a site that tracked no progress takes the stages' (weighted)", pr, progressOf((await Project.findById(old._id).lean()).phases));

    console.log("\n--- finishing a stage raises its payment; undo takes it back ---");
    const done = await api.patch(`${P}/stages/slab_0`).set(tok(B)).send({ status: "completed" });
    eq("the first slab is marked done", [done.status, done.body.data.stages.find((s) => s.key === "slab_0").status], [200, "completed"]);
    check("…its payment is asked of the owner", done.body.data.raised.length === 1 && done.body.data.raised[0].amount === 1000000, JSON.stringify(done.body.data.raised));
    eq("…the payment is now pending", (await ProjectPayment.findById(payS._id).lean()).status, "pending");
    check("…the progress moved", (await Project.findById(old._id).lean()).progress > pr);
    const undo1 = await api.patch(`${P}/stages/slab_0`).set(tok(B)).send({ status: "in_progress" });
    check("undo asks first — the payment was asked of the owner", undo1.status === 409 && undo1.body.needs_confirm === true, JSON.stringify(undo1.body));
    const undo2 = await api.patch(`${P}/stages/slab_0`).set(tok(B)).send({ status: "in_progress", confirm: true });
    eq("…confirmed: the stage is back under way, the request taken back", [undo2.status, (await ProjectPayment.findById(payS._id).lean()).status, undo2.body.data.unraised.length], [200, "scheduled", 1]);
    check("every change is in the stage's history", ((await Project.findById(old._id).lean()).phases.find((s) => s.key === "slab_0").edit_log || []).length >= 2);

    console.log("\n--- the site's own records suggest the next move ---");
    await api.patch(`${P}/stages/slab_0`).set(tok(B)).send({ status: "completed" });
    await SiteCheck.create({ project_id: old._id, template_key: "roofing", title: "Roof slab before the pour", location: "First floor roof", status: "done", completed_at: new Date() });
    await CuringLog.create({ project_id: old._id, element: "First floor roof slab", element_type: "slab", poured_on: new Date() });
    await DailyLog.create({ project_id: old._id, log_date: new Date(), author_id: B._id, work_done: "Brickwork started on the ground floor", stage: "" });
    const sg = (await api.get(`${P}/stages`).set(tok(B))).body.data.suggestions;
    const s1 = sg.find((x) => x.key === "slab_1");
    check("roof check passed + curing started → the top slab looks done", s1 && s1.action === "done" && s1.reasons.length >= 2, JSON.stringify(sg));
    const b0 = sg.find((x) => x.key === "brickwork_0");
    check("a daily log about brickwork → ground floor brickwork looks started", b0 && b0.action === "start", JSON.stringify(sg));

    console.log("\n--- who can do what ---");
    const og = await api.get(`${P}/stages`).set(tok(O));
    check("the owner reads the same stages", og.status === 200 && og.body.data.stages.length === 18 && og.body.data.can_edit === false);
    check("…and can't change them", [403, 404].includes((await api.patch(`${P}/stages/columns_1`).set(tok(O)).send({ status: "completed" })).status));
    eq("site staff can start a stage", (await api.patch(`${P}/stages/columns_1`).set(tok(ST)).send({ status: "in_progress" })).status, 200);
    eq("…but not rename it", (await api.patch(`${P}/stages/columns_1`).set(tok(ST)).send({ name: "Pillars" })).status, 403);
    const other = await User.create({ name: "Other", phone: "9700000009", pincode: "560001", role: "builder" });
    check("another builder can't see them", [403, 404].includes((await api.get(`${P}/stages`).set(tok(other))).status));

    console.log("\n--- edit, add, remove, reorder ---");
    const rn = await api.patch(`${P}/stages/columns_1`).set(tok(B)).send({ name: "Columns & beams — first floor", notes: "Extra beam at the staircase" });
    eq("rename with notes", [rn.status, rn.body.data.stages.find((s) => s.key === "columns_1").name], [200, "Columns & beams — first floor"]);
    const ad = await api.post(`${P}/stages`).set(tok(B)).send({ name: "Compound wall", after: "parapet", weight: 6 });
    const addedKey = ad.body.data.stages.find((s) => s.name === "Compound wall")?.key;
    check("add a stage after the parapet", ad.status === 201 && ad.body.data.stages[ad.body.data.stages.findIndex((s) => s.key === "parapet") + 1].name === "Compound wall");
    eq("…and the payments still point at their stages", (await ProjectPayment.findById(payR._id).lean()).phase_index, ad.body.data.stages.findIndex((s) => s.key === "slab_1"));
    const rm1 = await api.delete(`${P}/stages/slab_1`).set(tok(B));
    check("removing a stage with a payment on it asks first", rm1.status === 409 && rm1.body.needs_confirm);
    const rm2 = await api.delete(`${P}/stages/${addedKey}?confirm=1`).set(tok(B));
    eq("remove the added one", [rm2.status, rm2.body.data.stages.some((s) => s.key === addedKey)], [200, false]);
    const back = await api.post(`${P}/stages/restore`).set(tok(B)).send({ stage: rm2.body.data.removed, index: rm2.body.data.removed.index });
    eq("Undo brings it back where it was", back.body.data.stages.findIndex((s) => s.key === addedKey), rm2.body.data.removed.index);
    const keys = back.body.data.stages.map((s) => s.key);
    const swapped = [...keys]; [swapped[7], swapped[8]] = [swapped[8], swapped[7]];
    const ro = await api.put(`${P}/stages/order`).set(tok(B)).send({ keys: swapped });
    eq("reorder", ro.body.data.stages.map((s) => s.key).slice(7, 9), [keys[8], keys[7]]);
    eq("…a bad order is refused", (await api.put(`${P}/stages/order`).set(tok(B)).send({ keys: keys.slice(1) })).status, 400);

    console.log("\n--- a new site, and a change of floors before work starts ---");
    const fresh = await Project.create({ builder_id: B._id, name: "Fresh", floors: 1, status: "planning", start_date: new Date("2026-03-01") });
    const fg = await api.get(`/api/projects/${fresh._id}`).set(tok(B));
    eq("its page carries the stage list", fg.body.data.phases.length, 15);
    await api.patch(`/api/projects/${fresh._id}`).set(tok(B)).send({ floors: 3 });
    const f3 = (await Project.findById(fresh._id).lean()).phases.map((s) => s.key);
    check("3 floors before any stage started → made again with a slab for each floor", f3.includes("slab_2") && f3.length === 21, f3.join(","));
    const listed = await api.get("/api/projects").set(tok(O));
    check("the owner's site list has the stages too", (listed.body.data || []).some((x) => String(x._id) === String(old._id) && x.phases.length === 19));

    console.log("\n--- an older app still moves stages ---");
    const oldApp = await api.put(`${P}/phase/0`).set(tok(B)).send({ status: "completed" });
    check("PUT /phase/:index still works, and progress follows", oldApp.status === 200 && oldApp.body.data.progress === progressOf(oldApp.body.data.phases));

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (failures.length) { console.log("\n  FAILURES:"); for (const [n, d] of failures) console.log(`   - ${n}\n     ${d}`); }
    await mongoose.disconnect();
    await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
