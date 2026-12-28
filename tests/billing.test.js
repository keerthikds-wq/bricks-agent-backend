/**
 * While nobody can pay, no builder is stopped by a plan; with BILLING=on the limits hold.
 *
 *   node tests/billing.test.js
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest"), jwt = require("jsonwebtoken"), mongoose = require("mongoose");
let pass = 0, fail = 0;
const check = (n, c, d = "") => { if (c) { pass++; console.log(`  PASS  ${n}`); } else { fail++; console.log(`  FAIL  ${n}\n          -> ${d}`); } };
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

(async () => {
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "bill_secret", SESSION_SECRET: "bill_session", NODE_ENV: "test", ALLOWED_ORIGINS: "" });
    process.env.BILLING = ""; // set, so a developer's own .env can't change what is tested
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require("../Model/User"), Project = require("../Model/Project");
    const long = new Date(Date.now() - 200 * 864e5);
    const B = await User.create({ name: "Builder", phone: "9710000001", pincode: "560001", role: "builder", plan: "trial", trial_started_at: long });
    const O = await User.create({ name: "Owner", phone: "9710000002", pincode: "560001", role: "client" });
    for (let i = 1; i <= 6; i++) await Project.create({ builder_id: B._id, name: `Site ${i}`, floors: 1, status: "active", budget: 1000000 });
    const go = (m, u, p, b = {}) => request(app)[m](p).set({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` }).send(b);
    const add = (u, n) => go("post", u, "/api/projects", { name: n, floors: 1, budget: 1000000, project_type: "residential", address: "Main road", city: "Hyderabad", client_name: "Asha", client_phone: "9710000009" });

    console.log("\n── nobody is charged yet ──");
    let r = await add(B, "Site 7");
    check("a builder whose trial ended long ago adds a seventh site", [200, 201].includes(r.status), `${r.status} ${JSON.stringify(r.body).slice(0, 200)}`);
    const s = (await go("get", B, "/api/projects/dashboard")).body.data.subscription;
    eq("the app is told so", [s.status, s.billing, s.max_projects, s.can_create_project, s.projects_used], ["active", false, null, true, 7]);
    eq("no prices are shown", (await go("get", B, "/api/builder-subscription")).body.data, { subscription: null, plans: [], billing: false });
    eq("and nobody can be charged", (await go("post", B, "/api/builder-subscription/create-order", { plan: "pro" })).status, 409);
    const one = await Project.findOne({ builder_id: B._id, name: "Site 1" });
    await go("post", B, `/api/projects/${one._id}/archive`);
    eq("an archived site reopens", (await go("post", B, `/api/projects/${one._id}/unarchive`)).body.data.status, "active");
    check("an owner still can't add a site", (await add(O, "Mine")).status === 403);
    process.env.BILLING = "yes please";
    check("a mistyped switch charges nobody", [200, 201].includes((await add(B, "Site 8")).status));

    console.log("\n── BILLING=on ──");
    process.env.BILLING = "on";
    r = await add(B, "Site 9");
    eq("an ended trial asks for a plan", [r.status, r.body.reason], [402, "expired"]);
    await User.updateOne({ _id: B._id }, { trial_started_at: new Date() });
    r = await add(B, "Site 9");
    eq("a full plan asks to upgrade", [r.status, r.body.reason], [402, "limit"]);
    check("prices are back", (await go("get", B, "/api/builder-subscription")).body.data.plans.length === 3);

    console.log(`\n  ${pass} passed, ${fail} failed`);
    await mongoose.disconnect(); await mongo.stop(); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
