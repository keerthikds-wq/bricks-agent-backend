/**
 * Sharing a design (Controller/share): a link anyone can open on a phone.
 *
 *   node tests/share.test.js
 *
 * What must hold: only the builder makes or withdraws a link; the page shows
 * what was ticked and nothing else — the builder's own costs never, the price
 * only when chosen; WhatsApp's preview robot isn't counted as a visit; a
 * withdrawn or expired link is gone everywhere (page, 3D, drawings); nothing a
 * project is called can run as script; the drawings can't run as a page.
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
    console.log("\nSharing tests\n" + "=".repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = "share_secret";
    process.env.SESSION_SECRET = "share_session";
    process.env.NODE_ENV = "test";
    process.env.ALLOWED_ORIGINS = "";
    process.env.PUBLIC_URL = "https://bricks.test";
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const AiArtifact = require(path.join(REPO, "Model/AiArtifact"));
    const ShareLink = require(path.join(REPO, "Model/ShareLink"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    const builder = await User.create({ name: "Suresh Constructions", phone: "9500000001", pincode: "560001", role: "builder" });
    const owner = await User.create({ name: "Ramesh", phone: "9500000002", pincode: "560001", role: "client" });
    const project = await Project.create({ name: "Villa <script>alert(1)</script>", builder_id: builder._id, client_id: owner._id, client_name: "Ramesh", elevation: { style: "kerala" } });
    const P = `/api/projects/${project._id}`;

    eq("nothing to share before any plan", (await api.post(`${P}/shares`).set(tok(builder)).send({})).status, 400);

    // a real plan, a site plan, the builder's own estimate and a quotation
    const B = require(path.join(REPO, "Utils/planBuilding"));
    const pl = B.planBuilding({ brief: "3BHK duplex", type: "duplex", floors: 2, facing: "East", fpWidth: 24, fpDepth: 30 });
    const drawn = B.drawBuilding(pl, { fpWidth: pl.footprint.width, fpDepth: pl.footprint.depth, plotWidth: 30, plotDepth: 42, facing: "East" });
    const base = { project_id: project._id, user_id: builder._id, input: {} };
    await AiArtifact.create({ ...base, kind: "floor_plan", image_url: "https://res.cloudinary.com/x/plan.png", result: { type: "duplex", floors: drawn.map((f) => ({ label: f.label, svg: f.svg, rooms: f.rooms, geometry: f.geometry })), plot: { width_ft: 30, depth_ft: 42 }, setbacks_ft: { front: 8, side: 3, rear: 3 } } });
    await AiArtifact.create({ ...base, kind: "site_plan", result: { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10"/></svg>', plot: { width_ft: 30, depth_ft: 42 } } });
    await AiArtifact.create({ ...base, kind: "cost_estimate", result: { tiers: { standard: { total_cost_inr: 3123457 } } } });
    await AiArtifact.create({ ...base, kind: "quotation", result: { summary: "Standard specification", total_inr: 4567891, cost_per_sqft_inr: 2541, payment_schedule: [{ stage: "Foundation", percent: 20, amount_inr: 913578 }], terms: ["Rates hold for 30 days."] } });

    const made = await api.post(`${P}/shares`).set(tok(builder)).send({ expires_days: 30 });
    eq("the builder makes a link", made.status, 201);
    const d = made.body.data || {};
    check("…a short, unguessable /d/ link", /^https:\/\/bricks\.test\/d\/[A-Za-z0-9_-]{20,}$/.test(d.url || ""), d.url);
    check("…with words for WhatsApp, addressed to the owner, ending in the link", /Namaste Ramesh/.test(d.whatsapp_text || "") && (d.whatsapp_text || "").trim().endsWith(d.url), d.whatsapp_text);
    eq("…3D, plans and site plan in; the price out unless ticked", [d.include.house3d, d.include.floorPlans, d.include.sitePlan, d.include.price], [true, true, true, false]);
    check("…expiring in 30 days", Math.abs(new Date(d.expires_at) - Date.now() - 30 * 864e5) < 60e3);
    eq("the owner can't make one", (await api.post(`${P}/shares`).set(tok(owner)).send({})).status, 403);

    const token = d.url.split("/d/")[1];
    const page = await api.get(`/d/${token}`).set("User-Agent", "Mozilla/5.0 (Linux; Android 14)");
    eq("the page opens without signing in", page.status, 200);
    check("…with a preview for WhatsApp (title, picture)", /property="og:title"/.test(page.text) && /og:image" content="https:\/\/res\.cloudinary\.com\/x\/plan\.png"/.test(page.text));
    check("…the project name escaped, never run", !/<script>alert/.test(page.text) && /Villa &lt;script&gt;/.test(page.text));
    check("…the 3D house, the floor plans and the site plan", /data-scene="\/d\//.test(page.text) && /\/floor\/0\.svg/.test(page.text) && /\/floor\/1\.svg/.test(page.text) && /\/site\.svg/.test(page.text));
    check("…room sizes under each plan", /Living<\/b><span>\d+(&#39;|')/.test(page.text));
    check("…the front style", /Kerala traditional front/.test(page.text));
    check("…no price (not ticked)", !/45,67,891/.test(page.text) && !/id="price"/.test(page.text));
    check("…never the builder's own estimate", !/31,23,457/.test(page.text) && !/3123457/.test(page.text));
    check("…a strict page policy: its own script only", /script-src 'self'/.test(page.headers["content-security-policy"] || ""));
    check("…the builder's WhatsApp and call buttons", /wa\.me\/919500000001/.test(page.text) && /tel:\+919500000001/.test(page.text));
    check("…and not the owner's number", !/9500000002/.test(page.text));

    await api.get(`/d/${token}`).set("User-Agent", "WhatsApp/2.23.20.0 A");
    const after = await ShareLink.findOne({ token }).lean();
    eq("one visit counted — WhatsApp's preview robot isn't", after.views, 1);
    check("…and the builder was told it was opened", !!after.last_told_at);

    const sv = await api.get(`/d/${token}/floor/0.svg`);
    check("a drawing is served as a picture that can't run script", sv.status === 200 && /image\/svg\+xml/.test(sv.headers["content-type"]) && /default-src 'none'/.test(sv.headers["content-security-policy"] || ""));
    eq("a floor that doesn't exist", (await api.get(`/d/${token}/floor/7.svg`)).status, 404);
    const sc = await api.get(`/d/${token}/scene.json`);
    eq("the 3D house comes in the project's front", [sc.status, sc.body.elevation && sc.body.elevation.id], [200, "kerala"]);

    const priced = await api.post(`${P}/shares`).set(tok(builder)).send({ include: { price: true }, expires_days: 7, message: "Please see & tell me <b>soon</b>" });
    const pt = priced.body.data.url.split("/d/")[1];
    const pp = await api.get(`/d/${pt}`).set("User-Agent", "Mozilla/5.0");
    check("with the price ticked: the quotation total and its stages", /₹45,67,891/.test(pp.text) && /Foundation/.test(pp.text) && /₹9,13,578/.test(pp.text));
    check("…still never the builder's estimate", !/31,23,457/.test(pp.text));
    check("…the builder's own words, escaped", /Please see &amp; tell me &lt;b&gt;soon&lt;\/b&gt;/.test(pp.text));
    check("…and they replace the default message", priced.body.data.whatsapp_text.startsWith("Please see & tell me"));

    console.log("\n--- the 3D house in a browser: your own link ---");
    const me3d = await api.post(`${P}/view3d-link`).set(tok(builder)).send({});
    check("the builder gets a private link to the 3D house", me3d.status === 200 && /^https:\/\/bricks\.test\/d\/[A-Za-z0-9_-]+\/3d$/.test(me3d.body.data.url), JSON.stringify(me3d.body));
    const again = await api.post(`${P}/view3d-link`).set(tok(builder)).send({});
    eq("…the same link while it lasts", again.body.data.url, me3d.body.data.url);
    const owner3d = await api.post(`${P}/view3d-link`).set(tok(owner)).send({});
    check("the owner gets one of their own", owner3d.status === 200 && owner3d.body.data.url !== me3d.body.data.url);
    const st = me3d.body.data.url.split("/d/")[1].split("/")[0];
    const full = await api.get(`/d/${st}/3d`).set("User-Agent", "Mozilla/5.0");
    check("it opens the viewer full screen, nothing else on the page", full.status === 200 && /<iframe id="v"[^>]+src="\/viewer3d\/\?shared"/.test(full.text) && /house3d\.js/.test(full.text) && !/31,23,457|45,67,891|9500000001/.test(full.text));
    check("…the project's name escaped", !/<script>alert/.test(full.text) && /&lt;script&gt;/.test(full.text));
    check("…under the strict page policy", /script-src 'self'/.test(full.headers["content-security-policy"] || ""));
    eq("…its house loads", (await api.get(`/d/${st}/scene.json`)).status, 200);
    eq("…but none of the drawings (only the 3D)", (await api.get(`/d/${st}/floor/0.svg`)).status, 404);
    eq("the room page of a private link goes to the 3D", (await api.get(`/d/${st}`)).status, 302);
    eq("…and opening it is never counted or told", (await ShareLink.findOne({ token: st }).lean()).views, 0);
    eq("a shared link can open full screen too", (await api.get(`/d/${token}/3d`).set("User-Agent", "Mozilla/5.0")).status, 200);
    eq("…and that visit counts", (await ShareLink.findOne({ token }).lean()).views, 2);
    const stranger = await User.create({ name: "Stranger", phone: "9500000009", pincode: "560001", role: "builder" });
    check("someone not on the project can't get one", [403, 404].includes((await api.post(`${P}/view3d-link`).set(tok(stranger)).send({})).status));
    eq("a picture of the 3D house must be a picture", (await api.put(`${P}/ai/plan-preview`).set(tok(builder)).send({ image: "javascript:alert(1)" })).status, 400);
    eq("…and only the builder sets it", (await api.put(`${P}/ai/plan-preview`).set(tok(owner)).send({ image: "data:image/jpeg;base64,AAAA" })).status, 403);

    const list = await api.get(`${P}/shares`).set(tok(builder));
    eq("the builder sees both links, newest first, with visits", [list.status, list.body.data.links.length, list.body.data.links[1].views], [200, 2, 2]);
    eq("…and what can be shared", list.body.data.can, { house3d: true, floorPlans: true, sitePlan: true, price: true, price_total: 4567891 });

    eq("the builder withdraws the first", (await api.delete(`${P}/shares/${d.id}`).set(tok(builder))).status, 200);
    const gone = await api.get(`/d/${token}`);
    check("a withdrawn link says so", gone.status === 404 && /no longer shared/.test(gone.text));
    eq("…its 3D is gone too", (await api.get(`/d/${token}/scene.json`)).status, 404);
    eq("…and its drawings", (await api.get(`/d/${token}/floor/0.svg`)).status, 404);
    await ShareLink.updateOne({ token: pt }, { $set: { expires_at: new Date(Date.now() - 1000) } });
    const exp = await api.get(`/d/${pt}`);
    check("an expired link says so", exp.status === 410 && /expired/.test(exp.text));
    eq("a made-up link", (await api.get("/d/notarealtokenatall123")).status, 404);
    eq("someone else can't withdraw a link", (await api.delete(`${P}/shares/${priced.body.data.id}`).set(tok(owner))).status, 403);

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
