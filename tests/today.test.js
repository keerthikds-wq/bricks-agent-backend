/**
 * Today (the builder's daily brief) and profit per site — checked against hand sums.
 *
 *   node tests/today.test.js
 *
 * Rajesh Villa is losing money at the rate it is spending; Green Homes is fine
 * but an owner payment is 10 days late and a finished stage hasn't been billed;
 * Lake View has no contract yet. The brief must put the late money first, the
 * unbilled stage next, the loss third — each with its reason and an action —
 * and never show a builder's margin to anyone else.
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
    for (const k of ["GROQ_API_KEY", "AI_PROVIDER", "RAPIDROUTER_API_KEY", "CRON_SECRET", "TODAY_PUSH"]) delete process.env[k];
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = "td_secret";
    process.env.SESSION_SECRET = "td_session";
    process.env.NODE_ENV = "test";
    process.env.ALLOWED_ORIGINS = "";
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const LedgerEntry = require(path.join(REPO, "Model/LedgerEntry"));
    const ProjectPayment = require(path.join(REPO, "Model/ProjectPayment"));
    const ProjectNotification = require(path.join(REPO, "Model/ProjectNotification"));
    const AiArtifact = require(path.join(REPO, "Model/AiArtifact"));
    const { profitFor } = require(path.join(REPO, "Utils/profit"));
    const { todayFor, morningLine } = require(path.join(REPO, "Utils/today"));
    const { morningRun } = require(path.join(REPO, "Utils/todayScheduler"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log("\nToday & profit tests\n" + "=".repeat(60));
    const DAY = 864e5, now = Date.now(), ago = (d) => new Date(now - d * DAY);
    const B = await User.create({ name: "B", phone: "9820000001", pincode: "560001", role: "builder" });
    const X = await User.create({ name: "X", phone: "9820000002", pincode: "560001", role: "builder" });
    const O = await User.create({ name: "Owner", phone: "9820000003", pincode: "560001", role: "client" });

    const money = (p, dir, cat, status, rupees) => LedgerEntry.create({ project_id: p._id, builder_id: B._id, direction: dir, category: cat, status, amount_paise: rupees * 100, amount: rupees, occurred_on: ago(20) });
    const phase = (name, done) => ({ name, status: done ? "completed" : "pending", completed_at: done ? ago(5) : undefined });

    // Rajesh Villa: contract ₹20L from an adopted estimate (cost ₹18L + ₹2L margin = 10%).
    // ₹8L of material paid + ₹2L of wages owed = ₹10L spent at 40% → ₹25L at this pace → a ₹5L loss.
    const R = await Project.create({ builder_id: B._id, name: "Rajesh Villa", status: "active", progress: 40, area_sqft: 1000, floors: 1, budget: 2000000, start_date: ago(90) });
    await AiArtifact.create({ project_id: R._id, user_id: B._id, kind: "cost_estimate", input: { engine: "builder_book", baseline: true, baseline_tier: "standard" },
        result: { tiers: { standard: { total_cost_inr: 2000000, builder_margin_inr: 200000, contingency_inr: 0, material_cost_inr: 1000000, finishing_cost_inr: 0, labour_cost_inr: 600000 } } } });
    await money(R, "out", "material_bill", "settled", 800000);
    await money(R, "out", "labour_wage", "pending", 200000);
    await money(R, "in", "client_payment", "settled", 600000);

    // Green Homes: contract ₹10L, no estimate. ₹4.5L spent at 50% → ₹9L → ₹1L margin, 10%.
    const G = await Project.create({ builder_id: B._id, name: "Green Homes", status: "active", progress: 50, area_sqft: 1000, floors: 1, budget: 1000000, client_name: "Mr Rao", start_date: ago(120),
        phases: [phase("Foundation", true), phase("Structure", true), phase("Brickwork & Walls", false)] });
    await money(G, "out", "material_bill", "settled", 450000);
    const late = await ProjectPayment.create({ project_id: G._id, amount: 150000, purpose: "Plinth payment", stage_name: "Plinth", status: "pending", due_date: new Date(now - 10 * DAY) });
    const ready = await ProjectPayment.create({ project_id: G._id, amount: 200000, purpose: "Structure payment", stage_name: "Structure", status: "scheduled", phase_index: 1 });
    await ProjectPayment.create({ project_id: G._id, amount: 250000, purpose: "Walls payment", stage_name: "Walls", status: "scheduled", phase_index: 2 });   // not done — not asked for

    // Lake View: no contract value, 5% done.
    const L = await Project.create({ builder_id: B._id, name: "Lake View", status: "active", progress: 5, area_sqft: 1200, floors: 1 });

    console.log("\n--- profit per site ---");
    const pr = await profitFor(await Project.findById(R._id).lean());
    eq("Rajesh: spent = ₹8L paid + ₹2L owed", [pr.spent_inr, pr.paid_inr, pr.owed_inr], [1000000, 800000, 200000]);
    eq("…at this pace (40%): ₹25L → a ₹5L loss, -25%", [pr.projected_cost_inr, pr.projected_basis, pr.projected_margin_inr, pr.projected_margin_pct], [2500000, "pace", -500000, -25]);
    eq("…the planned margin from the adopted estimate: 10%, cost ₹18L", [pr.quoted_margin_pct, pr.planned_cost_inr], [10, 1800000]);
    eq("…state and reason", [pr.state, pr.reason], ["bad", "₹10L spent at 40% done — at this pace the site will cost ₹25L for an income of ₹20L: a ₹5L loss."]);
    eq("…₹6L collected, ₹2L of the builder's own cash in the site", [pr.collected_inr, pr.cash_in_site_inr], [600000, -200000]);
    const pg = await profitFor(await Project.findById(G._id).lean());
    eq("Green Homes: ₹9L projected, ₹1L margin, 10%, no plan to compare → good", [pg.projected_cost_inr, pg.projected_margin_inr, pg.projected_margin_pct, pg.state, pg.quoted_margin_pct], [900000, 100000, 10, "good", null]);
    const pl = await profitFor(await Project.findById(L._id).lean());
    eq("Lake View: no contract → unknown, and what would fill it in", [pl.state, pl.fix, /No contract value yet/.test(pl.reason)], ["unknown", "estimate", true]);

    // GST is not the builder's money: an accepted ₹11.8L quote with ₹1.8L GST is ₹10L of revenue.
    const Q = await Project.create({ builder_id: X._id, name: "Quote site", status: "active", progress: 10, area_sqft: 1000, floors: 1, budget: 1180000 });
    await AiArtifact.create({ project_id: Q._id, user_id: X._id, kind: "cost_estimate", input: { engine: "builder_book", baseline: true, baseline_tier: "standard" }, result: { tiers: { standard: { total_cost_inr: 1000000, builder_margin_inr: 100000 } } } });
    await AiArtifact.create({ project_id: Q._id, user_id: X._id, kind: "quotation", input: { accepted: true }, result: { subtotal_inr: 1000000, tax_inr: 180000, total_inr: 1180000 } });
    await LedgerEntry.create({ project_id: Q._id, builder_id: X._id, direction: "out", category: "material_bill", status: "settled", amount_paise: 10000000, amount: 100000, occurred_on: ago(3) });
    const pq = await profitFor(await Project.findById(Q._id).lean());
    eq("quoted site: GST ₹1.8L set aside → revenue ₹10L", [pq.gst_inr, pq.revenue_inr], [180000, 1000000]);
    eq("…10% done: projected from the estimate (₹9L) → ₹1L, 10%, as planned → good", [pq.projected_basis, pq.projected_cost_inr, pq.projected_margin_pct, pq.state], ["estimate", 900000, 10, "good"]);

    console.log("\n--- today: ranked, with reasons and actions ---");
    const t = await todayFor(B._id);
    const kinds = t.items.map((i) => i.kind);
    eq("first the late money, then the unbilled stage, then the loss", kinds.slice(0, 3), ["overdue", "raise", "loss"]);
    const [i0, i1, i2] = t.items;
    eq("late: the amount and days, the reason, a reminder action", [i0.title, i0.why, i0.action.type, i0.action.payment_id], ["₹1,50,000 is 10 days late", `Plinth at Green Homes was due ${new Date(now - 10 * DAY).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })} from Mr Rao.`, "remind", String(late._id)]);
    eq("unbilled: Structure is done → ask for ₹2,00,000", [i1.title, i1.action.type, i1.action.payment_id, i1.amount_inr], ["Ask for ₹2,00,000 — Structure is done", "raise", String(ready._id), 200000]);
    check("…the stage not yet done is not asked for", !t.items.some((i) => /Walls/.test(i.title)));
    eq("loss: Rajesh Villa, with the profit reason", [i2.title, i2.why, i2.action.type], ["Rajesh Villa is heading for a loss", pr.reason, "site_money"]);
    check("Rajesh's over-budget health line isn't listed twice (the loss says it)", !t.items.some((i) => i.kind === "budget" && i.site && i.site.name === "Rajesh Villa"));
    check("no site takes more than two of the five", Object.values(t.items.reduce((a, i) => { const k = i.site ? i.site.id : "all"; a[k] = (a[k] || 0) + 1; return a; }, {})).every((n) => n <= 2));
    check("at most five, the rest counted", t.items.length <= 5 && t.more >= 0);
    check("every item has a title, a reason and an action", t.items.every((i) => i.title && i.why && i.action && i.action.type), JSON.stringify(t.items));
    eq("pulse: ₹1.5L late, ₹2L ready to ask for, margin across 2 sites = -₹4L on ₹30L", [t.pulse.overdue_inr, t.pulse.ready_to_ask_inr, t.pulse.margin_inr, t.pulse.margin_pct, t.pulse.margin_sites], [150000, 200000, -400000, -13.3, 2]);
    eq("sites carry their margin state", t.sites.map((s) => [s.name, s.margin.state]), [["Rajesh Villa", "bad"], ["Green Homes", "good"], ["Lake View", "unknown"]]);
    check("facts come only from the builder's own records", t.facts.length > 0 && t.facts.every((f) => f.source && !/market/.test(f.source) && f.text), JSON.stringify(t.facts));
    const best = (await todayFor(B._id, { now: now })).facts.concat((await todayFor(B._id, { now: now + DAY })).facts, (await todayFor(B._id, { now: now + 2 * DAY })).facts);
    check("over a few days the best-margin site comes up: Green Homes at 10%", best.some((f) => f.text === "Green Homes is your best margin right now — 10%."), JSON.stringify(best.map((f) => f.text)));

    console.log("\n--- the endpoint, and privacy ---");
    const r = await api.get("/api/today").set(tok(B));
    eq("GET /api/today for the builder", [r.status, r.body.data.builder, r.body.data.items[0].kind], [200, true, "overdue"]);
    const ro = await api.get("/api/today").set(tok(O));
    eq("an owner gets no builder brief — no items, no margins", [ro.status, ro.body.data.builder, ro.body.data.items.length, ro.body.data.sites.length], [200, false, 0, 0]);
    const rp = await api.get(`/api/projects/${R._id}/profit`).set(tok(B));
    eq("GET /:pid/profit for the builder", [rp.status, rp.body.data.state, rp.body.data.projected_margin_inr], [200, "bad", -500000]);
    eq("…with where the money went, biggest first", rp.body.data.by_category.map((c) => [c.label, c.inr]), [["Materials", 800000], ["Labour", 200000]]);
    const rx = await api.get(`/api/projects/${R._id}/profit`).set(tok(X));
    check("another builder can't read this site's margin", rx.status === 403 || rx.status === 404, `${rx.status}`);
    const rx2 = await api.get(`/api/projects/${R._id}/profit`).set(tok(O));
    check("nor can an outsider", rx2.status === 403 || rx2.status === 404, `${rx2.status}`);

    console.log("\n--- the morning push ---");
    const line = morningLine(t);
    eq("the push: how many, and the top thing", [line.title.endsWith("things across your sites today"), line.body], [true, "₹1,50,000 is 10 days late · Green Homes"]);
    eq("a quiet day sends nothing", morningLine({ items: [{ tone: "good", title: "x" }], more: 0 }), null);
    const at9 = (() => { const d = new Date(now + 5.5 * 3600e3); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 9) - 5.5 * 3600e3; })();
    const run1 = await morningRun({ now: at9 });
    const mine = await ProjectNotification.find({ user_id: B._id, route: "/today" }).lean();
    eq("at 9 am IST the builder gets exactly one", [mine.length, mine[0] && mine[0].body], [1, "₹1,50,000 is 10 days late · Green Homes"]);
    const run2 = await morningRun({ now: at9 + 30 * 60e3 });
    eq("…and a second run the same morning sends no more", [await ProjectNotification.countDocuments({ user_id: B._id, route: "/today" }), run2.already >= 1], [1, true]);
    const early = await morningRun({ now: at9 - 3 * 3600e3 });
    eq("at 6 am nothing is sent", early.skipped, "not morning");
    check("the first run sent something", run1.sent >= 1, JSON.stringify(run1));
    const noSecret = await api.post("/api/today/morning-run");
    eq("the cron endpoint is closed without CRON_SECRET", noSecret.status, 403);
    process.env.CRON_SECRET = "cron-test-secret";
    const wrong = await api.post("/api/today/morning-run").set("x-cron-secret", "nope");
    eq("…and with the wrong secret", wrong.status, 403);
    const right = await api.post("/api/today/morning-run?force=1").set("x-cron-secret", "cron-test-secret");
    eq("…the right secret runs it (and today's push isn't repeated)", [right.status, await ProjectNotification.countDocuments({ user_id: B._id, route: "/today" })], [200, 1]);

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
