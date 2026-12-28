/**
 * Projects put away, deleted and brought back; and the people on the books put right.
 *
 *   node tests/project_life.test.js
 *
 * What must hold: archive remembers what the site was; delete hides it from everyone and
 * restore brings every record back; a deleted site's wages leave the balances and return;
 * a full plan never blocks a restore (it comes back archived); nobody else can do any of
 * it; a wrong owner's number stops seeing the site; a worker or cash holder with money
 * open asks first; a decision can be taken back until its extra work is paid.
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
const check = (n, c, d = "") => { if (c) { pass++; console.log(`  PASS  ${n}`); } else { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); } };
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

(async () => {
    console.log("\nProject life tests\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "life_secret", SESSION_SECRET: "life_session", NODE_ENV: "test", ALLOWED_ORIGINS: "", BILLING: "on" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const M = (n) => require(path.join(REPO, "Model", n));
    const [User, Project, ProjectMember, Worker, Attendance, CashFloat, CashMove, Approval, ProjectPayment, LedgerEntry, ShareLink] =
        ["User", "Project", "ProjectMember", "Worker", "Attendance", "CashFloat", "CashMove", "Approval", "ProjectPayment", "LedgerEntry", "ShareLink"].map(M);
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const as = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });
    const go = (m, u, p, b = {}) => api[m](p).set(as(u)).send(b);

    const mk = (name, phone, role) => User.create({ name, phone, pincode: "560001", role, ...(role === "builder" ? { plan: "pro", plan_expires_at: new Date(Date.now() + 30 * 864e5) } : {}) });
    const B = await mk("Builder", "9700000001", "builder"), X = await mk("Other", "9700000002", "builder");
    const O = await mk("Owner", "9700000003", "client"), O2 = await mk("Right owner", "9700000004", "client"), S = await mk("Ravi", "9700000005", "client");
    const sites = [];
    for (let i = 1; i <= 7; i++) sites.push(await Project.create({ builder_id: B._id, name: `Site ${i}`, floors: 1, status: i === 7 ? "on_hold" : [3, 4, 5].includes(i) ? "completed" : "active", budget: 1000000 }));
    const s = sites[0], P = `/api/projects/${s._id}`;
    await Project.updateOne({ _id: s._id }, { client_id: O._id, client_phone: O.phone, client_name: "Owner" });
    await ProjectMember.create({ project_id: s._id, user_id: O._id, role: "client", status: "active", can_view_finance: true, can_approve: true });
    const mem = await ProjectMember.create({ project_id: s._id, user_id: S._id, role: "field_staff", staff_type: "supervisor", can_log_progress: true, can_approve: true, status: "active", accepted_at: new Date() });

    console.log("\n── the list ──");
    const dash = async (u) => (await api.get("/api/projects/dashboard").set(as(u))).body.data;
    eq("all seven sites are on the Projects tab, not five", (await dash(B)).projects.length, 7);

    console.log("\n── archive ──");
    const h = `/api/projects/${sites[6]._id}`;
    check("another builder can't archive it", [403, 404].includes((await go("post", X, `${h}/archive`)).status));
    check("the owner can't archive it", (await go("post", O, `${P}/archive`)).status === 403);
    eq("archived", (await go("post", B, `${h}/archive`)).body.data.status, "archived");
    let d = await dash(B);
    eq("last on the list", d.projects[6].name, "Site 7");
    eq("an edit does not bring it back", (await go("patch", B, h, { name: "Site 7 old" })).body.data.status, "archived");
    eq("archiving twice keeps what it was", (await go("post", B, `${h}/archive`)).status, 200);
    eq("back to on hold, as it was", (await go("post", B, `${h}/unarchive`)).body.data.status, "on_hold");

    console.log("\n── delete and bring back ──");
    const w = await Worker.create({ builder_id: B._id, name: "Raju", trade: "mason", active: true });
    for (const [p, amt] of [[s, 90000], [sites[1], 50000]]) await Attendance.create({ builder_id: B._id, project_id: p._id, worker_id: w._id, date: new Date(Date.now() - 864e5), status: "present", trade: "mason", rate_paise: amt, amount_paise: amt, marked_by: B._id });
    const labour = require(path.join(REPO, "Controller/labour"));
    const earned = async () => (await labour.ledgerOf(B._id)).get(String(w._id))?.earned || 0;
    eq("wages on both sites", await earned(), 140000);
    const link = await ShareLink.create({ token: "tok_life_1234567890", project_id: s._id, created_by: B._id, kind: "design" });
    const inside = (await go("get", B, `${P}/contents`)).body.data;
    check("what is in it is counted", inside && inside.people === 2, JSON.stringify(inside));
    check("someone else can't delete it", [403, 404].includes((await go("delete", X, P)).status) && (await go("delete", S, P)).status === 403);
    eq("deleted", (await go("delete", B, P)).status, 200);
    eq("gone from the builder's list", (await dash(B)).projects.some((p) => p.name === "Site 1"), false);
    eq("gone from the owner's", (await dash(O)).projects.length, 0);
    check("nobody can open it", [403, 404].includes((await go("get", O, P)).status) && [403, 404].includes((await go("get", B, P)).status));
    eq("its wages leave the balance", await earned(), 50000);
    check("its shared link stops", ![200].includes((await api.get(`/d/${link.token}`)).status));
    const list = (await go("get", B, "/api/projects/deleted")).body.data;
    eq("it is in the deleted list", list.map((p) => p.name), ["Site 1"]);
    eq("not in another builder's", (await go("get", X, "/api/projects/deleted")).body.data.length, 0);
    eq("another builder can't bring it back", (await go("post", X, `${P}/restore`)).status, 404);
    const back = (await go("post", B, `${P}/restore`)).body.data;
    eq("brought back as it was", [back.status, back.archived], ["active", false]);
    eq("its wages come back", await earned(), 140000);
    eq("and the owner sees it again", (await dash(O)).projects.length, 1);
    eq("its record stays active", (await Project.findById(s._id).lean()).status, "active");

    console.log("\n── a full plan ──");
    await go("delete", B, `/api/projects/${sites[5]._id}`);
    await User.updateOne({ _id: B._id }, { plan: "trial", plan_expires_at: null, createdAt: new Date() });
    await User.collection.updateOne({ _id: B._id }, { $set: { createdAt: new Date() } });
    const full = (await go("post", B, `/api/projects/${sites[5]._id}/restore`)).body.data;
    eq("comes back archived, never refused", [full.status, full.archived], ["archived", true]);
    eq("a running place is asked for when it is reopened", (await go("post", B, `/api/projects/${sites[5]._id}/unarchive`)).status, 402);
    await User.updateOne({ _id: B._id }, { plan: "pro", plan_expires_at: new Date(Date.now() + 30 * 864e5) });
    eq("with a place, it reopens", (await go("post", B, `/api/projects/${sites[5]._id}/unarchive`)).body.data.status, "active");

    console.log("\n── a wrong owner's number ──");
    await go("patch", B, P, { client_phone: O2.phone, client_name: "Right owner" });
    eq("the wrong number stops seeing the site", (await dash(O)).projects.length, 0);
    eq("the right one sees it", (await dash(O2)).projects.length, 1);
    await go("patch", B, P, { client_name: "Right owner ji" });
    eq("changing only the name leaves them on it", (await dash(O2)).projects.length, 1);
    await go("patch", B, P, { client_phone: "" });
    eq("clearing the number takes them off", (await dash(O2)).projects.length, 0);

    console.log("\n── team ──");
    const role = (await go("patch", B, `${P}/members/${mem._id}`, { staff_type: "mason" })).body.data;
    eq("another role brings its own permissions", [role.staff_type, role.can_approve, role.can_log_progress], ["mason", false, true]);
    eq("said outright wins", (await go("patch", B, `${P}/members/${mem._id}`, { can_view_finance: true })).body.data.can_view_finance, true);
    eq("taken off", (await go("delete", B, `${P}/members/${mem._id}`)).status, 200);
    eq("they no longer see it", (await dash(S)).projects.length, 0);
    eq("only the builder brings them back", (await go("post", X, `${P}/members/${mem._id}/restore`)).status === 200, false);
    eq("Undo", (await go("post", B, `${P}/members/${mem._id}/restore`)).body.data.status, "active");
    eq("they see it again", (await dash(S)).projects.length, 1);

    console.log("\n── workers ──");
    let r = await go("delete", B, `/api/workers/${w._id}`);
    check("wages owed: asks first, with the amount", r.status === 409 && r.body.needs_confirm && r.body.message.includes("₹1,400"), JSON.stringify(r.body));
    eq("another builder can't", (await go("delete", X, `/api/workers/${w._id}`, { confirm: true })).status, 404);
    eq("then removed", (await go("delete", B, `/api/workers/${w._id}`, { confirm: true })).status, 200);
    eq("Undo", (await go("post", B, `/api/workers/${w._id}/restore`)).body.data.active, true);
    eq("an empty name is refused", (await go("patch", B, `/api/workers/${w._id}`, { name: " " })).status, 400);
    eq("a wrong rate is refused", (await go("patch", B, `/api/workers/${w._id}`, { daily_rate: "abc" })).status, 400);
    eq("name, trade and rate change", ((x) => [x.name, x.trade, x.daily_rate])((await go("patch", B, `/api/workers/${w._id}`, { name: "Raju K", trade: "carpenter", daily_rate: 950 })).body.data), ["Raju K", "carpenter", 950]);

    console.log("\n── cash holders ──");
    const f = await CashFloat.create({ builder_id: B._id, holder_name: "Ravi", created_by: B._id }), g = await CashFloat.create({ builder_id: B._id, holder_name: "Suresh", created_by: B._id });
    await CashMove.create({ builder_id: B._id, float_id: f._id, kind: "given", amount_paise: 500000, date: new Date(), created_by: B._id });
    eq("renamed", (await go("patch", B, `/api/cash/floats/${f._id}`, { holder_name: "Ravi Kumar", holder_phone: "9876543210" })).body.data.holder_name, "Ravi Kumar");
    eq("not to a name in use", (await go("patch", B, `/api/cash/floats/${f._id}`, { holder_name: "Suresh" })).status, 409);
    r = await go("delete", B, `/api/cash/floats/${f._id}`);
    check("cash still out: asks first", r.status === 409 && r.body.message.includes("₹5,000"), JSON.stringify(r.body));
    eq("nothing out: removed at once", (await go("delete", B, `/api/cash/floats/${g._id}`)).status, 200);
    eq("another builder can't", (await go("delete", X, `/api/cash/floats/${f._id}`, { confirm: true })).status, 404);
    await go("delete", B, `/api/cash/floats/${f._id}`, { confirm: true });
    eq("off the list", (await go("get", B, "/api/cash/floats")).body.data.floats.length, 0);
    await go("post", B, `/api/cash/floats/${f._id}/restore`);
    eq("Undo", (await go("get", B, "/api/cash/floats")).body.data.floats.map((x) => x.balance_paise), [500000]);

    console.log("\n── a supplier and a wage rate ──");
    const v = (await go("post", B, "/api/vendors", { name: "Sri Cements", phone: "9811111111", supplies: ["cement"] })).body.data;
    const vid = v._id || v.id;
    await go("delete", B, `/api/vendors/${vid}`);
    eq("a supplier taken off", (await go("get", B, "/api/vendors")).body.data.length, 0);
    eq("not by another builder", (await go("post", X, `/api/vendors/${vid}/restore`)).status, 404);
    await go("post", B, `/api/vendors/${vid}/restore`);
    eq("Undo", (await go("get", B, "/api/vendors")).body.data.length, 1);
    const rate = await M("WageRate").create({ builder_id: B._id, trade: "mason", daily_rate: 900 });
    await go("delete", B, `/api/wage-rates/${rate._id}`);
    eq("a wage rate back", (await go("post", B, `/api/wage-rates/${rate._id}/restore`)).body.data.is_delete, 0);

    console.log("\n── a decision by mistake ──");
    const a = await Approval.create({ project_id: s._id, title: "Extra bathroom", category: "change", raised_by: S._id, raised_by_role: "field_staff", cost_delta: 50000, bill_with: "handover", status: "pending" });
    const budget = async () => (await Project.findById(s._id).lean()).budget;
    r = await go("patch", B, `${P}/approvals/${a._id}/decide`, { decision: "approved", approve: true, status: "approved" });
    eq("approved", (await Approval.findById(a._id).lean()).status, "approved");
    eq("budget went up", await budget(), 1050000);
    eq("someone else can't take it back", (await go("post", S, `${P}/approvals/${a._id}/reopen`)).status, 403);
    eq("taken back", (await go("post", B, `${P}/approvals/${a._id}/reopen`)).body.data.status, "pending");
    eq("budget as before", await budget(), 1000000);
    eq("its payment is gone", await ProjectPayment.countDocuments({ variation_id: a._id, is_delete: 0 }), 0);
    await go("patch", B, `${P}/approvals/${a._id}/decide`, { decision: "approved", approve: true, status: "approved" });
    await ProjectPayment.updateMany({ variation_id: a._id, is_delete: 0 }, { status: "paid" });
    eq("not once it is paid for", (await go("post", B, `${P}/approvals/${a._id}/reopen`)).status, 409);
    eq("budget untouched by the refusal", await budget(), 1050000);

    console.log(`\n${"=".repeat(60)}\n${pass} passed, ${fail} failed`);
    for (const [n, x] of failures) console.log(`  FAIL  ${n} -> ${x}`);
    await mongoose.disconnect(); await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
