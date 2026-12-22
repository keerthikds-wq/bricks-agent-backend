/**
 * Day links: site staff report the day without the app (Controller/day_link), the
 * builder approves; the home's "report waiting" and "close today" items; the 6 pm nudge.
 *
 *   node tests/day_link.test.js
 *
 * What must hold:
 *   the builder makes a link for one person (WhatsApp text ready); nobody else can.
 *   /s/<token> opens without sign-in; data.json pre-fills (crew, last headcount, the
 *     stage's open steps, the site's materials) and carries no money and no phones.
 *   a report is a DRAFT: workers and steps not of this site are dropped; a second
 *     report today supersedes the first; the builder is told and sees "Approve".
 *   approving saves it through Close today and locks it; a revoked link is dead.
 *   after 5 pm a site with no report shows "Close today"; the 6 pm push names it, once.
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
    console.log("\nDay link tests\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "dl_secret", SESSION_SECRET: "dl_session", NODE_ENV: "test", ALLOWED_ORIGINS: "" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const ProjectMember = require(path.join(REPO, "Model/ProjectMember"));
    const MaterialMove = require(path.join(REPO, "Model/MaterialMove"));
    const Attendance = require(path.join(REPO, "Model/Attendance"));
    const Worker = require(path.join(REPO, "Model/Worker"));
    const DailyLog = require(path.join(REPO, "Model/DailyLog"));
    const DayDraft = require(path.join(REPO, "Model/DayDraft"));
    const ProjectNotification = require(path.join(REPO, "Model/ProjectNotification"));
    const { todayFor } = require(path.join(REPO, "Utils/today"));
    const { eveningRun } = require(path.join(REPO, "Utils/todayScheduler"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    const B = await User.create({ name: "Builder", phone: "9750000001", pincode: "560001", role: "builder" });
    const ST = await User.create({ name: "Ravi", phone: "9750000003", pincode: "560001", role: "client" });
    const X = await User.create({ name: "Other", phone: "9750000005", pincode: "560001", role: "builder" });
    const now = Date.now();
    const today = ist(now);
    const mk = (name) => Project.create({ builder_id: B._id, client_name: "Owner", name, floors: 2, built_up_sqft: 2400, status: "active", start_date: new Date(now - 90 * DAY), expected_end_date: new Date(now + 200 * DAY), budget: 5000000 });
    const pr = await mk("Rajesh Villa");
    const pr2 = await mk("Lake View");
    await ProjectMember.create({ project_id: pr._id, user_id: ST._id, role: "field_staff", staff_type: "supervisor", can_log_progress: true, status: "active" });
    const P = `/api/projects/${pr._id}`;
    await api.get(`${P}/stages`).set(tok(B));
    await api.get(`/api/projects/${pr2._id}/stages`).set(tok(B));
    const doc = await Project.findById(pr._id).lean();
    const phases = doc.phases.map((s) => ({ ...s }));
    const at = (k) => phases.findIndex((s) => s.key === k);
    for (const k of ["marking", "footings", "plinth", "columns_0", "slab_0", "columns_1"]) Object.assign(phases[at(k)], { status: "completed" });
    Object.assign(phases[at("slab_1")], { status: "in_progress", started_at: new Date(now - 3 * DAY) });
    await Project.updateOne({ _id: pr._id }, { $set: { phases } });

    const ramesh = await Worker.create({ builder_id: B._id, name: "Ramesh", phone: "9750000099", trade: "mason", daily_rate: 1000 });
    const stranger = await Worker.create({ builder_id: B._id, name: "Elsewhere", phone: "9750000098", trade: "helper", daily_rate: 600 });
    await api.post(`${P}/attendance`).set(tok(B)).send({ date: ist(now - DAY), entries: [{ worker_id: ramesh._id, status: "present" }] });
    await DailyLog.create({ project_id: pr._id, log_date: new Date(ist(now - DAY)), labour: [{ trade: "mason", count: 3 }], work_done: "Shuttering", author_id: B._id, author_name: "Builder" });
    await MaterialMove.create({ builder_id: B._id, project_id: pr._id, material: "cement", label: "Cement", unit: "bag", qty: 80, kind: "received", date: new Date(now - 2 * DAY), party: "Sri Cement" });

    console.log("\n--- the builder makes a link ---");
    const mkLink = await api.post(`${P}/day-links`).set(tok(B)).send({ to_name: "Ravi", to_phone: "97500 00003" });
    eq("made", mkLink.status, 201);
    const L1 = mkLink.body.data;
    check("a /s/ link", /\/s\/[A-Za-z0-9_-]{16,40}$/.test(L1.url), L1.url);
    check("WhatsApp text names them and the site", /Ravi/.test(L1.whatsapp) && /Rajesh Villa/.test(L1.whatsapp) && L1.whatsapp.includes(L1.url), L1.whatsapp);
    eq("staff can't make links", (await api.post(`${P}/day-links`).set(tok(ST)).send({ to_name: "Me" })).status, 403);
    eq("another builder can't", (await api.post(`${P}/day-links`).set(tok(X)).send({ to_name: "Me" })).status, 403);
    eq("a name is needed", (await api.post(`${P}/day-links`).set(tok(B)).send({})).status, 400);
    eq("listed", (await api.get(`${P}/day-links`).set(tok(B))).body.data.length, 1);
    const token = L1.url.split("/s/")[1];

    console.log("\n--- the day card, no sign-in ---");
    const page = await api.get(`/s/${token}`);
    eq("opens", page.status, 200);
    check("its own script, nothing inline", /\/s\/_\/day\.js/.test(page.text) && !/<script>[^<]/.test(page.text));
    eq("a wrong token: gone", (await api.get("/s/notarealtokennotarealtoken")).status, 404);
    const dj = await api.get(`/s/${token}/data.json`);
    eq("data", dj.status, 200);
    const D = dj.body.data;
    eq("the site", D.site, "Rajesh Villa");
    check("the crew who come here, Ramesh pre-ticked", D.crew.length === 1 && D.crew[0].name === "Ramesh" && D.crew[0].last === true, JSON.stringify(D.crew));
    eq("yesterday's headcount", D.last_labour, [{ trade: "mason", count: 3 }]);
    check("the slab's open steps (no engineer checks)", D.stage && D.stage.key === "slab_1" && D.steps.length > 0 && !D.steps.some((s) => /check/i.test(s.key)), JSON.stringify(D.steps));
    check("the site's materials", D.materials.some((m) => m.material === "cement"));
    const raw = JSON.stringify(D);
    check("no money, no phones on the page", !/amount|rate|wage|paise|9750000/.test(raw), raw.slice(0, 200));

    console.log("\n--- sending the day: a draft ---");
    const step = D.steps[0].key;
    const send1 = await api.post(`/s/${token}/submit`).send({ labour: [{ trade: "mason", count: 2 }], present: [String(ramesh._id), String(stranger._id)], steps: [step, "not_a_step"], work_done: "Shuttering done", photos: ["https://example.com/p.jpg"] });
    eq("sent", send1.status, 201);
    let d1 = await DayDraft.findById(send1.body.data.id).lean();
    eq("a pending draft", d1.status, "pending");
    eq("only this site's crew kept", d1.body.attendance.map((a) => String(a.worker_id)), [String(ramesh._id)]);
    eq("only real steps kept", d1.body.steps, [{ step_key: step }]);
    check("the builder is told", await ProjectNotification.exists({ user_id: B._id, kind: "day_report" }));
    eq("nothing saved to the books yet", await DailyLog.countDocuments({ project_id: pr._id, log_date: new Date(today) }), 0);
    const send2 = await api.post(`/s/${token}/submit`).send({ labour: [{ trade: "mason", count: 3 }, { trade: "helper", count: 1 }], present: [String(ramesh._id)], work_done: "Shuttering done, steel started" });
    eq("a correction", send2.status, 201);
    eq("…supersedes the first", (await DayDraft.findById(d1._id).lean()).status, "superseded");
    eq("an empty report is refused", (await api.post(`/s/${token}/submit`).send({})).status, 400);

    console.log("\n--- the home: approve it there ---");
    const brief = await todayFor(B._id, { now });
    const it = brief.items.find((x) => x.kind === "day_report");
    check("the report waiting, with Approve", it && it.action.type === "approve_day" && it.action.draft_id === String(send2.body.data.id) && /Ravi/.test(it.title), JSON.stringify(it));
    const pend = await api.get(`${P}/day-drafts`).set(tok(B));
    eq("listed for the builder", pend.body.data.length, 1);
    eq("…summarised", pend.body.data[0].summary.workers, 4);
    eq("another builder can't approve", (await api.post(`${P}/day-drafts/${send2.body.data.id}/approve`).set(tok(X))).status, 403);
    const ap = await api.post(`${P}/day-drafts/${send2.body.data.id}/approve`).set(tok(B)).send({});
    eq("approved", ap.status, 200);
    eq("…locked", ap.body.data.status, "approved");
    eq("the log is in the books", await DailyLog.countDocuments({ project_id: pr._id, log_date: new Date(today), is_delete: 0 }), 1);
    eq("Ramesh is marked", await Attendance.countDocuments({ project_id: pr._id, worker_id: ramesh._id, date: { $gte: new Date(today) }, is_delete: 0 }), 1);
    eq("approving twice: no", (await api.post(`${P}/day-drafts/${send2.body.data.id}/approve`).set(tok(B))).status, 409);
    eq("sending after approval: tell the builder instead", (await api.post(`/s/${token}/submit`).send({ work_done: "more" })).status, 409);

    console.log("\n--- reject, revoke ---");
    const L2 = (await api.post(`${P}/day-links`).set(tok(B)).send({ to_name: "Mestri" })).body.data;
    const t2 = L2.url.split("/s/")[1];
    const s3 = await api.post(`/s/${t2}/submit`).send({ work_done: "Wrong site photo" });
    eq("rejected", (await api.post(`${P}/day-drafts/${s3.body.data.id}/reject`).set(tok(B)).send({ reason: "Not ours" })).body.data.status, "rejected");
    eq("withdrawn", (await api.delete(`${P}/day-links/${L2.id}`).set(tok(B))).status, 200);
    eq("…the page is gone", (await api.get(`/s/${t2}`)).status, 404);
    eq("…its data too", (await api.get(`/s/${t2}/data.json`)).status, 404);
    eq("…and it can't send", (await api.post(`/s/${t2}/submit`).send({ work_done: "x" })).status, 404);

    console.log("\n--- evening: close today, and the 6 pm push ---");
    const sixPm = Date.parse(`${today}T12:30:00Z`);   // 18:00 IST
    const ev = await todayFor(B._id, { now: sixPm });
    check("Lake View has no report → Close today", ev.close_today.some((x) => x.site.id === String(pr2._id) && x.action.type === "close_day"), JSON.stringify(ev.close_today));
    check("Rajesh Villa is reported → not listed", !ev.close_today.some((x) => x.site.id === String(pr._id)));
    check("…its own lane: never in the ranked items", !ev.items.some((x) => x.kind === "no_report"));
    const morning = await todayFor(B._id, { now: Date.parse(`${today}T04:30:00Z`) });
    check("not in the morning", morning.close_today.length === 0);
    const run1 = await eveningRun({ now: sixPm });
    eq("the evening push goes", run1.sent, 1);
    check("…naming the site", await ProjectNotification.exists({ user_id: B._id, title: /Lake View/ }));
    eq("…once a day", (await eveningRun({ now: sixPm + 30 * 60e3 })).sent, 0);
    eq("not at noon", (await eveningRun({ now: Date.parse(`${today}T06:30:00Z`) })).sent, 0);

    console.log(`\n${pass} passed, ${fail} failed`);
    if (fail) for (const [n, d] of failures) console.log(`  - ${n}: ${d}`);
    await mongoose.disconnect();
    await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
