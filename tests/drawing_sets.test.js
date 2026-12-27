/**
 * Working drawings on a site (Controller/drawings): made from the site's floor plan, kept as
 * revisions that never change, opened only by the right people.
 *
 *   node tests/drawing_sets.test.js
 *
 * What must hold: no other firm can reach a set by any route, with its own site's id or the
 * real one; structural sheets, quantities and the files that carry them stay closed until the
 * server's switch opens them; an old revision stays byte for byte as it was; quantities reach
 * the material list only on a clear yes and never replace anything.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
process.env.TZ = "UTC";
const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest"), jwt = require("jsonwebtoken"), mongoose = require("mongoose");
let pass = 0, fail = 0;
const check = (n, c, d = "") => { if (c) { pass++; console.log(`  PASS  ${n}`); } else { fail++; console.log(`  FAIL  ${n}\n          -> ${typeof d === "string" ? d : JSON.stringify(d)}`); } };
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

(async () => {
    console.log("\nWorking drawings\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "draw_secret", SESSION_SECRET: "draw_session", NODE_ENV: "test", ALLOWED_ORIGINS: "", PUBLIC_URL: "https://bricks.test" });
    delete process.env.DRAWINGS_STRUCTURE;
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const M = (n) => require(path.join(REPO, "Model", n));
    const User = M("User"), Project = M("Project"), Art = M("AiArtifact"), Member = M("ProjectMember"), Set_ = M("DrawingSet"), File = M("DrawingFile"), Move = M("MaterialMove");
    await new Promise((r) => setTimeout(r, 800));
    const api = request(app), as = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });
    const [me, other, owner, crew] = await Promise.all([["Suresh", "9500000001", "builder"], ["Mahesh", "9500000002", "builder"], ["Asha", "9500000003", "client"], ["Ravi", "9500000004", "field_staff"]].map(([name, phone, role]) => User.create({ name, phone, pincode: "560001", role: role === "builder" ? "builder" : undefined })));
    const site = await Project.create({ name: "Villa 12", builder_id: me._id, client_name: "Asha", address: "Plot 12, Nagole" }), theirs = await Project.create({ name: "Other site", builder_id: other._id });
    await Member.create([{ project_id: site._id, user_id: owner._id, role: "client", status: "active" }, { project_id: site._id, user_id: crew._id, role: "field_staff", status: "active" }]);
    const P = `/api/projects/${site._id}/drawings`, T = `/api/projects/${theirs._id}/drawings`;
    const house = require("../data/model_houses.json").find((h) => h.id === "m18");
    const plan = (project, geometry = house.geometry, more = {}) => Art.create({ project_id: project._id, user_id: project.builder_id, kind: "floor_plan", input: { facing: "East" }, result: { type: "duplex", type_label: "Duplex", floors: geometry, plot: { width_ft: house.plot.width, depth_ft: house.plot.depth }, setbacks_ft: house.setbacks, ...more } });
    const good = { firm: "Suresh Constructions", client: "Asha", address: "Plot 12, Nagole", facing: "East", zone: "II", soil: "assumed" };
    const until = async (id, u = me) => { for (let i = 0; i < 240; i++) { const d = (await api.get(`${P}/${id}`).set(as(u))).body.data; if (!["waiting", "running"].includes(d.status)) return d; await new Promise((r) => setTimeout(r, 250)); } return {}; };

    eq("signed out: refused", (await api.get(P)).status, 401);
    eq("a site with no floor plan is told to draw one", (await api.get(`${P}/start`).set(as(me))).status, 404);
    await plan(site); await plan(theirs);
    const start = (await api.get(`${P}/start`).set(as(me))).body.data;
    eq("the form begins with what is known", [start.form.client, start.form.address, start.form.facing, start.plan.floors.length, start.form.zone], ["Asha", "Plot 12, Nagole", "East", 2, undefined]);
    for (const [t, b] of [["no firm's name", { ...good, firm: " " }], ["no earthquake zone", { ...good, zone: "" }], ["a zone that is not one", { ...good, zone: "IX" }], ["soil not answered", { ...good, soil: undefined }], ["a soil test with no value", { ...good, soil: "tested" }], ["a soil value that can't be", { ...good, soil: "tested", sbc: 9999 }]]) eq(`${t}: refused`, (await api.post(P).set(as(me)).send(b)).status, 400);

    console.log("\nthe first set");
    const made = await api.post(P).set(as(me)).send(good);
    eq("the work starts and the answer comes at once", [made.status, made.body.data.status], [202, "waiting"]);
    eq("a second press while it runs is refused", (await api.post(P).set(as(me)).send(good)).status, 409);
    const id = made.body.data.id, d = await until(id);
    eq("it is ready, as R0", [d.status, d.rev, d.by], ["ready", "R0", "Suresh"]);
    check("structural sheets are kept back, and it says how many", d.structure === false && d.sheets.every((s) => s.kind === "arch") && d.sheets.length === 7 && d.sheets_kept === 14, [d.sheets?.length, d.sheets_kept]);
    check("…and nothing of them leaks into the answer", !d.items && !/steel|CL\d|footing/i.test(JSON.stringify({ c: d.checks, s: d.summary, i: d.items, h: d.changes })), JSON.stringify(d.checks).match(/.{30}(steel|footing).{30}/i));
    const pdf = await api.get(`${P}/${id}/file/pdf`).set(as(me)).buffer().parse((r, cb) => { const b = []; r.on("data", (x) => b.push(x)); r.on("end", () => cb(null, Buffer.concat(b))); });
    const pages = (b) => (b.toString("latin1").match(/\/Type \/Page\b/g) || []).length;
    eq("the PDF opens, with the 7 house sheets", [pdf.status, pdf.body.slice(0, 5).toString(), pages(pdf.body), pdf.headers["cache-control"]], [200, "%PDF-", 7, "private, no-store"]);
    const dxf = await api.get(`${P}/${id}/file/dxf`).set(as(me)).buffer().parse((r, cb) => { let b = ""; r.on("data", (x) => (b += x)); r.on("end", () => cb(null, b)); });
    // the section shows the outline of beams and footings; bars and structural plans are not in it
    check("the DXF has walls, and none of the steel", /\n8\nWALL/.test(dxf.body) && !/\n8\nSLAB_STEEL\n/.test(dxf.body) && !/\d-T\d\d|T\d+ @/.test(dxf.body));
    eq("quantities are closed", (await api.get(`${P}/${id}/file/csv`).set(as(me))).status, 403);
    eq("so is using them, and so is Approved", [(await api.post(`${P}/${id}/use`).set(as(me)).send({ confirm: true })).status, (await api.post(`${P}/${id}/approve`).set(as(me)).send({})).status], [403, 403]);

    console.log("\nnobody else");
    const tries = [["get", ""], ["get", "/file/pdf"], ["get", "/file/dxf"], ["get", "/file/csv"], ["post", "/approve"], ["delete", "/approve"], ["post", "/use"], ["delete", "/use"], ["delete", ""], ["post", "/restore"]];
    process.env.DRAWINGS_STRUCTURE = "on";
    for (const [m, u] of tries) eq(`another firm, ${m} ${u || "the set"}: on my site / through theirs`, [(await api[m](`${P}/${id}${u}`).set(as(other)).send({ confirm: true })).status, (await api[m](`${T}/${id}${u}`).set(as(other)).send({ confirm: true })).status], [403, 404]);
    eq("another firm can't list, begin or make", [(await api.get(P).set(as(other))).status, (await api.get(`${P}/start`).set(as(other))).status, (await api.post(P).set(as(other)).send(good)).status], [403, 403, 403]);
    { const p2 = await Art.findOne({ project_id: theirs._id }); eq("another firm's floor plan can't be drawn on my site", (await api.post(P).set(as(me)).send({ ...good, plan_id: String(p2._id) })).status, 404); }
    eq("site staff and the owner can't make, approve, use or delete", (await Promise.all([crew, owner].flatMap((u) => [api.post(P).set(as(u)).send(good), api.post(`${P}/${id}/approve`).set(as(u)).send({}), api.post(`${P}/${id}/use`).set(as(u)).send({ confirm: true }), api.delete(`${P}/${id}`).set(as(u))]))).map((r) => r.status), Array(8).fill(403));
    eq("a made-up id or file is refused", [(await api.get(`${P}/123`).set(as(me))).status, (await api.get(`${P}/${id}/file/constructor`).set(as(me))).status, (await api.get(`${P}/${id}/file/house.pdf`).set(as(me))).status], [404, 400, 400]);
    { const o = (await api.get(`${P}/${id}`).set(as(owner))).body.data; check("with the switch on, the owner still sees house sheets only", o.sheets.length === 7 && !o.items && o.structure === false, o); eq("…and gets no quantities", (await api.get(`${P}/${id}/file/csv`).set(as(owner))).status, 403); }

    console.log("\nthe structural sheets, switched on");
    process.env.DRAWINGS_STRUCTURE = "9599999999, +91 95000 00001";
    const full = (await api.get(`${P}/${id}`).set(as(me))).body.data;
    eq("on for one phone number: this builder has all 21", [full.structure, full.sheets.length, full.sheets_kept], [true, 21, 0]);
    const fpdf = await api.get(`${P}/${id}/file/pdf`).set(as(me)).buffer().parse((r, cb) => { const b = []; r.on("data", (x) => b.push(x)); r.on("end", () => cb(null, Buffer.concat(b))); });
    eq("…and the PDF has 21 pages", pages(fpdf.body), 21);
    const csv = await api.get(`${P}/${id}/file/csv`).set(as(me)); check("the spreadsheet lists every bar", csv.status === 200 && /Bar list/.test(csv.text) && csv.text.split("\n").length > 60);
    process.env.DRAWINGS_STRUCTURE = "9599999999"; eq("a list without this phone: closed", (await api.get(`${P}/${id}`).set(as(me))).body.data.structure, false);
    process.env.DRAWINGS_STRUCTURE = "on";

    console.log("\napproved, and used on the site");
    const ap = (await api.post(`${P}/${id}/approve`).set(as(me)).send({ engineer: "K. Rao\u202E" })).body.data;
    eq("Approved keeps who pressed it, the engineer and the time", [ap.approved.by, ap.approved.engineer, !!ap.approved.at], ["Suresh", "K. Rao", true]);
    const again = await api.get(`${P}/${id}/file/pdf`).set(as(me)).buffer().parse((r, cb) => { const b = []; r.on("data", (x) => b.push(x)); r.on("end", () => cb(null, Buffer.concat(b))); });
    check("the drawings themselves stay as they were: only a signature on paper changes them", again.body.equals(fpdf.body));
    eq("a wrong press can be taken back", (await api.delete(`${P}/${id}/approve`).set(as(me))).body.data.approved, null);
    await Move.create({ project_id: site._id, builder_id: me._id, material: "cement", label: "Cement", unit: "bag", qty: 40, kind: "received", date: new Date() });
    const look = await api.post(`${P}/${id}/use`).set(as(me)).send({});
    const mats = async () => (await api.get(`/api/projects/${site._id}/materials`).set(as(me))).body.data;
    eq("looking first changes nothing", [look.status, look.body.data.items.length > 4, (await mats()).needed], [200, true, null]);
    eq("a clear yes adds the list", (await api.post(`${P}/${id}/use`).set(as(me)).send({ confirm: true })).status, 201);
    const m1 = await mats(), cement = m1.needed.items.find((i) => i.material === "cement");
    eq("the material page shows needed beside what came", [m1.needed.rev, cement.came, cement.qty > 100, m1.needed.items.find((i) => i.material === "steel").unit], ["0", 40, true, "kg"].map((v, i) => (i ? v : 0)));
    eq("stock is not touched", m1.stock.find((s) => s.material === "cement").in_stock, 40);

    console.log("\na second set");
    const bigger = JSON.parse(JSON.stringify(house.geometry)); await plan(site, bigger);
    const two = await until((await api.post(P).set(as(me)).send({ ...good, soil: "tested", sbc: 200 })).body.data.id);
    eq("it is R1", [two.status, two.rev], ["ready", "R1"]);
    check("it says what changed", two.changes.some((c) => /^Soil: 150 kN\/m², assumed → 200 kN\/m², tested/.test(c)), two.changes);
    const old = await api.get(`${P}/${id}/file/pdf`).set(as(me)).buffer().parse((r, cb) => { const b = []; r.on("data", (x) => b.push(x)); r.on("end", () => cb(null, Buffer.concat(b))); });
    check("R0 is still there, the same to the last byte", old.body.equals(fpdf.body));
    { const row = await Set_.findById(id).lean(); check("R0 keeps its model and the engine's version", row.engine && row.building.schema === 1 && row.building.basis.soil === "assumed"); }
    await api.post(`${P}/${two.id}/use`).set(as(me)).send({ confirm: true }); eq("using R1 puts its list first", (await mats()).needed.rev, 1);
    await api.delete(`${P}/${two.id}/use`).set(as(me)); eq("taking it back brings R0's list back", (await mats()).needed.rev, 0);
    eq("deleted, gone from the list, and Undo", [(await api.delete(`${P}/${two.id}`).set(as(me))).status, (await api.get(P).set(as(me))).body.data.sets.length, (await api.get(`${P}/${two.id}`).set(as(me))).status, (await api.post(`${P}/${two.id}/restore`).set(as(me))).status, (await api.get(P).set(as(me))).body.data.sets.length], [200, 1, 404, 200, 2]);

    console.log("\nwhen it can't be drawn");
    const count = await File.countDocuments();
    await plan(site, [0, 1, 2, 3, 4].map((i) => ({ ...house.geometry[1], label: `Floor ${i}` })));
    const no = await until((await api.post(P).set(as(me)).send(good)).body.data.id);
    check("five floors: a plain reason, no number, no files", no.status === "refused" && /ground \+ 3/.test(no.message) && no.rev === null && (await File.countDocuments()) === count, no);
    eq("the owner and staff don't see the failed try", [(await api.get(P).set(as(owner))).body.data.sets.length, (await api.get(P).set(as(crew))).body.data.sets.length, (await api.get(`${P}/${no.id}`).set(as(owner))).status], [2, 2, 404]);
    await plan(site, house.geometry, { type: "flat" }); eq("a single flat is refused before anything starts", (await api.post(P).set(as(me)).send(good)).status, 422);
    await Set_.collection.insertOne({ project_id: site._id, builder_id: me._id, status: "running", step: "draw", is_delete: 0, createdAt: new Date(), updatedAt: new Date(Date.now() - 3600e3) });
    eq("a job lost in a restart says so and does not block the next", (await api.get(P).set(as(me))).body.data.sets[0].status, "failed");

    console.log(`\n${"=".repeat(60)}\n${pass} passed, ${fail} failed`);
    await mongoose.disconnect(); await mongo.stop(); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
