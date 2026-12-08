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
// …and its 10-day forecast: tomorrow 24 mm at 90%, the rest dry
const gDay = (date, x = {}) => { const [y, m, d] = date.split("-").map(Number); return { displayDate: { year: y, month: m, day: d }, maxTemperature: { degrees: 29 }, minTemperature: { degrees: 19 }, daytimeForecast: { precipitation: { probability: { percent: 10 }, qpf: { quantity: 0 } }, wind: { speed: { value: 10 }, gust: { value: 18 } }, weatherCondition: { type: "PARTLY_CLOUDY", description: { text: "Partly cloudy" } }, thunderstormProbability: 0 }, nighttimeForecast: { precipitation: { probability: { percent: 10 }, qpf: { quantity: 0 } } }, ...x }; };
const gDays = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
    const date = istDate(now + i * DAY);
    return i === 1 ? gDay(date, { daytimeForecast: { precipitation: { probability: { percent: 90 }, qpf: { quantity: 24 } }, wind: { speed: { value: 12 }, gust: { value: 22 } }, weatherCondition: { type: "HEAVY_RAIN", description: { text: "Heavy rain" } }, thunderstormProbability: 20 } }) : gDay(date);
});
// the official alert feed (SACHET): the real files, saved from 7 Dec 2026
const fixture = (n) => fs.readFileSync(path.join(__dirname, "fixtures", n), "utf8");
const fakeWeather = () => new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
        if (req.url.startsWith("/sachet/feed")) { res.writeHead(200); return res.end(fixture("sachet_feed.html")); }
        if (req.url === "/sachet/FetchXMLFile?identifier=1796649141362010") { res.writeHead(200); return res.end(fixture("sachet_cap.xml")); }
        if (req.url === "/sachet/FetchPolygonXMLFile?identifier=1796649141362010") { res.writeHead(200); return res.end(fixture("sachet_polygon.xml")); }
        if (req.url.startsWith("/sachet/")) { res.writeHead(404); return res.end(""); }
        if (req.url.startsWith("/v1/forecast/days:lookup")) {
            if (!/key=g-test-key/.test(req.url)) { res.writeHead(400); return res.end("{}"); }
            if (googleRefuses) { res.writeHead(403, { "Content-Type": "application/json" }); return res.end(JSON.stringify({ error: { status: "PERMISSION_DENIED", message: "Permission denied on the service." } })); }
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ forecastDays: gDays }));
        }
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
    process.env.SACHET_FEED_URL = `${wx.url}/sachet/feed`;
    process.env.SACHET_BASE_URL = `${wx.url}/sachet`;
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
    // the bundled real release fills an empty table (a server that can't reach the government site still shows the index)
    await MaterialIndex.deleteMany({});
    const seeded = await wpi.seedIfEmpty();
    eq("an empty index is filled from the bundled October 2026 release", [seeded.seeded, await MaterialIndex.countDocuments()], [true, 43 * 9]);
    eq("…and never over an index that has data", (await wpi.seedIfEmpty()).seeded, false);
    const ph = await api.get("/api/prices/health");
    eq("public status: rows and the latest month, no login", [ph.status, ph.body.data.rows, ph.body.data.latest_month], [200, 43 * 9, "2026-10"]);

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
    eq("asked again the same day: no new call (one fetch a place a day)", weatherCalls, calls);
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
    // no PIN code field: the PIN written in the address, else the address itself
    const SA1 = await site(C, "C address pin", "", { address: "Plot 4, Sai Layout, Whitefield, Bengaluru 560066", phases: [phase("Structure", "in_progress")] });
    const SA2 = await site(C, "C address only", "", { address: "Plot 9, Hope Farm Junction, Whitefield, Bengaluru", phases: [phase("Structure", "in_progress")] });
    const wa1 = await api.get(`/api/projects/${SA1._id}/weather`).set(tok(C));
    const wa2 = await api.get(`/api/projects/${SA2._id}/weather`).set(tok(C));
    eq("a site with no PIN field is found from the PIN in its address, or from the address itself", [wa1.body.data.located, wa2.body.data.located, wa2.body.data.place], [true, true, "Whitefield"]);
    const SA3 = await site(C, "C nothing", "", { address: "", phases: [phase("Structure", "in_progress")] });
    eq("…and one with neither says what to add", [(await api.get(`/api/projects/${SA3._id}/weather`).set(tok(C))).body.data.located], [false]);
    await Project.updateMany({ _id: { $in: [SA1._id, SA2._id, SA3._id] } }, { $set: { is_delete: 1 } });   // keep Today's list below as it was
    googleRefuses = true;
    const SG2 = await site(C, "C Hoskote", "562114", { phases: [phase("Structure", "in_progress")] });
    const fb = await api.get(`/api/projects/${SG2._id}/weather`).set(tok(C));
    eq("Google refusing (API off / no billing) → OpenWeather answers instead", [fb.status, fb.body.data.source], [200, "OpenWeather"]);
    googleRefuses = false;
    const hl = await api.get("/api/weather/health");
    const hb = hl.body.data;
    eq("public health check: working, names the source, never the key", [hl.status, hb.configured, hb.working, typeof hb.source, JSON.stringify(hb).includes("g-test-key")], [200, true, true, "string", false]);
    check("…and reads the forecast for each sample stage (a pour tomorrow in heavy rain → don't pour)", (hb.by_stage.pouring_structure.alerts || []).some((a) => a.tone === "bad" && /don't pour/.test(a.title)) && /stop/.test(hb.by_stage.pouring_structure.tomorrow.verdict), JSON.stringify(hb.by_stage));
    delete process.env.GOOGLE_WEATHER_API_KEY;
    const saved = process.env.OPENWEATHER_API_KEY;
    delete process.env.OPENWEATHER_API_KEY;
    eq("with no weather key, the health check says so", (await api.get("/api/weather/health")).body.data.configured, false);
    process.env.OPENWEATHER_API_KEY = saved;

    console.log("\n--- weather as work: hours, days, the best window, the best days ---");
    const { workPlan, forecastEvents, activityOf } = require(path.join(REPO, "Utils/workWeather"));
    eq("the stage decides the work", ["Structure", "Brickwork & Walls", "Plastering", "Painting & Finishing", "Flooring & Tiling", "Foundation", "Handover"].map((s) => activityOf(s).key), ["concrete", "masonry", "plaster", "finishing", "flooring", "concrete", "general"]);
    // today: dry and 28 °C till 11, 36 °C noon–2, rain 2–6 pm
    const hrs = [];
    for (let h = 0; h < 24; h++) hrs.push({ date: TODAY, hour: h, temp: h < 11 ? 28 : 36, pop: h >= 14 && h < 18 ? 80 : 10, rain: h >= 14 && h < 18 ? 3 : 0, gust: 15, thunder: 0, humidity: 60 });
    const dys = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ({ date: istDate(now + i * DAY), max: 31, min: 21, rain_mm: 0, pop: 10, gust_kmh: 18, wind_kmh: 10, thunder: 0, humidity: 60 }));
    dys[0] = { ...dys[0], max: 36, rain_mm: 12, pop: 80 };           // today: the afternoon rain
    dys[3] = { ...dys[3], rain_mm: 70, pop: 95 };                    // heavy rain (IMD: 64.5–115.5)
    dys[4] = { ...dys[4], rain_mm: 120, pop: 95 };                   // very heavy (115.6–204.4), the next day
    dys[6] = { ...dys[6], max: 46 };                                 // heat wave (45+)
    dys[8] = { ...dys[8], wind_kmh: 65, gust_kmh: 95 };              // cyclone-strength wind (62+)
    const wp = workPlan("Structure", { days: dys, hours: hrs }, { now });
    eq("today, for a pour: stop (rain) — but there is a window: pour only 6 am–2 pm", [wp.today.verdict, wp.today.label, wp.today.window && wp.today.window.label], ["stop", "Pour only 6 am–2 pm", "6 am–2 pm"]);
    eq("every working hour judged: 6 am go, noon care (hot), 3 pm stop (rain)", [6, 12, 15].map((h) => wp.today.hours.find((x) => x.hour === h).verdict), ["go", "care", "stop"]);
    eq("ten days, each with a verdict for the pour", [wp.days.length, wp.days[1].verdict, wp.days[1].label, wp.days[3].verdict, wp.days[6].verdict], [10, "go", "Good to pour", "stop", "stop"]);
    check("the best days to pour are the clear ones", wp.best_days.length >= 3 && wp.best_days_text.startsWith("Best days to pour: tomorrow"), wp.best_days_text);
    const kinds = wp.events.map((e) => e.kind);
    check("big events in IMD's categories: very heavy rain, heat wave, cyclone-strength wind", ["rain_very_heavy", "heat_wave", "cyclone_wind"].every((k) => kinds.includes(k)) && kinds.includes("rain_heavy"), kinds.join(","));
    eq("the cyclone-strength wind says what to do and where the category comes from", [wp.events.find((e) => e.kind === "cyclone_wind").tone, wp.events.find((e) => e.kind === "cyclone_wind").why], ["bad", "62 km/h or more sustained (IMD: cyclonic storm strength)"]);
    const two = forecastEvents([{ date: TODAY, rain_mm: 80, max: 30, min: 20, gust_kmh: 10, wind_kmh: 5, thunder: 0 }, { date: TOMORROW, rain_mm: 90, max: 30, min: 20, gust_kmh: 10, wind_kmh: 5, thunder: 0 }], TODAY);
    eq("two heavy-rain days in a row are one event", [two.length, two[0].when, two[0].peak], [1, "today – tomorrow", "90 mm"]);
    const paint = workPlan("Painting & Finishing", { days: dys, hours: hrs }, { now });
    eq("the same sky reads differently for exterior paint: today is off", [paint.activity.noun, paint.today.verdict], ["exterior painting", "stop"]);

    console.log("\n--- official warnings (IMD / SDMA via NDMA SACHET), matched by the site's location ---");
    const { refreshOfficial, alertsAt } = require(path.join(REPO, "Utils/officialAlerts"));
    // the saved warning: IMD Guwahati, thunderstorm with lightning over four Assam districts, 6:39–9:39 pm on 7 Dec
    const then = Date.parse("2026-12-07T19:30:00+05:30");
    const r1 = await refreshOfficial({ states: ["Assam"], now: then, force: true });
    eq("the feed is read: 100 warnings listed, the Assam one stored with its area", [r1.in_feed, r1.added >= 1, r1.polygons], [100, true, 1]);
    const jorhat = await alertsAt(26.75, 94.21, { now: then });
    eq("a site in Jorhat is inside the warning", [jorhat.length, jorhat[0] && jorhat[0].title, jorhat[0] && jorhat[0].tone, jorhat[0] && jorhat[0].source], [1, "Thunderstorm with Lightning", "warn", "Assam-SDMA (via NDMA SACHET)"]);
    check("…with what to do for lightning", jorhat[0] && /metal scaffolding/.test(jorhat[0].do.join(" ")), JSON.stringify(jorhat[0] && jorhat[0].do));
    eq("a site in Dibrugarh (not one of the four districts) is not", (await alertsAt(27.47, 94.91, { now: then })).length, 0);
    eq("nor is Bengaluru", (await alertsAt(12.97, 77.59, { now: then })).length, 0);
    eq("after 9:39 pm the warning has ended", (await alertsAt(26.75, 94.21, { now: Date.parse("2026-12-07T22:00:00+05:30") })).length, 0);
    const r2 = await refreshOfficial({ states: ["Assam"], now: then + 60e3, force: true });
    eq("read again: nothing new is fetched twice", r2.added, 0);

    console.log("\n--- Today and the push ---");
    const t = await todayFor(C._id);
    const wi = t.items.find((i) => i.kind === "weather" && i.site && i.site.name === "C site");
    eq("Today leads C's site with the weather, with what to do and the standard", [!!wi, wi && wi.tone, wi && wi.action.type, wi && Array.isArray(wi.detail)], [true, "bad", "site_weather", true]);
    const pi = t.items.find((i) => i.kind === "price");
    eq("…and steel rising while a site is at Structure: buy now", pi && pi.title, "Steel prices are rising — buy for the next stage now");
    const run = await weatherRun({ now, force: true });
    const pushed = await ProjectNotification.find({ user_id: C._id, kind: "warning" }).lean();
    // C has several sites with weather trouble — one notification, naming the worst and counting the rest
    eq("one weather notification a day per account, however many sites", [pushed.length, /: /.test(pushed[0] && pushed[0].title), /more site/.test((pushed[0] && pushed[0].body) || "")], [1, true, true]);
    await weatherRun({ now, force: true });
    eq("…a second run the same day sends nothing more", await ProjectNotification.countDocuments({ user_id: C._id, kind: "warning" }), 1);

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); wx.srv.close(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
