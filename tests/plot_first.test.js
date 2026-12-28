/**
 * The plot comes first (Controller/project_ai plotOf, floorPlan).
 *
 *   node tests/plot_first.test.js
 *
 * What must hold: no floor plan or site plan is ever drawn on a size nobody gave; a plot
 * given with the floor plan is the plot it is drawn on, and becomes the site plan; the
 * built-up area asked for is the one drawn; a flat needs no plot.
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
    console.log("\nThe plot comes first\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "plot_secret", SESSION_SECRET: "plot_session", NODE_ENV: "test", ALLOWED_ORIGINS: "", PUBLIC_URL: "https://bricks.test" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User")), Project = require(path.join(REPO, "Model/Project")), Art = require(path.join(REPO, "Model/AiArtifact"));
    try { require(path.join(REPO, "config")).cloudinary.uploader.upload = async () => ({ secure_url: "https://img.test/p.png", public_id: "p" }); } catch (_) { /* not configured */ }
    await new Promise((r) => setTimeout(r, 1000));
    const api = request(app);
    const as = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });
    const me = await User.create({ name: "Suresh", phone: "9500000011", pincode: "560001", role: "builder" });
    const site = await Project.create({ name: "Villa 12", builder_id: me._id, area_sqft: 2400 });
    const P = `/api/projects/${site._id}`;
    const draw = (b) => api.post(`${P}/ai/floor-plan`).set(as(me)).send({ prompt: "2BHK with pooja and parking", type: "house", floors: 1, ...b });
    const sites = () => Art.find({ project_id: site._id, kind: "site_plan", is_delete: 0 }).sort({ createdAt: 1 }).lean();

    let r = await draw({});
    eq("no plot anywhere: it asks, it does not guess", r.status, 400);
    check("…and says where to give it", /plot size is needed/i.test(r.body.message), r.body.message);
    r = await api.post(`${P}/ai/site-plan`).set(as(me)).send({ facing: "East" });
    eq("a site plan without sizes asks too", [r.status, r.body.message], [400, "Enter the plot length and width in feet."]);
    eq("nothing was drawn or kept", await Art.countDocuments({ project_id: site._id }), 0);
    r = await api.get(`${P}/ai/plot`).set(as(me));
    eq("the form is told there is no plot, only the area as a hint", [r.body.data.plot, r.body.data.area_sqft], [null, 2400]);

    eq("one size is not a plot", (await draw({ plot_width: 30 })).status, 400);
    eq("a size that is no plot", (await draw({ plot_width: 3, plot_length: 5000 })).status, 400);
    r = await draw({ plot_width: 20, plot_length: 30, side_setback: 6 });
    check("open space that leaves no house is refused", r.status === 400 && /too little/.test(r.body.message), `${r.status} ${r.body.message}`);

    r = await draw({ plot_width: 33, plot_length: 52, facing: "West" });
    eq("with the plot it draws", r.status, 201);
    let fp = await Art.findOne({ project_id: site._id, kind: "floor_plan" }).sort({ createdAt: -1 }).lean();
    eq("…on that plot", [fp.result.plot, fp.input.facing], [{ width_ft: 33, depth_ft: 52 }, "West"]);
    let s = await sites();
    eq("…and it is the site plan now", [s.length, s[0].input.plot_width, s[0].input.plot_length, s[0].input.facing, /^<svg/.test(s[0].result.svg)], [1, 33, 52, "West", true]);
    eq("the form starts from it next time", (await api.get(`${P}/ai/plot`).set(as(me))).body.data.plot, { width_ft: 33, depth_ft: 52 });

    r = await draw({});
    eq("drawn again without sizes: the site plan's plot", [r.status, /site plan \(33' × 52'\)/.test(r.body.data.notes)], [201, true]);
    await draw({ plot_width: 33, plot_length: 52, facing: "West" });
    eq("the same plot again makes no second site plan", (await sites()).length, 1);

    r = await draw({ plot_width: 33, plot_length: 52, facing: "West", front_setback: 8, rear_setback: 4, side_setback: 3 });
    s = await sites();
    eq("new setbacks are kept with it", [s.length, s[1].result.setbacks_ft.front, s[1].result.setbacks_ft.rear, s[1].result.setbacks_ft.left], [2, 8, 4, 3]);
    eq("…and given back to the form", (await api.get(`${P}/ai/plot`).set(as(me))).body.data.setbacks, { front: 8, rear: 4, side: 3, left: 3, right: 3 });

    // 27 × 40 can be built: 1,080 sq ft
    r = await draw({ plot_width: 33, plot_length: 52, facing: "West", front_setback: 8, rear_setback: 4, side_setback: 3, built_up_sqft: 800 });
    fp = await Art.findOne({ project_id: site._id, kind: "floor_plan" }).sort({ createdAt: -1 }).lean();
    const got = fp.result.footprint.width_ft * fp.result.footprint.depth_ft;
    check("a smaller house is drawn when asked", r.status === 201 && got <= 830 && got >= 640, `${r.status}: ${JSON.stringify(fp.result.footprint)} = ${got}`);
    check("…and the plan says so", /800 sq ft on each floor; the plot allows 1,080/.test(r.body.data?.notes || ""), r.body.data?.notes);
    r = await draw({ built_up_sqft: 5000 });
    check("more than the plot allows is refused with the figure", r.status === 400 && /1,080 sq ft/.test(r.body.message), r.body.message);
    eq("and a cupboard", (await draw({ built_up_sqft: 90 })).status, 400);

    const flat = await Project.create({ name: "Flat 4B", builder_id: me._id });
    // a building with a different use on every floor
    r = await draw({ plot_width: 30, plot_length: 40, type: "mixed", prompt: "as per vastu", floors: 1, floor_uses: ["parking", "rooms", "home2"] });
    eq("each floor different: it draws", [r.status, r.body.data && r.body.data.type], [201, "mixed"]);
    eq("…every floor, whatever 'floors' said", r.body.data.floors.map((f) => f.label.split(" — ")[0]), ["Ground floor", "First floor", "Second floor"]);
    fp = await Art.findOne({ project_id: site._id, kind: "floor_plan" }).sort({ createdAt: -1 }).lean();
    eq("…and the uses are kept, to open it again", [fp.input.floor_uses, fp.input.floors], [["parking", "rooms", "home2"], 3]);
    check("…with the columns the cars stand between", fp.result.floors[0].geometry.rooms.some((q) => (q.columns || []).length > 3));
    const n0 = await Art.countDocuments({ project_id: site._id, kind: "floor_plan" });
    for (const [what, uses] of [["no list", undefined], ["parking upstairs", ["home1", "parking"]], ["an unknown use", ["spa"]], ["five floors", ["parking", "home1", "home1", "home1", "home1"]]]) {
        r = await draw({ plot_width: 30, plot_length: 40, type: "mixed", floor_uses: uses });
        check(`${what} is refused, in words`, r.status === 400 && /what each floor is for/.test(r.body.message), `${r.status} ${r.body.message}`);
    }
    r = await draw({ plot_width: 16, plot_length: 30, type: "mixed", floor_uses: ["parking", "home2"] });
    check("land too small for it is said plainly", r.status === 400 && /do not fit/.test(r.body.message), `${r.status} ${r.body.message}`);
    eq("…and nothing was kept", await Art.countDocuments({ project_id: site._id, kind: "floor_plan" }), n0);

    r = await api.post(`/api/projects/${flat._id}/ai/floor-plan`).set(as(me)).send({ prompt: "2bhk flat", type: "flat", area_sqft: 1100 });
    eq("a flat has no plot and needs none", r.status, 201);
    eq("…and leaves no site plan behind", await Art.countDocuments({ project_id: flat._id, kind: "site_plan" }), 0);

    const plan = (await api.post("/api/plans").set(as(me)).send({ name: "Later" })).body.data;
    eq("a plan for later asks the same", (await api.post(`/api/plans/${plan.id}/ai/floor-plan`).set(as(me)).send({ prompt: "2BHK house please" })).status, 400);
    eq("…and has the same form start", (await api.get(`/api/plans/${plan.id}/ai/plot`).set(as(me))).body.data.plot, null);
    r = await api.post(`/api/plans/${plan.id}/ai/floor-plan`).set(as(me)).send({ prompt: "2BHK house please", plot_width: 30, plot_length: 40 });
    eq("…and keeps its site plan", [r.status, await Art.countDocuments({ saved_plan_id: plan.id, kind: "site_plan" })], [201, 1]);

    console.log("=".repeat(60) + `\n  ${pass} passed, ${fail} failed`);
    await mongoose.disconnect(); await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
