/**
 * The house made your own: paint, floors and furniture (Utils/decor), the front's parts
 * (Utils/elevation overrides), and the model houses (Utils/modelHouses, Controller/models).
 *
 *   node tests/decor.test.js
 *
 * What must hold: nothing outside the lists can get into the scene; a room keeps its paint and
 * its moved furniture; a customer's link shows the same rooms; every model house passes the
 * building rules, has the rooms its name promises, and becomes a site's or a saved plan's own
 * drawing with the same layout, or is planned again on the builder's own plot.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
process.env.TZ = "UTC";
const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const D = require("../Utils/decor"), E = require("../Utils/elevation"), M = require("../Utils/modelHouses");

let pass = 0, fail = 0;
const check = (n, c, d = "") => { if (c) { pass++; console.log(`  PASS  ${n}`); } else { fail++; console.log(`  FAIL  ${n}\n          -> ${d}`); } };
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e).slice(0, 120)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

(async () => {
    console.log("\nThe house made your own\n" + "=".repeat(60));

    // ── what may be saved ──
    eq("nothing, or junk, is nothing", [D.clean(null), D.clean("x"), D.clean({}), D.clean({ all: { wall: "red" }, rooms: { bad: {} } })], [undefined, undefined, undefined, undefined]);
    let c = D.clean({ theme: "sage", evil: 1, all: { wall: "#EFF1E8", floor: "lava", script: "<b>", side: 9 }, rooms: { "0|Living": { floor: "kota", feature: "#2F6468", side: 1 }, "0|a.b": { wall: "#ffffff" }, "0|$x": { wall: "#ffffff" }, "9999|z": { wall: "#ffffff" } } });
    eq("only known things are kept", c, { all: { wall: "#EFF1E8" }, rooms: { "0|Living": { feature: "#2F6468", floor: "kota", side: 1 } }, theme: "sage" });
    c = D.clean({ rooms: { "0|Living": { size: [14, 10], items: [{ k: "sofa", x: 99, z: -4, w: 6, d: 3, h: 2.7, r: 90 }, { k: "bomb", x: 1, z: 1, w: 1, d: 1, h: 1 }, { k: "rug", x: "a", z: 1, w: 5, d: 5, h: 0.05 }, { k: "chair", x: 5, z: 5, w: 1.5, d: 1.5, h: 3, r: 45 }] } } });
    eq("furniture stays inside its room, and only furniture", c.rooms["0|Living"].items, [{ k: "sofa", w: 6, d: 3, h: 2.7, r: 90, x: 12.5, z: 3 }, { k: "chair", w: 1.5, d: 1.5, h: 3, r: 0, x: 5, z: 5 }]);
    check("every theme is made of real floors and colours", D.THEMES.every((t) => JSON.stringify(D.clean({ all: t.look }).all) === JSON.stringify(Object.fromEntries(["wall", "feature", "curtain", "sofa", "bed", "wood", "kitchen", "rug", "floor"].map((k) => [k, t.look[k]])))), "a theme loses something");

    // ── the model houses ──
    const all = M.all();
    eq("every model house on the list was planned", all.map((m) => m.id), M.defs().map((m) => m.id));
    const bad = all.filter((m) => m.planned.check.findings.some((f) => f.severity === "error"));
    eq("…and breaks no building rule", bad.map((m) => m.id), []);
    const few = all.filter((m) => m.facts.beds < (parseInt((m.brief.match(/(\d)BHK/) || [])[1], 10) || 0) * (m.type === "rental" ? m.floors : 1) || (/parking/.test(m.brief) && !m.facts.parking) || (/pooja/.test(m.brief) && !m.facts.pooja));
    eq("…and has the bedrooms, parking and pooja it promises", few.map((m) => `${m.id} ${m.brief} ${JSON.stringify(m.facts)}`), []);
    eq("each has a style and a theme we have", all.filter((m) => !E.STYLES.some((s) => s.id === m.style) || !M.decorOf(m)).map((m) => m.id), []);
    check("they differ: many styles, all themes, plots from small to large", new Set(all.map((m) => m.style)).size >= 12 && new Set(all.map((m) => m.theme)).size === D.THEMES.length && new Set(all.map((m) => `${m.plot.width}x${m.plot.depth}`)).size >= 10, "too alike");

    // ── in the scene ──
    const m = M.get("m12"), opts = { name: m.name, kind: m.planned.type, plot: m.plot, setbacks: m.setbacks };
    let s = E.sceneFor(m.geometry, opts, { style: m.style });
    const live = s.floors[0].rooms.findIndex((r) => r.type === "living"), R = s.floors[0].rooms[live], planned = s.floors[0].items.filter((p) => p.room === live);
    check("the pickers' choices come with the house", s.diy.themes.length === 8 && s.diy.pieces.length > 15 && s.elevation.now.rail && !s.decor, "");
    const key = `0|${R.name}`, mine = [{ k: "sofa", x: 7, z: 5, w: 6, d: 3, h: 2.7, r: 0 }];
    s = E.sceneFor(m.geometry, opts, { style: m.style, decor: { rooms: { [key]: { size: [R.w, R.d], items: mine } } } });
    const now = s.floors[0].items.filter((p) => p.room === live);
    eq("moved furniture stands where it was put", now.map((p) => [p.k, +(p.x - R.x).toFixed(2), +(p.z - R.z).toFixed(2)]), [["sofa", 7, 5]]);
    eq("…and the planner's is there to go back to", s.floors[0].asPlanned[live].map((p) => p.k), planned.map((p) => p.k));
    s = E.sceneFor(m.geometry, opts, { style: m.style, decor: { rooms: { [key]: { size: [R.w + 2, R.d], items: mine } } } });
    eq("a room redrawn to another size gets the planner's furniture", s.floors[0].items.filter((p) => p.room === live).length, planned.length);
    for (const [part, v] of [["rail", "ms"], ["frontWall", "brick"], ["screen", "jaali"], ["windows", "chajja"], ["roof", "hip"]]) { s = E.sceneFor(m.geometry, opts, { style: "contemporary", overrides: { [part]: v } }); eq(`the front's ${part} can be changed`, s.elevation.now[part], v); }
    s = E.sceneFor(m.geometry, opts, { style: "contemporary", overrides: { rail: "gold", frontWall: "cheese", palette: { wall: "url(x)" } } });
    const plain = E.sceneFor(m.geometry, opts, { style: "contemporary" });
    eq("…only to what is on the list", [s.elevation.now, s.elevation.palette], [plain.elevation.now, plain.elevation.palette]);

    // ── kept, shared and used ──
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "decor_secret", SESSION_SECRET: "decor_session", NODE_ENV: "test", ALLOWED_ORIGINS: "", PUBLIC_URL: "https://bricks.test" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User")), Project = require(path.join(REPO, "Model/Project")), Saved = require(path.join(REPO, "Model/SavedPlan"));
    try { require(path.join(REPO, "config")).cloudinary.uploader.upload = async () => ({ secure_url: "https://img.test/p.png", public_id: "p" }); } catch (_) { /* not configured */ }
    await new Promise((r) => setTimeout(r, 1000));
    const api = request(app), as = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });
    const me = await User.create({ name: "Suresh", phone: "9500000021", pincode: "560001", role: "builder" }), other = await User.create({ name: "Ravi", phone: "9500000022", pincode: "560001", role: "builder" });
    const site = await Project.create({ name: "Villa 14", builder_id: me._id }), theirs = await Project.create({ name: "Not mine", builder_id: other._id });

    let r = await api.get("/api/models").set(as(me));
    eq("the gallery lists them all, in brief", [r.status, r.body.data.length, r.body.data.some((x) => x.planned || x.geometry)], [200, all.length, false]);
    eq("it is for people signed in", [(await api.get("/api/models")).status >= 401, (await api.get("/api/models/zz/ai/plan-dollhouse").set(as(me))).status], [true, 404]);
    r = await api.get("/api/models/m25/ai/plan-dollhouse").set(as(me));
    eq("a model opens in its own front and theme", [r.status, r.body.data.scene.elevation.id, r.body.data.scene.decor.theme], [200, "kerala", "kerala"]);
    r = await api.get("/api/models/m25/ai/plan-sheet?floor=1").set(as(me));
    eq("…and as a drawing", [r.status, /^<svg/.test(r.body.data.svg), r.body.data.floors.length], [200, true, 2]);

    r = await api.post("/api/models/m12/use").set(as(me)).send({ project_id: String(theirs._id) });
    eq("not onto someone else's site", r.status, 404);
    r = await api.post("/api/models/m12/use").set(as(me)).send({ project_id: String(site._id) });
    eq("onto my site", [r.status, r.body.data && r.body.data.home, r.body.data && r.body.data.fitted], [201, String(site._id), false]);
    const P = `/api/projects/${site._id}`;
    r = await api.get(`${P}/ai/plan-dollhouse`).set(as(me));
    const rooms = (sc) => sc.floors.map((f) => f.rooms.map((q) => `${q.name}@${q.x},${q.z}:${q.w}x${q.d}`).join("|"));
    eq("…the very same house", [rooms(r.body.data.scene), r.body.data.scene.elevation.id, r.body.data.scene.decor.theme], [rooms(E.sceneFor(m.geometry, opts, { style: m.style })), m.style, m.theme]);

    r = await api.post("/api/models/m12/use").set(as(me)).send({ name: "For Rao" });
    eq("or kept as a plan for later", [r.status, /^plan:/.test(r.body.data.home), r.body.data.name], [201, true, "For Rao"]);
    r = await api.post("/api/models/m12/use").set(as(me)).send({ name: "My plot", plot_width: 33, plot_length: 52, facing: "North" });
    eq("on my own plot it is planned again to fit", [r.status, r.body.data && r.body.data.fitted], [201, true]);
    const later = r.body.data.home.slice(5), L = `/api/plans/${later}`;
    r = await api.get(`${L}/ai/plan-dollhouse`).set(as(me));
    eq("…with the same front and theme", [r.status, r.body.data.scene.elevation.id, r.body.data.scene.decor.theme], [200, m.style, m.theme]);
    r = await api.post("/api/models/m34/use").set(as(me)).send({ name: "Same", plot_width: 50, plot_length: 80, facing: M.get("m34").facing, front_setback: 15, side_setback: 6, rear_setback: 8 });
    eq("its own plot and open space sent back: the design as shown", [r.status, r.body.data.fitted], [201, false]);
    r = await api.post("/api/models/m34/use").set(as(me)).send({ name: "Deeper garden", plot_width: 50, plot_length: 80, facing: M.get("m34").facing, front_setback: 20, side_setback: 6, rear_setback: 8 });
    const deep = await require(path.join(REPO, "Model/AiArtifact")).findById(r.body.data.plan_id).lean();
    eq("the same plot with more garden is planned again to keep it", [r.status, r.body.data.fitted, deep.result.setbacks_ft && deep.result.setbacks_ft.front], [201, true, 20]);
    const count = await Saved.countDocuments({ builder_id: me._id });
    r = await api.post("/api/models/m12/use").set(as(me)).send({ name: "Too small", plot_width: 11, plot_length: 14 });
    eq("a plot too small says so, and leaves nothing behind", [r.status, r.body.message.length > 10, await Saved.countDocuments({ builder_id: me._id }) - count], [400, true, 0]);

    for (const [what, at] of [["a site", P], ["a saved plan", L]]) {
        r = await api.put(`${at}/decor`).set(as(me)).send({ decor: { all: { wall: "#F7F4EC", floor: "oak" }, rooms: { [key]: { feature: "#2F6468" } }, junk: 1 } });
        eq(`${what} keeps what was chosen`, [r.status, r.body.data.decor], [200, { all: { wall: "#F7F4EC", floor: "oak" }, rooms: { [key]: { feature: "#2F6468" } } }]);
        r = await api.get(`${at}/ai/plan-dollhouse`).set(as(me));
        eq("…and opens with it", r.body.data.scene.decor.all, { wall: "#F7F4EC", floor: "oak" });
        eq("…nobody else can change it", [(await api.put(`${at}/decor`).set(as(other)).send({ decor: null })).status, (await api.put(`${at}/decor`).send({ decor: null })).status >= 401], [what === "a site" ? 403 : 404, true]);
    }
    r = await api.post(`${P}/shares`).set(as(me)).send({ to_name: "Rao" });
    const token = r.body.data.url.split("/d/")[1];
    r = await api.get(`/d/${token}/scene.json`);
    eq("a customer's link shows the same rooms", [r.status, r.body.decor && r.body.decor.all.floor], [200, "oak"]);
    r = await api.put(`${P}/elevation`).set(as(me)).send({ style: "contemporary", overrides: { rail: "ms", palette: { wall: "#C98A66" } } });
    r = await api.get(`${P}/ai/plan-dollhouse`).set(as(me));
    eq("a front changed part by part is kept", [r.body.data.scene.elevation.now.rail, r.body.data.scene.elevation.palette.wall], ["ms", "#C98A66"]);
    r = await api.put(`${P}/decor`).set(as(me)).send({ decor: null });
    r = await api.get(`${P}/ai/plan-dollhouse`).set(as(me));
    eq("and all of the inside can go back to as it was designed", r.body.data.scene.decor === undefined, true);

    console.log("=".repeat(60) + `\n${pass} passed, ${fail} failed\n`);
    await mongoose.disconnect(); await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
