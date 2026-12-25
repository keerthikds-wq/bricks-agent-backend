/**
 * Plans for later (Controller/saved_plans): designs that belong to the builder and no site.
 *
 *   node tests/saved_plans.test.js
 *
 * What must hold: the drawing tools work on a saved plan exactly as on a site; nothing of it
 * ever shows on a site until it is used there; nobody else can open it; using it copies the
 * drawings and leaves the saved plan as it was; removing and Undo; a shared link works and
 * dies with the plan.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
process.env.TZ = "UTC";
const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

let pass = 0, fail = 0;
const check = (n, c, d = "") => { if (c) { pass++; console.log(`  PASS  ${n}`); } else { fail++; console.log(`  FAIL  ${n}\n          -> ${d}`); } };
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

(async () => {
    console.log("\nSaved plans\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "plans_secret", SESSION_SECRET: "plans_session", NODE_ENV: "test", ALLOWED_ORIGINS: "", PUBLIC_URL: "https://bricks.test" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User")), Project = require(path.join(REPO, "Model/Project")), Art = require(path.join(REPO, "Model/AiArtifact"));
    // no pictures leave the machine in a test
    try { require(path.join(REPO, "config")).cloudinary.uploader.upload = async () => ({ secure_url: "https://img.test/p.png", public_id: "p" }); } catch (_) { /* not configured */ }
    await new Promise((r) => setTimeout(r, 1000));
    const api = request(app);
    const as = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });
    const me = await User.create({ name: "Suresh", phone: "9500000001", pincode: "560001", role: "builder" });
    const other = await User.create({ name: "Mahesh", phone: "9500000002", pincode: "560001", role: "builder" });
    const site = await Project.create({ name: "Villa 12", builder_id: me._id });
    const theirs = await Project.create({ name: "Not mine", builder_id: other._id });

    eq("no saved plans at first", (await api.get("/api/plans").set(as(me))).body.data, []);
    eq("a plan needs a name", (await api.post("/api/plans").set(as(me)).send({ name: "  " })).status, 400);
    eq("signed out: refused", (await api.get("/api/plans")).status, 401);
    const made = await api.post("/api/plans").set(as(me)).send({ name: "Rao's corner plot", client_name: "Rao", floors: 2 });
    eq("a plan is saved", [made.status, made.body.data.name, made.body.data.has], [201, "Rao's corner plot", { floor_plan: false, site_plan: false }]);
    const P = `/api/plans/${made.body.data.id}`;

    eq("the 3D house asks for a floor plan first", (await api.get(`${P}/ai/plan-dollhouse`).set(as(me))).status, 404);
    const sp = await api.post(`${P}/ai/site-plan`).set(as(me)).send({ plot_width: 30, plot_length: 50, facing: "East" });
    eq("a site plan is drawn in it", sp.status, 201);
    const fp = await api.post(`${P}/ai/floor-plan`).set(as(me)).send({ prompt: "3BHK with pooja room and parking", type: "duplex", floors: 2 });
    eq("a floor plan is drawn in it", fp.status, 201);
    check("…on the plot of its own site plan", /30' × 50'/.test(fp.body.data?.notes || ""), fp.body.data?.notes);
    const got = await Promise.all(["ai/plan-dollhouse", "ai/plan-sheet", "ai/plan-quantities", "ai/plan-wadi", "ai/artifacts?kind=floor_plan&limit=1"].map((u) => api.get(`${P}/${u}`).set(as(me))));
    eq("3D house, sheet, quantities, drawings and the saved copy all open", got.map((r) => r.status), [200, 200, 200, 200, 200]);
    eq("…the 3D house has both floors", got[0].body.data.scene.floors.length, 2);

    const list = (await api.get("/api/plans").set(as(me))).body.data;
    eq("the list says what is in it", [list.length, list[0].has, list[0].plot, list[0].facing, list[0].floors], [1, { floor_plan: true, site_plan: true }, { width_ft: 30, depth_ft: 50 }, "East", 2]);
    check("…without the drawings themselves", JSON.stringify(list).length < 1500 && !JSON.stringify(list).includes("<svg"), `${JSON.stringify(list).length} bytes`);

    eq("nothing of it shows on a site", (await api.get(`/api/projects/${site._id}/ai/artifacts`).set(as(me))).body.data, []);
    eq("nor among the sites", (await Project.countDocuments({ builder_id: me._id })), 1);
    const strangers = await Promise.all([api.get(`${P}/ai/plan-sheet`), api.post(`${P}/ai/site-plan`).send({}), api.patch(P).send({ name: "x" }), api.delete(P), api.post(`${P}/use`).send({ project_id: String(theirs._id) }), api.post(`${P}/shares`).send({})].map((r) => r.set(as(other))));
    eq("another builder can't see, draw in, rename, remove, use or share it", strangers.map((r) => r.status), [404, 404, 404, 404, 404, 404]);
    eq("a plan that never was", (await api.get("/api/plans/nonsense/ai/plan-sheet").set(as(me))).status, 404);

    const front = await api.put(`${P}/elevation`).set(as(me)).send({ style: "kerala" });
    eq("the front can be chosen", [front.status, front.body.data.style], [200, "kerala"]);

    eq("it can't be put on someone else's site", (await api.post(`${P}/use`).set(as(me)).send({ project_id: String(theirs._id) })).status, 404);
    const used = await api.post(`${P}/use`).set(as(me)).send({ project_id: String(site._id) });
    eq("used on my site: both drawings copied", [used.status, used.body.data.copied.sort()], [201, ["floor_plan", "site_plan"]]);
    const scene = await api.get(`/api/projects/${site._id}/ai/plan-dollhouse`).set(as(me));
    eq("…the site's 3D house stands, with the same front", [scene.status, scene.body.data.elevation.style], [200, "kerala"]);
    const after = (await api.get("/api/plans").set(as(me))).body.data[0];
    eq("…and the saved plan stays, remembering where it went", [after.has.floor_plan, after.used.map((u) => u.name)], [true, ["Villa 12"]]);
    eq("…its own drawings untouched", await Art.countDocuments({ saved_plan_id: after.id }), 2);

    const share = await api.post(`${P}/shares`).set(as(me)).send({ to_name: "Rao" });
    eq("a customer can be sent it", share.status, 201);
    const page = `/d/${share.body.data.url.split("/d/")[1]}`;
    const opened = await api.get(page);
    check("…the page opens with its name", opened.status === 200 && opened.text.includes("Rao&#39;s corner plot"), opened.status);
    eq("…and its 3D house", (await api.get(`${page}/scene.json`)).status, 200);
    eq("my own browser link", (await api.post(`${P}/view3d-link`).set(as(me)).send({})).status, 200);

    const art = (await api.get(`${P}/ai/artifacts?kind=site_plan`).set(as(me))).body.data[0];
    eq("a drawing can be removed and brought back", [(await api.delete(`${P}/ai/artifacts/${art._id}`).set(as(me))).status, (await api.post(`${P}/ai/artifacts/${art._id}/restore`).set(as(me))).status], [200, 200]);
    eq("renamed", (await api.patch(P).set(as(me)).send({ name: "Rao — option 2" })).body.data.name, "Rao — option 2");
    eq("removed", [(await api.delete(P).set(as(me))).status, (await api.get("/api/plans").set(as(me))).body.data.length], [200, 0]);
    eq("…and its shared page with it", (await api.get(page)).status, 404);
    eq("only I can undo that", (await api.post(`${P}/restore`).set(as(other))).status, 404);
    eq("…and I can", [(await api.post(`${P}/restore`).set(as(me))).status, (await api.get("/api/plans").set(as(me))).body.data.length], [200, 1]);

    console.log("=".repeat(60) + `\n  ${pass} passed, ${fail} failed`);
    await mongoose.disconnect(); await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
