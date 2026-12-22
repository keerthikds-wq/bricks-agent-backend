/**
 * Close today (GET /:pid/day/start, POST /:pid/day/close) and retry-safe writes.
 *
 *   node tests/day_close.test.js
 *
 * What must hold:
 *   start: pre-fills from the site's last day — who came then, the last log's headcount
 *     and work, today's stage and its steps, the materials this site deals in.
 *   close: one request saves every part through the existing rules — attendance (wages
 *     follow), the step, the daily log, material in and used, the advance — and says
 *     which parts saved.
 *   retry-safe: the same Idempotency-Key replays the first answer and creates nothing
 *     new; a second close the same day doesn't duplicate the log.
 *   who: staff save the day but not advances; another builder gets nothing; no future
 *     days; an empty close is refused.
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
const ist = (t) => new Date(t + 5.5 * 3600e3).toISOString().slice(0, 10);

(async () => {
    console.log("\nClose today tests\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "dc_secret", SESSION_SECRET: "dc_session", NODE_ENV: "test", ALLOWED_ORIGINS: "" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const ProjectMember = require(path.join(REPO, "Model/ProjectMember"));
    const MaterialMove = require(path.join(REPO, "Model/MaterialMove"));
    const Attendance = require(path.join(REPO, "Model/Attendance"));
    const Worker = require(path.join(REPO, "Model/Worker"));
    const DailyLog = require(path.join(REPO, "Model/DailyLog"));
    const WorkerPayment = require(path.join(REPO, "Model/WorkerPayment"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    const B = await User.create({ name: "Builder", phone: "9740000001", pincode: "560001", role: "builder" });
    const ST = await User.create({ name: "Ravi", phone: "9740000003", pincode: "560001", role: "client" });
    const X = await User.create({ name: "Other", phone: "9740000005", pincode: "560001", role: "builder" });
    const now = Date.now();
    const today = ist(now), yesterday = ist(now - DAY);
    const pr = await Project.create({ builder_id: B._id, client_name: "Rajesh", name: "Rajesh Villa", floors: 2, built_up_sqft: 2900, status: "active", start_date: new Date(now - 120 * DAY), expected_end_date: new Date(now + 240 * DAY), budget: 6000000 });
    await ProjectMember.create({ project_id: pr._id, user_id: ST._id, role: "field_staff", staff_type: "supervisor", can_log_progress: true, status: "active" });
    const P = `/api/projects/${pr._id}`;
    await api.get(`${P}/stages`).set(tok(B));
    const doc = await Project.findById(pr._id).lean();
    const phases = doc.phases.map((s) => ({ ...s }));
    const at = (k) => phases.findIndex((s) => s.key === k);
    for (const k of ["marking", "footings", "plinth", "columns_0", "slab_0", "columns_1"]) Object.assign(phases[at(k)], { status: "completed", started_at: new Date(now - 100 * DAY), completed_at: new Date(now - 10 * DAY) });
    Object.assign(phases[at("slab_1")], { status: "in_progress", started_at: new Date(now - 5 * DAY), planned_start: new Date(now - 7 * DAY), planned_end: new Date(now + 2 * DAY) });
    await Project.updateOne({ _id: pr._id }, { $set: { phases } });

    const ramesh = await Worker.create({ builder_id: B._id, name: "Ramesh", phone: "9740000099", trade: "mason", daily_rate: 1000 });
    const suresh = await Worker.create({ builder_id: B._id, name: "Suresh", phone: "9740000098", trade: "helper", daily_rate: 600 });
    // yesterday: Ramesh came; the log said two masons laid shuttering
    await api.post(`${P}/attendance`).set(tok(B)).send({ date: yesterday, entries: [{ worker_id: ramesh._id, status: "present" }] });
    await DailyLog.create({ project_id: pr._id, log_date: new Date(yesterday), labour: [{ trade: "mason", count: 2 }], work_done: "Shuttering for the first-floor slab", stage: "slab_1", author_id: B._id, author_name: "Builder" });
    await MaterialMove.create({ builder_id: B._id, project_id: pr._id, material: "cement", label: "Cement", unit: "bag", qty: 100, kind: "received", date: new Date(now - 3 * DAY), party: "Sri Cement" });

    console.log("\n--- start: pre-filled from the last day ---");
    const s = await api.get(`${P}/day/start`).set(tok(B));
    eq("opens", s.status, 200);
    const S = s.body.data;
    eq("for today", S.date, today);
    const r1 = S.crew.find((c) => String(c.worker_id) === String(ramesh._id));
    const s1 = S.crew.find((c) => String(c.worker_id) === String(suresh._id));
    check("Ramesh came last time → pre-ticked", r1 && r1.last === "present" && r1.today === null, JSON.stringify(r1));
    check("Suresh didn't → not ticked", s1 && s1.last === null, JSON.stringify(s1));
    eq("the last log's headcount", S.last && S.last.labour, [{ trade: "mason", count: 2 }]);
    check("…and its work, offered again", S.last && /Shuttering/.test(S.last.work_done));
    check("today's stage with steps to tick", S.stage && S.stage.key === "slab_1" && S.stage.steps.length > 0 && S.stage.steps[0].type === "tick", JSON.stringify(S.stage));
    check("the site's materials, with the supplier", S.materials.some((m) => m.material === "cement" && m.supplier === "Sri Cement"), JSON.stringify(S.materials));
    eq("the builder can give advances", S.can_advance, true);
    eq("nothing logged yet today", S.already_logged, false);

    console.log("\n--- close: one request, every part ---");
    const step = S.stage.steps.find((x) => x.step_key).step_key;
    const body = {
        date: today,
        attendance: [{ worker_id: ramesh._id, status: "present" }, { worker_id: suresh._id, status: "half_day" }],
        labour: [{ trade: "mason", count: 2 }, { trade: "helper", count: 1 }],
        work_done: "Shuttering finished, steel started",
        stage_key: "slab_1",
        steps: [{ step_key: step }],
        received: [{ material: "cement", label: "Cement", unit: "bag", qty: 50, party: "Sri Cement" }],
        used: [{ material: "cement", label: "Cement", unit: "bag", qty: 10 }],
        advances: [{ worker_id: ramesh._id, amount: 500 }],
        photos: ["https://example.com/site.jpg"],
    };
    const KEY = "close-test-key-0001";
    const c = await api.post(`${P}/day/close`).set(tok(B)).set("Idempotency-Key", KEY).send(body);
    eq("saved", c.status, 200);
    const C = c.body.data || {};
    check("every part saved", C.failed === 0 && C.saved >= 6, JSON.stringify(C.parts));
    const day0 = new Date(today), day1 = new Date(day0.getTime() + DAY);
    const att = await Attendance.find({ project_id: pr._id, date: { $gte: day0, $lt: day1 }, is_delete: 0 }).lean();
    eq("attendance: two marked", att.length, 2);
    check("…wages followed (a mason's day, half a helper's)", att.find((a) => String(a.worker_id) === String(ramesh._id)).amount_paise === 100000 && att.find((a) => String(a.worker_id) === String(suresh._id)).amount_paise === 30000, JSON.stringify(att.map((a) => a.amount_paise)));
    eq("one daily log today", await DailyLog.countDocuments({ project_id: pr._id, log_date: day0, is_delete: 0 }), 1);
    const st = (await Project.findById(pr._id).lean()).phases.find((x) => x.key === "slab_1");
    check("the step is done", (st.steps || []).some((x) => x.key === step && x.status === "done"), JSON.stringify((st.steps || []).map((x) => [x.key, x.status])));
    eq("cement received today", (await MaterialMove.find({ project_id: pr._id, kind: "received", date: { $gte: day0 } }).lean()).map((m) => m.qty), [50]);
    eq("cement used today", (await MaterialMove.find({ project_id: pr._id, kind: "used" }).lean()).map((m) => m.qty), [10]);
    eq("the advance", (await WorkerPayment.find({ worker_id: ramesh._id, kind: "advance" }).lean()).map((p) => p.amount_paise), [50000]);

    console.log("\n--- retry-safe ---");
    const again = await api.post(`${P}/day/close`).set(tok(B)).set("Idempotency-Key", KEY).send(body);
    eq("the same key replays the first answer", again.status, 200);
    eq("…marked as a replay", again.headers["idempotent-replay"], "true");
    eq("…same answer", JSON.stringify(again.body), JSON.stringify(c.body));
    eq("no second advance", await WorkerPayment.countDocuments({ worker_id: ramesh._id, kind: "advance" }), 1);
    eq("no second receipt", await MaterialMove.countDocuments({ project_id: pr._id, kind: "received", date: { $gte: day0 } }), 1);
    const other = await api.post(`${P}/day/close`).set(tok(X)).set("Idempotency-Key", KEY).send(body);
    eq("someone else's same key is not a replay (and they have no access)", other.status, 403);
    const second = await api.post(`${P}/day/close`).set(tok(B)).set("Idempotency-Key", "close-test-key-0002").send({ date: today, labour: [{ trade: "mason", count: 3 }], work_done: "More" });
    eq("a second close today still answers", second.status, 200);
    check("…the log is not duplicated, and says so", (second.body.data.parts || []).some((p) => p.part === "daily_log" && p.already), JSON.stringify(second.body.data && second.body.data.parts));
    eq("still one log", await DailyLog.countDocuments({ project_id: pr._id, log_date: day0, is_delete: 0 }), 1);
    eq("a malformed key is refused", (await api.post(`${P}/day/close`).set(tok(B)).set("Idempotency-Key", "x").send(body)).status, 400);

    console.log("\n--- who may ---");
    const sc = await api.post(`${P}/day/close`).set(tok(ST)).send({ date: today, work_done: "Staff note", advances: [{ worker_id: suresh._id, amount: 200 }], photos: ["https://example.com/b.jpg"] });
    eq("staff close the day", sc.status, 200);
    check("…but not advances", sc.body.data.parts.some((p) => p.part === "advances" && !p.ok && p.status === 403), JSON.stringify(sc.body.data.parts));
    eq("…no advance for Suresh", await WorkerPayment.countDocuments({ worker_id: suresh._id }), 0);
    eq("staff see start, without advances", (await api.get(`${P}/day/start`).set(tok(ST))).body.data.can_advance, false);
    eq("another builder: no start", (await api.get(`${P}/day/start`).set(tok(X))).status, 403);
    eq("no closing tomorrow", (await api.post(`${P}/day/close`).set(tok(B)).send({ date: ist(now + 2 * DAY), work_done: "x" })).status, 400);
    eq("an empty close is refused", (await api.post(`${P}/day/close`).set(tok(B)).send({})).status, 400);

    console.log(`\n${pass} passed, ${fail} failed`);
    if (fail) for (const [n, d] of failures) console.log(`  - ${n}: ${d}`);
    await mongoose.disconnect();
    await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
