// Moving through the 3D house: soft starts and stops, never through a wall, routes by the
// doors, and drawing only what can be seen (viewer3d/src/nav.mjs, pure functions).
const path = require("path"), { pathToFileURL } = require("url");
const REPO = path.join(__dirname, "..");
const B = require(path.join(REPO, "Utils/planBuilding"));
const { sceneFor } = require(path.join(REPO, "Utils/elevation"));

let pass = 0, fail = 0;
const check = (n, ok, x = "") => { if (ok) pass++; else fail++; console.log(`  ${ok ? "PASS" : "FAIL"}  ${n}${ok ? "" : "  " + x}`); };
const house = (brief, type, floors, w, d, facing) => {
    const p = B.planBuilding({ brief, type, floors, facing, fpWidth: w, fpDepth: d });
    const drawn = B.drawBuilding(p, { fpWidth: p.footprint.width, fpDepth: p.footprint.depth, plotWidth: w + 6, plotDepth: d + 11, facing });
    return sceneFor(drawn.map((f) => ({ label: f.label, geometry: f.geometry })), { kind: type, plot: { width: w + 6, depth: d + 11 }, setbacks: { front: 8, side: 3, rear: 3 }, name: "T" }, { style: "modern" });
};
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

(async () => {
    // a point on the very edge of a cell counts as open: a quarter of an inch
    const clear = (w, x, z) => N.open(w, x, z) || [[-1, -1], [1, -1], [-1, 1], [1, 1]].some(([a, b]) => N.open(w, x + a * 0.02, z + b * 0.02));
    const N = await import(pathToFileURL(path.join(REPO, "viewer3d/src/nav.mjs")).href);
    const houses = [house("5BHK duplex", "duplex", 2, 24, 30, "East"), house("3BHK with pooja", "duplex", 2, 34, 44, "North"), house("2BHK", "house", 1, 20, 40, "West")];

    console.log("\n--- easing ---");
    const run = (hz, secs) => { const v = { at: 0, v: 0 }; let worst = 0, last = 0; for (let i = 0; i < hz * secs; i++) { N.glide(v, 1, 0.3, 1 / hz); worst = Math.max(worst, v.at); if (v.at < last - 1e-9) worst = 9; last = v.at; } return { at: v.at, worst }; };
    const a = run(30, 0.4), b = run(120, 0.4);
    check("the same movement at 30 and 120 frames a second", Math.abs(a.at - b.at) < 0.02, `${a.at} / ${b.at}`);
    check("arrives without overshooting or going back", a.worst <= 1 && b.worst <= 1 && run(60, 3).at > 0.999);
    check("turns the short way round", Math.abs(N.turnBy(3, -3) - (2 * Math.PI - 6)) < 1e-9);

    console.log("\n--- walking ---");
    let into = 0, stuck = 0, noWay = 0, crossed = 0, rough = 0, unseen = 0, all = 0, seenRooms = 0, rooms = 0;
    for (const S of houses) for (const F of S.floors) {
        const w = F.walk, free = [];
        for (let k = 0; k < w.nz; k++) for (let i = 0; i < w.nx; i++) if (w.rows[k][i] === "0") free.push([(i + 0.5) * w.cell, (k + 0.5) * w.cell]);
        // wander at random, a frame at a time
        for (let t = 0; t < 40; t++) {
            let [x, z] = free[Math.floor(rnd() * free.length)], h = rnd() * 6.28, went = 0;
            for (let i = 0; i < 300; i++) {
                if (i % 40 === 0) h = rnd() * 6.28;
                const q = N.step(w, x, z, Math.cos(h) * 0.08, Math.sin(h) * 0.08);
                if (!N.open(w, q[0], q[1])) into++;
                if (Math.hypot(q[0] - x, q[1] - z) > 0.25) into++;
                went += Math.hypot(q[0] - x, q[1] - z); [x, z] = q;
            }
            if (went < 0.5) stuck++;
        }
        // from every room to every other that has a door
        const at = F.rooms.map((r) => free.filter(([x, z]) => x > r.x + 0.6 && x < r.x + r.w - 0.6 && z > r.z + 0.6 && z < r.z + r.d - 0.6)[0]);
        F.rooms.forEach((r, i) => F.rooms.forEach((q, j) => {
            if (i >= j || !at[i] || !at[j] || r.type === "stairs" || q.type === "stairs") return;
            const way = N.route(w, at[i], at[j]);
            if (!way) { noWay++; return; }
            const soft = N.smooth(w, way);
            for (let n = 1; n < soft.length; n++) { const [p0, p1] = [soft[n - 1], soft[n]]; for (let s = 0; s <= 10; s++) if (!clear(w, p0[0] + ((p1[0] - p0[0]) * s) / 10, p0[1] + ((p1[1] - p0[1]) * s) / 10)) { crossed++; break; } }
            for (let n = 2; n < soft.length; n++) { const t = Math.abs(N.turnBy(Math.atan2(soft[n - 1][1] - soft[n - 2][1], soft[n - 1][0] - soft[n - 2][0]), Math.atan2(soft[n][1] - soft[n - 1][1], soft[n][0] - soft[n - 1][0]))); if (t > 1.6 && Math.hypot(soft[n][0] - soft[n - 1][0], soft[n][1] - soft[n - 1][1]) > 0.02) rough++; }
        }));
        // what is drawn: the room you stand in always, and the room through an open door
        F.rooms.forEach((r, i) => { if (!at[i]) return; const s = N.look(F, r.x + r.w / 2, r.z + r.d / 2); rooms += F.rooms.length; seenRooms += s.size; if (!s.has(i)) unseen++; });
        for (const q of F.openings) {
            if (q.kind !== "door") continue;
            const m = (q.a + q.b) / 2, side = (o) => (q.o === "h" ? [m, q.at + o] : [q.at + o, m]), inR = ([x, z]) => F.rooms.findIndex((r) => x > r.x && x < r.x + r.w && z > r.z && z < r.z + r.d);
            const A = inR(side(-1)), C = inR(side(1)); if (A < 0 || C < 0) continue;
            all++; const p = side(-1); if (!N.look(F, p[0], p[1]).has(C)) unseen++;
        }
    }
    check("48,000 random steps, none into a wall or furniture", into === 0, String(into));
    check("…and nowhere you stand holds you fast", stuck === 0, String(stuck));
    let held = 0;
    for (const F of houses[0].floors) { const w = F.walk; for (let k = 1; k < w.nz - 1; k++) for (let i = 1; i < w.nx - 1; i++) if (w.rows[k][i] !== "0" && w.rows[k][i + 1] === "0") { const x = (i + 1) * w.cell - 0.01, z = (k + 0.5) * w.cell, q = N.step(w, x, z, 0.08, 0); if (!N.open(w, q[0], q[1])) held++; } }
    check("…not even a hair inside a corner", held === 0, String(held));
    check("there is a way between every two rooms", noWay === 0, String(noWay));
    let shutOff = 0, open = 0, lost = 0;
    for (const S of houses) for (const F of S.floors) {
        const w = F.walk, mains = [], pockets = [];
        for (let k = 0; k < w.nz; k++) for (let i = 0; i < w.nx; i++) if (w.rows[k][i] === "0") { const p = [(i + 0.5) * w.cell, (k + 0.5) * w.cell]; (N.reachable(w, p[0], p[1]) ? mains : pockets).push(p); }
        open += mains.length; shutOff += pockets.length;
        for (let n = 0; n < 60; n++) if (!N.route(w, mains[Math.floor(rnd() * mains.length)], mains[Math.floor(rnd() * mains.length)])) lost++;
        for (const p of pockets.slice(0, 20)) if (N.route(w, mains[0], p)) lost++;
    }
    check(`floor marked reachable can be reached, and a corner shut off by furniture is not marked (${shutOff} of ${open + shutOff} cells)`, lost === 0 && open > 500, String(lost));
    check("…that never clips a corner", crossed === 0, String(crossed));
    check("…and never turns on the spot part way", rough === 0, String(rough));
    check(`the room you are in, and the one through each of ${all} doors, are always drawn`, unseen === 0 && all > 10, String(unseen));
    check("…and most of the house is not", seenRooms < rooms * 0.55, `${seenRooms}/${rooms}`);

    console.log("\n--- tapping ---");
    const F = houses[0].floors[0], r = F.rooms.find((q) => q.type === "passage") || F.rooms[1], x = r.x + r.w / 2, z = r.z + r.d / 2, L = Math.hypot(0.1, 5.25, 1.5);
    const hit = N.aim(F, x, F.base + 5.25, z, 0.1 / L, -5.25 / L, 1.5 / L);
    check("a tap on the floor lands where the finger points", hit.floor && Math.abs(hit.x - x - 0.1) < 0.1 && Math.abs(hit.z - z - 1.5) < 0.1, JSON.stringify(hit));
    const wall = N.aim(F, x, F.base + 5.25, z, 1, 0, 0), W = F.rooms.reduce((m, q) => Math.max(m, q.x + q.w), 0);
    check("a tap on a wall stops inside the house", !wall.floor && wall.x < W && N.open(F.walk, wall.x, wall.z), JSON.stringify(wall));

    console.log("\n--- keeping pace ---");
    const feed = (p, hz, secs) => { for (let i = 0; i < hz * secs; i++) p.frame(1 / hz); return p.level; };
    let p = new N.Pace(5, 1);
    for (let i = 0; i < 90; i++) p.frame(1 / [28, 34, 41, 48, 55][p.level]);
    check("a phone falling behind draws less within three seconds", p.level > 1);
    p = new N.Pace(5, 1);
    let flips = 0, was = 1; for (let i = 0; i < 6000; i++) { p.frame(1 / [40, 44, 58, 60, 60][p.level]); if (p.level !== was) { flips++; was = p.level; } }
    check("…settles, and does not see-saw", p.level === 2 && flips <= 5, `level ${p.level}, ${flips} changes`);
    p = new N.Pace(5, 0); feed(p, 30, 20);
    check("a phone held to 30 frames keeps its sharpness", p.capped && p.level === 0, `level ${p.level}`);
    p = new N.Pace(5, 3); for (let i = 0; i < 60 * 30; i++) p.frame(1 / 60, 60, true);
    check("never sharpens in the middle of a walk", p.level === 3, String(p.level));
    {
      const run = (hz, cost, sec) => { const b = new N.Beat(), out = []; let last = 0, busyTo = 0; for (let i = 1; i < hz * sec; i++) { const ms = i * 1000 / hz; if (ms < busyTo) continue; if (b.due(ms)) { busyTo = ms + cost; out.push(ms - last); last = ms; } } return { b, tail: out.slice(-60) }; };
      const spread = (a) => Math.max(...a) - Math.min(...a);
      let r = run(120, 3, 4); check("a 120 Hz screen is drawn on an even 60", r.b.hz === 120 && r.b.rate === 60 && spread(r.tail) < 0.1, `${r.b.hz} ${r.b.rate} ${spread(r.tail)}`);
      r = run(60, 3, 4); check("a 60 Hz screen keeps every refresh", r.b.rate === 60 && spread(r.tail) < 0.1);
      check("it can slow to 30, never under", r.b.ease() && r.b.rate === 30 && !r.b.ease());
      const e = new N.Beat(); let real = 0, walked = 0, steps = []; for (let i = 0; i < 600; i++) { const dt = 1 / 60 + (i % 2 ? 0.004 : -0.004); real += dt; const s = e.even(dt); walked += s; steps.push(s); }
      check("uneven clocks still walk evenly, and arrive on time", spread(steps.slice(20)) < 0.0035 && Math.abs(real - walked) < 0.02, `${spread(steps)} ${real - walked}`);
    }
    p = new N.Pace(5, 4); feed(p, 38, 3); check("a phone that cannot, drawing its least, asks for a slower beat", p.slow >= 2, String(p.slow));
    p = new N.Pace(5, 3); check("a fast phone earns it back", feed(p, 60, 40) === 0, String(p.level));

    {   // release 1.34: the lens put "redraw the shadows" back after every frame, so the whole house was cast 60 times a second
      const lens = require("fs").readFileSync(require("path").join(__dirname, "../viewer3d/src/lens.js"), "utf8");
      check("the lens never asks for the shadows again", !/shadowMap\.needsUpdate\s*=/.test(lens));
    }

    console.log(`\n${"=".repeat(60)}\n  ${pass} passed, ${fail} failed`);
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
