/**
 * Edit, delete and Undo for every entry (Controller/entry_edits, Utils/entryEdit).
 *
 *   node tests/entry_edits.test.js
 *
 * What must hold, for each kind of entry: an edit is recorded (who, when,
 * before → after); what the entry feeds is worked out again (a daily log's
 * wages, the books' "spent", a delivery's bill); a delete is soft and Undo
 * brings it back; site staff can change only their own entries, for 24 hours;
 * another builder can't touch them; money that has moved asks first.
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
    console.log("\nEntry edit tests\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "edit_secret", SESSION_SECRET: "edit_session", NODE_ENV: "test", ALLOWED_ORIGINS: "" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const ProjectMember = require(path.join(REPO, "Model/ProjectMember"));
    const ProjectUpdate = require(path.join(REPO, "Model/ProjectUpdate"));
    const DailyLog = require(path.join(REPO, "Model/DailyLog"));
    const LedgerEntry = require(path.join(REPO, "Model/LedgerEntry"));
    const ProjectPayment = require(path.join(REPO, "Model/ProjectPayment"));
    const MaterialMove = require(path.join(REPO, "Model/MaterialMove"));
    const WageRate = require(path.join(REPO, "Model/WageRate"));
    const Worker = require(path.join(REPO, "Model/Worker"));
    const Attendance = require(path.join(REPO, "Model/Attendance"));
    const AiArtifact = require(path.join(REPO, "Model/AiArtifact"));
    const Approval = require(path.join(REPO, "Model/Approval"));
    const ProjectDocument = require(path.join(REPO, "Model/ProjectDocument"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    const B = await User.create({ name: "Builder", phone: "9600000001", pincode: "560001", role: "builder" });
    const O = await User.create({ name: "Owner", phone: "9600000002", pincode: "560001", role: "client" });
    const ST = await User.create({ name: "Supervisor", phone: "9600000003", pincode: "560001", role: "client" });
    const X = await User.create({ name: "Other builder", phone: "9600000004", pincode: "560001", role: "builder" });
    const site = await Project.create({ builder_id: B._id, client_id: O._id, name: "Edit site", floors: 1, status: "active", budget: 4000000 });
    await ProjectMember.create({ project_id: site._id, user_id: ST._id, role: "field_staff", staff_type: "supervisor", can_log_progress: true, status: "active" });
    await WageRate.create({ builder_id: B._id, trade: "mason", daily_rate: 900 });
    const P = `/api/projects/${site._id}`;
    const wagesOf = async (id) => (await LedgerEntry.findOne({ source: "daily_log", source_ref: id }).lean());
    const spent = async () => (await Project.findById(site._id).lean()).spent;

    console.log("\n--- daily log: edit re-prices wages; delete and Undo ---");
    const today = new Date().toISOString().slice(0, 10);
    const lg = await api.post(`${P}/daily-logs`).set(tok(ST)).send({ log_date: today, labour: [{ trade: "mason", count: 4 }], work_done: "Plinth beam shuttering" });
    eq("staff post a log: 4 masons", lg.status, 201);
    const lid = lg.body.data._id;
    eq("…booked at 4 × ₹900", (await wagesOf(lid)).amount_paise, 360000);
    const e1 = await api.patch(`${P}/daily-logs/${lid}`).set(tok(ST)).send({ labour: [{ trade: "mason", count: 2 }], work_done: "Plinth beam shuttering — half the team" });
    eq("staff fix their own log the same day", e1.status, 200);
    eq("…the wages follow: 2 × ₹900", (await wagesOf(lid)).amount_paise, 180000);
    const log1 = await DailyLog.findById(lid).lean();
    check("…the change is in its history (who, what before)", log1.edit_log.length === 1 && log1.edit_log[0].changes.labour && String(log1.edit_log[0].by) === String(ST._id), JSON.stringify(log1.edit_log));
    check("…and its feed post says the same", /half the team/.test((await ProjectUpdate.findOne({ daily_log_id: lid }).lean()).description));
    await api.patch(`${P}/daily-logs/${lid}`).set(tok(B)).send({ labour: [] });
    check("no labour left → no wages booked", !(await wagesOf(lid)) || (await wagesOf(lid)).is_delete === 1);
    await api.patch(`${P}/daily-logs/${lid}`).set(tok(B)).send({ labour: [{ trade: "mason", count: 3 }] });
    eq("labour back → booked again", [(await wagesOf(lid)).is_delete, (await wagesOf(lid)).amount_paise], [0, 270000]);
    await DailyLog.collection.updateOne({ _id: new mongoose.Types.ObjectId(lid) }, { $set: { createdAt: new Date(Date.now() - 30 * 3600e3) } });
    const late = await api.patch(`${P}/daily-logs/${lid}`).set(tok(ST)).send({ work_done: "too late" });
    check("after 24 hours staff can't change it", late.status === 403 && /24 hours/.test(late.body.message), JSON.stringify(late.body));
    eq("…the builder still can", (await api.patch(`${P}/daily-logs/${lid}`).set(tok(B)).send({ issues: "Rain at 3 pm" })).status, 200);
    check("another builder can't", [403, 404].includes((await api.patch(`${P}/daily-logs/${lid}`).set(tok(X)).send({ issues: "x" })).status));
    eq("delete the log", (await api.delete(`${P}/daily-logs/${lid}`).set(tok(B))).status, 200);
    eq("…its post and its wages go with it", [(await ProjectUpdate.findOne({ daily_log_id: lid }).lean()).is_delete, (await wagesOf(lid)).is_delete], [1, 1]);
    check("…gone from the list", !((await api.get(`${P}/daily-logs`).set(tok(B))).body.data || []).some((x) => x._id === lid));
    eq("Undo brings it all back", (await api.post(`${P}/daily-logs/${lid}/restore`).set(tok(B))).status, 200);
    eq("…post and wages too", [(await ProjectUpdate.findOne({ daily_log_id: lid }).lean()).is_delete, (await wagesOf(lid)).is_delete, (await wagesOf(lid)).amount_paise], [0, 0, 270000]);
    await api.delete(`${P}/daily-logs/${lid}`).set(tok(B));
    const relog = await api.post(`${P}/daily-logs`).set(tok(ST)).send({ log_date: today, labour: [{ trade: "mason", count: 1 }] });
    eq("a deleted log never blocks a new one for the same day", relog.status, 201);
    if (relog.status !== 201) console.log("          relog:", JSON.stringify(relog.body).slice(0, 300));

    console.log("\n--- feed posts ---");
    const up = await api.post(`${P}/updates`).set(tok(ST)).send({ title: "Footing pits dug", description: "All 12 pits" });
    const uid = up.body.data._id;
    const eu = await api.patch(`${P}/updates/${uid}`).set(tok(ST)).send({ title: "Footing pits dug — 12 of 12" });
    eq("edit a post", [eu.status, eu.body.data.title], [200, "Footing pits dug — 12 of 12"]);
    const logPost = await ProjectUpdate.findOne({ daily_log_id: relog.body.data._id }).lean();
    const lp = await api.patch(`${P}/updates/${logPost._id}`).set(tok(B)).send({ title: "x" });
    check("a daily log's post is changed through the log", lp.status === 409 && lp.body.source === "daily_log", JSON.stringify(lp.body));
    eq("delete a post", (await api.delete(`${P}/updates/${uid}`).set(tok(B))).status, 200);
    eq("…Undo", [(await api.post(`${P}/updates/${uid}/restore`).set(tok(B))).status, (await ProjectUpdate.findById(uid).lean()).is_delete], [200, 0]);

    console.log("\n--- money entries ---");
    const me = await api.post(`${P}/ledger`).set(tok(B)).send({ direction: "out", category: "equipment_rent", amount: 12000, status: "settled", party_name: "JCB hire", description: "Excavation" });
    const mid = me.body.data._id;
    const s0 = await spent();
    const m1 = await api.patch(`${P}/ledger/${mid}`).set(tok(B)).send({ amount: 15000 });
    check("money that moved asks first", m1.status === 409 && m1.body.needs_confirm, JSON.stringify(m1.body));
    const m2 = await api.patch(`${P}/ledger/${mid}`).set(tok(B)).send({ amount: 15000, confirm: true, party_name: "JCB hire — Ravi" });
    eq("…confirmed: amount and name changed", [m2.status, m2.body.data.amount, m2.body.data.party_name], [200, 15000, "JCB hire — Ravi"]);
    eq("…'spent' follows", (await spent()) - s0, 3000);
    check("…history keeps ₹12,000 → ₹15,000", (await LedgerEntry.findById(mid).lean()).edit_log.some((l) => l.changes.amount_paise && l.changes.amount_paise[0] === 1200000 && l.changes.amount_paise[1] === 1500000));
    eq("staff can't touch money", (await api.patch(`${P}/ledger/${mid}`).set(tok(ST)).send({ amount: 1 })).status, 403);
    const wageLine = await LedgerEntry.findOne({ source: "daily_log", is_delete: 0 }).lean();
    const wl = await api.patch(`${P}/ledger/${wageLine._id}`).set(tok(B)).send({ amount: 1 });
    check("wages from a log are changed at the log", wl.status === 409 && wl.body.source === "daily_log");
    const d1 = await api.delete(`${P}/ledger/${mid}`).set(tok(B));
    check("deleting money that moved asks first", d1.status === 409);
    eq("…confirmed: gone, and 'spent' drops", [(await api.delete(`${P}/ledger/${mid}?confirm=1`).set(tok(B))).status, (await spent()) - s0], [200, -12000]);
    eq("…Undo", [(await api.post(`${P}/ledger/${mid}/restore`).set(tok(B))).status, (await spent()) - s0], [200, 3000]);
    const site2 = await Project.create({ builder_id: B._id, name: "Second site", status: "active" });
    const grp = new mongoose.Types.ObjectId();
    const [sa, sb] = await LedgerEntry.create([
        { project_id: site._id, builder_id: B._id, direction: "out", category: "material_bill", amount_paise: 500000, status: "pending", description: "Cement 100 bags", split_group: grp, source: "manual", occurred_on: new Date(), created_by: B._id },
        { project_id: site2._id, builder_id: B._id, direction: "out", category: "material_bill", amount_paise: 500000, status: "pending", description: "Cement 100 bags", split_group: grp, source: "manual", occurred_on: new Date(), created_by: B._id },
    ]);
    await api.patch(`${P}/ledger/${sa._id}`).set(tok(B)).send({ party_name: "Sri Cement" });
    eq("a split bill's name changes on every site", (await LedgerEntry.findById(sb._id).lean()).party_name, "Sri Cement");
    check("…its amount is changed by splitting again", (await api.patch(`${P}/ledger/${sa._id}`).set(tok(B)).send({ amount: 6000 })).status === 409);
    const ds = await api.delete(`${P}/ledger/${sa._id}`).set(tok(B));
    check("deleting a split bill says it leaves every site", ds.status === 409 && /2 sites/.test(ds.body.message), JSON.stringify(ds.body));
    await api.delete(`${P}/ledger/${sa._id}?confirm=1`).set(tok(B));
    eq("…both parts gone", [(await LedgerEntry.findById(sa._id).lean()).is_delete, (await LedgerEntry.findById(sb._id).lean()).is_delete], [1, 1]);

    console.log("\n--- owner payments ---");
    const pay = await api.post(`${P}/payments`).set(tok(B)).send({ amount: 400000, purpose: "Foundation" });
    const pid = pay.body.data._id;
    await api.patch(`${P}/payments/${pid}/mark-paid`).set(tok(B)).send({ mode: "upi" });
    const u1 = await api.patch(`${P}/payments/${pid}`).set(tok(B)).send({ undo_paid: true });
    check("'not paid after all' asks first", u1.status === 409);
    const u2 = await api.patch(`${P}/payments/${pid}`).set(tok(B)).send({ undo_paid: true, confirm: true });
    eq("…back to asked-for, its book line too", [u2.body.data.status, (await LedgerEntry.findOne({ source: "project_payment", source_ref: pid }).lean()).status], ["pending", "pending"]);
    const ep = await api.patch(`${P}/payments/${pid}`).set(tok(B)).send({ amount: 450000, purpose: "Foundation & plinth" });
    eq("edit amount and name", [ep.body.data.amount, ep.body.data.purpose, (await LedgerEntry.findOne({ source: "project_payment", source_ref: pid }).lean()).amount], [450000, "Foundation & plinth", 450000]);
    eq("delete it — its book line goes", [(await api.delete(`${P}/payments/${pid}`).set(tok(B))).status, (await LedgerEntry.findOne({ source: "project_payment", source_ref: pid }).lean()).is_delete], [200, 1]);
    eq("…Undo", [(await api.post(`${P}/payments/${pid}/restore`).set(tok(B))).status, (await LedgerEntry.findOne({ source: "project_payment", source_ref: pid }).lean()).is_delete], [200, 0]);
    eq("the owner can't edit a payment", (await api.patch(`${P}/payments/${pid}`).set(tok(O)).send({ amount: 1 })).status, 403);

    console.log("\n--- stock ---");
    const rc = await api.post(`${P}/materials/receive`).set(tok(B)).send({ material: "cement", qty: 100, party: "Sri Cement", bill: { rate: 420 } });
    const mvid = rc.body.data.move._id;
    eq("a delivery with its bill", (await LedgerEntry.findOne({ source: "material_receipt", source_ref: mvid }).lean()).amount_paise, 4200000);
    const em = await api.patch(`${P}/materials/moves/${mvid}`).set(tok(B)).send({ qty: 120, challan_no: "DC-88" });
    eq("edit the quantity — the bill follows at the same rate", [em.status, (await LedgerEntry.findOne({ source: "material_receipt", source_ref: mvid }).lean()).amount_paise], [200, 5040000]);
    eq("delete it (its unpaid bill too)", [(await api.delete(`${P}/materials/moves/${mvid}`).set(tok(B))).status, (await LedgerEntry.findOne({ source: "material_receipt", source_ref: mvid }).lean()).is_delete], [200, 1]);
    eq("…Undo brings both back", [(await api.post(`${P}/materials/moves/${mvid}/restore`).set(tok(B))).status, (await MaterialMove.findById(mvid).lean()).is_delete, (await LedgerEntry.findOne({ source: "material_receipt", source_ref: mvid }).lean()).is_delete], [200, 0, 0]);

    console.log("\n--- attendance: clear a day ---");
    const w1 = await Worker.create({ builder_id: B._id, name: "Raju", trade: "mason", daily_rate: 900 });
    const w2 = await Worker.create({ builder_id: B._id, name: "Somu", trade: "mason", daily_rate: 900 });
    const yday = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    const ms = await api.post(`${P}/attendance`).set(tok(B)).send({ date: yday, entries: [{ worker_id: w1._id, status: "present" }, { worker_id: w2._id, status: "present" }] });
    eq("mark two present yesterday", ms.status, 201);
    const att = async () => (await LedgerEntry.findOne({ source: "attendance", project_id: site._id, is_delete: 0 }).lean());
    check("…their wages are booked", (await att()) && (await att()).accrued_paise === 180000, JSON.stringify(await att()));
    const cl = await api.delete(`${P}/attendance/${yday}`).set(tok(B));
    eq("clear the day", [cl.status, cl.body.data.cleared], [200, 2]);
    check("…its wages come off", !(await att()));
    eq("…Undo", (await api.post(`${P}/attendance/restore`).set(tok(B)).send({ ids: cl.body.data.ids })).status, 200);
    check("…wages back", (await att()) && (await att()).accrued_paise === 180000);
    eq("…marks back", await Attendance.countDocuments({ project_id: site._id, is_delete: 0 }), 2);

    console.log("\n--- AI documents ---");
    const art = await AiArtifact.create({ project_id: site._id, user_id: B._id, kind: "report", result: { summary: "Week 3" } });
    eq("remove a report", (await api.delete(`${P}/ai/artifacts/${art._id}`).set(tok(B))).status, 200);
    check("…gone from the list", !((await api.get(`${P}/ai/artifacts`).set(tok(B))).body.data || []).some((a) => String(a._id) === String(art._id)));
    eq("…Undo", (await api.post(`${P}/ai/artifacts/${art._id}/restore`).set(tok(B))).status, 200);
    eq("staff can't remove documents", (await api.delete(`${P}/ai/artifacts/${art._id}`).set(tok(ST))).status, 403);

    console.log("\n--- cash with staff ---");
    const fl = await api.post("/api/cash/floats").set(tok(B)).send({ holder_name: "Ravi" });
    const fid = fl.body.data._id || fl.body.data.id;
    await api.post(`/api/cash/floats/${fid}/give`).set(tok(B)).send({ amount: 5000 });
    const sp = await api.post(`/api/cash/floats/${fid}/spend`).set(tok(B)).send({ amount: 800, project_id: String(site._id), note: "Binding wire" });
    const cmid = sp.body.data.move._id;
    const ec = await api.patch(`/api/cash/moves/${cmid}`).set(tok(B)).send({ amount: 950, note: "Binding wire 5 kg" });
    eq("edit a spend — its book line follows", [ec.status, (await LedgerEntry.findOne({ source: "petty_cash", source_ref: cmid }).lean()).amount_paise], [200, 95000]);
    await api.delete(`/api/cash/moves/${cmid}`).set(tok(B));
    eq("remove it, then Undo — the book line comes back", [(await api.post(`/api/cash/moves/${cmid}/restore`).set(tok(B))).status, (await LedgerEntry.findOne({ source: "petty_cash", source_ref: cmid }).lean()).is_delete], [200, 0]);

    console.log("\n--- labour pay, contracts, measurements ---");
    const adv = await api.post("/api/labour/advance").set(tok(B)).send({ worker_id: String(w1._id), project_id: String(site._id), amount: 2000 });
    const advId = (adv.body.data.payment || adv.body.data)._id;
    const ea = await api.patch(`/api/labour/payments/${advId}`).set(tok(B)).send({ amount: 2500, note: "Festival advance" });
    eq("edit an advance", [ea.status, ea.body.data.amount_paise], [200, 250000]);
    await api.delete(`/api/labour/payments/${advId}`).set(tok(B));
    eq("…delete and Undo", (await api.post(`/api/labour/payments/${advId}/restore`).set(tok(B))).status, 200);
    const ct = await api.post("/api/labour/contracts").set(tok(B)).send({ worker_id: String(w1._id), project_id: String(site._id), work: "Brickwork GF", unit: "sqft", rate: 18 });
    const ctid = (ct.body.data.contract || ct.body.data)._id;
    const msr = await api.post(`/api/labour/contracts/${ctid}/measurements`).set(tok(B)).send({ qty: 100 });
    const msid = msr.body.data.measurement._id;
    const em2 = await api.patch(`/api/labour/measurements/${msid}`).set(tok(B)).send({ qty: 150 });
    eq("edit a measurement — earned at the contract's rate, on the books", [em2.body.data.amount_paise, (await LedgerEntry.findOne({ source: "piece_rate", source_ref: msid }).lean()).amount_paise], [270000, 270000]);
    const dc = await api.delete(`/api/labour/contracts/${ctid}`).set(tok(B));
    check("deleting a contract with measured work asks first", dc.status === 409 && dc.body.needs_confirm);
    await api.delete(`/api/labour/contracts/${ctid}?confirm=1`).set(tok(B));
    eq("…its earnings come off", (await LedgerEntry.findOne({ source: "piece_rate", source_ref: msid }).lean()).is_delete, 1);
    await api.post(`/api/labour/contracts/${ctid}/restore`).set(tok(B));
    eq("…Undo brings the contract and its work back", [(await LedgerEntry.findOne({ source: "piece_rate", source_ref: msid }).lean()).is_delete], [0]);

    console.log("\n--- approvals, documents ---");
    const apv = await api.post(`${P}/approvals`).set(tok(O)).send({ title: "Add a pooja room door", category: "change" });
    const aid = apv.body.data._id;
    eq("the owner changes their own pending request", (await api.patch(`${P}/approvals/${aid}`).set(tok(O)).send({ title: "Teak pooja room door" })).body.data.title, "Teak pooja room door");
    eq("…withdraws it", [(await api.delete(`${P}/approvals/${aid}`).set(tok(O))).status, (await Approval.findById(aid).lean()).status], [200, "withdrawn"]);
    eq("…and Undo puts it back", (await api.post(`${P}/approvals/${aid}/restore`).set(tok(O))).body.data.status, "pending");
    eq("staff can't change the owner's request", (await api.patch(`${P}/approvals/${aid}`).set(tok(ST)).send({ title: "x" })).status, 403);
    const doc = await ProjectDocument.create({ project_id: site._id, name: "plan.pdf", file_url: "https://res.cloudinary.com/x/plan.pdf", uploaded_by: B._id });
    eq("rename a document", (await api.patch(`${P}/documents/${doc._id}`).set(tok(B)).send({ name: "Approved plan — BBMP", doc_type: "approved_plan" })).body.data.name, "Approved plan — BBMP");
    await api.delete(`${P}/documents/${doc._id}`).set(tok(B));
    eq("…delete and Undo", (await api.post(`${P}/documents/${doc._id}/restore`).set(tok(B))).status, 200);

    console.log("\n--- site checks, curing, cubes ---");
    const run = await api.post(`${P}/checks`).set(tok(ST)).send({ template_key: "foundation" });
    const rid = (run.body.data.run || run.body.data)._id;
    eq("remove a check run", (await api.delete(`${P}/checks/${rid}`).set(tok(ST))).status, 200);
    check("…gone from the list", !JSON.stringify((await api.get(`${P}/checks`).set(tok(B))).body.data || {}).includes(String(rid)));
    eq("…Undo", (await api.post(`${P}/checks/${rid}/restore`).set(tok(ST))).status, 200);
    const cl2 = await api.post(`${P}/curing`).set(tok(ST)).send({ element: "GF roof slab", element_type: "slab" });
    const lid2 = (cl2.body.data.log || cl2.body.data)._id;
    eq("edit a curing log", (await api.patch(`${P}/curing/${lid2}`).set(tok(ST)).send({ element: "Ground floor roof slab", grade: "M25" })).body.data.grade, "M25");
    await api.post(`${P}/curing/${lid2}/cubes`).set(tok(ST)).send({ age: 7, mpa: [15, 16, 14] });
    eq("correct a cube result", (await api.patch(`${P}/curing/${lid2}/cubes/0`).set(tok(ST)).send({ mpa: [16, 17, 15] })).body.data.cubes[0].mpa, [16, 17, 15]);
    eq("remove a cube result", (await api.delete(`${P}/curing/${lid2}/cubes/0`).set(tok(ST))).body.data.cube.age, 7);
    eq("remove the log, and Undo", [(await api.delete(`${P}/curing/${lid2}`).set(tok(ST))).status, (await api.post(`${P}/curing/${lid2}/restore`).set(tok(ST))).status], [200, 200]);

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (failures.length) { console.log("\n  FAILURES:"); for (const [n, d] of failures) console.log(`   - ${n}\n     ${d}`); }
    await mongoose.disconnect();
    await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
