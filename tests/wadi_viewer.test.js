/**
 * The in-app 3D viewer: the saved plan as a Wadi design, and the vendored
 * viewer served beside the API.
 *
 *   node tests/wadi_viewer.test.js
 *   SERVE=1 node tests/wadi_viewer.test.js   (then keeps serving on :5299 to try it in a browser)
 *
 * What matters: only people on the project get its design; the design is
 * built from the same saved plan the drawing came from; the viewer is served
 * with its own content policy while the API keeps helmet's strict one.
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
    for (const k of ["GROQ_API_KEY", "AI_PROVIDER", "RAPIDROUTER_API_KEY"]) delete process.env[k];
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = "wv_secret";
    process.env.SESSION_SECRET = "wv_session";
    process.env.NODE_ENV = "test";
    process.env.ALLOWED_ORIGINS = "";
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log("\nWadi viewer tests\n" + "=".repeat(60));
    const B = await User.create({ name: "B", phone: "9400000001", pincode: "560001", role: "builder" });
    const X = await User.create({ name: "X", phone: "9400000002", pincode: "560001", role: "builder" });
    const P = await Project.create({ builder_id: B._id, name: "Villa 27", status: "active", area_sqft: 2400, floors: 2 });

    eq("before a plan is drawn: nothing to show", (await api.get(`/api/projects/${P._id}/ai/plan-wadi`).set(tok(B))).status, 404);
    await api.post(`/api/projects/${P._id}/ai/site-plan`).set(tok(B)).send({ plot_length: 50, plot_width: 30, facing: "East" });
    const fp = await api.post(`/api/projects/${P._id}/ai/floor-plan`).set(tok(B)).send({ prompt: "3BHK duplex, vastu, car parking", type: "duplex" });
    eq("a duplex plan is drawn", fp.status, 201);

    const r = await api.get(`/api/projects/${P._id}/ai/plan-wadi`).set(tok(B));
    eq("the builder gets its design", r.status, 200);
    const d = r.body.data.design;
    eq("a Wadi v2 design on wall centrelines", [d.wadi_version, d.coord_convention], [2, "center"]);
    const storeys = d.floors.filter((f) => f.objects.some((o) => o.type === "room") && !/Terrace/.test(f.name));
    eq("both storeys, from the saved plan", storeys.map((f) => f.name), ["Ground floor", "First floor"]);
    eq("same rooms as the drawing", storeys[0].objects.filter((o) => o.type === "room").length, fp.body.data.floors[0].rooms.length);
    check("stairs placed and code-checked", r.body.data.stairs.length === 2 && r.body.data.stairs.every((s) => s.ok && s.riser_mm <= 190), JSON.stringify(r.body.data.stairs));
    eq("it points the app at the viewer", r.body.data.viewer, "/wadi/app/?load");

    eq("another builder can't see it", (await api.get(`/api/projects/${P._id}/ai/plan-wadi`).set(tok(X))).status === 200, false);
    eq("no login, no design", (await api.get(`/api/projects/${P._id}/ai/plan-wadi`)).status, 401);
    eq("a junk plan id is refused", (await api.get(`/api/projects/${P._id}/ai/plan-wadi?id=nope`).set(tok(B))).status, 400);

    console.log("\n--- wall quantities from the same saved plan ---");
    const qr = await api.get(`/api/projects/${P._id}/ai/plan-quantities`).set(tok(B));
    eq("the builder gets the quantities", qr.status, 200);
    const Q = qr.body.data;
    check("per floor, outside and inside faces", Q.floors.some((f) => f.floor === "Ground floor" && f.external_sqft > 500 && f.internal_sqft > f.external_sqft), JSON.stringify(Q.floors));
    const { wallQuantities } = require(path.join(REPO, "Utils/wallQuantities"));
    eq("…exactly the quantities of the design the 3D model shows", Q.totals, wallQuantities(d).totals);
    check("materials: bricks, plaster both sides, paint", ["Brickwork (9\" walls)", "Inside plaster", "Outside plaster", "Inside paint", "Outside paint"].every((w) => Q.materials.some((m) => m.work === w)), JSON.stringify(Q.materials.map((m) => m.work)));
    eq("another builder can't see them", (await api.get(`/api/projects/${P._id}/ai/plan-quantities`).set(tok(X))).status === 200, false);

    console.log("\n--- the viewer, served beside the API ---");
    const page = await api.get("/wadi/app/");
    eq("the viewer page is served", page.status, 200);
    check("it is Wadi's page", /Wadi/.test(page.text) && /assets\/viewer-/.test(page.text));
    const csp = page.headers["content-security-policy"] || "";
    check("its own policy: blob workers + WebAssembly allowed", /worker-src 'self' blob:/.test(csp) && /'wasm-unsafe-eval'/.test(csp), csp);
    check("…but still no framing by other sites, no plugins", /frame-ancestors 'self'/.test(csp) && /object-src 'none'/.test(csp), csp);
    const asset = page.text.match(/assets\/viewer-[A-Za-z0-9_-]+\.js/)[0];
    eq("its scripts load", (await api.get(`/wadi/app/${asset}`)).status, 200);
    eq("the eave drawing it asks for exists", (await api.get("/wadi/2d/roof/roof-cross-section.svg")).status, 200);
    const apiCsp = (await api.get("/api/ai/health")).headers["content-security-policy"] || "";
    check("the API keeps the strict default (no inline scripts, no blob workers)", !/unsafe-inline'[^;]*;?/.test(apiCsp.split("script-src")[1]?.split(";")[0] || "") && !/blob:/.test(apiCsp), apiCsp);
    eq("the stray temp file is not shipped", (await api.get("/wadi/app/_surve_tmp.json")).status, 404);

    console.log("\n--- nothing is fetched from outside our server ---");
    const fs = require("fs");
    const bundle = fs.readdirSync(path.join(REPO, "vendor/wadi/app/assets")).filter((f) => f.endsWith(".js"))
        .map((f) => fs.readFileSync(path.join(REPO, "vendor/wadi/app/assets", f), "utf8")).join("\n");
    check("no Poly Haven or jsDelivr URL left in the bundle", !/dl\.polyhaven\.org|cdn\.jsdelivr\.net/.test(bundle));
    check("the sky map points at our copy", bundle.includes("/wadi/env/citrus_orchard_road_puresky_1k.hdr"));
    check("the font data points at our copy, absolute (it runs in a blob worker)", bundle.includes("self.location.origin+`/wadi/fonts`"));
    eq("…the sky map is served", (await api.get("/wadi/env/citrus_orchard_road_puresky_1k.hdr")).status, 200);
    const idx = await api.get("/wadi/fonts/codepoint-index/plane0/0-ff.json");
    eq("…the Latin font index is served", [idx.status, JSON.parse(idx.text || idx.body?.toString?.() || "[0]")[0]], [200, 1]);
    for (const w of [100, 400, 700]) eq(`…Latin font weight ${w} is served`, (await api.get(`/wadi/fonts/font-files/latin/sans-serif.normal.${w}.woff`)).status, 200);

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }

    if (process.env.SERVE) {
        app.listen(5299, "127.0.0.1", () => {
            console.log(`\nserving on http://127.0.0.1:5299 — project ${P._id}`);
            console.log(`TOKEN=${tok(B).Authorization.slice(7)}`);
        });
        return;
    }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
