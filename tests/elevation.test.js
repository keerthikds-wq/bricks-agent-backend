/**
 * Elevations: every Indian style dressed onto real plans (Utils/elevation),
 * and choosing one from the picker, a description or a photo.
 *
 *   node tests/elevation.test.js
 *
 * What must hold for every style on every plan: the geometry is sound; nothing
 * opaque ever covers a window; a sloped roof has no terrace and no flight up to
 * one; the plan, its walls and the walk are untouched; and nothing from a
 * description or a photo can put anything outside the fixed lists in the scene.
 */
const path = require("path");
const REPO = path.join(__dirname, "..");
process.env.TZ = "UTC";

const E = require(path.join(REPO, "Utils/elevation"));
const { dollhouse } = require(path.join(REPO, "Utils/dollhouse"));
const { all } = require(path.join(REPO, "eval/wadi/sampleBuildings"));

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = "") => (c ? ok(n) : bad(n, d));
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

const boxesOf = (s) => { const out = []; JSON.stringify(s, (k, v) => { if (Array.isArray(v) && v.length === 7 && typeof v[6] === "string" && v.slice(0, 6).every((n) => typeof n === "number")) out.push(v); return v; }); return out; };
const shapesOf = (s) => [...s.roof.shapes, ...s.floors.flatMap((F) => [...(F.shapes || []), ...Object.values(F.facadeShapes || {}).flat()])];
const OPAQUE = new Set(["stone", "brick", "wood", "laterite", "acp", "accent", "trim", "column", "fascia", "ext", "plinth", "coping", "roofTile"]);
const overlap = (a0, a1, b0, b1) => Math.min(a1, b1) - Math.max(a0, b0) > 0.15;

(async () => {
    console.log("\nElevation tests\n" + "=".repeat(60));
    const plans = all().filter((b) => b.kind !== "flat");
    check("there are real house plans to dress", plans.length >= 2, String(plans.length));
    eq("sixteen styles", E.STYLES.length, 16);
    check("every style has a name, a region, a line and three colours", E.catalogue().every((c) => c.name && c.region && c.blurb && c.colors.length === 3 && c.colors.every((x) => /^#[0-9a-f]{6}$/i.test(x))));

    console.log("\n--- every style on every plan ---");
    for (const b of plans) {
        const plain = dollhouse(b.floors, { kind: b.kind, plot: b.plot, setbacks: b.setbacks });
        for (const st of E.STYLES) {
            const s = E.sceneFor(b.floors, { kind: b.kind, plot: b.plot, setbacks: b.setbacks, name: b.name }, { style: st.id });
            const tag = `${b.name} · ${st.name}`;
            const boxes = boxesOf(s);
            const bad1 = boxes.find((x) => !x.slice(0, 6).every(Number.isFinite) || x[3] < x[0] || x[4] < x[1] || x[5] < x[2]);
            const shapes = shapesOf(s);
            const bad2 = shapes.find((sh) => (sh.t === "tri" && (sh.p.length % 3 || !sh.p.flat().every(Number.isFinite))) || ((sh.t === "dome" || sh.t === "cyl") && ![sh.x, sh.z, sh.r].every(Number.isFinite)));
            check(`${tag}: sound geometry`, !bad1 && !bad2, JSON.stringify(bad1 || bad2));
            eq(`${tag}: named in the scene`, s.elevation.id, st.id);
            // the plan is untouched: same rooms, same walk on every floor
            check(`${tag}: rooms and the walk unchanged`, s.floors.every((F, i) => JSON.stringify(F.rooms) === JSON.stringify(plain.floors[i].rooms) && JSON.stringify(F.walk) === JSON.stringify(plain.floors[i].walk)));
            // nothing opaque in front of a window on the front: anything added within 3' of the face that overlaps its glass
            let covered = null;
            for (const F of s.floors) {
                const glass = F.walls.front.filter((x) => x[6] === "glass");
                for (const x of F.walls.front) {
                    if (!OPAQUE.has(x[6]) || x[2] < -3.5 || x[5] > -0.2) continue;   // only things standing out in front of the face
                    if (x[3] - x[0] <= 0.3) continue;   // louver slats screen a window on purpose, with gaps between
                    for (const g of glass) if (overlap(x[0], x[3], g[0], g[3]) && overlap(x[1], x[4], g[1], g[4])) covered = { x, g };
                }
            }
            check(`${tag}: no window covered by anything solid`, !covered, JSON.stringify(covered));
            const top = s.floors[s.floors.length - 1];
            if (st.roof === "flat") check(`${tag}: a flat roof keeps its terrace`, !!s.roof.walk);
            else check(`${tag}: a sloped roof has no terrace and no flight up to one`, !s.roof.walk && !top.stair && s.roof.shapes.some((x) => x.m === "roofTile"), JSON.stringify({ walk: !!s.roof.walk, stair: !!top.stair }));
        }
    }

    console.log("\n--- the parts show up ---");
    const b = plans.find((p) => p.floors.length >= 2) || plans[0];
    const sc = (id) => E.sceneFor(b.floors, { kind: b.kind, plot: b.plot, setbacks: b.setbacks }, { style: id });
    const has = (s, m) => boxesOf(s).some((x) => x[6] === m) || shapesOf(s).some((x) => x.m === m);
    check("contemporary: a box frame and wooden fins", has(sc("contemporary"), "accent") && has(sc("contemporary"), "wood"));
    check("contemporary: glass railing on the roof", has(sc("contemporary"), "glassrail"));
    check("haveli: domes on the chhatris and jharokhas", shapesOf(sc("haveli")).some((x) => x.t === "dome"));
    check("jaali: a perforated screen", has(sc("jaali"), "jaali"));
    check("brick: brick on the piers", has(sc("brick"), "brick"));
    check("kerala: carved gablets in timber on a tiled roof", has(sc("kerala"), "fascia") && has(sc("kerala"), "roofTile"));
    check("chettinad: round columns", shapesOf(sc("chettinad")).filter((x) => x.t === "cyl" && x.m === "column").length >= 2);
    check("simple: still the plain sunshades", has(sc("simple"), "shade"));
    check("box windows replace the sunshade on the front", !sc("contemporary").floors.some((F) => F.walls.front.some((x) => x[6] === "shade")));
    check("a flat (apartment) is left as it is", !E.applyElevation({ flat: true }, E.resolve({ style: "kerala" })).elevation);

    console.log("\n--- choices are kept to the lists ---");
    const r = E.resolve({ style: "nonsense", overrides: { roof: "pyramid", palette: { wall: "red", trim: "#123456" }, clad: [{ material: "gold", where: "all" }, { material: "stone", where: "ground" }], parapet: "<script>" } });
    eq("an unknown style falls back to the default front", r.id, E.DEFAULT_STYLE);
    eq("an unknown roof is ignored", r.roof, "flat");
    eq("only a #rrggbb colour is taken", [r.palette.wall, r.palette.trim], [E.STYLES.find((q) => q.id === E.DEFAULT_STYLE).palette.wall, "#123456"]);
    eq("only known claddings", r.clad, [{ material: "stone", where: "ground" }]);
    eq("an unknown parapet is ignored", r.parapet, E.STYLES.find((q) => q.id === E.DEFAULT_STYLE).parapet);
    eq("a sloped roof takes no parapet", E.resolve({ style: "simple", overrides: { roof: "hip" } }).parapet, "none");

    console.log("\n--- from words ---");
    eq("\"Kerala style with sloped tiled roof\"", E.fromWords("Kerala style house with sloped tiled roof").style, "kerala");
    const w = E.fromWords("grey contemporary front with wooden louvers and glass railing");
    eq("\"grey contemporary … wooden louvers … glass railing\" → contemporary", w.style, "contemporary");
    eq("…wooden fins, glass parapet, grey walls", [w.overrides.fins, w.overrides.parapet, w.overrides.palette.wall], [{ material: "wood" }, "glass", "#9A9DA1"]);
    eq("\"exposed brick like Laurie Baker\"", E.fromWords("exposed brick like Laurie Baker").style, "brick");
    eq("\"Rajasthani haveli with jharokhas\"", E.fromWords("rajasthani haveli with jharokhas").style, "haveli");
    eq("\"white and black minimal\" → walls white, trim black", (() => { const x = E.fromWords("white and black minimal house"); return [x.style, x.overrides.palette.wall, x.overrides.palette.trim]; })(), ["minimal", "#F5F4F0", "#1F2226"]);
    eq("\"chettinad\"", E.fromWords("chettinad house with pillars").style, "chettinad");

    console.log("\n--- the endpoints ---");
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const request = require("supertest");
    const jwt = require("jsonwebtoken");
    const mongoose = require("mongoose");
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = "elev_secret";
    process.env.SESSION_SECRET = "elev_session";
    process.env.NODE_ENV = "test";
    process.env.ALLOWED_ORIGINS = "";
    for (const k of ["RAPIDROUTER_API_KEY", "I18N_RAPIDROUTER_API_KEY", "GROQ_API_KEY", "GROQ_API_KEY_2", "GROQ_API_KEY_3"]) delete process.env[k];
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    const AiArtifact = require(path.join(REPO, "Model/AiArtifact"));
    await new Promise((res) => setTimeout(res, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });
    const builder = await User.create({ name: "B", phone: "9400000001", pincode: "560001", role: "builder" });
    const owner = await User.create({ name: "O", phone: "9400000002", pincode: "560001", role: "client" });
    const project = await Project.create({ name: "Villa", builder_id: builder._id, client_id: owner._id, status: "active", members: [{ user_id: owner._id, role: "client" }] }).catch(async () => Project.create({ name: "Villa", builder_id: builder._id }));
    await AiArtifact.create({ project_id: project._id, kind: "floor_plan", user_id: builder._id, created_by: builder._id, input: {}, result: { type: b.kind, floors: b.floors.map((f) => ({ label: f.label, geometry: f.geometry })), plot: b.plot ? { width_ft: b.plot.width, depth_ft: b.plot.depth } : null, setbacks_ft: b.setbacks || null } });

    const g0 = await api.get(`/api/projects/${project._id}/ai/plan-dollhouse`).set(tok(builder));
    eq("the dollhouse comes in the default front until one is chosen", [g0.status, g0.body.data && g0.body.data.scene.elevation.id], [200, E.DEFAULT_STYLE]);
    check("…with the styles to pick from", (g0.body.data.scene.elevation.styles || []).length === 16);
    const pick = await api.put(`/api/projects/${project._id}/elevation`).set(tok(builder)).send({ style: "kerala" });
    eq("a builder picks Kerala", [pick.status, pick.body.data && pick.body.data.style], [200, "kerala"]);
    const g1 = await api.get(`/api/projects/${project._id}/ai/plan-dollhouse`).set(tok(builder));
    eq("the dollhouse now comes in it", g1.body.data.scene.elevation.id, "kerala");
    check("…with its tiled roof and no terrace", !g1.body.data.scene.roof.walk && g1.body.data.scene.roof.shapes.some((x) => x.m === "roofTile"));
    eq("?style= previews another without saving", (await api.get(`/api/projects/${project._id}/ai/plan-dollhouse?style=haveli`).set(tok(builder))).body.data.scene.elevation.id, "haveli");
    eq("…and the saved one stays", (await Project.findById(project._id).lean()).elevation.style, "kerala");
    const words = await api.put(`/api/projects/${project._id}/elevation`).set(tok(builder)).send({ prompt: "grey contemporary with wooden louvers and a glass railing" });
    eq("a description (no AI configured) still lands on the right style", [words.status, words.body.data && words.body.data.style], [200, "contemporary"]);
    eq("…and its overrides are saved", (await Project.findById(project._id).lean()).elevation.overrides.fins, { material: "wood" });
    eq("an unknown style is refused", (await api.put(`/api/projects/${project._id}/elevation`).set(tok(builder)).send({ style: "castle" })).status, 400);
    eq("a photo with no AI to read it says so", (await api.put(`/api/projects/${project._id}/elevation`).set(tok(builder)).send({ image: "data:image/jpeg;base64,/9j/4AAQ" })).status, 422);
    eq("nothing to go on is refused", (await api.put(`/api/projects/${project._id}/elevation`).set(tok(builder)).send({})).status, 400);
    const ownerPut = await api.put(`/api/projects/${project._id}/elevation`).set(tok(owner)).send({ style: "colonial" });
    check("the owner can't change it (only the builder)", ownerPut.status === 403 || ownerPut.status === 404, String(ownerPut.status));

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
