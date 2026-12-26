/**
 * The 3D dollhouse: scene geometry (Utils/dollhouse) and the viewer served at /viewer3d.
 *
 *   node tests/dollhouse.test.js
 *   SERVE=1 node tests/dollhouse.test.js   (then keeps serving on :5399 to look at it in a browser)
 */
const path = require("path");
const fs = require("fs");
const REPO = path.join(__dirname, "..");
process.env.TZ = "UTC";

const { dollhouse, wallPieces, openingsOn, FLOOR_H, WALL_H, T } = require(path.join(REPO, "Utils/dollhouse"));
const { designStair } = require(path.join(REPO, "Utils/stairDesign"));
const { pathToFileURL } = require("url");
const { all } = require(path.join(REPO, "eval/wadi/sampleBuildings"));

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = "") => (c ? ok(n) : bad(n, d));
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

console.log("\nDollhouse tests\n" + "=".repeat(60));

console.log("\n--- walls follow the drawing's rules ---");
// a 20' × 10' strip: living | stairs, a balcony across the front
const g = {
    width: 20, depth: 14,
    rooms: [
        { name: "Balcony", type: "balcony", x: 0, y: 0, w: 20, d: 4 },
        { name: "Living", type: "living", x: 0, y: 4, w: 12, d: 10 },
        { name: "Stairs", type: "stairs", x: 12, y: 4, w: 8, d: 10 },
    ],
    doors: [{ o: "h", at: 4, a: 5, b: 8 }],
    windows: [{ o: "h", at: 14, a: 4, b: 8 }],
};
const P = wallPieces(g);
const piece = (o, at, mid) => P.find((p) => p.o === o && Math.abs(p.at - at) < 0.01 && p.a <= mid && p.b >= mid);
eq("the balcony's open front is a 3'6\" wall", piece("h", 0, 10).height, 3.5);
eq("…and faces the road", [piece("h", 0, 10).exterior, piece("h", 0, 10).facade], [true, "front"]);
eq("a stair well opens to the living room with a 3' railing", piece("v", 12, 9).height, 3);
eq("the back wall is a full outside wall", [piece("h", 14, 6).height, piece("h", 14, 6).facade], [WALL_H, "back"]);
eq("the balcony–living wall is a full inside wall", [piece("h", 4, 6).height, piece("h", 4, 6).exterior], [WALL_H, false]);
const ops = openingsOn(piece("h", 4, 6), g);
eq("the drawn door is cut where it was drawn, floor to 7'", ops.map((o) => [o.kind, o.a, o.b, o.sill, o.head]), [["door", 5, 8, 0, 7]]);
const wops = openingsOn(piece("h", 14, 6), g);
eq("the window: sill 3', head 7'", wops.map((o) => [o.kind, o.sill, o.head]), [["window", 3, 7]]);
eq("no window is cut in a 3'6\" railing", openingsOn(piece("h", 0, 10), { ...g, windows: [{ o: "h", at: 0, a: 4, b: 8 }] }).length, 0);


console.log("\n--- real plans ---");
for (const b of all()) {
    const s = dollhouse(b.floors, { kind: b.kind, plot: b.plot, setbacks: b.setbacks, name: b.name });
    const boxes = [];
    JSON.stringify(s, (k, v) => { if (Array.isArray(v) && v.length === 7 && typeof v[6] === "string") boxes.push(v); return v; });
    check(`${b.name}: every box is finite and the right way round`, boxes.every((x) => x.slice(0, 6).every(Number.isFinite) && x[3] >= x[0] && x[4] >= x[1] && x[5] >= x[2]));
    eq(`${b.name}: a storey per drawn floor, 10' apart`, s.floors.map((f) => f.base), b.floors.map((_, i) => s.heights.plinth + i * FLOOR_H));
    for (const F of s.floors) {
        const g0 = b.floors[F.index].geometry;
        eq(`${b.name} · ${F.label}: every drawn room is in the model`, F.rooms.length, g0.rooms.length);
        const walls = Object.values(F.walls).flat();
        check(`${b.name} · ${F.label}: walls stand on this floor (bands sit on the slab edge below)`, walls.every((w) => (F.index === 0 && w[1] === 0 && w[3] - w[0] < 1.3) || (w[6] === "band" ? w[1] >= F.base - 0.6 && w[4] <= F.base + 0.11 : w[1] >= F.base - 0.01 && w[4] <= F.base + WALL_H + 0.7)), "a wall off its floor");
        // every drawn door leaves a gap you can walk through (the grid is free at its middle)
        const doorFree = g0.doors.filter((d) => !d.open).every((d) => {
            const mid = (d.a + d.b) / 2;
            const [x, z] = d.o === "h" ? [mid, d.at] : [d.at, mid];
            const i = Math.floor(x / F.walk.cell), k = Math.floor(z / F.walk.cell);
            const row = F.walk.rows[Math.min(F.walk.nz - 1, Math.max(0, k))] || "";
            return row[Math.min(F.walk.nx - 1, Math.max(0, i))] === "0" || d.main || g0.rooms.some((r) => r.type === "stairs" && x >= r.x && x <= r.x + r.w && z >= r.y && z <= r.y + r.d);
        });
        check(`${b.name} · ${F.label}: you can walk through every inside door`, doorFree);
        // and you can actually WALK there: flood the walk grid from the way in (the living, or
        // the stair arrival upstairs) — every room must have floor you reach on foot, through doors
        {
            const w = F.walk, c = w.cell;
            const free = (i, k) => i >= 0 && k >= 0 && i < w.nx && k < w.nz && w.rows[k][i] === "0";
            const startRoom = F.rooms.find((r) => r.type === "living") || F.rooms.find((r) => r.type === "passage") || F.rooms[0];
            let s = null;
            for (let rad = 0; rad < 30 && !s; rad++) for (let dk = -rad; dk <= rad && !s; dk++) for (let di = -rad; di <= rad && !s; di++) {
                const i = Math.floor((startRoom.x + startRoom.w / 2) / c) + di, k = Math.floor((startRoom.z + startRoom.d / 2) / c) + dk;
                if (free(i, k)) s = [i, k];
            }
            const seen = new Set(s ? [s.join()] : []), q = s ? [s] : [];
            while (q.length) { const [i, k] = q.shift(); for (const [a, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [i + a, k + z]; if (free(...n) && !seen.has(n.join())) { seen.add(n.join()); q.push(n); } } }
            // a common stair's lobby is entered from the road, not from the home beside it
            // (nor is a covered car bay: it stands open to the road, on the front line)
            const shut = F.rooms.filter((r) => r.type !== "stairs" && !(r.type === "parking" && r.z < 0.5) && !(r.type === "passage" && /stair lobby/i.test(r.name)) && !(() => {
                for (let k = Math.floor(r.z / c); k < Math.ceil((r.z + r.d) / c); k++) for (let i = Math.floor(r.x / c); i < Math.ceil((r.x + r.w) / c); i++) if (seen.has(`${i},${k}`)) return true;
                return false;
            })());
            check(`${b.name} · ${F.label}: you can walk into every room from the way in`, !shut.length, `can't reach: ${shut.map((r) => r.name).join(", ")}`);
            // each piece stands in its own room, off the doors' way
            const at = (p) => { const x = p.r % 180 === 0; return [p.x - (x ? p.w : p.d) / 2, p.z - (x ? p.d : p.w) / 2, p.x + (x ? p.w : p.d) / 2, p.z + (x ? p.d : p.w) / 2]; };
            const out = F.items.filter((p) => p.k !== "car").filter((p) => { const q = F.rooms[p.room], f = at(p); return f[0] < q.x - 0.05 || f[1] < q.z - 0.05 || f[2] > q.x + q.w + 0.05 || f[3] > q.z + q.d + 0.05; });
            check(`${b.name} · ${F.label}: every piece of furniture stands inside its room`, F.items.length > 0 && !out.length, JSON.stringify(out.slice(0, 3)));
            const blocked = F.openings.filter((o) => o.kind === "door").filter((o) => F.items.some((p) => { if (p.k === "rug") return false; const f = at(p), m = (o.a + o.b) / 2; return o.o === "h" ? f[0] < m && f[2] > m && f[1] < o.at + 1.6 && f[3] > o.at - 1.6 : f[1] < m && f[3] > m && f[0] < o.at + 1.6 && f[2] > o.at - 1.6; }));
            eq(`${b.name} · ${F.label}: no furniture in a doorway`, blocked.length, 0);
            const bare = F.rooms.map((q, i) => [q, i]).filter(([q, i]) => ((q.type === "bathroom" || q.type === "toilet") && q.w * q.d >= 24 && !F.items.some((p) => p.room === i && p.k === "wc")) || (/bedroom/.test(q.type) && q.w * q.d >= 90 && !F.items.some((p) => p.room === i && p.k === "bed")));
            eq(`${b.name} · ${F.label}: a bed in every bedroom, a WC in every bathroom`, bare.map(([q]) => `${q.name} ${q.w}×${q.d}`), []);
            // furniture is solid underfoot but not to the eye (the viewer looks over it)
            check(`${b.name} · ${F.label}: furniture marked apart from walls on the walk grid`, F.furniture.length === 0 || w.rows.some((row) => row.includes("2")));
        }
        const free = F.walk.rows.join("").split("").filter((c) => c === "0").length / (F.walk.nx * F.walk.nz);
        check(`${b.name} · ${F.label}: a sensible share of the floor is walkable (${Math.round(free * 100)}%)`, free > 0.25 && free < 0.85);
    }
    if (!s.flat) {
        check(`${b.name}: a parapet ring on the terrace`, s.roof.boxes.filter((x) => x[6] === "ext" && x[4] - x[1] >= 3.4).length >= 4);
        check(`${b.name}: the plot has its compound wall and the road`, s.site.boxes.some((x) => x[6] === "compound") && s.site.boxes.some((x) => x[6] === "road"));
    }
    const multi = b.floors.length > 1;
    if (multi) eq(`${b.name}: a stair up from every floor that has one`, s.stairs.length, b.floors.filter((f) => f.geometry.rooms.some((r) => r.type === "stairs")).length);
    check(`${b.name}: small enough for a phone (${Math.round(JSON.stringify(s).length / 1024)} KB)`, JSON.stringify(s).length < 120 * 1024);
}

(async () => {
    console.log("\n--- the staircase: built like a good site builds it ---");
    const SW = await import(pathToFileURL(path.join(REPO, "viewer3d/src/stairWalk.mjs")).href);
    // a 7'6" × 11'10" bay beside a family lounge, on two floors
    const bayRooms = (lounge) => [{ name: "Stairs", type: "stairs", x: 0, y: 10, w: 7.5, d: 11.83 }, { name: lounge, type: "living", x: 7.5, y: 10, w: 12, d: 11.83 }, { name: "Front", type: "bedroom", x: 0, y: 0, w: 19.5, d: 10 }];
    const sd = designStair(bayRooms("Hall")[0], 2, bayRooms("Hall"), bayRooms("Family lounge"), { H: 10, slab: 0.5, footprint: { W: 19.5, D: 21.83 }, toTerrace: false });
    const R = sd.report;
    check(`every NBC 2016 rule passes (${R.checks.map((c) => `${c.rule} ${c.value}${c.unit}`).join(" · ")})`, R.ok && R.checks.every((c) => c.ok || c.advice), JSON.stringify(R.checks.filter((c) => !c.ok)));
    eq("18 risers of 169 mm for a 10' floor (the 7\" rule), split 9 + 9", [R.risers, R.riser_mm, R.flights], [18, 169, [9, 9]]);
    check("treads 254–300 mm (10\"+), flights 3'0\"–3'6\" wide", R.tread_mm >= 254 && R.tread_mm <= 300 && R.width_mm >= 914 && R.width_mm <= 1067, `${R.tread_mm} / ${R.width_mm}`);
    check("headroom ≥ 2.2 m everywhere on the flights", R.headroom_mm >= 2200, R.headroom_mm);
    eq("it arrives facing the hall upstairs, through its side", [R.exit, R.arrives_into], ["side", "Family lounge"]);
    const tops = sd.boxes.filter((b) => b[6] === "tread").map((b) => b[4]);
    check("the treads climb in equal risers from the floor", tops.every((y) => Math.abs(((y - 2) / (10 / 18)) - Math.round((y - 2) / (10 / 18))) < 0.02), JSON.stringify(tops));
    check("the top tread is one riser below the floor above", Math.abs(Math.max(...tops) - (2 + 10 - 10 / 18)) < 0.02);
    check("every step stays inside the bay", sd.boxes.every((b) => b[0] >= -0.01 && b[3] <= 7.51 && b[2] >= 9.99 && b[5] <= 21.84));
    check("steps sit on two inclined waist slabs", sd.shapes.filter((x) => x.t === "hex" && x.m === "waist").length === 2);
    check("an MS railing along the well: balusters + a sloped handrail each flight", sd.boxes.filter((b) => b[6] === "steel").length > 20 && sd.shapes.filter((x) => x.m === "handrail").length === 2);
    check("the floor above carries an arrival landing + a guard rail over the well", sd.upper.some((b) => b[6] === "slab") && sd.upper.some((b) => b[6] === "handrail"));
    eq("the bay's side opens where you step on (below) and off (above)", [sd.cuts.below.length, sd.cuts.above.length, sd.cuts.above[0].o, sd.cuts.above[0].at], [1, 1, "v", 7.5]);
    check("the floor above is open over the well only, not the landing", sd.well.d < 11.83 && sd.well.d > 6, JSON.stringify(sd.well));

    // walking it: the same rules the viewer walks by
    const S = sd.walk;
    const plan = (u, v) => SW.toPlan(S, u, v);
    const roundTrip = [[1, 2], [4.5, 6], [6.9, 0.5]].every(([u, v]) => { const p = plan(u, v), q = SW.toLocal(S, p[0], p[1]); return Math.abs(q.u - u) < 1e-6 && Math.abs(q.v - v) < 1e-6; });
    check("local ↔ plan frames agree", roundTrip);
    // climb the whole stair by the guided path, a few inches at a time
    const route = SW.climbPath(S, true).map(([u, v]) => plan(u, v));
    let level = "below", y = S.base, at = route[0], blockedAt = null, maxJump = 0;
    const heights = [];
    for (let i = 1; i < route.length && !blockedAt; i++) {
        const [ax, az] = route[i - 1], [bx, bz] = route[i];
        const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.2);
        for (let k = 1; k <= n; k++) {
            const to = [ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n];
            const m = SW.stairMove(S, level, at, to);
            if (m && m.blocked) { blockedAt = to; break; }
            if (m) { maxJump = Math.max(maxJump, Math.abs(m.y - y)); level = m.level; y = m.y; }
            at = to;
            heights.push(y);
        }
    }
    check("the guided climb walks the whole stair with nothing in the way", !blockedAt, `blocked at ${JSON.stringify(blockedAt)}`);
    eq("…and ends on the floor above", [level, y], ["above", 12]);
    check("…climbing smoothly, never more than a riser in one stride", maxJump <= 10 / 18 + 0.01, `largest jump ${maxJump.toFixed(2)}'`);
    check("…always going up (never down) on the way up", heights.every((h, i) => i === 0 || h >= heights[i - 1] - 1e-9));
    // and down again
    const down = SW.climbPath(S, false).map(([u, v]) => plan(u, v));
    level = "above"; y = 12; at = down[0]; blockedAt = null;
    for (let i = 1; i < down.length && !blockedAt; i++) {
        const [ax, az] = down[i - 1], [bx, bz] = down[i];
        const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.2);
        for (let k = 1; k <= n; k++) {
            const to = [ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n];
            const m = SW.stairMove(S, level, at, to);
            if (m && m.blocked) { blockedAt = to; break; }
            if (m) { level = m.level; y = m.y; }
            at = to;
        }
    }
    eq("the way down ends on the floor below", [blockedAt, level, y], [null, "below", 2]);
    // what must NOT be possible
    const mid1 = plan(S.w / 2, S.arr0 + 2), mid2 = plan(S.w + S.gap + 1, S.arr0 + 2);
    check("you cannot step across the well from one flight to the other", SW.stairMove(S, "stair", mid1, mid2)?.blocked === true);
    const headLane1 = plan(S.w / 2, S.va * 0.5), overWell = plan(S.w / 2, S.va + 1.5);
    check("from the arrival landing you cannot walk off over the well (the guard rail)", SW.stairMove(S, "above", headLane1, overWell) === null);
    const footLane2 = plan(S.w + S.gap + 1, 0.4), underFlight2 = plan(S.w + S.gap + 1, S.va + 2);
    check("you cannot walk up flight 2 from below (it starts on the landing)", SW.stairMove(S, "below", footLane2, underFlight2) === null);

    console.log("\n--- endpoint + viewer ---");
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const request = require("supertest");
    const jwt = require("jsonwebtoken");
    const mongoose = require("mongoose");
    for (const k of ["GROQ_API_KEY", "AI_PROVIDER", "RAPIDROUTER_API_KEY"]) delete process.env[k];
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = "dh_secret";
    process.env.SESSION_SECRET = "dh_session";
    process.env.NODE_ENV = "test";
    process.env.ALLOWED_ORIGINS = "";
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, "index.js"));
    const User = require(path.join(REPO, "Model/User"));
    const Project = require(path.join(REPO, "Model/Project"));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });
    const B = await User.create({ name: "B", phone: "9500000001", pincode: "560001", role: "builder" });
    const X = await User.create({ name: "X", phone: "9500000002", pincode: "560001", role: "builder" });
    const Pj = await Project.create({ builder_id: B._id, name: "Villa 27", status: "active", area_sqft: 2400, floors: 2 });

    eq("no plan yet → nothing to show", (await api.get(`/api/projects/${Pj._id}/ai/plan-dollhouse`).set(tok(B))).status, 404);
    await api.post(`/api/projects/${Pj._id}/ai/site-plan`).set(tok(B)).send({ plot_length: 50, plot_width: 30, facing: "East" });
    await api.post(`/api/projects/${Pj._id}/ai/floor-plan`).set(tok(B)).send({ prompt: "3BHK duplex, vastu, car parking", type: "duplex" });
    const r = await api.get(`/api/projects/${Pj._id}/ai/plan-dollhouse`).set(tok(B));
    eq("the builder gets the scene", [r.status, r.body.data.viewer], [200, "/viewer3d/"]);
    eq("two storeys from the saved plan", r.body.data.scene.floors.map((f) => f.label), ["Ground floor", "First floor"]);
    eq("another builder can't see it", (await api.get(`/api/projects/${Pj._id}/ai/plan-dollhouse`).set(tok(X))).status === 200, false);
    eq("no login, no scene", (await api.get(`/api/projects/${Pj._id}/ai/plan-dollhouse`)).status, 401);

    const page = await api.get("/viewer3d/");
    eq("the viewer page is served", page.status, 200);
    const csp = page.headers["content-security-policy"] || "";
    check("strict: scripts only from our server, nothing inline", /script-src 'self'(;|$)/.test(csp), csp);
    check("no blob workers, WebAssembly or outside connections allowed", !/blob:|wasm|https?:/.test((csp.match(/script-src[^;]*/) || [""])[0] + (csp.match(/connect-src[^;]*/) || [""])[0]), csp);
    eq("its bundle, its light solver and its styles load", [(await api.get("/viewer3d/viewer3d.js")).status, (await api.get("/viewer3d/baker.js")).status, (await api.get("/viewer3d/viewer3d.css")).status], [200, 200, 200]);
    check("the light solver may run as a worker, from our own server only", /script-src 'self'/.test(csp) && !/worker-src/.test(csp), csp);
    const bundle = fs.readFileSync(path.join(REPO, "viewer3d/dist/viewer3d.js"), "utf8") + fs.readFileSync(path.join(REPO, "viewer3d/dist/baker.js"), "utf8");
    check("the bundle fetches nothing from anywhere", !/https?:\/\/(?!www\.w3\.org)[a-z0-9.-]+\.[a-z]{2,}\/[^"'`\s]*\.(hdr|json|woff2?|png|jpe?g|glb|gltf)/i.test(bundle) && !/\bfetch\(/.test(bundle));
    // what a phone downloads (the server compresses it): the furniture, garden and textures are all code
    const zip = require("zlib").gzipSync(bundle).length;
    check("…and is light (< 230 KB to download)", zip < 230 * 1024, `${Math.round(zip / 1024)} KB of ${Math.round(bundle.length / 1024)} KB`);

    console.log("\n" + "=".repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log("\n  FAILURES:"); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
    if (process.env.SERVE) {
        app.listen(5399, "127.0.0.1", () => {
            console.log(`\nserving on http://127.0.0.1:5399 — project ${Pj._id}`);
            console.log(`TOKEN=${tok(B).Authorization.slice(7)}`);
        });
        return;
    }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
