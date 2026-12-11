/**
 * The Builder Book and the estimate built on it — checked against hand sums.
 *
 *   node tests/builder_book.test.js
 *
 * Three sites with known bills, wages, stock and stage dates. Every figure the
 * book reports is worked out by hand in the comments; every figure must say
 * where it came from; the builder's own number is never confused with the
 * market's; and the estimate is priced from the book, measured from the floor
 * plan when there is one, and never asks a model for a number.
 */
const path = require("path");
const http = require("http");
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

let modelCalls = 0;
let reply = "{}";
let lastPrompt = "";   // what the app last sent the model   // what the fake model says next
const fake = () => new Promise((resolve) => {
    const srv = http.createServer((req, res) => { modelCalls++; let body = ""; req.on("data", (c) => { body += c; }); req.on("end", () => { lastPrompt = body; res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify({ choices: [{ message: { content: reply }, finish_reason: "stop" }] })); }); });
    srv.listen(0, "127.0.0.1", () => resolve({ srv, url: `http://127.0.0.1:${srv.address().port}` }));
});

(async () => {
    const f = await fake();
    for (const k of ["GROQ_API_KEY", "AI_PROVIDER"]) delete process.env[k];
    process.env.RAPIDROUTER_API_KEY = "rr-test";
    process.env.RAPIDROUTER_URL = `${f.url}/v1/chat/completions`;
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = "bb_secret";
    process.env.SESSION_SECRET = "bb_session";
    process.env.NODE_ENV = "test";
    process.env.ALLOWED_ORIGINS = "";
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const LedgerEntry = require(path.join(REPO, "Model/LedgerEntry"));
    const WageRate = require(path.join(REPO, "Model/WageRate"));
    const MaterialMove = require(path.join(REPO, "Model/MaterialMove"));
    const AiArtifact = require(path.join(REPO, "Model/AiArtifact"));
    const BOQ = require(path.join(REPO, "Model/BOQ"));
    const building = require(path.join(REPO, "Utils/planBuilding"));
    const { bookFor } = require(path.join(REPO, "Utils/builderBook"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log("\nBuilder Book tests\n" + "=".repeat(60));
    const DAY = 864e5, now = Date.now(), ago = (d) => new Date(now - d * DAY);
    const B = await User.create({ name: "B", phone: "9810000001", pincode: "560001", role: "builder" });
    const other = await User.create({ name: "X", phone: "9810000002", pincode: "560001", role: "builder" });

    const phase = (name, doneDaysAgo) => ({ name, status: doneDaysAgo == null ? "pending" : "completed", completed_at: doneDaysAgo == null ? undefined : ago(doneDaysAgo) });
    // A: finished, 1000 sq ft × 2 floors = 2000 built-up. Foundation 30 d, Structure 60 d, Brickwork 30 d.
    const A = await Project.create({ builder_id: B._id, name: "Villa A", status: "completed", progress: 100, area_sqft: 1000, floors: 2, start_date: ago(200),
        phases: [phase("Foundation", 170), phase("Structure", 110), phase("Brickwork & Walls", 80)] });
    // B: half built, 1000 sq ft × 1. Foundation 24 d, Structure 50 d.
    const Bs = await Project.create({ builder_id: B._id, name: "Villa B", status: "active", progress: 50, area_sqft: 1000, floors: 1, start_date: ago(100),
        phases: [phase("Foundation", 76), phase("Structure", 26), phase("Brickwork & Walls", null)] });
    // C: 10% — too early to say what it will cost; listed, never averaged.
    const C = await Project.create({ builder_id: B._id, name: "Villa C", status: "active", progress: 10, area_sqft: 1500, floors: 1, start_date: ago(20) });

    const line = (name, qty, unit, ratePaise) => ({ name, qty, unit, rate_paise: ratePaise, amount_paise: qty * ratePaise, rate: ratePaise / 100, amount: (qty * ratePaise) / 100 });
    const bill = (p, party, daysAgo, items) => {
        const paise = items.reduce((a, l) => a + l.amount_paise, 0);
        return LedgerEntry.create({ project_id: p._id, builder_id: B._id, direction: "out", category: "material_bill", status: "settled", amount_paise: paise, amount: paise / 100, occurred_on: ago(daysAgo), party_name: party, line_items: items });
    };
    await bill(A, "Sri Cement", 150, [line("OPC 53 grade cement", 100, "bag", 38000), line("TMT 12mm", 1000, "kg", 6600)]);           // 1,04,000
    await bill(A, "Ganesh Traders", 120, [line("OPC cement", 100, "bags", 39000), line("Red bricks", 10, "1000 nos", 900000)]);       // 1,29,000 — bricks priced per 1000
    await bill(Bs, "Sri Cement", 40, [line("Cement OPC 53", 50, "bag", 40000), line("TMT bars 10mm", 500, "kg", 7000)]);              //   55,000
    await bill(Bs, "Ganesh Traders", 10, [line("cement", 50, "bag", 41000)]);                                                        //   20,500
    const wage = (p, rupees) => LedgerEntry.create({ project_id: p._id, builder_id: B._id, direction: "out", category: "labour_wage", status: "settled", amount_paise: rupees * 100, amount: rupees, occurred_on: ago(30) });
    await wage(A, 400000);   // 400000 / 2000 = ₹200/sq ft, final
    await wage(Bs, 100000);  // 100000 at 50% → 200000 / 1000 = ₹200/sq ft, projected
    await wage(C, 50000);    // 10% done — not counted
    await WageRate.create({ builder_id: B._id, trade: "mason", daily_rate: 850, effective_from: ago(200) });
    await WageRate.create({ builder_id: B._id, trade: "mason", daily_rate: 900, effective_from: ago(30) });
    await MaterialMove.create({ builder_id: B._id, project_id: A._id, material: "cement", unit: "bag", qty: 800, kind: "used", date: ago(100) });   // 800 / 2000 = 0.4
    await MaterialMove.create({ builder_id: B._id, project_id: Bs._id, material: "cement", unit: "bag", qty: 150, kind: "used", date: ago(20) });  // 150 at 50% → 300 / 1000 = 0.3
    // the market: three other builders' real bills (no generated samples any more) —
    // cement ₹420/bag and tiles ₹55/sq ft each, pooled across India (no PIN codes)
    for (let i = 1; i <= 3; i++) {
        const T = await User.create({ name: `T${i}`, phone: `981000010${i}`, pincode: "560001", role: "builder" });
        const TP = await Project.create({ builder_id: T._id, name: `T site ${i}`, status: "planning" });
        const tl = [line("cement", 10, "bag", 42000), line("Vitrified tiles", 100, "sqft", 5500)];
        await LedgerEntry.create({ project_id: TP._id, builder_id: T._id, direction: "out", category: "material_bill", status: "settled", amount_paise: tl.reduce((a, l) => a + l.amount_paise, 0), amount: tl.reduce((a, l) => a + l.amount, 0), occurred_on: ago(10), party_name: "Supplier", line_items: tl });
    }

    const book = await bookFor(B._id);
    console.log("\n--- materials: what this builder pays ---");
    const cem = book.materials.cement;
    eq("cement: the median of the 4 bill lines (380, 390, 400, 410)", [cem.rate.value, cem.rate.n, cem.unit], [395, 4, "bag"]);
    eq("…from the builder's own bills, medium confidence", [cem.rate.source, cem.rate.confidence], ["your bills", "medium"]);
    eq("…the last bill: ₹410 from Ganesh Traders", [cem.last.rate, cem.last.supplier], [410, "Ganesh Traders"]);
    eq("…cheapest supplier first: Sri Cement at its median 390", cem.suppliers.map((s) => [s.name, s.rate]), [["Sri Cement", 390], ["Ganesh Traders", 400]]);
    eq("…and what builders pay beside it (pooled, 4 builders: 395, 420, 420, 420), not mixed in", [cem.market.value, cem.market.source], [420, "builders across India"]);
    eq("steel: TMT lines count as steel, median of 66 and 70", [book.materials.steel.rate.value, book.materials.steel.rate.source], [68, "your bills"]);
    eq("tiles: never bought → what 3 other builders pay, labelled as theirs", [book.materials.tiles.rate.value, book.materials.tiles.rate.source, book.materials.tiles.rate.n], [55, "builders across India", 3]);
    check("steel bought by this builder alone has no market figure — one builder's price is never pooled", !book.materials.steel.market);

    console.log("\n--- labour, cost per sq ft, consumption, stages ---");
    eq("wage rate in force for masons: the newest, 900", book.labour.trades.map((t) => [t.trade, t.day_rate.value]), [["mason", 900]]);
    eq("labour per sq ft: A 200 (final), B 200 (projected) → 200 from 2 sites", [book.cost_per_sqft.labour.value, book.cost_per_sqft.labour.n], [200, 2]);
    // A: (104000 + 129000 + 400000) / 2000 = 316.5;  B: (55000 + 20500 + 100000) × 2 / 1000 = 351 → median 333.75
    eq("all-in per sq ft: median of 316.5 and 351", book.cost_per_sqft.all_in.value, 333.75);
    const siteC = book.cost_per_sqft.sites.find((s) => s.name === "Villa C");
    eq("the 10% site is listed but not averaged", [siteC.counts, siteC.per_sqft], [false, null]);
    eq("cement used: A 0.4, B 0.3 bag/sq ft → 0.35", [book.consumption.cement.per_sqft.value, book.consumption.cement.per_sqft.unit], [0.35, "bag/sq ft"]);
    const st = Object.fromEntries(book.stages.map((s) => [s.phase, s.days.value]));
    eq("stage days: Foundation (30, 24) → 27, Structure (60, 50) → 55, Brickwork 30", [st.Foundation, st.Structure, st["Brickwork & Walls"]], [27, 55, 30]);

    console.log("\n--- every number says where it came from ---");
    const figures = [];
    (function walk(o) { if (o && typeof o === "object") { if ("value" in o && "confidence" in o) figures.push(o); for (const v of Object.values(o)) walk(v); } })(book);
    check(`all ${figures.length} figures carry a source`, figures.length > 10 && figures.every((x) => ["your bills", "your wage rates", "your sites", "builders near you", "builders across India", "typical"].includes(x.source)), JSON.stringify(figures.filter((x) => !x.source)));
    check("typical figures never claim confidence", figures.filter((x) => /typical/.test(x.source)).every((x) => x.confidence === "none"));
    check("no figure anywhere comes from a generated sample", !JSON.stringify(book).includes("sample"));

    console.log("\n--- the estimate, priced from the book ---");
    modelCalls = 0;
    const r = await api.post(`/api/projects/${Bs._id}/estimate`).set(tok(B)).send({});
    eq("estimate for Villa B", r.status, 200);
    const E = r.body.data.estimate, S = E.tiers.standard;
    const L = (n) => S.lines.find((l) => l.material === n);
    eq("cement priced at the builder's 395 (standard spec)", [L("OPC Cement 53 Grade").rate, L("OPC Cement 53 Grade").source, L("OPC Cement 53 Grade").n], [395, "your bills", 4]);
    eq("…440 bags for 1000 sq ft (0.44/sq ft)", [L("OPC Cement 53 Grade").qty, L("OPC Cement 53 Grade").amount], [440, 173800]);
    eq("steel at the builder's 68", [L("TMT Steel Bars Fe-500D").rate, L("TMT Steel Bars Fe-500D").source], [68, "your bills"]);
    eq("tiles at what other builders pay, labelled", [L("Ceramic Floor Tiles").rate, L("Ceramic Floor Tiles").source], [55, "builders across India"]);
    const br = L("Red Clay Bricks (Modular)");
    eq("bricks billed ₹9,000 per 1000 are read as ₹9 a brick — the builder's own", [br.rate, br.source, br.n], [9, "your bills", 1]);
    const { plausible } = require(path.join(REPO, "Utils/estimate"));
    check("a rate in the wrong unit (₹9,000 'a brick') is refused, not priced", !plausible(9000, 11) && plausible(9, 11));
    eq("labour from the builder's sites: ₹200/sq ft", [S.labour.per_sqft, S.labour.source, S.labour.amount], [200, "your sites", 200000]);
    const eco = E.tiers.economy.lines.find((l) => l.material === "OPC Cement 53 Grade");
    eq("economy spec scales the builder's rate (395 × 390/410)", [eco.rate, eco.note], [375.73, "economy spec"]);
    check("economy < standard < premium", E.tiers.economy.total_cost_inr < S.total_cost_inr && S.total_cost_inr < E.tiers.premium.total_cost_inr);
    const sum = S.material_cost_inr + S.finishing_cost_inr + S.labour_cost_inr + S.equipment_cost_inr + S.contingency_inr + S.builder_margin_inr;
    eq("the total is the sum of its parts", sum, S.total_cost_inr);
    check("the notes say how much is the builder's own", /are from your own bills/.test(E.notes.join(" ")), E.notes.join(" | "));
    const again = await api.post(`/api/projects/${Bs._id}/estimate`).set(tok(B)).send({});
    eq("deterministic: the same data, the same total", again.body.data.estimate.tiers.standard.total_cost_inr, S.total_cost_inr);
    eq("no model was asked for any of it", modelCalls, 0);

    console.log("\n--- the old model-made cost estimate is retired ---");
    const old = await api.post(`/api/projects/${Bs._id}/ai/cost-estimate`).set(tok(B)).send({ area_sqft: 1000, floors: 1 });
    eq("old /ai/cost-estimate is gone (one Estimate)", old.status, 404);

    console.log("\n--- measured from the floor plan when there is one ---");
    const planned = building.planBuilding({ brief: "4BHK duplex", type: "duplex", floors: 2, facing: "East", fpWidth: 24, fpDepth: 30 });
    const drawn = building.drawBuilding(planned, { fpWidth: 24, fpDepth: 30, plotWidth: 30, plotDepth: 40, facing: "East" });
    await AiArtifact.create({ project_id: Bs._id, user_id: B._id, kind: "floor_plan", result: {
        type: planned.type, floors: drawn.map((d) => ({ label: d.label, geometry: d.geometry })),
        footprint: { width_ft: planned.footprint.width, depth_ft: planned.footprint.depth }, plot: { width_ft: 30, depth_ft: 40 }, setbacks_ft: { front: 5, rear: 5, side: 3 } } });
    const rp = await api.post(`/api/projects/${Bs._id}/estimate`).set(tok(B)).send({});
    const EP = rp.body.data.estimate;
    // the site's declared size wins: a plan that draws a different house never changes it
    const planSqft = planned.footprint.width * planned.footprint.depth * 2;
    eq("the declared size wins over a plan of a different size", [EP.basis.from, EP.basis.built_up_sqft, EP.basis.plan_sqft, EP.basis.plan_matches], ["site details", 1000, planSqft, false]);
    const pbx = EP.tiers.standard.lines.find((l) => l.material === "Red Clay Bricks (Modular)");
    check("…and its walls aren't used for a house it doesn't draw", pbx.qty_source !== "your floor plan", JSON.stringify(pbx));
    // when the plan draws this house, its measured walls are used
    await Project.updateOne({ _id: Bs._id }, { $set: { built_up_sqft: planSqft, floors: 2 } });
    const rp2 = await api.post(`/api/projects/${Bs._id}/estimate`).set(tok(B)).send({});
    const EP2 = rp2.body.data.estimate;
    eq("a plan that matches the declared size", [EP2.basis.built_up_sqft, EP2.basis.floors, EP2.basis.plan_matches], [planSqft, 2, true]);
    const pb = EP2.tiers.standard.lines.find((l) => l.material === "Red Clay Bricks (Modular)");
    check("bricks are measured from the plan's walls", pb.qty_source === "your floor plan" && pb.qty > 1000, JSON.stringify(pb));
    check("every level comes with what it means: materials and brands for each part", EP2.specs.rows.length >= 10 && EP2.specs.rows.every((r) => r.economy && r.standard && r.premium) && /UltraTech/.test(JSON.stringify(EP2.specs)));
    check("…and where its money goes, by part, from its own lines", ["economy", "standard", "premium"].every((t) => EP2.by_category[t].Structural > 0 && EP2.by_category[t].Labour > 0) && EP2.by_category.premium["Finishing & Flooring"] > EP2.by_category.economy["Finishing & Flooring"]);
    await Project.updateOne({ _id: Bs._id }, { $set: { built_up_sqft: 0, floors: 1 } });

    console.log("\n--- making it the budget ---");
    const ad = await api.post(`/api/projects/${Bs._id}/estimate/adopt`).set(tok(B)).send({ tier: "standard", id: rp.body.data.id });
    eq("adopt the standard tier", ad.status, 200);
    const fresh = await Project.findById(Bs._id).lean();
    eq("the site's budget is that tier's total", fresh.budget, EP.tiers.standard.total_cost_inr);
    eq("…locked, against that estimate", [fresh.budget_locked, fresh.budget_basis.tier, fresh.budget_basis.estimate_total], [true, "standard", EP.tiers.standard.total_cost_inr]);
    // the approved figure is the builder's: a little under the estimate is allowed, and measured
    const lower = Math.round(EP.tiers.standard.total_cost_inr * 0.9);
    const ad2 = await api.post(`/api/projects/${Bs._id}/estimate/adopt`).set(tok(B)).send({ tier: "standard", id: rp.body.data.id, budget: lower });
    eq("an approved budget 10% under the estimate is kept, and says how far under", [ad2.body.data.budget, ad2.body.data.below_pct], [lower, 10]);
    eq("…the site works to it", (await Project.findById(Bs._id).lean()).budget, lower);
    eq("an approved budget of nothing is refused", (await api.post(`/api/projects/${Bs._id}/estimate/adopt`).set(tok(B)).send({ tier: "standard", id: rp.body.data.id, budget: 0 })).status, 400);
    eq("unlock to re-estimate", (await api.post(`/api/projects/${Bs._id}/estimate/unlock`).set(tok(B)).send({})).status, 200);
    eq("…the budget stays until a new one is locked", [(await Project.findById(Bs._id).lean()).budget_locked, (await Project.findById(Bs._id).lean()).budget], [false, lower]);
    await api.post(`/api/projects/${Bs._id}/estimate/adopt`).set(tok(B)).send({ tier: "standard", id: rp.body.data.id });
    const boq = await BOQ.findOne({ project_id: Bs._id }).lean();
    check("a BOQ is saved on the site, with labour and each line's source", boq && boq.items.some((i) => i.material === "Labour") && boq.items.some((i) => /your bills/.test(i.note || "")), JSON.stringify(boq && boq.items.slice(0, 3)));
    const base = await AiArtifact.findById(rp.body.data.id).lean();
    eq("the estimate is marked as the baseline", [base.input.baseline, base.input.baseline_tier], [true, "standard"]);

    console.log("\n--- the quotation is laid out from the estimate, and accepting it sets up the money ---");
    modelCalls = 0;
    const qt = await api.post(`/api/projects/${Bs._id}/ai/quotation`).set(tok(B)).send({ scope: "G+1 with a terrace" });
    eq("quotation from the adopted estimate", qt.status, 200);
    const Q = qt.body.data.quotation;
    eq("…its subtotal is the adopted tier's total, GST 18% on top", [Q.subtotal_inr, Q.tax_inr, Q.total_inr, Q.tier],
        [EP.tiers.standard.total_cost_inr, Math.round(EP.tiers.standard.total_cost_inr * 0.18), EP.tiers.standard.total_cost_inr + Math.round(EP.tiers.standard.total_cost_inr * 0.18), "standard"]);
    eq("…the lines add up to the subtotal exactly", Q.line_items.reduce((a, l) => a + l.amount_inr, 0), Q.subtotal_inr);
    check("…the margin is spread across the lines, not shown as its own line", !Q.line_items.some((l) => /margin|contingency/i.test(l.description)));
    eq("…paid in the payment plan's stages (100%)", Q.payment_schedule.reduce((a, s) => a + s.percent, 0), 100);
    check("…the scope is in the summary", /G\+1 with a terrace/.test(Q.summary));
    eq("…and no model wrote it", modelCalls, 0);
    const acc = await api.post(`/api/projects/${Bs._id}/ai/quotation/accept`).set(tok(B)).send({ id: qt.body.data.id });
    eq("accept the quotation", [acc.status, acc.body.data.plan_created], [200, true]);
    const ProjectPayment = require(path.join(REPO, "Model/ProjectPayment"));
    const stages = await ProjectPayment.find({ project_id: Bs._id, is_delete: 0 }).lean();
    eq("…the contract value is the quote's total", (await Project.findById(Bs._id).lean()).budget, Q.total_inr);
    eq("…and the owner's payment plan is laid out in 10 stages", stages.length, 10);
    check("…the booking advance is asked for now", stages.some((s) => /Booking advance/.test(s.stage_name) && s.status === "pending"));

    console.log("\n--- the budget check reads the estimate, line by line ---");
    // labour so far: 1,00,000 + 1,50,000 = 2,50,000 at 50% done; the estimate's labour is ₹200 × the plan's sq ft
    await wage(Bs, 150000);
    // the contract now includes margin and GST; re-adopt so the budget is the cost estimate for this check
    await api.post(`/api/projects/${Bs._id}/estimate/adopt`).set(tok(B)).send({ tier: "standard", id: rp.body.data.id });
    const h = await api.get(`/api/projects/${Bs._id}/health`).set(tok(B));
    const bud = h.body.data.dimensions.budget;
    const lab = bud.lines.find((l) => l.label === "Labour");
    const expectLabour = Math.round(EP.tiers.standard.labour_cost_inr * 0.5);
    eq("labour: spent 2,50,000 against the estimate's share for 50% done", [lab.spent_inr, lab.expected_now_inr], [250000, expectLabour]);
    check("…flagged with where and by how much", bud.state === "bad" && /Labour: .* spent at 50% done — your estimate expects .* by now \(\+\d+%\)/.test(bud.reason), JSON.stringify(bud));

    console.log("\n--- what the tools made is in the site's history ---");
    const mem = await api.get(`/api/projects/${Bs._id}/memory`).set(tok(B));
    const made = (mem.body.data.events || mem.body.data).filter((e) => e.kind === "made");
    check("the estimate made the budget is on the timeline", made.some((e) => e.title === "Estimate made" && /Made the site's budget \(standard\)/.test(e.detail)), JSON.stringify(made.map((e) => [e.title, e.detail])));
    check("…the accepted quotation too", made.some((e) => e.title === "Quotation prepared" && /Accepted/.test(e.detail)));
    check("…and the floor plan", made.some((e) => e.title === "Floor plan drawn"));

    console.log("\n--- from your sites: this site against the builder's others ---");
    const ins = await api.get(`/api/projects/${Bs._id}/insights`).set(tok(B));
    const I = ins.body.data.insights;
    // Villa B paid 400 and 410 (median 405); Villa A paid 380 and 390 (median 385) → +5%
    const cemI = I.find((x) => x.kind === "rate" && x.material === "cement");
    check("cement here (405) against your usual (385): +5%, naming the cheapest supplier", cemI && cemI.value === 405 && cemI.usual === 385 && /\+5%/.test(cemI.text) && /Sri Cement/.test(cemI.text), JSON.stringify(I));
    check("nothing said on thin history (steel: one other bill; consumption/cost: one other site)", !I.some((x) => x.material === "steel") && !I.some((x) => x.kind === "consumption") && !I.some((x) => x.kind === "cost"), JSON.stringify(I));
    check("every insight carries its reason, both numbers and its sample size", I.every((x) => x.text && x.value != null && x.usual != null && x.n >= 2 && x.source));
    const LB = await User.create({ name: "L", phone: "9810000004", pincode: "560001", role: "builder" });
    const LP = await Project.create({ builder_id: LB._id, name: "Only site", status: "active", area_sqft: 900, floors: 1 });
    const lone = await api.get(`/api/projects/${LP._id}/insights`).set(tok(LB));
    check("a builder's only site gets no insights, and is told why", lone.body.data.insights.length === 0 && /second site/.test(lone.body.data.note || ""), JSON.stringify(lone.body.data));

    console.log("\n--- the report and the site review say only what the record holds ---");
    const DailyLog = require(path.join(REPO, "Model/DailyLog"));
    const SiteCheck = require(path.join(REPO, "Model/SiteCheck"));
    await DailyLog.create({ project_id: Bs._id, log_date: ago(1), total_workers: 9, weather: "clear", work_done: "Brickwork, first floor", issues: "Scaffold plank cracked" });
    await SiteCheck.create({ project_id: Bs._id, template_key: "slab_pre_pour", stage: "Structure", title: "Before the slab pour", status: "done",
        items: [{ key: "cover", label: "Cover blocks under the steel", critical: true, result: "fail", note: "missing at the south bay" }, { key: "props", label: "Props plumb", result: "pass" }] });
    reply = JSON.stringify({ summary: "Cover blocks are missing under the slab steel. Expect ₹2,50,000 of rework.", safety_issues: ["Cracked scaffold plank", "Fall risk costing ₹9,999"], quality_issues: ["No cover blocks at the south bay"], missing_work: [], suggestions: ["Place cover blocks before the pour"], risk_score: 3 });
    const rev = await api.post(`/api/projects/${Bs._id}/ai/inspection`).set(tok(B)).send({});
    eq("site review runs on the record", rev.status, 200);
    const R = rev.body.data.inspection;
    // 10 + 1 critical failed check × 25 + 1 log with an issue × 6 = 41 — counted, not the model's 3
    eq("the risk score is counted from the record (10 + 25 critical + 6 issue), not the model's 3", [R.risk_score, R.basis.critical_failed, R.basis.logs_with_issues], [41, 1, 1]);
    check("a sentence with an invented amount is dropped; the rest stays", /Cover blocks are missing/.test(R.summary) && !/2,50,000/.test(R.summary), R.summary);
    check("…and so is a list item with one", R.safety_issues.length === 1 && R.safety_issues[0] === "Cracked scaffold plank", JSON.stringify(R.safety_issues));
    check("the failed critical check is named", R.failed_checks.some((x) => x.critical && /Cover blocks/.test(x.item)));
    const paidStage = (await ProjectPayment.find({ project_id: Bs._id, is_delete: 0, status: "pending" }).lean())[0];
    const dueText = `₹${Math.round(paidStage.amount).toLocaleString("en-IN")}`;
    reply = `## Executive Summary\nThe structure is done.\n## Payments\n${paidStage.stage_name} of ${dueText} is due now.\nAbout ₹7,77,777 more will be needed for extras.\n## Next Steps\nBrickwork continues.`;
    const rep = await api.post(`/api/projects/${Bs._id}/ai/report`).set(tok(B)).send({});
    eq("progress report runs", rep.status, 200);
    const text = rep.body.data.content;
    check("the owner's real due amount stays in the report", text.includes(dueText), text);
    check("an invented amount is dropped from it", !/7,77,777/.test(text), text);
    const repArt = await AiArtifact.findOne({ project_id: Bs._id, kind: "report" }).sort({ createdAt: -1 }).lean();
    eq("…and the drop is recorded", repArt.input.lines_dropped, 1);
    reply = "{}";

    console.log("\n--- the assistant answers from the builder's own book ---");
    reply = "You pay ₹395 a bag for cement on your bills. Sri Cement has been cheapest at ₹390. Cement will cost ₹450 next month.";
    const ask = await api.post("/api/assistant/ask").set(tok(B)).send({ question: "What am I paying for cement?", project_id: String(Bs._id) });
    eq("the assistant answers", ask.status, 200);
    const sent = JSON.parse(lastPrompt || "{}");
    const promptText = (sent.messages || []).map((m) => m.content).join("\n");
    check("it was given the builder's own cement rate (395, from their bills)", /"material": "cement"/.test(promptText) && /395 ₹\/bag \(your bills, 4 records\)/.test(promptText), promptText.slice(0, 400));
    check("…and this site's comparison with their others", /from_your_sites/.test(promptText) && /your usual is ₹385/.test(promptText));
    check("the answer keeps the grounded figures", /₹395/.test(ask.body.data.answer) && /₹390/.test(ask.body.data.answer), ask.body.data.answer);
    check("…and drops the invented forecast", !/₹450/.test(ask.body.data.answer), ask.body.data.answer);
    reply = "{}";

    console.log("\n--- the owner never sees the builder's own costs ---");
    const Ow = await User.create({ name: "Owner", phone: "9810000009", pincode: "560001", role: "client" });
    await Project.updateOne({ _id: Bs._id }, { $set: { client_id: Ow._id } });
    const oa = await api.get(`/api/projects/${Bs._id}/ai/artifacts`).set(tok(Ow));
    eq("the owner can open the site's documents", oa.status, 200);
    check("…but not the builder's estimates (rates, margin)", !oa.body.data.some((a) => a.kind === "cost_estimate") && oa.body.data.some((a) => a.kind === "quotation"), JSON.stringify(oa.body.data.map((a) => a.kind)));
    const oe = await api.get(`/api/projects/${Bs._id}/ai/artifacts?kind=cost_estimate`).set(tok(Ow));
    check("…not even when asked for by kind", !oe.body.data.some((a) => a.kind === "cost_estimate"));
    const om = await api.get(`/api/projects/${Bs._id}/memory`).set(tok(Ow));
    check("…and the estimate is not on the owner's timeline", !(om.body.data.events || []).some((e) => e.ref && e.ref.artifact === "cost_estimate"));
    const oh = await api.get(`/api/projects/${Bs._id}/health`).set(tok(Ow));
    check("…and the owner's health view has no estimate lines", oh.status === 200 && !oh.body.data.dimensions.budget.lines && !/your estimate/.test(oh.body.data.dimensions.budget.reason));
    reply = "Your house is half built.";
    await api.post("/api/assistant/ask").set(tok(Ow)).send({ question: "What does cement cost the builder?", project_id: String(Bs._id) });
    const ownerPrompt = (JSON.parse(lastPrompt || "{}").messages || []).filter((m) => m.role === "user").map((m) => m.content).join("\n");   // the DATA, not the rules
    check("…and the assistant is never given the builder's numbers when the owner asks", !/your_numbers|from_your_sites|your bills/.test(ownerPrompt), ownerPrompt.slice(0, 300));
    reply = "{}";
    const ob = await api.post(`/api/projects/${Bs._id}/estimate`).set(tok(Ow)).send({});
    check("…and the owner cannot price the site", [403, 404].includes(ob.status), ob.status);
    const op = await api.get(`/api/projects/${Bs._id}`).set(tok(Ow));
    check("…and the owner sees the approved budget, never the estimate it was locked against", op.status === 200 && op.body.data.budget > 0 && op.body.data.budget_basis === undefined, JSON.stringify(op.body.data.budget_basis));
    const ol = await api.get("/api/projects").set(tok(Ow));
    check("…not in the site list either", (ol.body.data || []).every((x) => x.budget_basis === undefined), ol.status);
    const bp = await api.get(`/api/projects/${Bs._id}`).set(tok(B));
    check("the builder sees what it was locked against", bp.body.data.budget_locked === true && bp.body.data.budget_basis.estimate_total > 0);
    const before = bp.body.data.budget;
    await api.patch(`/api/projects/${Bs._id}`).set(tok(B)).send({ budget: 1, floors: 2 });
    eq("a form can't move a locked budget (only the estimate can)", (await Project.findById(Bs._id).lean()).budget, before);
    await Project.updateOne({ _id: Bs._id }, { $set: { floors: 1 } });

    console.log("\n--- a budget approved before the lock existed ---");
    {
        const Milestone = require(path.join(REPO, "Model/Milestone"));
        const mk = async (name, sizeNow, madeFor) => {
            const pr = await Project.create({ builder_id: B._id, name, status: "active", built_up_sqft: sizeNow, budget: 4200000 });
            await AiArtifact.create({ project_id: pr._id, user_id: B._id, kind: "cost_estimate", input: { engine: "builder_book", baseline: true, baseline_tier: "standard" },
                result: { basis: { built_up_sqft: madeFor }, tiers: { standard: { total_cost_inr: 4100000 } } } });
            return pr;
        };
        const same = await mk("Old approval, same size", 4500, 4400);
        const g1 = await api.get(`/api/projects/${same._id}`).set(tok(B));
        eq("made for this size → carried over as the approved budget", [g1.body.data.budget_locked, g1.body.data.budget_basis.estimate_total, g1.body.data.budget_basis.sqft], [true, 4100000, 4400]);
        const other = await mk("Old approval, another size", 4500, 720);
        const g2 = await api.get(`/api/projects/${other._id}`).set(tok(B));
        check("made for 720 sq ft on a 4,500 sq ft site → not an approval of this house: left open", g2.body.data.budget_locked === false && g2.body.data.budget === 4200000, JSON.stringify(g2.body.data.budget_basis));
        check("…and looked at only once", (await Project.findById(other._id).lean()).budget_carried === true);
        await api.post(`/api/projects/${other._id}/estimate`).set(tok(B)).send({});
        const est = (await api.post(`/api/projects/${other._id}/estimate`).set(tok(B)).send({})).body.data;
        const lk = await api.post(`/api/projects/${other._id}/estimate/adopt`).set(tok(B)).send({ tier: "standard", id: est.id });
        eq("approving the fresh estimate locks it, with the size it was made for", [lk.status, (await Project.findById(other._id).lean()).budget_basis.sqft], [200, 4500]);

        console.log("\n--- reset the stages, remove the project ---");
        const ms = await Milestone.insertMany([1, 2, 3, 4].map((i) => ({ project_id: same._id, title: `Stage ${i}`, completed: i <= 3, completed_at: new Date() })));
        void ms;
        await Project.updateOne({ _id: same._id }, { $set: { progress: 75, "workflow.marked": ["site_plan"], "workflow.skipped": ["soil_test"] } });
        const ProjectPayment = require(path.join(REPO, "Model/ProjectPayment"));
        await ProjectPayment.create({ project_id: same._id, amount: 500000, purpose: "Foundation", status: "paid" });
        eq("nothing to reset → asked what", (await api.post(`/api/projects/${same._id}/reset`).set(tok(B)).send({})).status, 400);
        const rs = await api.post(`/api/projects/${same._id}/reset`).set(tok(B)).send({ stages: true, journey: true });
        const after = await Project.findById(same._id).lean();
        eq("every stage unticked, progress back to 0, the journey's marks cleared", [rs.status, await Milestone.countDocuments({ project_id: same._id, completed: true }), after.progress, after.workflow.marked.length, after.workflow.skipped.length], [200, 0, 0, 0, 0]);
        eq("…the money untouched", (await ProjectPayment.findOne({ project_id: same._id }).lean()).status, "paid");
        const N2 = await User.create({ name: "Other builder", phone: "9810000077", pincode: "560001", role: "builder" });
        check("someone else can't reset it", [403, 404].includes((await api.post(`/api/projects/${same._id}/reset`).set(tok(N2)).send({ stages: true })).status));
        check("…or remove it", [403, 404].includes((await api.delete(`/api/projects/${same._id}`).set(tok(N2))).status));
        eq("the builder removes it", (await api.delete(`/api/projects/${same._id}`).set(tok(B))).status, 200);
        check("…gone from the list", !((await api.get("/api/projects").set(tok(B))).body.data || []).some((x) => String(x._id) === String(same._id)));
        eq("…and from its own page", (await api.get(`/api/projects/${same._id}`).set(tok(B))).status, 404);
    }

    console.log("\n--- only the site's builder ---");
    const no = await api.post(`/api/projects/${Bs._id}/estimate`).set(tok(other)).send({});
    check("another builder cannot price this site", [403, 404].includes(no.status), no.status);

    console.log("\n--- a builder with no history yet ---");
    const N = await User.create({ name: "N", phone: "9810000003", pincode: "560001", role: "builder" });
    const NP = await Project.create({ builder_id: N._id, name: "First site", status: "active", area_sqft: 1200, floors: 1 });
    const ne = await api.post(`/api/projects/${NP._id}/estimate`).set(tok(N)).send({});
    const NS = ne.body.data.estimate;
    check("it says plainly that none of it is theirs yet, and how to change that", /No prices from your own bills yet/.test(NS.notes.join(" ")), NS.notes.join(" | "));
    eq("cement falls back to what other builders pay, labelled", [NS.tiers.standard.lines[0].source, NS.tiers.standard.lines[0].rate], ["builders across India", 420]);
    eq("labour is a typical rate, labelled", NS.tiers.standard.labour.source, "typical");
    const nb = await api.get("/api/builder-book").set(tok(N));
    eq("its book: no own materials, no wage rates, no costed sites", [nb.body.data.own_share.materials, nb.body.data.own_share.has_wage_rates, nb.body.data.own_share.costed_sites], [0, false, 0]);
    const noArea = await Project.create({ builder_id: N._id, name: "No size", status: "active" });
    const na = await api.post(`/api/projects/${noArea._id}/estimate`).set(tok(N)).send({});
    check("no area and no plan → a clear 400, not a guess", na.status === 400 && /built-up area/.test(na.body.message || ""), JSON.stringify(na.body));

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); f.srv.close(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
