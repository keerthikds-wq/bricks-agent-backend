/**
 * Real market data and site weather — checked against hand sums.
 *
 *   node tests/market_weather.test.js
 *
 * Prices: the official index is read from a real release (tests/fixtures);
 * the pooled rate needs three builders' bills and counts each builder once;
 * the generated sample prices are gone for good. Weather: a fake forecast with
 * rain on a slab day, a 42 °C day and a gale, read against a site pouring its
 * structure with a foundation still curing.
 */
const path = require("path");
const fs = require("fs");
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

const DAY = 864e5;
const now = Date.now();
const istDate = (t) => new Date(t + 5.5 * 3600e3).toISOString().slice(0, 10);
const TODAY = istDate(now), TOMORROW = istDate(now + DAY), DAY3 = istDate(now + 2 * DAY);
const slot = (date, hourIst, x) => ({ dt: Math.floor((Date.parse(`${date}T00:00:00Z`) + (hourIst - 5.5) * 3600e3) / 1000), ...x });

// the fake OpenWeather: tomorrow wet, the day after hot and windy
let weatherCalls = 0;
const forecastBody = {
    city: { name: "Begur" },
    list: [
        ...[9, 12, 15].map((h) => slot(TOMORROW, h, { main: { temp: 27, temp_max: 28, temp_min: 24, humidity: 90 }, pop: 0.9, rain: { "3h": 8 }, wind: { speed: 4, gust: 6 }, weather: [{ description: "heavy intensity rain" }] })),
        ...[9, 12, 15].map((h) => slot(DAY3, h, { main: { temp: 41, temp_max: 42, temp_min: 30, humidity: 20 }, pop: 0, wind: { speed: 9, gust: 17 }, weather: [{ description: "clear sky" }] })),
    ],
};
// the fake Google Weather: hourly, two pages — tomorrow 9 am–3 pm, 4 mm an hour at 90%
let googleRefuses = false;
const gHour = (date, h, x) => ({ interval: { startTime: new Date(Date.parse(`${date}T00:00:00Z`) + (h - 5.5) * 3600e3).toISOString() }, temperature: { degrees: 26 }, relativeHumidity: 80, precipitation: { probability: { percent: 5 }, qpf: { quantity: 0 } }, wind: { speed: { value: 8 }, gust: { value: 14 } }, weatherCondition: { description: { text: "Cloudy" } }, ...x });
const gPage1 = [6, 7, 8].map((h) => gHour(TOMORROW, h, {}));
const gPage2 = [9, 10, 11, 12, 13, 14].map((h) => gHour(TOMORROW, h, { precipitation: { probability: { percent: 90 }, qpf: { quantity: 4 } }, weatherCondition: { description: { text: "Heavy rain" } } }));
const fakeWeather = () => new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
        if (req.url.startsWith("/v1/forecast/hours:lookup")) {
            if (!/key=g-test-key/.test(req.url)) { res.writeHead(400); return res.end("{}"); }
            if (googleRefuses) { res.writeHead(403, { "Content-Type": "application/json" }); return res.end(JSON.stringify({ error: { status: "PERMISSION_DENIED", message: "Permission denied on the service." } })); }
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify(/pageToken=p2/.test(req.url) ? { forecastHours: gPage2 } : { forecastHours: gPage1, nextPageToken: "p2" }));
        }
        if (req.url.startsWith("/maps/api/geocode/json")) {
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ status: "OK", results: [{ geometry: { location: { lat: 12.97, lng: 77.75 } }, address_components: [{ long_name: "Whitefield", types: ["sublocality", "political"] }] }] }));
        }
        weatherCalls++;
        res.writeHead(200, { "Content-Type": "application/json" });
        if (req.url.startsWith("/geo/1.0/zip")) return res.end(JSON.stringify({ zip: "560068", name: "Begur", lat: 12.88, lon: 77.62, country: "IN" }));
        return res.end(JSON.stringify(forecastBody));
    });
    srv.listen(0, "127.0.0.1", () => resolve({ srv, url: `http://127.0.0.1:${srv.address().port}` }));
});

(async () => {
    for (const k of ["GROQ_API_KEY", "AI_PROVIDER", "RAPIDROUTER_API_KEY", "OPENWEATHER_API_KEY", "GOOGLE_WEATHER_API_KEY", "TODAY_PUSH"]) delete process.env[k];
    const wx = await fakeWeather();
    process.env.OPENWEATHER_URL = wx.url;
    process.env.GOOGLE_WEATHER_URL = wx.url;
    process.env.GOOGLE_GEOCODE_URL = wx.url;
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = "mw_secret";
    process.env.SESSION_SECRET = "mw_session";
    process.env.NODE_ENV = "test";
    process.env.ALLOWED_ORIGINS = "";
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const LedgerEntry = require(path.join(REPO, "Model/LedgerEntry"));
    const PriceTrend = require(path.join(REPO, "Model/PriceTrend"));
    const MaterialIndex = require(path.join(REPO, "Model/MaterialIndex"));
    const ProjectNotification = require(path.join(REPO, "Model/ProjectNotification"));
    const wpi = require(path.join(REPO, "Utils/wpi"));
    const { pooledRates } = require(path.join(REPO, "Utils/marketPrices"));
    const { purgeSamples } = require(path.join(REPO, "Utils/marketDataScheduler"));
    const { todayFor } = require(path.join(REPO, "Utils/today"));
    const { weatherRun } = require(path.join(REPO, "Utils/todayScheduler"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log("\nMarket data & weather tests\n" + "=".repeat(60));

    console.log("\n--- the generated sample prices are gone ---");
    await PriceTrend.create([
        { material: "cement", price: 371, unit: "per 50kg bag", region: "national", source: "seed", recorded_at: new Date() },
        { material: "cement", price: 374, unit: "per 50kg bag", region: "national", source: "auto", recorded_at: new Date() },
        { material: "cement", price: 400, unit: "per 50kg bag", region: "national", source: "admin", recorded_at: new Date() },
    ]);
    // (the server's own start-up purge may already have run — check what is left, not the count)
    await purgeSamples();
    eq("purge removes the seeded and random-walk rows, keeps the one an admin typed", [await PriceTrend.countDocuments({ source: { $in: ["seed", "auto"] } }), await PriceTrend.countDocuments({ source: "admin" })], [0, 1]);
    eq("…and finds nothing the second time", await purgeSamples(), 0);
    const oldApi = await api.get("/api/price-trends/all-current");
    eq("the old price-trends API is gone", oldApi.status, 404);

    console.log("\n--- the official index (a real release) ---");
    const docs = wpi.parseRelease(fs.readFileSync(path.join(__dirname, "fixtures/wpi_monthly_index_202611.xlsx")), "202611");
    const at = (m, mo) => (docs.find((d) => d.material === m && d.month === mo) || {}).value;
    eq("OPC cement, Jul–Oct 2026", ["2026-07", "2026-08", "2026-09", "2026-10"].map((m) => at("cement", m)), [96.3, 95.6, 97.2, 98.1]);
    eq("mild steel bars, Jul → Oct 2026", [at("steel", "2026-07"), at("steel", "2026-10")], [85.3, 92.8]);
    eq("43 months (Apr 2023 – Oct 2026) for each of 9 materials", docs.length, 43 * 9);
    eq("month headers read as months", [wpi.monthKey("Oct-26"), wpi.monthKey("Apr-23"), wpi.monthKey("Level")], ["2026-10", "2023-04", null]);
    eq("the newest release is picked from the download page", wpi.latestFileIn('<a href="indx_download_2223/wpi_monthly_index_202610.xlsx">x</a> <a href="indx_download_2223/wpi_monthly_index_202611.xlsx">y</a>').url, "https://eaindustry.nic.in/indx_download_2223/wpi_monthly_index_202611.xlsx");
    await wpi.store(docs);
    await wpi.store(docs);   // a second load of the same release adds nothing
    eq("stored once, however often it is loaded", await MaterialIndex.countDocuments(), 43 * 9);
    const tr = await wpi.trendsFor();
    // steel: (92.8 − 85.3) / 85.3 = +8.8% in 3 months → rising; cement: (98.1 − 96.3) / 96.3 = +1.9% → steady
    eq("steel: +8.8% in 3 months → rising", [tr.steel.change_3m_pct, tr.steel.signal, tr.steel.month], [8.8, "rising", "2026-10"]);
    eq("cement: +1.9% in 3 months → steady", [tr.cement.change_3m_pct, tr.cement.signal], [1.9, "steady"]);
    eq("the last 12 months come with it", tr.cement.series.length, 12);

    console.log("\n--- builders' bills, pooled ---");
    const mk = async (name, phone) => User.create({ name, phone, pincode: "560001", role: "builder" });
    const A = await mk("A", "9830000001"), B = await mk("B", "9830000002"), C = await mk("C", "9830000003"), D = await mk("D", "9830000004");
    const site = (u, name, pincode, extra = {}) => Project.create({ builder_id: u._id, name, status: "active", pincode, area_sqft: 1000, floors: 1, ...extra });
    const SA = await site(A, "A site", "560076"), SB = await site(B, "B site", "560034"), SD = await site(D, "D site", "600001");
    const phase = (name, status, doneDaysAgo) => ({ name, status, ...(doneDaysAgo != null ? { completed_at: new Date(now - doneDaysAgo * DAY) } : {}) });
    // C's site is pouring its structure, with the foundation cast 3 days ago
    const SC = await site(C, "C site", "560068", { phases: [phase("Planning & Design", "completed", 60), phase("Foundation", "completed", 3), phase("Structure", "in_progress"), phase("Brickwork & Walls", "pending")] });
    const bill = (u, p, daysAgo, party, lines) => LedgerEntry.create({
        project_id: p._id, builder_id: u._id, direction: "out", category: "material_bill", status: "settled", occurred_on: new Date(now - daysAgo * DAY), party_name: party,
        amount_paise: lines.reduce((a, l) => a + l[1] * l[2] * 100, 0), amount: lines.reduce((a, l) => a + l[1] * l[2], 0),
        line_items: lines.map(([name, qty, rate, unit]) => ({ name, qty, unit, rate, rate_paise: rate * 100, amount: qty * rate, amount_paise: qty * rate * 100 })),
    });
    // the last 30 days — cement per bag: A 380 & 390 (385), B 400, C 420 & 430 (425), D 360 (Chennai)
    await bill(A, SA, 5, "Sri Cement", [["OPC cement", 50, 380, "bag"]]);
    await bill(A, SA, 12, "Sri Cement", [["OPC cement", 50, 390, "bag"], ["TMT 12mm", 500, 66, "kg"]]);
    await bill(B, SB, 8, "Balaji", [["PPC cement", 100, 400, "bags"], ["TMT bars", 300, 70, "kg"]]);
    await bill(C, SC, 3, "Ganesh Traders", [["cement 53 grade", 40, 420, "bag"]]);
    await bill(C, SC, 9, "Ganesh Traders", [["cement", 40, 430, "bag"], ["Red bricks", 4, 9000, "per 1000 nos"]]);
    await bill(D, SD, 6, "Chennai Cements", [["cement", 60, 360, "bag"]]);
    // the 30 days before — A 370, B 380, C 390
    await bill(A, SA, 45, "Sri Cement", [["cement", 50, 370, "bag"]]);
    await bill(B, SB, 40, "Balaji", [["cement", 50, 380, "bag"]]);
    await bill(C, SC, 50, "Ganesh Traders", [["cement", 50, 390, "bag"]]);

    const near = await pooledRates({ pincode: "560068" });
    // area 560: per-builder medians 385, 400, 425 → 400; before: 370, 380, 390 → 380 → +5.3%
    eq("cement near 560xxx: 3 builders, each counted once → ₹400", [near.cement.rate, near.cement.builders, near.cement.scope, near.cement.unit], [400, 3, "area", "bag"]);
    eq("…the spread across builders", [near.cement.low, near.cement.high], [385, 425]);
    eq("…up 5.3% on the 30 days before (380 → 400)", near.cement.change_pct, 5.3);
    check("steel from only 2 builders is not shown anywhere — it could be read back to them", !near.steel && !(await pooledRates({})).steel);
    check("bricks from 1 builder: not shown", !near.bricks);
    const chennai = await pooledRates({ pincode: "600001" });
    // one builder near 600 and in region 60 → falls back to India: 360, 385, 400, 425 → 392.5 → 393
    eq("Chennai has one builder → falls back to India (360, 385, 400, 425 → ₹393)", [chennai.cement.rate, chennai.cement.scope, chennai.cement.builders], [393, "india", 4]);
    check("no supplier or builder name leaves the pool", !JSON.stringify(near).match(/Sri Cement|Ganesh|Balaji|"A site"|9830/));

    console.log("\n--- what you pay ---");
    const rp = await api.get("/api/prices").set(tok(C));
    eq("GET /api/prices for C", rp.status, 200);
    const cem = rp.body.data.materials.find((m) => m.material === "cement");
    // C's own cement: 420, 430 and 390 (within 180 days) → median 420; near you 400 → +5%
    eq("C pays ₹420/bag — 5% over the ₹400 near them", [cem.yours.rate, cem.near.rate, cem.gap_pct], [420, 400, 5]);
    eq("…the verdict, in words, with what to do", [cem.verdict[0].tone, cem.verdict[0].text, cem.verdict[0].action],
        ["warn", "You pay ₹420/bag — 5% over builders near 560xxx (₹400/bag, 3 builders).", "Ask Ganesh Traders to match ₹400, or get another quote."]);
    eq("…and the official index says steady", cem.verdict[1].text, "Official index: steady over 3 months (+1.9%, to Oct 2026).");
    const st = rp.body.data.materials.find((m) => m.material === "steel");
    eq("steel: no pooled rate (2 builders), but the index says rising — buy now", [st.near, st.trend.signal, st.verdict.find((v) => /Official/.test(v.text)).action], [null, "rising", "Prices are rising — buy what your next stage needs now."]);
    check("what needs a decision comes first (overpaying, then rising)", rp.body.data.materials[0].material === "cement" && rp.body.data.materials[1].material === "steel", rp.body.data.materials.map((m) => m.material).join(","));
    eq("sources are named", Object.keys(rp.body.data.sources), ["yours", "near", "trend"]);
    const rates = await api.get("/api/materials/rates?pincode=560068").set(tok(C));
    eq("the materials rates endpoint now serves the pooled rate, not a sample", [rates.status, rates.body.data.items.map((i) => [i.material, i.price, i.source])], [200, [["cement", 400, "builders' bills"]]]);

    console.log("\n--- the estimate prices from builders near you, never a sample ---");
    const est = await api.post(`/api/projects/${SD._id}/estimate`).set(tok(D)).send({});
    const tilesLine = est.body.data.estimate.tiers.standard.lines.find((l) => /Tiles/i.test(l.material));
    eq("tiles (nobody's bills) fall back to the thumb rule, labelled typical", tilesLine.source, "typical");
    check("no line is priced from a 'market sample'", !JSON.stringify(est.body.data).includes("market sample"));

    console.log("\n--- weather at the site ---");
    const off = await api.get(`/api/projects/${SC._id}/weather`).set(tok(C));
    eq("without a key, weather is off — quietly", [off.status, off.body.data.configured], [200, false]);
    process.env.OPENWEATHER_API_KEY = "test-key";
    const w = await api.get(`/api/projects/${SC._id}/weather`).set(tok(C));
    eq("with a key: the site found by its PIN code", [w.status, w.body.data.place, w.body.data.stage], [200, "Begur", "Structure"]);
    const al = w.body.data.alerts;
    const rain = al.find((a) => a.kind === "rain"), heat = al.find((a) => a.kind === "heat"), wind = al.find((a) => a.kind === "wind"), cure = al.find((a) => a.kind === "curing");
    eq("rain tomorrow on a structure pour: don't pour", [rain.tone, rain.title, rain.why], ["bad", "Heavy rain tomorrow — don't pour structure concrete then", "24 mm of rain forecast, 90% chance, mostly 9 am–6 pm."]);
    eq("42 °C: hot-weather concreting, IS 7861 Part 1", [heat.tone, heat.title.startsWith("42°C"), heat.standard], ["bad", true, "IS 7861 (Part 1) — hot weather concreting; NDMA heat-wave guidelines"]);
    eq("gusts 61 km/h: stop work at height", [wind.tone, wind.title.startsWith("Gusts up to 61 km/h")], ["bad", true]);
    eq("the foundation cast 3 days ago: keep curing — 10 days with hot, dry days ahead (IS 456 cl. 13.5.1)", [cure.title, cure.standard], ["Keep curing foundation — day 4 of at least 10", "IS 456:2000 cl. 13.5.1 — at least 7 days (OPC); 10 days with blended cement or in hot, dry weather"]);
    const calls = weatherCalls;
    await api.get(`/api/projects/${SC._id}/weather`).set(tok(C));
    eq("asked again within 3 hours: no new call to OpenWeather", weatherCalls, calls);
    const bw = await api.get(`/api/projects/${SB._id}/weather`).set(tok(C));
    check("another builder can't read this site's weather endpoint", bw.status === 403 || bw.status === 404, `${bw.status}`);

    // a site at brickwork in the same town: rain means cover the walls, not "don't pour"
    const SW = await site(C, "C walls", "560068", { phases: [phase("Foundation", "completed", 40), phase("Structure", "completed", 20), phase("Brickwork & Walls", "in_progress")] });
    const ww = await api.get(`/api/projects/${SW._id}/weather`).set(tok(C));
    const wr = ww.body.data.alerts.find((a) => a.kind === "rain");
    eq("…at brickwork: cover fresh brickwork (a warning, not a stop)", [wr.tone, wr.title], ["warn", "Rain tomorrow — cover fresh brickwork"]);
    check("…and no hot-concreting advice for walls (heat is a team warning)", ww.body.data.alerts.filter((a) => a.kind === "heat").every((a) => a.tone === "warn" && !/concreting/.test(a.title)));

    console.log("\n--- a freezing week (like Leh in December) ---");
    const { alertsFor } = require(path.join(REPO, "Utils/siteWeather"));
    const coldDays = [TODAY, TOMORROW, DAY3].map((date, i) => ({ date, max: -10, min: [-23, -23, -15][i], rain_mm: 0, pop: 10, gust_kmh: 12, humidity: 50, wet_hours: [], span: 1, what: "Sunny" }));
    const pour = alertsFor({ phases: [phase("Foundation", "completed", 3), phase("Structure", "in_progress")] }, { days: coldDays }, { now });
    const colds = pour.alerts.filter((a) => a.kind === "cold");
    eq("three freezing days → one cold alert, the worst day first, the others named", [colds.length, colds[0].title, colds[0].why.endsWith("Also tomorrow and " + new Date(`${DAY3}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "long", timeZone: "UTC" }) + ".")], [1, "-23°C today — protect fresh concrete from cold", true]);
    const coldCure = pour.alerts.find((a) => a.kind === "curing");
    eq("curing in a freeze: no water — cover it and use a curing compound", [coldCure.tone, /Don't pond or spray water/.test(coldCure.do[0]), /Freezing/.test(coldCure.why)], ["warn", true, true]);
    const walls = alertsFor({ phases: [phase("Structure", "completed", 40), phase("Brickwork & Walls", "in_progress")] }, { days: coldDays }, { now });
    eq("brickwork in a freeze: frost warning for fresh mortar (good practice, no IS claimed)", [walls.alerts.length, walls.alerts[0] && walls.alerts[0].title, walls.alerts[0] && walls.alerts[0].standard], [1, "-23°C today — protect fresh mortar from frost", "Good site practice in cold weather"]);

    console.log("\n--- Google Weather (hourly), OpenWeather as the fallback ---");
    process.env.GOOGLE_WEATHER_API_KEY = "g-test-key";
    const SG = await site(C, "C Whitefield", "560066", { phases: [phase("Foundation", "completed", 40), phase("Structure", "in_progress")] });
    const gw = await api.get(`/api/projects/${SG._id}/weather`).set(tok(C));
    const grain = (gw.body.data.alerts || []).find((a) => a.kind === "rain");
    // 6 wet hours × 4 mm = 24 mm at 90%, 9 am to 3 pm (hourly slots: the last one ends at 3)
    eq("Google: found by PIN, both pages of hours read, the same rule fires", [gw.status, gw.body.data.source, gw.body.data.place, grain && grain.tone, grain && grain.why], [200, "Google Weather", "Whitefield", "bad", "24 mm of rain forecast, 90% chance, mostly 9 am–3 pm."]);
    googleRefuses = true;
    const SG2 = await site(C, "C Hoskote", "562114", { phases: [phase("Structure", "in_progress")] });
    const fb = await api.get(`/api/projects/${SG2._id}/weather`).set(tok(C));
    eq("Google refusing (API off / no billing) → OpenWeather answers instead", [fb.status, fb.body.data.source], [200, "OpenWeather"]);
    googleRefuses = false;
    const hl = await api.get("/api/weather/health");
    const hb = hl.body.data;
    eq("public health check: working, names the source, never the key", [hl.status, hb.configured, hb.working, typeof hb.source, JSON.stringify(hb).includes("g-test-key")], [200, true, true, "string", false]);
    check("…and reads the forecast for each sample stage (a pour tomorrow in heavy rain → don't pour)", (hb.alerts_by_stage.pouring_structure || []).some((a) => a.tone === "bad" && /don't pour/.test(a.title)), JSON.stringify(hb.alerts_by_stage));
    delete process.env.GOOGLE_WEATHER_API_KEY;
    const saved = process.env.OPENWEATHER_API_KEY;
    delete process.env.OPENWEATHER_API_KEY;
    eq("with no weather key, the health check says so", (await api.get("/api/weather/health")).body.data.configured, false);
    process.env.OPENWEATHER_API_KEY = saved;

    console.log("\n--- Today and the push ---");
    const t = await todayFor(C._id);
    const wi = t.items.find((i) => i.kind === "weather" && i.site && i.site.name === "C site");
    eq("Today leads C's site with the weather, with what to do and the standard", [!!wi, wi && wi.tone, wi && wi.action.type, wi && Array.isArray(wi.detail)], [true, "bad", "site_weather", true]);
    const pi = t.items.find((i) => i.kind === "price");
    eq("…and steel rising while a site is at Structure: buy now", pi && pi.title, "Steel prices are rising — buy for the next stage now");
    const run = await weatherRun({ now, force: true });
    const pushed = await ProjectNotification.find({ user_id: C._id, kind: "warning" }).lean();
    check("the urgent weather push goes to C, once per site", run.sent >= 1 && pushed.some((n) => /C site: /.test(n.title)), JSON.stringify(run));
    const before = await ProjectNotification.countDocuments({ user_id: C._id, kind: "warning" });
    await weatherRun({ now, force: true });
    eq("…a second run sends nothing more", await ProjectNotification.countDocuments({ user_id: C._id, kind: "warning" }), before);

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); wx.srv.close(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
