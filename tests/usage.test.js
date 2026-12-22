/**
 * Usage counts (Controller/usage): counted per person per day, no content kept,
 * totals for admins only.
 *
 *   node tests/usage.test.js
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
    console.log("\nUsage tests\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "us_secret", SESSION_SECRET: "us_session", NODE_ENV: "test", ALLOWED_ORIGINS: "" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const UsageDay = require(path.join(REPO, "Model/UsageDay"));
    await new Promise((r) => setTimeout(r, 1000));
    const api = request(app);
    const B = await User.create({ name: "Builder", phone: "9760000001", pincode: "560001", role: "builder" });
    const tok = { Authorization: `Bearer ${jwt.sign({ id: String(B._id), phone: B.phone, isUser: true }, process.env.SECRET)}` };
    const admin = { Authorization: `Bearer ${jwt.sign({ id: "000000000000000000000001", isAdmin: true }, process.env.SECRET)}` };

    const r = await api.post("/api/usage/batch").set(tok).send({ version: "1.30", events: [
        { t: "open" }, { t: "screen", n: "home" }, { t: "screen", n: "home" }, { t: "screen", n: "close_day" },
        { t: "action", n: "close_day" }, { t: "close", n: "started" }, { t: "close", n: "saved", s: 48 },
        { t: "screen", n: "Rajesh Villa ₹4,20,000" }, { t: "note", n: "secret text" }, { t: "screen", n: "a.b" },
    ] });
    eq("counted", r.status, 200);
    const d = await UsageDay.findOne({ user_id: B._id }).lean();
    eq("one day", await UsageDay.countDocuments({ user_id: B._id }), 1);
    eq("opens", d.opens, 1);
    eq("screens", Object.fromEntries(Object.entries(d.screens).sort()), { close_day: 1, home: 2 });
    eq("actions", d.actions, { close_day: 1 });
    eq("the daily close", [d.close_day.started, d.close_day.saved, d.close_day.ms], [1, 1, [48]]);
    check("no free text kept", !JSON.stringify(d).includes("Rajesh") && !JSON.stringify(d).includes("secret"), JSON.stringify(d));
    await api.post("/api/usage/batch").set(tok).send({ events: [{ t: "screen", n: "home" }, { t: "close", n: "started" }, { t: "close", n: "abandoned" }] });
    eq("adds to the same day", (await UsageDay.findOne({ user_id: B._id }).lean()).screens.home, 3);
    eq("signed in only", (await api.post("/api/usage/batch").send({ events: [] })).status, 401);
    eq("summary: not for builders", (await api.get("/api/usage/summary").set(tok)).status, 403);
    const s = await api.get("/api/usage/summary").set(admin);
    eq("summary for admins", s.status, 200);
    eq("people", s.body.data.people, 1);
    check("top screen is home", s.body.data.screens[0].name === "home" && s.body.data.screens[0].n === 3, JSON.stringify(s.body.data.screens));
    eq("close-day completion", s.body.data.close_day.completion, 50);
    eq("median time", s.body.data.close_day.median_seconds, 48);

    console.log(`\n${pass} passed, ${fail} failed`);
    if (fail) for (const [n, x] of failures) console.log(`  - ${n}: ${x}`);
    await mongoose.disconnect(); await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
