/**
 * Plans drawn as finished sheets (Utils/planRender) and the plan-sheet endpoint.
 *
 *   node tests/plan_render.test.js
 *
 * What must hold, on many kinds of plan: walls have real thickness with every door and
 * window cut out; furniture stays inside its room, never on another piece and never in a
 * door's swing; the dimension chains add up to the overall size; areas add up; every style
 * draws without a broken number and without anything the phone can't draw; metric is in
 * millimetres; an old plan (no door swings, no stair design) still draws; the endpoint
 * serves every style to anyone on the project and to no one else.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
process.env.TZ = "UTC";

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = "") => (c ? ok(n) : bad(n, d));
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

const { planBuilding, drawBuilding } = require(path.join(REPO, "Utils/planBuilding"));
const R = require(path.join(REPO, "Utils/planRender"));
const I = require(path.join(REPO, "Utils/planIso"));

const BRIEFS = [
    ["2BHK, north facing, open kitchen", "house", 1, "North", 20, 28, 25, 35],
    ["3BHK with pooja room and parking, east facing", "house", 2, "East", 24, 34, 30, 40],
    ["4BHK duplex with study, pooja, two car parking, vastu, south facing", "duplex", 2, "South", 34, 52, 40, 60],
    ["1BHK flat", "flat", 1, "West", 22, 26, 22, 26],
    ["2BHK flat with balcony", "flat", 1, "East", 28, 32, 28, 32],
    ["3BHK house with sitout, utility, store", "house", 2, "North", 30, 45, 30, 50],
    ["G+2 house, 2BHK each floor", "house", 3, "West", 22, 38, 25, 40],
];
const plans = [];
for (const [brief, type, floors, facing, w, d, pw, pd] of BRIEFS) {
    const p = planBuilding({ brief, type, floors, facing, fpWidth: w, fpDepth: d });
    drawBuilding(p, { fpWidth: w, fpDepth: d, plotWidth: pw, plotDepth: pd, facing }).forEach((fl) => plans.push({ name: `${brief.slice(0, 22)} · ${fl.label.slice(0, 14)}`, g: fl.geometry, plot: { width: pw, depth: pd } }));
}

/** A tiny well-formedness check: every opened tag is closed in order. */
function balanced(svg) {
    const stack = [];
    for (const m of svg.matchAll(/<(\/?)([a-zA-Z]+)[^>]*?(\/?)>/g)) {
        const [, close, tag, self] = m;
        if (self) continue;
        if (close) { if (stack.pop() !== tag) return false; } else stack.push(tag);
    }
    return stack.length === 0;
}
const ftOf = (t) => { const m = /^(\d+)'-(\d+)"$/.exec(t); return m ? Number(m[1]) + Number(m[2]) / 12 : NaN; };
const overlap = (a, b, m = 0) => a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.d + m && a.y + a.d + m > b.y;

(async () => {
    console.log("\nPlan render tests\n" + "=".repeat(60));
    console.log(`(${plans.length} floors from ${BRIEFS.length} briefs)`);

    console.log("\n--- walls ---");
    for (const { name, g } of plans.slice(0, 4)) {
        const walls = R.wallsOf(g);
        check(`${name}: the four outer walls`, walls.filter((w) => w.ext).length === 4);
        check(`${name}: partitions only inside`, walls.filter((w) => !w.ext).every((w) => w.at > 0.05 && w.at < (w.o === "h" ? g.depth : g.width) - 0.05));
    }

    console.log("\n--- furniture ---");
    let pieces = 0, outside = 0, clash = 0, inSwing = 0, rooms = 0, furnished = 0;
    for (const { name, g } of plans) {
        for (const r of g.rooms) {
            const items = R.furnish(r, g);
            if (!["passage", "stairs"].includes(r.type)) { rooms++; if (items.length) furnished++; }
            pieces += items.length;
            for (const it of items) {
                const b = it.box;
                if (b.x < r.x - 0.01 || b.y < r.y - 0.01 || b.x + b.w > r.x + r.w + 0.01 || b.y + b.d > r.y + r.d + 0.01) { outside++; console.log(`      outside: ${name} ${r.name} ${it.piece}`); }
            }
            const solid = items.filter((x) => !x.under);
            for (let i = 0; i < solid.length; i++) for (let j = i + 1; j < solid.length; j++) if (overlap(solid[i].box, solid[j].box, -0.02)) { clash++; console.log(`      clash: ${name} ${r.name} ${solid[i].piece}/${solid[j].piece}`); }
            // a door swinging into a dry room: nothing in its square
            if (!["bathroom", "toilet", "utility", "pooja", "store", "dress", "kitchen"].includes(r.type)) {
                for (const d of g.doors || []) {
                    if (d.open || d.kind === "gap" || d.kind === "opening" || !d.into) continue;
                    const L = d.b - d.a;
                    let sq = null;
                    if (d.o === "h" && d.b > r.x && d.a < r.x + r.w) {
                        if (Math.abs(d.at - r.y) < 0.2 && d.into === 1) sq = { x: d.a, y: r.y, w: L, d: L };
                        if (Math.abs(d.at - r.y - r.d) < 0.2 && d.into === -1) sq = { x: d.a, y: r.y + r.d - L, w: L, d: L };
                    } else if (d.o === "v" && d.b > r.y && d.a < r.y + r.d) {
                        if (Math.abs(d.at - r.x) < 0.2 && d.into === 1) sq = { x: r.x, y: d.a, w: L, d: L };
                        if (Math.abs(d.at - r.x - r.w) < 0.2 && d.into === -1) sq = { x: r.x + r.w - L, y: d.a, w: L, d: L };
                    }
                    if (sq) for (const it of solid) if (overlap(it.box, sq, -0.05)) { inSwing++; console.log(`      in a swing: ${name} ${r.name} ${it.piece}`); }
                }
            }
        }
    }
    check(`${pieces} pieces placed`, pieces > 150, String(pieces));
    eq("every piece inside its room", outside, 0);
    eq("no piece on another", clash, 0);
    eq("nothing in a door's swing (dry rooms)", inSwing, 0);
    check(`rooms furnished: ${furnished} of ${rooms}`, furnished / rooms >= 0.97, `${furnished}/${rooms}`);

    console.log("\n--- every style, every plan ---");
    let broken = 0, unsafe = 0, unbalanced = 0, n = 0;
    for (const { name, g, plot } of plans) {
        for (const style of R.STYLE_KEYS) {
            const out = R.renderPlan(g, { style, floorLabel: "Ground floor", plot, project: "Test" });
            n++;
            if (/NaN|undefined|Infinity/.test(out.svg)) { broken++; console.log(`      broken number: ${name} ${style}`); }
            if (/<pattern|<marker|<filter|<style|dominant-baseline|<clipPath/i.test(out.svg)) { unsafe++; console.log(`      unsafe: ${name} ${style}`); }
            if (!balanced(out.svg)) { unbalanced++; console.log(`      unbalanced: ${name} ${style}`); }
        }
    }
    check(`${n} sheets drawn`, n === plans.length * 7);
    eq("no broken number", broken, 0);
    eq("nothing the phone can't draw (no pattern/marker/filter/CSS)", unsafe, 0);
    eq("every sheet well-formed", unbalanced, 0);
    check("seven styles", R.STYLE_KEYS.join(",") === "technical,colored,furnished,blueprint,monochrome,hand,watercolor", R.STYLE_KEYS.join(","));

    console.log("\n--- numbers ---");
    const { g: g0 } = plans[1];
    const sheet = R.renderPlan(g0, { style: "technical" });
    eq("carpet area = the rooms added up", sheet.carpet_sqft, Math.round(g0.rooms.reduce((a, r) => a + r.w * r.d, 0)));
    eq("built-up area = the footprint", sheet.builtup_sqft, Math.round(g0.width * g0.depth));
    const unesc = (x) => x.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
    const dims = [...unesc(sheet.svg.split('<g id="A-DIMS">')[1].split("</g>")[0]).matchAll(/>([0-9]+'-[0-9]+")</g)].map((m) => m[1]);
    check("the overall width on the top and bottom chains", dims.filter((t) => t === R.ftIn(g0.width)).length >= 2, dims.join(" "));
    check("the overall depth on the left and right chains", dims.filter((t) => t === R.ftIn(g0.depth)).length >= 2);
    // the room chain along the bottom adds up to the width
    const breaksBottom = [...new Set([0, g0.width, ...g0.rooms.filter((r) => r.y < 0.06).flatMap((r) => [r.x, r.x + r.w])])].sort((a, b) => a - b);
    const sum = breaksBottom.slice(1).reduce((a, b, i) => a + (b - breaksBottom[i]), 0);
    check("the bottom room chain adds up to the overall width", Math.abs(sum - g0.width) < 0.01);
    check("each chain label is a real wall length", dims.every((t) => Number.isFinite(ftOf(t))));
    const metric = R.renderPlan(g0, { style: "technical", units: "metric" });
    check("metric: lengths in millimetres", metric.svg.includes(`>${Math.round((g0.width * 304.8) / 10) * 10}<`) && /All dimensions in millimetres/.test(metric.svg));
    check("metric: areas in m²", /m²/.test(metric.svg) && !/sq ft/.test(metric.svg.split('<g id="A-ANNO">')[1].split("</g>")[0]));
    check("room names and areas on the sheet", g0.rooms.every((r) => sheet.svg.includes(r.name.replace(/&/g, "&amp;")) || sheet.svg.includes(r.name.replace(/^Common\s+/i, "").replace(/^./, (c) => c.toUpperCase()))));
    check("the CAD layers are grouped", ["A-WALL", "A-DOOR", "A-GLAZ", "A-FURN", "A-DIMS", "A-ANNO"].every((k) => sheet.svg.includes(`id="${k}"`)));
    check("a title block, scale bar and north arrow", /id="titleblock"/.test(sheet.svg) && /id="scale"/.test(sheet.svg) && /id="north"/.test(sheet.svg));
    const bare = R.renderPlan(g0, { style: "furnished", furniture: false });
    check("furniture can be switched off", !/<g transform="translate/.test(bare.svg.split('<g id="A-FURN">')[1] || ""));

    console.log("\n--- an old plan ---");
    const old = { ...g0, doors: g0.doors.map(({ kind, into, ...d }) => d), stair: undefined, facing: undefined };
    const oldSheet = R.renderPlan(old, { style: "furnished" });
    check("a plan saved before door swings were kept still draws", !/NaN|undefined/.test(oldSheet.svg) && oldSheet.svg.length > 5000);

    console.log("\n--- the 3D cutaway ---");
    {
        let broken = 0, unsafe = 0, malformed = 0, n = 0;
        for (const { name, g } of plans) for (const view of [0, 1, 2, 3]) {
            const v = I.isoSvg(g, { view, title: "T", floorLabel: "F" });
            n++;
            if (/NaN|undefined|Infinity/.test(v.svg)) { broken++; console.log(`      broken: ${name} view ${view}`); }
            if (/<pattern|<marker|<filter|<style|dominant-baseline|<clipPath/i.test(v.svg)) unsafe++;
            if (!balanced(v.svg)) malformed++;
        }
        eq(`every floor from all four corners (${n}) has no broken number`, broken, 0);
        eq("nothing the phone can't draw", unsafe, 0);
        eq("well-formed", malformed, 0);
        const g = plans[1].g;
        const v0 = I.isoSvg(g, { view: 0 }), v6 = I.isoSvg(g, { view: 6 });
        eq("a view past 3 wraps round", v6.view, 2);
        check("every room is named on its floor", g.rooms.filter((r) => r.type !== "stairs").every((r) => v0.svg.includes(`>${r.name.replace(/&/g, "&amp;")}<`)));
        check("windows show as glass", /fill-opacity="0.38"/.test(v0.svg));
        const polys = (svg) => (svg.match(/<polygon/g) || []).length;
        check("doors stand open (a leaf for every door)", polys(v0.svg) > polys(I.isoSvg({ ...g, doors: g.doors.map((d) => ({ ...d, kind: "opening" })) }, { view: 0 }).svg));
        check("a north arrow from the plot's facing", />N</.test(I.isoSvg({ ...g, facing: "East" }, {}).svg));
        // walls are one union of blocks: no two overlap
        const wb = I.wallBlocks(g);
        check("wall blocks never overlap", wb.every((a, i) => wb.every((b, j) => j <= i || a.x1 <= b.x0 + 1e-6 || b.x1 <= a.x0 + 1e-6 || a.y1 <= b.y0 + 1e-6 || b.y1 <= a.y0 + 1e-6)));
        // the depth order puts a box behind another first
        const ord = I.depthOrder([{ id: "front", x0: 0, x1: 2, y0: 0, y1: 1, z0: 0, z1: 3 }, { id: "back", x0: 0, x1: 2, y0: 2, y1: 3, z0: 0, z1: 3 }], (x, y, z) => [x - (10 - y), x + (10 - y) - z]);
        eq("back to front", ord.map((b) => b.id), ["back", "front"]);
        const bare = I.isoSvg(g, { view: 0, furniture: false });
        check("furniture adds to the picture, and can be left out", bare.svg.length < v0.svg.length * 0.8);
        // a quarter turn swaps the footprint: a turned rect stays inside the turned footprint
        const rr = I.rotRect({ x0: 1, x1: 4, y0: 2, y1: 7 }, 1, 20, 30);
        check("a quarter turn keeps a rect inside the turned footprint", rr.x0 >= 0 && rr.x1 <= 30 && rr.y0 >= 0 && rr.y1 <= 20 && Math.abs((rr.x1 - rr.x0) - 5) < 1e-9 && Math.abs((rr.y1 - rr.y0) - 3) < 1e-9);
        const r4 = I.rotRect({ x0: 1, x1: 4, y0: 2, y1: 7 }, 4, 20, 30);
        check("four quarter turns come back", [r4.x0, r4.x1, r4.y0, r4.y1].every((v, i) => Math.abs(v - [1, 4, 2, 7][i]) < 1e-9), JSON.stringify(r4));
        const old = { ...g, doors: g.doors.map(({ kind, into, ...d }) => d), stair: undefined, facing: undefined };
        check("an old plan draws in 3D too", !/NaN|undefined/.test(I.isoSvg(old, {}).svg));
    }

    console.log("\n--- the endpoint ---");
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const request = require("supertest");
    const jwt = require("jsonwebtoken");
    const mongoose = require("mongoose");
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    Object.assign(process.env, { URL: mongo.getUri(), SECRET: "pr_secret", SESSION_SECRET: "pr_session", NODE_ENV: "test", ALLOWED_ORIGINS: "" });
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const AiArtifact = require(path.join(REPO, "Model/AiArtifact"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });
    const B = await User.create({ name: "Sri Sai Constructions", phone: "9720000001", pincode: "560001", role: "builder" });
    const O = await User.create({ name: "Owner", phone: "9720000002", pincode: "560001", role: "client" });
    const X = await User.create({ name: "Other", phone: "9720000003", pincode: "560001", role: "builder" });
    const pr = await Project.create({ builder_id: B._id, client_id: O._id, name: "Rajesh Villa", floors: 2, status: "active" });
    await AiArtifact.create({ project_id: pr._id, user_id: B._id, kind: "floor_plan", input: { facing: "East" },
        result: { type: "house", plot: { width_ft: 30, depth_ft: 40 }, floors: plans.slice(1, 3).map((p, i) => ({ label: i ? "First floor" : "Ground floor", svg: "<svg/>", rooms: [], geometry: p.g })) } });
    const P = `/api/projects/${pr._id}/ai/plan-sheet`;
    for (const style of R.STYLE_KEYS) {
        const r = await api.get(`${P}?style=${style}`).set(tok(B));
        check(`style ${style}: drawn`, r.status === 200 && r.body.data.style === style && r.body.data.svg.startsWith("<svg") && r.body.data.svg.includes("Rajesh Villa"));
    }
    const r1 = await api.get(`${P}?floor=1&units=metric&style=technical`).set(tok(B));
    check("the first floor, in millimetres", r1.status === 200 && r1.body.data.floor === 1 && r1.body.data.units === "metric" && /millimetres/.test(r1.body.data.svg));
    check("it lists the floors and the styles", r1.body.data.floors.length === 2 && r1.body.data.styles.length === 8);
    const r3 = await api.get(`${P}?style=isometric&view=1&floor=1`).set(tok(B));
    check("the 3D cutaway, from the right side, first floor", r3.status === 200 && r3.body.data.style === "isometric" && r3.body.data.view === 1 && r3.body.data.floor === 1 && /3D cutaway/.test(r3.body.data.svg) && /Rajesh Villa/.test(r3.body.data.svg));
    check("the Vastu check comes with the sheet", r1.body.data.vastu && typeof r1.body.data.vastu.score === "number" && Array.isArray(r1.body.data.vastu.rooms));
    check("an upper floor's check has no main door", r1.body.data.vastu && r1.body.data.vastu.entrance === null);
    const rg = await api.get(`${P}?grid=1`).set(tok(B));
    check("the Vastu grid on request", rg.status === 200 && /id="vastu-grid"/.test(rg.body.data.svg) && rg.body.data.grid === true);
    check("and with the 3D view", r3.body.data.vastu && typeof r3.body.data.vastu.score === "number");
    check("the owner sees the 3D too", (await api.get(`${P}?style=isometric`).set(tok(O))).status === 200);
    check("the builder's name is in the title block", /Sri Sai Constructions/.test(r1.body.data.svg));
    eq("an unknown style falls back to furnished", (await api.get(`${P}?style=neon`).set(tok(B))).body.data.style, "furnished");
    check("the owner reads it too", (await api.get(P).set(tok(O))).status === 200);
    check("another builder can't", [403, 404].includes((await api.get(P).set(tok(X))).status));
    const p2 = await Project.create({ builder_id: B._id, name: "Empty", floors: 1, status: "active" });
    eq("no plan yet → 404", (await api.get(`/api/projects/${p2._id}/ai/plan-sheet`).set(tok(B))).status, 404);

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (failures.length) { console.log("\nFailures:"); failures.forEach(([nm, d]) => console.log(`  - ${nm}: ${d}`)); }
    await mongoose.disconnect();
    await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
