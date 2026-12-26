/**
 * The Stages screen (GET /:pid/stages/runway): today on site, is the next stage ready,
 * the whole build.
 *
 *   node tests/runway.test.js
 *
 * What must hold:
 *   today: the stage under way, its day, today's steps (nothing a check holds back),
 *     each with the one thing to do, the last step known (it finishes the stage), who
 *     is on site, and what the owner is asked for when it's done.
 *   the next stage: materials against stock (with the gap to order and the last
 *     supplier), the crews it needs (booked, or the person to call), the curing wait
 *     and the day it can start, what the owner owes now.
 *   a new site: the setup steps before the first stage.
 *   who sees what: staff get no money lines; the owner gets no actions; another
 *     builder gets nothing.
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
const DAY = 864e5;

(async () => {
    console.log("\nRunway tests\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "rw_secret", SESSION_SECRET: "rw_session", NODE_ENV: "test", ALLOWED_ORIGINS: "" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const ProjectMember = require(path.join(REPO, "Model/ProjectMember"));
    const ProjectPayment = require(path.join(REPO, "Model/ProjectPayment"));
    const MaterialMove = require(path.join(REPO, "Model/MaterialMove"));
    const CuringLog = require(path.join(REPO, "Model/CuringLog"));
    const Attendance = require(path.join(REPO, "Model/Attendance"));
    const Worker = require(path.join(REPO, "Model/Worker"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    const B = await User.create({ name: "Builder", phone: "9730000001", pincode: "560001", role: "builder" });
    const O = await User.create({ name: "Rajesh", phone: "9730000002", pincode: "560001", role: "client" });
    const ST = await User.create({ name: "Ravi", phone: "9730000003", pincode: "560001", role: "client" });
    const EN = await User.create({ name: "Suresh Kumar", phone: "9730000004", pincode: "560001", role: "client" });
    const X = await User.create({ name: "Other", phone: "9730000005", pincode: "560001", role: "builder" });
    const now = Date.now();
    const pr = await Project.create({ builder_id: B._id, client_id: O._id, client_name: "Rajesh", name: "Rajesh Villa", floors: 2, built_up_sqft: 2900, status: "active", start_date: new Date(now - 120 * DAY), expected_end_date: new Date(now + 240 * DAY), budget: 6000000 });
    await ProjectMember.create({ project_id: pr._id, user_id: ST._id, role: "field_staff", staff_type: "supervisor", can_log_progress: true, status: "active" });
    await ProjectMember.create({ project_id: pr._id, user_id: EN._id, role: "field_staff", staff_type: "site_engineer", can_log_progress: true, status: "active" });
    const P = `/api/projects/${pr._id}`;
    await api.get(`${P}/stages`).set(tok(B));
    // the frame is up; the slab over the first floor started 6 days ago and was due 1 day ago
    const doc = await Project.findById(pr._id).lean();
    const phases = doc.phases.map((s) => ({ ...s }));
    const at = (k) => phases.findIndex((s) => s.key === k);
    for (const k of ["marking", "footings", "plinth", "columns_0", "slab_0", "columns_1"]) Object.assign(phases[at(k)], { status: "completed", started_at: new Date(now - 100 * DAY), completed_at: new Date(now - 10 * DAY) });
    Object.assign(phases[at("slab_1")], { status: "in_progress", started_at: new Date(now - 5 * DAY), planned_start: new Date(now - 7 * DAY), planned_end: new Date(now - 1 * DAY) });
    Object.assign(phases[at("brickwork_0")], { planned_start: new Date(now + 2 * DAY), planned_end: new Date(now + 14 * DAY) });
    await Project.updateOne({ _id: pr._id }, { $set: { phases } });
    await ProjectPayment.create({ project_id: pr._id, amount: 420000, purpose: "Slab", stage_name: "Slab", phase_key: "slab_1", status: "scheduled", kind: "stage" });
    await ProjectPayment.create({ project_id: pr._id, amount: 150000, purpose: "Plinth", stage_name: "Plinth", phase_key: "plinth", status: "pending", kind: "stage", due_date: new Date(now - 6 * DAY) });
    await MaterialMove.create({ builder_id: B._id, project_id: pr._id, material: "bricks", label: "Bricks", unit: "nos", qty: 4000, kind: "received", date: new Date(now - 3 * DAY), party: "Lakshmi Bricks" });
    await MaterialMove.create({ builder_id: B._id, project_id: pr._id, material: "cement", label: "Cement", unit: "bag", qty: 400, kind: "received", date: new Date(now - 3 * DAY), party: "Sri Cement" });
    const ramesh = await Worker.create({ builder_id: B._id, name: "Ramesh Mason", phone: "9730000099", trade: "mason", daily_rate: 1000 });
    await Attendance.create({ builder_id: B._id, project_id: pr._id, worker_id: ramesh._id, date: new Date(new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10)), status: "present", amount_paise: 100000 }).catch(() => null);

    console.log("\n--- today on site ---");
    const r = await api.get(`${P}/stages/runway`).set(tok(B));
    eq("the screen opens", r.status, 200);
    const R = r.body.data;
    eq("as the builder", R.role, "builder");
    check("the head: stage 7 of the list, late", R.head.at === at("slab_1") + 1 && R.head.total === phases.length && R.head.late_days >= 1, JSON.stringify(R.head));
    eq("today's stage", R.now.key, "slab_1");
    check("its day: day 6 of about 7", R.now.day === 6 && R.now.of === 7, `${R.now.day} of ${R.now.of}`);
    check("today's steps begin with the first not done (shuttering)", R.now.tasks[0].step_key === "shutter" && R.now.tasks[0].action.type === "tick", JSON.stringify(R.now.tasks[0]));
    check("nothing past the unsigned pre-pour check", !R.now.tasks.some((t) => t.step_key === "pour"));
    check("no more than three steps at once", R.now.tasks.filter((t) => t.step_key).length <= 3);
    check("…and none is the last (the last finishes the stage)", R.now.tasks.every((t) => t.last === false));
    eq("the owner is asked ₹4.2 L when it's done", R.now.on_done, 420000);
    check("who's on site today, by trade", R.now.people.marked && R.now.people.present === 1 && /Mason 1/.test(R.now.people.by_trade[0]), JSON.stringify(R.now.people));

    console.log("\n--- is the next stage ready? ---");
    eq("the next stage", R.next.key, "brickwork_0");
    const item = (k, key) => R.next.items.find((x) => x.kind === k && (!key || x.key === key));
    const bricks = item("material", "bricks");
    check("bricks: 4,000 on site, short — with the order to place", bricks && bricks.state === "no" && bricks.action.type === "order" && bricks.action.qty > 8000 && bricks.action.supplier === "Lakshmi Bricks", JSON.stringify(bricks));
    check("…said in the builder's words", bricks && /Bricks: 4,000 on site, need/.test(bricks.label), bricks && bricks.label);
    const mason = item("crew", "mason");
    check("the mason team: not booked, call Ramesh", mason && mason.state === "no" && mason.action.type === "call" && mason.action.phone === "9730000099" && /Ramesh/.test(mason.action.label), JSON.stringify(mason));
    check("…with a way to mark it booked", mason && mason.book && mason.book.prep === "crew_mason");
    const wait = item("wait");
    check("the slab under way comes first", wait && /steps left/.test(wait.label), JSON.stringify(wait));
    const owed = item("payment", "owed");
    check("the owner owes ₹1.5 L (plinth) — remind", owed && owed.state === "no" && owed.amount === 150000 && owed.action.type === "payments", JSON.stringify(owed));
    const onDone = item("payment", "on_done");
    check("…and is asked ₹4.2 L when the slab is done", onDone && onDone.state === "wait" && onDone.amount === 420000);
    check("things to sort counted (bricks, crew, money)", R.next.open >= 3, String(R.next.open));
    check("the whole build adds up", R.build.done === 6 && R.build.now === 1 && R.build.done + R.build.now + R.build.coming === R.build.total && R.build.progress > 0 && R.build.progress < 100, JSON.stringify(R.build));

    console.log("\n--- booking the crew, the pour, the curing wait ---");
    const bk = await api.patch(`${P}/stages/brickwork_0/plan`).set(tok(B)).send({ prep: { crew_mason: true } });
    eq("the mason team marked booked", bk.status, 200);
    const R2 = (await api.get(`${P}/stages/runway`).set(tok(B))).body.data;
    check("…and the screen says so", R2.next.items.find((x) => x.kind === "crew" && x.key === "mason").state === "ok");
    // the steps up to the pour done, the pour logged by the curing log
    for (const s of ["shutter", "steel", "conduits", "prepour"]) await api.patch(`${P}/stages/slab_1/steps/${s}`).set(tok(B)).send({ status: "done" });
    const R3 = (await api.get(`${P}/stages/runway`).set(tok(B))).body.data;
    const pour = R3.now.tasks.find((t) => t.step_key === "pour");
    check("the pour: no date yet → set the date", pour && pour.action.type === "pour_date", JSON.stringify(pour));
    await CuringLog.create({ project_id: pr._id, element: "First floor roof slab", element_type: "slab", poured_on: new Date(now - 1 * DAY), watered: [] });
    const R4 = (await api.get(`${P}/stages/runway`).set(tok(B))).body.data;
    const cure = R4.now.tasks.find((t) => t.kind === "curing");
    check("curing: today's watering is the task", cure && /Curing — day/.test(cure.title) && cure.action && cure.action.type === "water", JSON.stringify(cure));
    const cw = R4.next.items.find((x) => x.kind === "wait");
    check("the next stage waits for the curing, days counted", cw && /curing: \d+ days left/.test(cw.label), JSON.stringify(cw));
    check("…and can start no sooner than the curing ends", R4.next.can_start && new Date(R4.next.can_start) > new Date(now + 3 * DAY));

    console.log("\n--- who sees what ---");
    const S = (await api.get(`${P}/stages/runway`).set(tok(ST))).body.data;
    check("staff see today and the next stage", S.role === "staff" && S.now && S.now.tasks.length && S.next);
    check("…but no money", S.now.on_done === null && !S.next.items.some((x) => x.kind === "payment"));
    check("staff can't sign a check: they call the engineer", (() => { const g = S.now.tasks.find((t) => t.kind === "gate"); return !g || (g.action && g.action.type === "call" && g.action.phone === "9730000004"); })());
    const C = (await api.get(`${P}/stages/runway`).set(tok(O))).body.data;
    check("the owner sees the stage, with no actions and no readiness lines", C.role === "client" && C.now && C.now.tasks.length === 0 && C.next.items.length === 0);
    check("…and their own payment on the stage", C.now.on_done === 420000);
    check("another builder gets nothing", [403, 404].includes((await api.get(`${P}/stages/runway`).set(tok(X))).status));

    console.log("\n--- a new site ---");
    const fresh = await Project.create({ builder_id: B._id, client_id: O._id, name: "New Plot", floors: 2, status: "active" });
    const F = (await api.get(`/api/projects/${fresh._id}/stages/runway`).set(tok(B))).body.data;
    check("nothing under way: today is empty, the first stage is next and can be started", F.now === null && F.next && F.next.key === "marking" && F.next.startable === true, JSON.stringify(F.next && { key: F.next.key, startable: F.next.startable }));
    const setup = F.next.items.filter((x) => x.kind === "setup");
    check("the setup steps before digging, each to open", setup.length >= 4 && setup.some((x) => x.key === "plot" && x.state === "no" && x.action.type === "setup"), JSON.stringify(setup.map((x) => [x.key, x.state])));
    check("a crew for the digging", F.next.items.some((x) => x.kind === "crew"));

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (failures.length) { console.log("\nFailures:"); failures.forEach(([nm, d]) => console.log(`  - ${nm}: ${d}`)); }
    await mongoose.disconnect();
    await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
