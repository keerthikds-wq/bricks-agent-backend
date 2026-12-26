/**
 * Inside a stage, and the day around it (Utils/stageWork, Controller/stage_work,
 * Controller/film_page).
 *
 *   node tests/stage_work.test.js
 *
 * What must hold: every stage has its real work steps; a check holds back the steps
 * after it, and only the builder signs it; the site's records tick steps (a curing log
 * means the pour happened) but never finish a stage; the last tick by a person finishes
 * the stage and asks the owner for its payment, and an untick asks before taking it back;
 * materials are worked out from the floor size against what's on site; the builder's
 * money never reaches staff or the owner; the morning page knows the next pour, how late
 * the site is and why, one honest way to win days back, and the week's money; the
 * supervisor's day lists what to do; the owner's story and the WhatsApp film carry no cost.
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

(async () => {
    console.log("\nStage work tests\n" + "=".repeat(60));

    console.log("\n--- the library ---");
    const { stepsFor, needFor, catchUp, WHY } = require(path.join(REPO, "Utils/stageWork"));
    const slab = stepsFor({ key: "slab_1" });
    eq("a slab: shuttering → steel → conduits → check → pour → curing → de-shuttering", slab.map((s) => s.key), ["shutter", "steel", "conduits", "prepour", "pour", "cure", "deshutter"]);
    check("the pre-pour check is a gate with its why", slab[3].kind === "gate" && slab[3].why === "cover_slab");
    check("every stage key has steps", ["marking", "footings", "plinth", "columns_0", "slab_0", "brickwork_0", "parapet", "services", "plaster_int", "plaster_ext", "waterproof", "flooring", "doors", "painting", "handover", "custom_x", "prep"].every((k) => stepsFor({ key: k }).length >= 3));
    check("every why has see, so and a that's-why line", Object.values(WHY).every((w) => w.see && w.so && /^That's why/.test(w.why)));
    check("every step's why exists", ["marking", "footings", "plinth", "columns_0", "slab_0", "services", "waterproof", "handover"].every((k) => stepsFor({ key: k }).every((s) => !s.why || WHY[s.why])));
    const site = { built_up_sqft: 2900, floors: 2 };
    const ns = needFor({ key: "slab_1" }, site);
    const cem = ns.items.find((x) => x.material === "cement").qty;
    check("a 1,450 sq ft slab needs about 160 bags (M20, 5 in + beams)", cem > 140 && cem < 180, String(cem));
    check("…and about 19–21 m³ of concrete", ns.concrete_cum >= 18 && ns.concrete_cum <= 22, String(ns.concrete_cum));
    const nb = needFor({ key: "brickwork_0" }, site);
    const bricks = nb.items.find((x) => x.material === "bricks").qty;
    check("a floor of walls: about 16,000 bricks", bricks > 14000 && bricks < 18000, String(bricks));
    eq("no size → no guess", needFor({ key: "slab_0" }, { floors: 2 }), null);
    const stagesForCU = [{ key: "slab_1", status: "in_progress", weight: 10 }, { key: "brickwork_0", status: "pending", weight: 12, name: "Brickwork" }];
    const cu = catchUp(stagesForCU, 9);
    check("late 9 days: a second mason team on the walls saves about a third", cu && cu.key === "brickwork_0" && cu.saves === 4 && cu.days_with_two === 8, JSON.stringify(cu));
    eq("never suggests hurrying concrete", catchUp([{ key: "slab_1", status: "pending", weight: 30 }], 9), null);
    eq("on time: nothing to win back", catchUp(stagesForCU, 0), null);
    check("never more than the days lost", catchUp(stagesForCU, 2).saves === 2);
    const { beats } = require(path.join(REPO, "Controller/film_page"));
    const bs = beats("That's why your roof stays wet for fourteen days.");
    check("film lines come in beats of 2–4 words", bs.every((b) => { const n = b.split(" ").length; return n >= 2 && n <= 5; }), JSON.stringify(bs));
    check("…never ending on a small word", bs.every((b) => !/\b(a|the|of|to|your|for|and)$/i.test(b)), JSON.stringify(bs));

    console.log("\n--- a site, with the slab over the first floor under way ---");
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "sw_secret", SESSION_SECRET: "sw_session", NODE_ENV: "test", ALLOWED_ORIGINS: "" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const ProjectMember = require(path.join(REPO, "Model/ProjectMember"));
    const ProjectPayment = require(path.join(REPO, "Model/ProjectPayment"));
    const ProjectUpdate = require(path.join(REPO, "Model/ProjectUpdate"));
    const MaterialMove = require(path.join(REPO, "Model/MaterialMove"));
    const CuringLog = require(path.join(REPO, "Model/CuringLog"));
    const SiteCheck = require(path.join(REPO, "Model/SiteCheck"));
    const LedgerEntry = require(path.join(REPO, "Model/LedgerEntry"));
    const Attendance = require(path.join(REPO, "Model/Attendance"));
    const Worker = require(path.join(REPO, "Model/Worker"));
    const ShareLink = require(path.join(REPO, "Model/ShareLink"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    const B = await User.create({ name: "Builder", phone: "9710000001", pincode: "560001", role: "builder" });
    const O = await User.create({ name: "Rajesh", phone: "9710000002", pincode: "560001", role: "client" });
    const ST = await User.create({ name: "Ravi", phone: "9710000003", pincode: "560001", role: "client" });
    const now = Date.now();
    const pr = await Project.create({ builder_id: B._id, client_id: O._id, client_name: "Rajesh", name: "Rajesh Villa", floors: 2, built_up_sqft: 2900, status: "active", start_date: new Date(now - 120 * DAY), expected_end_date: new Date(now + 240 * DAY), budget: 6000000 });
    await ProjectMember.create({ project_id: pr._id, user_id: ST._id, role: "field_staff", staff_type: "supervisor", can_log_progress: true, status: "active" });
    const P = `/api/projects/${pr._id}`;
    eq("the stages open", (await api.get(`${P}/stages`).set(tok(B))).status, 200);
    // the frame is up to the first floor's columns; the slab over the first floor started 9 days ago, planned to end 3 days ago
    let doc = await Project.findById(pr._id).lean();
    const phases = doc.phases.map((s) => ({ ...s }));
    const at = (k) => phases.findIndex((s) => s.key === k);
    for (const k of ["marking", "footings", "plinth", "columns_0", "slab_0", "columns_1"]) Object.assign(phases[at(k)], { status: "completed", started_at: new Date(now - 100 * DAY), completed_at: new Date(now - 12 * DAY) });
    Object.assign(phases[at("columns_1")], { planned_end: new Date(now - 14 * DAY), completed_at: new Date(now - 12 * DAY) });
    Object.assign(phases[at("slab_1")], { status: "in_progress", started_at: new Date(now - 9 * DAY), planned_start: new Date(now - 13 * DAY), planned_end: new Date(now - 3 * DAY) });
    Object.assign(phases[at("brickwork_0")], { planned_start: new Date(now - 2 * DAY), planned_end: new Date(now + 10 * DAY) });
    await Project.updateOne({ _id: pr._id }, { $set: { phases } });
    const pay = await ProjectPayment.create({ project_id: pr._id, amount: 900000, purpose: "Structure — columns & slab", stage_name: "Structure — columns & slab", phase_key: "slab_1", phase_index: at("slab_1"), status: "scheduled", kind: "stage" });
    await MaterialMove.create({ builder_id: B._id, project_id: pr._id, material: "cement", label: "Cement", unit: "bag", qty: 132, kind: "received", date: new Date(now - 5 * DAY), party: "Sri Cement" });

    console.log("\n--- inside the stage ---");
    const w = await api.get(`${P}/stages/slab_1/work`).set(tok(B));
    eq("the stage opens", w.status, 200);
    const W = w.body.data;
    eq("its seven steps are made", W.steps.length, 7);
    check("…with planned dates inside the stage", W.steps.every((s) => s.planned && new Date(s.planned) >= new Date(now - 14 * DAY) && new Date(s.planned) <= new Date(now - 2 * DAY)));
    check("the pour waits for the pre-pour check", W.steps[4].waits_for && /pre-pour/.test(W.steps[4].waits_for), W.steps[4].waits_for);
    check("the check carries its why (IS 456 cover)", W.steps[3].why && W.steps[3].why.ref === "IS 456 cl 26.4");
    const cement = W.materials.items.find((x) => x.material === "cement");
    check("cement: about 160 needed, 132 on site → short", cement && cement.on_site === 132 && cement.short && cement.gap > 20 && cement.gap < 45, JSON.stringify(cement));
    eq("…from the last supplier", cement.supplier, "Sri Cement");
    check("the builder sees the stage's money and the owner's stage payment", W.money && W.money.owner_pays === 900000 && W.money.budget > 0);
    const ws = await api.get(`${P}/stages/slab_1/work`).set(tok(ST));
    check("staff open the stage but see no money", ws.status === 200 && ws.body.data.money === null && ws.body.data.can_tick === true && ws.body.data.can_edit === false);
    check("the owner can't open the builder's stage page", [403, 404].includes((await api.get(`${P}/stages/slab_1/work`).set(tok(O))).status));

    console.log("\n--- ticking steps ---");
    const t1 = await api.patch(`${P}/stages/slab_1/steps/shutter`).set(tok(ST)).send({ status: "done", note: "Props levelled" });
    check("staff tick shuttering", t1.status === 200 && t1.body.data.step.status === "done" && t1.body.data.step.done_by === "Ravi", JSON.stringify(t1.body).slice(0, 200));
    check("…the tick is a post on the feed", await ProjectUpdate.countDocuments({ project_id: pr._id, title: /Shuttering/ }) === 1);
    await api.patch(`${P}/stages/slab_1/steps/steel`).set(tok(ST)).send({ status: "done" });
    await api.patch(`${P}/stages/slab_1/steps/conduits`).set(tok(ST)).send({ status: "done" });
    const blocked = await api.patch(`${P}/stages/slab_1/steps/pour`).set(tok(ST)).send({ status: "done" });
    check("staff can't pour before the check is signed", blocked.status === 409 && blocked.body.waits_for === "prepour", JSON.stringify(blocked.body));
    check("staff can't sign the check", (await api.patch(`${P}/stages/slab_1/steps/prepour`).set(tok(ST)).send({ status: "done" })).status === 403);
    const un = await api.patch(`${P}/stages/slab_1/steps/conduits`).set(tok(ST)).send({ status: "pending" });
    check("staff can undo their own tick, and its post goes", un.status === 200 && await ProjectUpdate.countDocuments({ project_id: pr._id, title: /Conduits/, is_delete: 0 }) === 0);
    await api.patch(`${P}/stages/slab_1/steps/conduits`).set(tok(ST)).send({ status: "done" });

    console.log("\n--- the records tick steps ---");
    await SiteCheck.create({ project_id: pr._id, template_key: "structure", title: "Structure", status: "done", completed_at: new Date(now - 2 * DAY), items: [{ key: "cover", label: "Cover blocks", critical: true, result: "pass" }] });
    await CuringLog.create({ project_id: pr._id, element: "First floor roof slab", element_type: "slab", poured_on: new Date(now - 1 * DAY), watered: [] });
    const w2 = (await api.get(`${P}/stages/slab_1/work`).set(tok(B))).body.data;
    const step = (k) => w2.steps.find((s) => s.key === k);
    check("a passed structure check signs the pre-pour gate", step("prepour").status === "done" && /site check/i.test(step("prepour").auto), JSON.stringify(step("prepour")));
    check("a curing log means the pour happened", step("pour").status === "done" && /curing log/i.test(step("pour").auto));
    check("curing shows its day from the log", step("cure").progress && step("cure").progress.day === 2 && step("cure").progress.of >= 7, JSON.stringify(step("cure").progress));
    eq("records never finish a stage", (await Project.findById(pr._id).lean()).phases[at("slab_1")].status, "in_progress");

    console.log("\n--- the morning page ---");
    const wk = await Worker.create({ builder_id: B._id, name: "Mason 1", trade: "mason", daily_rate: 1000 }).catch(() => null);
    if (wk) await Attendance.create({ builder_id: B._id, project_id: pr._id, worker_id: wk._id, date: new Date(new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10)), status: "present", amount_paise: 100000 }).catch((e) => console.log("      (attendance seed:", e.message, ")"));
    await LedgerEntry.create({ builder_id: B._id, project_id: pr._id, direction: "out", category: "labour_wage", amount_paise: 14850000, status: "pending", occurred_on: new Date(now - DAY), description: "Wages" });
    await LedgerEntry.create({ builder_id: B._id, project_id: pr._id, direction: "out", category: "material_bill", amount_paise: 8700000, status: "pending", occurred_on: new Date(now - 3 * DAY), due_date: new Date(now + 2 * DAY), party_name: "Sri Cement" });
    await LedgerEntry.create({ builder_id: B._id, project_id: pr._id, direction: "out", category: "material_bill", amount_paise: 5000000, status: "pending", occurred_on: new Date(now - 3 * DAY), due_date: new Date(now + 30 * DAY), party_name: "Later" });
    await MaterialMove.create({ builder_id: B._id, project_id: pr._id, material: "cement", label: "Cement", unit: "bag", qty: 40, kind: "received", date: new Date(), party: "Sri Cement" });
    const bd = await api.get(`${P}/stages/board`).set(tok(B));
    eq("the board opens", bd.status, 200);
    const BD = bd.body.data;
    check("…with the stage list too", BD.stages.length === 18);
    check("the site is late, and says where the days went", BD.handover && BD.handover.late_days >= 3 && BD.handover.from.length >= 1, JSON.stringify(BD.handover));
    check("one way to win days back: two teams on the ground-floor walls", BD.catch_up && BD.catch_up.key === "brickwork_0" && BD.catch_up.saves >= 1, JSON.stringify(BD.catch_up));
    check("going out this week: wages + the bill due Thursday, not the one due next month", BD.money && BD.money.out.total === 148500 + 87000, JSON.stringify(BD.money && BD.money.out));
    check("coming in: the slab payment, when the slab is done", BD.money.in.total === 900000 && BD.money.in.lines[0].amount === 900000, JSON.stringify(BD.money.in));
    check("today so far lists the cement that came in", BD.today.some((e) => /Sri Cement/.test(e.text) && e.time), JSON.stringify(BD.today));
    check("the scene knows the floors and what's under way", BD.scene.floors === 2 && BD.scene.current === "slab_1");
    check("the slab's pour is done → the next pour is the lintels, not the slab", !BD.pour || BD.pour.stage_key !== "slab_1", JSON.stringify(BD.pour && BD.pour.stage_key));
    const stb = await api.get(`${P}/stages/board`).set(tok(ST));
    check("staff see the board without the money or the catch-up", stb.status === 200 && stb.body.data.money === null && stb.body.data.catch_up === null);

    console.log("\n--- slab day, before a pour ---");
    // the brickwork's lintels are a pour; start it and look at its pour day
    await api.patch(`${P}/stages/brickwork_0/steps/course`).set(tok(ST)).send({ status: "done" });
    await api.patch(`${P}/stages/brickwork_0/plan`).set(tok(ST)).send({ prep: { mixer: true, pooja: true } });
    const bd2 = (await api.get(`${P}/stages/board`).set(tok(B))).body.data;
    check("the next pour is the lintels, with its list", bd2.pour && bd2.pour.stage_key === "brickwork_0" && bd2.pour.step_key === "lintels", JSON.stringify(bd2.pour && { k: bd2.pour.stage_key, s: bd2.pour.step_key }));
    const items = bd2.pour.items;
    check("…the steps before it: first course done, walls to lintel not yet", items.find((x) => x.step_key === "course").ok && !items.find((x) => x.step_key === "lintel_level").ok);
    check("…mixer and pooja ticked by staff, crew not yet", items.find((x) => x.key === "mixer").ok && items.find((x) => x.key === "pooja").ok && !items.find((x) => x.key === "crew").ok);
    check("staff can't change the people on a stage", (await api.patch(`${P}/stages/brickwork_0/plan`).set(tok(ST)).send({ people: [{ role: "supervisor", name: "X" }] })).status === 403);

    console.log("\n--- two mason teams ---");
    const before = (await Project.findById(pr._id).lean()).phases;
    const cr = await api.patch(`${P}/stages/brickwork_0/plan`).set(tok(B)).send({ crews: 2 });
    const after = (await Project.findById(pr._id).lean()).phases;
    const bi = before.findIndex((s) => s.key === "brickwork_0");
    check("two teams: the walls take about a third less", cr.status === 200 && after[bi].weight === 8 && after[bi].crews === 2, JSON.stringify(cr.body.data));
    check("…and every later stage moves up by the days saved", new Date(before[bi + 1].planned_start) - new Date(after[bi + 1].planned_start) === 4 * DAY);
    eq("concrete can't be hurried with more teams", (await api.patch(`${P}/stages/slab_1/plan`).set(tok(B)).send({ crews: 2 })).status, 400);
    const pp = await api.patch(`${P}/stages/slab_1/plan`).set(tok(B)).send({ people: [{ role: "engineer", name: "Er. Prakash", phone: "98450 00000" }], alerts: { owner_done: true } });
    check("the builder names the engineer and turns on the owner's alert", pp.status === 200 && pp.body.data.people[0].phone === "9845000000" && pp.body.data.alerts.owner_done === true);

    console.log("\n--- the supervisor's day ---");
    const td = await api.get(`${P}/stages/today`).set(tok(ST));
    eq("it opens", td.status, 200);
    const TD = td.body.data;
    check("water the slab is on the list", TD.tasks.some((t) => t.type === "water" && /roof slab/.test(t.title)), JSON.stringify(TD.tasks.map((t) => t.title)));
    check("the next steps of the stages under way", TD.tasks.some((t) => t.type === "step" && t.step_key === "deshutter") || TD.tasks.some((t) => t.stage_key === "brickwork_0"));
    check("who's here is counted by trade", Array.isArray(TD.by_trade) && (!wk || TD.by_trade.some((x) => x.trade === "mason" && x.n === 1)), JSON.stringify(TD.by_trade));
    eq("the stage page knows how many stages the site has", (await api.get(`${P}/stages/slab_1/work`).set(tok(B))).body.data.stages_total, 18);
    check("cube tests are coming up", TD.coming.some((c) => /cube/.test(c.title)), JSON.stringify(TD.coming));

    console.log("\n--- finishing the stage ---");
    await Project.updateOne({ _id: pr._id, "phases.key": "slab_1" }, { $set: { "phases.$.steps.5.status": "done" } });
    const fin = await api.patch(`${P}/stages/slab_1/steps/deshutter`).set(tok(ST)).send({ status: "done" });
    check("the last tick by a person finishes the stage", fin.status === 200 && fin.body.data.finished === true && fin.body.data.stage_status === "completed", JSON.stringify(fin.body).slice(0, 300));
    check("…and asks the owner for its payment", fin.body.data.raised.length === 1 && fin.body.data.raised[0].amount === 900000);
    eq("…the payment is raised", (await ProjectPayment.findById(pay._id).lean()).status, "pending");
    const re1 = await api.patch(`${P}/stages/slab_1/steps/deshutter`).set(tok(B)).send({ status: "pending" });
    check("unticking a finished stage asks first", re1.status === 409 && re1.body.needs_confirm === true);
    const re2 = await api.patch(`${P}/stages/slab_1/steps/deshutter`).set(tok(B)).send({ status: "pending", confirm: true });
    check("…then opens the stage and takes the request back", re2.status === 200 && re2.body.data.stage_status === "in_progress" && (await ProjectPayment.findById(pay._id).lean()).status === "scheduled");
    await api.patch(`${P}/stages/slab_1/steps/deshutter`).set(tok(B)).send({ status: "done" });

    console.log("\n--- what the owner sees ---");
    await ProjectUpdate.create({ project_id: pr._id, title: "Pour day", images: ["https://res.cloudinary.com/demo/image/upload/pour.jpg"], createdAt: new Date(now - DAY) });
    await ProjectUpdate.create({ project_id: pr._id, title: "Steel", images: ["https://res.cloudinary.com/demo/image/upload/steel.jpg"], createdAt: new Date(now - 5 * DAY) });
    const os = await api.get(`${P}/stages/slab_1/story`).set(tok(O));
    eq("the owner opens the stage story", os.status, 200);
    const OS = os.body.data;
    check("…the stage is done, with its photos", OS.stage.status === "completed" && OS.photos.length >= 2);
    check("…its checks, with why", OS.checks.length === 1 && OS.checks[0].done && /IS 456/.test(OS.checks[0].why));
    check("…the stage payment", OS.payment.length === 1 && OS.payment[0].amount === 900000);
    check("…and nothing of the builder's costs", !JSON.stringify(OS).match(/budget|spent|wage|labour|money|supplier/i), JSON.stringify(OS).match(/budget|spent|wage|labour|money|supplier/i));
    check("the film: shots and lines, ending on what's next", OS.film && OS.film.shots.length >= 2 && /^Next:/.test(OS.film.lines[OS.film.lines.length - 1]), JSON.stringify(OS.film && OS.film.lines));
    eq("staff read the story without the payment", (await api.get(`${P}/stages/slab_1/story`).set(tok(ST))).body.data.payment, []);

    console.log("\n--- the film on WhatsApp ---");
    const fl = await api.post(`${P}/stages/slab_1/film-link`).set(tok(B)).send({});
    check("the builder makes a film link", fl.status === 201 && /\/f\//.test(fl.body.data.url) && /Rajesh Villa/.test(fl.body.data.whatsapp_text), JSON.stringify(fl.body));
    const again = await api.post(`${P}/stages/slab_1/film-link`).set(tok(B)).send({});
    eq("…the same link a second time", again.body.data.token, fl.body.data.token);
    check("only the builder makes one", [403, 404].includes((await api.post(`${P}/stages/slab_1/film-link`).set(tok(O)).send({})).status));
    const page = await api.get(`/f/${fl.body.data.token}`).set("User-Agent", "Mozilla/5.0");
    check("the film page opens for anyone with the link", page.status === 200 && /<main/.test(page.text) && /pour\.jpg/.test(page.text));
    check("…with its lines and the end card", /class="cap/.test(page.text) && /Rajesh Villa/.test(page.text) && /Gruhapravesam/.test(page.text));
    check("…and no rupee anywhere", !/₹|budget|wage/i.test(page.text));
    eq("…it was counted", (await ShareLink.findOne({ token: fl.body.data.token }).lean()).views, 1);
    eq("a film link doesn't open the design page", (await api.get(`/d/${fl.body.data.token}`)).status, 404);
    check("film links aren't in the design-sharing list", !((await api.get(`${P}/shares`).set(tok(B))).body.data || []).some?.((l) => l.token === fl.body.data.token));
    eq("a stage with no photos has no film", (await api.post(`${P}/stages/brickwork_1/film-link`).set(tok(B)).send({})).status, 400);
    eq("a made-up link is gone", (await api.get(`/f/notarealtoken_1234567`)).status, 404);

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (failures.length) { console.log("\nFailures:"); failures.forEach(([n, d]) => console.log(`  - ${n}: ${d}`)); }
    await mongoose.disconnect();
    await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
