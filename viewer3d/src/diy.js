// The Design tray: a builder changes the house with the customer sitting beside them.
//
//   Outside      style, colours, the wall by the door, railings, windows, roof, screens
//   Rooms, Walk  one tap themes, then walls, a feature wall, floor, curtains, furniture colours,
//                and the furniture itself: touch a piece and slide it, turn it, take it out, add one
//
// Colours change where you are looking, at once. What is chosen goes to the app, which keeps it
// with the plan (Utils/decor, Utils/elevation); this page never fetches anything.
import * as THREE from "three";
import { lookOf, forRoom, layFloors, paintWalls, tint, keyOf } from "./look.js";
import { furnitureSteps, recolour } from "./build.js";
import { Pour } from "./kit.js";
import { furnishOne } from "./furniture.js";
import { baked } from "./light.js";

const PAINTS = [["Soft white", "#F7F4EC"], ["Ivory", "#F2E8D5"], ["Cream", "#EFDDB8"], ["Sand", "#DDC9A6"], ["Oat", "#D8CDBB"], ["Mushroom", "#B8A996"], ["Clay", "#C98A66"], ["Terracotta", "#B5633F"], ["Brick", "#8C4030"], ["Blush", "#E8CFC2"], ["Turmeric", "#D9A441"], ["Lime wash", "#E4E6C9"], ["Sage", "#A9B79C"], ["Olive", "#7C805A"], ["Forest", "#3D5A48"], ["Teal", "#2F6468"], ["Sky", "#C6D8E2"], ["Slate blue", "#6A8496"], ["Indigo", "#33465F"], ["Pearl grey", "#DAD9D5"], ["Dove", "#A7A6A2"], ["Charcoal", "#46474A"], ["Lavender", "#CFC8DA"], ["Plum", "#6A4356"]];
const CLOTHS = [["Linen", "#E4DDD0"], ["Oat", "#CDBFA9"], ["Camel", "#B58A5E"], ["Rust", "#A8552F"], ["Maroon", "#7A2F2B"], ["Mustard", "#C9962F"], ["Sage", "#A9B79C"], ["Olive", "#74774F"], ["Bottle green", "#2F5545"], ["Teal", "#2E6A70"], ["Sky", "#9DB7C6"], ["Navy", "#2F4058"], ["Grey", "#8E8E8C"], ["Charcoal", "#4B4B4D"], ["Blush", "#D9B3A3"], ["White", "#F1EEE6"]];
const WOODS = [["White oak", "#C8A478"], ["Oak", "#B98A5C"], ["Honey teak", "#A8744A"], ["Teak", "#8A5A38"], ["Walnut", "#6F452B"], ["Rosewood", "#52291C"], ["Wenge", "#3A2A21"], ["White duco", "#EDE9E0"], ["Grey ash", "#9A9186"], ["Sage duco", "#94A58E"]];
const KITCHENS = [["White", "#F1EEE6"], ["Cream", "#E8DCC4"], ["Sage", "#94A58E"], ["Forest", "#3F5C4A"], ["Slate blue", "#516B7A"], ["Navy", "#2F3F55"], ["Charcoal", "#3F4042"], ["Clay", "#C07A55"], ["Turmeric", "#D3A048"], ["Walnut", "#7A4E33"], ["Wine", "#6E2F36"], ["Grey", "#A9A7A2"]];
const ACCENTS = [["Teak", "#6E4A2E"], ["Walnut", "#4A3428"], ["Terracotta", "#B4532A"], ["Red oxide", "#8E3527"], ["Charcoal", "#3B3F44"], ["Slate", "#3E5568"], ["Deep blue", "#245A7A"], ["Forest", "#3D5A48"], ["Olive", "#6C6F45"], ["Turmeric", "#C98F2C"], ["Stone", "#A2937E"], ["White", "#EFECE5"]];
const NAMES = {
  frontWall: { "": "Plain", stone: "Stone", brick: "Brick", concrete: "Bare concrete", wood: "Wood", laterite: "Laterite", accent: "Painted" },
  rail: { glass: "Glass", ms: "Steel bars", slats: "Wood slats", jaali: "Jaali", balustrade: "Balusters", solid: "Solid wall" },
  windows: { chajja: "With sunshade", box: "Boxed frame", slim: "Slim lines", tile: "Tiled hood", arch: "Arched", shutter: "Shutters", jharokha: "Jharokha" },
  roof: { flat: "Flat terrace", hip: "Sloped, four sides", gable: "Sloped, two sides", kerala: "Kerala roof" },
  screen: { "": "None", wood: "Wood louvers", acp: "Metal louvers", accent: "Painted louvers", jaali: "Jaali screen" },
};
const SHADE = { stone: "#a39a8c", brick: "#a4553a", concrete: "#a9a49c", wood: "#8a5a35", laterite: "#9d4e36", accent: "#7a5a44", glass: "#bfdce3", ms: "#3b3a38", slats: "#8a5a36", jaali: "#c46a43", balustrade: "#efe8da", solid: "#e8e1d4", acp: "#3a3f46" };
const HALF = 0.37;                                            // the face of a wall, from the line on the plan
const STAY = new Set(["counter", "uppers", "wc", "basin", "shower", "car", "scooter"]);     // where their pipes are
const BACKED = new Set(["sofa", "chaise", "bed", "wardrobe", "tvunit", "nightstand", "dresser", "desk", "shelf", "console", "mandir", "fridge", "washer", "armchair"]);
const SIZES = { sofa: [4.5, 8.5], wardrobe: [3, 10], table: [3, 8], rug: [4, 11], shelf: [2, 8], tvunit: [4, 8], bed: [3.2, 6.6], desk: [3, 7], console: [2.4, 6], mandir: [1.8, 4.5] };
const TITLES = { looks: "Looks", wall: "Walls", feature: "Feature wall", floor: "Floor", curtain: "Curtains", items: "Furniture", sofa: "Sofa", bed: "Bed", wood: "Woodwork", kitchen: "Kitchen", rug: "Rug", style: "Style", palette: "Colours", paint: "Wall colour", trim: "Trim", frontWall: "Wall by the door", rail: "Railings", windows: "Windows", roof: "Roof", screen: "Screens", idea: "Your idea" };
const ICON = {
  turn: '<svg viewBox="0 0 24 24"><path d="M19.5 12a7.5 7.5 0 1 1-2.3-5.4"/><path d="M19.8 3.2v4.3h-4.3"/></svg>',
  out: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7"/></svg>',
  more: '<svg viewBox="0 0 24 24"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/></svg>', less: '<svg viewBox="0 0 24 24"><path d="M2 12h7M22 12h-7M6 8.5 9.5 12 6 15.5M18 8.5 14.5 12l3.5 3.5"/></svg>',
};
const copy = (v) => JSON.parse(JSON.stringify(v));
const span = (p) => (p.r % 180 === 0 ? [p.w, p.d] : [p.d, p.w]);

export function createDiy(A) {
  const $ = (id) => document.getElementById(id), box = $("diy"), row = $("diy-row"), tabs = $("diy-tabs"), idea = $("diy-idea");
  let open = false, side = null, tab = "", whole = false, room = null, decor = null, past = [], picked = null, planned = null, timer = null, drag = null, live = null, jobs = new Map();
  const S = () => A.S, inside = () => A.mode !== "outside";
  const F = () => S().floors[room[0]], R = () => F().rooms[room[1]];
  const tintOf = (f) => { const L = new Map(); return (g, tag, slot, hex) => { const ri = g ? f.rooms.indexOf(g.r) : -1; if (ri < 0) return null; if (!L.has(ri)) L.set(ri, lookOf(decor, f, ri)); return tint(L.get(ri), tag, slot, hex); }; };
  const itemsOf = (f, ri) => f.items.filter((p) => p.room === ri);

  /* ── a house comes in ── */
  function take(scene, same) {
    // the same house in a new front: what was chosen inside stands, saved or still on its way
    const mine = same ? decor : null;
    decor = mine || (scene.decor ? copy(scene.decor) : { all: {}, rooms: {} });
    decor.all = decor.all || {}; decor.rooms = decor.rooms || {};
    // the planner's own furniture, to go back to
    planned = scene.floors.map((f) => (f.items ? f.rooms.map((_, ri) => copy((f.asPlanned && f.asPlanned[ri]) || itemsOf(f, ri))) : null));
    if (!mine) { past = []; frontPast = []; room = null; }
    front = null; jobs.clear(); drag = null; setDown(); drop();
    layFloors(scene, decor); paintWalls(scene, decor);
  }

  /* ── the choices take effect ── */
  function put(next, { back = false, still = false } = {}) {
    if (!back && !still) { past.push(copy(decor)); if (past.length > 40) past.shift(); }
    decor = next; drop(back || still);
    const s = S(), moved = new Set();
    s.floors.forEach((f, fi) => {
      if (!f.items) return;
      f.rooms.forEach((r, ri) => {
        const own = decor.rooms[keyOf(f, r)], want = own && own.items && Math.abs(own.size[0] - r.w) < 0.11 && Math.abs(own.size[1] - r.d) < 0.11 ? own.items.map((p) => ({ ...p, x: r.x + p.x, z: r.z + p.z, room: ri })) : planned[fi][ri].map((p) => ({ ...p, room: ri }));
        const sig = (l) => l.map((p) => [p.k, p.x.toFixed(2), p.z.toFixed(2), p.r, p.w, p.d]).join("|");
        if (sig(itemsOf(f, ri)) === sig(want)) return;
        f.items = [...f.items.filter((p) => p.room !== ri), ...want]; moved.add(fi); A.restamp(fi, ri);
      });
    });
    for (const fi of layFloors(s, decor)) A.relay(fi);
    paintWalls(s, decor);
    A.built.floors.forEach((b, fi) => (moved.has(fi) ? refurnish(fi) : recolour(b.parts, tintOf(b.F))));
    A.changed(); if (moved.size) A.rebake(); if (!still) keep(); show();
  }
  /** The floor's furniture made again round what moved, lit out of sight, and swapped in whole. */
  function refurnish(fi) {
    const b = A.built.floors[fi], built = A.built, P = built.points, key = {}; let made = null;
    const it = (function* () { made = yield* furnitureSteps(S(), b.F, A.M, P, tintOf(b.F)); yield; yield* P.pouring(made.lit); })();
    jobs.set(fi, key);
    const step = () => {
      if (jobs.get(fi) !== key || A.built !== built) return made && A.dispose(made.group);
      const t = performance.now(); let done = false; while (!done && performance.now() - t < 7) done = it.next().done;
      if (!done) return void setTimeout(step, 0);
      jobs.delete(fi);
      const old = b.furniture;
      P.meshes = P.meshes.filter((q) => q.mesh.parent !== old); for (const q of made.lit) P.add(q.mesh, q.ranges);
      b.content.add(made.group); b.content.remove(old); b.furniture = made.group; b.parts = made.parts;
      A.dispose(old); setDown(); A.changed();
    };
    step();
  }
  function keep() {
    clearTimeout(timer);
    timer = setTimeout(send, 60);
  }
  function send() { clearTimeout(timer); timer = null; const bare = !decor.theme && !Object.keys(decor.all).length && !Object.keys(decor.rooms).length; A.post({ type: "decor", decor: bare ? null : decor }); }
  const change = (fn) => { const n = copy(decor); fn(n); for (const k in n.rooms) if (!Object.keys(n.rooms[k]).length) delete n.rooms[k]; put(n); };
  /** Set one thing for this room, or for the whole house (and then no room keeps its own). */
  function choose(k, v) {
    if (whole) return change((n) => { delete n.theme; if (v == null) delete n.all[k]; else n.all[k] = v; for (const q of Object.values(n.rooms)) { delete q[k]; if (k === "feature") delete q.side; } });
    const key = keyOf(F(), R());
    change((n) => { const q = n.rooms[key] || (n.rooms[key] = {}); if (v == null) { delete q[k]; if (k === "feature") delete q.side; } else q[k] = v; });
  }
  function theme(t) {
    const L = t ? t.look : null, FIELDS = ["wall", "feature", "side", "floor", "curtain", "sofa", "bed", "wood", "kitchen", "rug"];
    if (whole) return change((n) => { if (t) n.theme = t.id; else delete n.theme; n.all = L ? { ...L } : {}; for (const q of Object.values(n.rooms)) for (const k of FIELDS) delete q[k]; });
    const key = keyOf(F(), R());
    change((n) => { const was = n.rooms[key] || {}, keepItems = was.items ? { size: was.size, items: was.items } : {}; n.rooms[key] = { ...keepItems, ...(L ? forRoom(L, R().type) : {}) }; });
  }

  /* ── one piece of furniture in the hand ── */
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, uniforms: { size: { value: new THREE.Vector2(1, 1) }, ink: { value: new THREE.Color("#e8b04a") } },
    vertexShader: "varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "varying vec2 q; uniform vec2 size; uniform vec3 ink; void main(){ vec2 e = min(q, 1.0 - q) * size; float d = min(e.x, e.y); gl_FragColor = vec4(ink, d < 0.11 ? 0.95 : 0.16); }",
  }));
  plate.rotation.x = -Math.PI / 2; plate.renderOrder = 11; plate.visible = false;
  const mark = () => {
    if (!picked) { plate.visible = false; return; }
    const p = picked.p, [w, d] = span(p), f = S().floors[picked.fi];
    plate.visible = true; plate.position.set(p.x, f.base + 0.08, -p.z); plate.scale.set(w + 0.3, d + 0.3, 1); plate.material.uniforms.size.value.set(w + 0.3, d + 0.3);
    plate.material.uniforms.ink.value.set(picked.bad ? "#e0503a" : "#e8b04a"); if (plate.parent !== A.scene) A.scene.add(plate);
  };
  function setDown() { if (live && !drag) { A.scene.remove(live.g); live.g.traverse((o) => o.geometry && o.geometry.dispose()); live = null; } }
  function drop(all = true) { if (all || !picked) { picked = null; } drag = null; mark(); }
  /** The piece on its own, so it can follow the finger; its place in the house is emptied. */
  function lift() {
    setDown();
    const p = picked.p, b = A.built.floors[picked.fi], P = A.built.points, K = new Pour(), at = P.room(b.F, p.room), g = new THREE.Group(), lit = [];
    K.tint = tintOf(b.F); furnishOne(K, b.F, p, at);
    for (const { slot, geometry, ranges } of K.meshes()) { const m = new THREE.Mesh(geometry, baked(A.M.f[slot] || A.M.f.matt, "point")); m.castShadow = m.receiveShadow = true; g.add(m); lit.push({ mesh: m, ranges }); }
    for (const _ of P.pouring(lit)) void _;
    for (const m of g.children) { m.geometry.translate(-p.x, 0, p.z); m.frustumCulled = false; }
    live = { g, r0: p.r }; hold(); A.scene.add(g);
    if (!picked.fresh) for (const { geometry, parts } of b.parts) { const pos = geometry.attributes.position; let any = false; for (const q of parts) if (q.item === picked.i) { any = true; for (let v = q.start; v < q.start + q.count; v++) pos.setXYZ(v, p.x, -9, -p.z); } if (any) pos.needsUpdate = true; }
  }
  function hold() { if (!live) return; const p = picked.p; live.g.position.set(p.x, 0, -p.z); live.g.rotation.y = ((p.r - live.r0) * Math.PI) / 180; A.changed(false); }
  /** Whether it stands clear: of the other pieces, and of every doorway. */
  function clear(f, p, i) {
    if (p.k === "rug") return true;
    const [w, d] = span(p), a = [p.x - w / 2 + 0.05, p.z - d / 2 + 0.05, p.x + w / 2 - 0.05, p.z + d / 2 - 0.05], hit = (b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    for (let j = 0; j < f.items.length; j++) { const q = f.items[j]; if (j === i || q.room !== p.room || q.k === "rug" || q.k === "uppers") continue; const [u, v] = span(q); if (hit([q.x - u / 2, q.z - v / 2, q.x + u / 2, q.z + v / 2])) return false; }
    for (const o of f.openings || []) if (o.kind !== "window" && hit(o.o === "h" ? [o.a, o.at - 1.9, o.b, o.at + 1.9] : [o.at - 1.9, o.a, o.at + 1.9, o.b])) return false;
    return true;
  }
  /** Inside the walls; close to one, against it with its back to it. */
  function settle(p, r, turn = true) {
    const near = (x, z) => { const l = [x - r.x, r.x + r.w - x, z - r.z, r.z + r.d - z], m = Math.min(...l); return [l.indexOf(m), m]; };
    if (turn && BACKED.has(p.k)) { const [s, m] = near(p.x, p.z); if (m < p.d / 2 + HALF + 0.9) p.r = [90, 270, 180, 0][s]; }
    const [w, d] = span(p), X = [r.x + HALF + w / 2, r.x + r.w - HALF - w / 2], Z = [r.z + HALF + d / 2, r.z + r.d - HALF - d / 2];
    if (X[0] > X[1] || Z[0] > Z[1]) return false;
    p.x = Math.max(X[0], Math.min(X[1], p.x)); p.z = Math.max(Z[0], Math.min(Z[1], p.z));
    for (const v of X) if (Math.abs(p.x - v) < 0.45) p.x = v; for (const v of Z) if (Math.abs(p.z - v) < 0.45) p.z = v;
    return true;
  }
  /** What stands in this room now goes into the choices. */
  function record(f, ri, list) {
    const r = f.rooms[ri], r2 = (v) => Math.round(v * 100) / 100, key = keyOf(f, r);
    change((n) => { const q = n.rooms[key] || (n.rooms[key] = {}); q.size = [r2(r.w), r2(r.d)]; q.items = list.map((p) => ({ k: p.k, x: r2(p.x - r.x), z: r2(p.z - r.z), w: r2(p.w), d: r2(p.d), h: r2(p.h), r: p.r, ...(p.m ? { m: 1 } : {}) })); });
  }
  /** After a change to the piece in hand: write it down, and keep hold of it. */
  function commit() {
    const { p, i, fi, fresh } = picked, f = S().floors[fi], ri = p.room, list = f.items.filter((q) => q.room === ri), at = fresh ? list.length : list.indexOf(f.items[i]);
    if (fresh) list.push(p); else list[at] = p;
    record(f, ri, list);
    const now = f.items.filter((q) => q.room === ri)[at];
    // set down where it was picked up: nothing changed, but its place is still empty
    if (live && !jobs.has(fi)) refurnish(fi);
    if (now) { picked = { p: { ...now }, i: f.items.indexOf(now), fi }; mark(); show(); }
  }
  const act = {
    turn() { const p = { ...picked.p, r: (picked.p.r + 270) % 360 }; if (!settle(p, R(), false) || !clear(F(), p, picked.i)) return A.hint("No space to turn it here. Slide it first."); picked.p = p; lift(); hold(); commit(); },
    size(by) { const p = { ...picked.p }, [lo, hi] = SIZES[p.k]; p.w = Math.max(lo, Math.min(hi, Math.round((p.w + by) * 2) / 2)); if (p.w === picked.p.w) return A.hint(by > 0 ? "That is as wide as it comes" : "That is as narrow as it comes"); if (!settle(p, R(), false) || !clear(F(), p, picked.i)) return A.hint("No space to make it wider here"); picked.p = p; commit(); },
    out() { const f = F(), it = f.items[picked.i]; const list = itemsOf(f, room[1]).filter((q) => q !== it); picked = null; mark(); record(f, room[1], list); A.hint("Taken out. Undo brings it back."); },
    add(c) {
      const f = F(), r = R(), base = { k: c.k, w: c.w, d: c.d, h: c.h, r: 0, room: room[1] }, spots = [];
      // against a wall if it has a back, anywhere it fits if not
      if (BACKED.has(c.k)) for (const [rot, x, z, along] of [[0, null, r.z + r.d, "x"], [180, null, r.z, "x"], [90, r.x, null, "z"], [270, r.x + r.w, null, "z"]]) { const L = along === "x" ? r.w : r.d, o = along === "x" ? r.x : r.z; for (let t = 0.5; t < L; t += 0.5) spots.push({ ...base, r: rot, x: x ?? o + t, z: z ?? o + t, off: Math.abs(t - L / 2) }); }
      else for (let a = 0.5; a < r.w; a += 0.5) for (let b = 0.5; b < r.d; b += 0.5) { const e = Math.min(a, r.w - a) + Math.min(b, r.d - b); spots.push({ ...base, x: r.x + a, z: r.z + b, off: c.k === "rug" || c.k === "table" || c.k === "coffee" ? -Math.min(a, r.w - a) - Math.min(b, r.d - b) : e }); }
      spots.sort((a, b) => a.off - b.off);
      for (const s of spots) { const { off, ...p } = s; if (settle(p, r, false) && clear(f, p, -1)) { picked = { p, i: -1, fi: room[0], fresh: true }; lift(); return commit(); } }
      A.hint(`No clear space for a ${c.name.toLowerCase()} in this room`);
    },
  };
  /* touching the furniture */
  const ray = new THREE.Raycaster(), hitBox = new THREE.Box3(), at = new THREE.Vector3(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  function aim(e) { const q = A.dom.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - q.left) / q.width) * 2 - 1, -((e.clientY - q.top) / q.height) * 2 + 1), A.camera); }
  function touched(fi, ri) {
    const f = S().floors[fi]; let best = null;
    f.items.forEach((p, i) => { if (p.room !== ri) return; const [w, d] = span(p), y = p.y ?? f.base; hitBox.min.set(p.x - w / 2 - 0.15, y, -p.z - d / 2 - 0.15); hitBox.max.set(p.x + w / 2 + 0.15, y + Math.max(0.3, p.h), -p.z + d / 2 + 0.15); const h = ray.ray.intersectBox(hitBox, at); if (h) { const far = h.distanceTo(ray.ray.origin) + (p.k === "rug" ? 60 : 0); if (!best || far < best.far) best = { i, p, far }; } });
    return best;
  }
  const point = (fi) => { ground.constant = -S().floors[fi].base; return ray.ray.intersectPlane(ground, at) ? [at.x, -at.z] : null; };
  A.dom.parentElement.addEventListener("pointerdown", (e) => {
    if (!open || tab !== "items" || !inside() || !e.isPrimary || e.target !== A.dom || !room || drag) return;
    aim(e); const b = touched(...room);
    if (!b) return;
    if (STAY.has(b.p.k)) { A.hint(b.p.k === "car" || b.p.k === "scooter" ? "This stays in its parking" : "This stays where its pipes are"); return; }
    e.stopPropagation();
    if (!picked || picked.i !== b.i || picked.fi !== room[0]) { picked = { p: { ...b.p }, i: b.i, fi: room[0] }; mark(); show(); }
    const g = point(room[0]); drag = { id: e.pointerId, from: [e.clientX, e.clientY], off: g ? [picked.p.x - g[0], picked.p.z - g[1]] : [0, 0], was: { ...picked.p }, on: false };
  }, true);
  window.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on) { if (Math.hypot(e.clientX - drag.from[0], e.clientY - drag.from[1]) < 6) return; drag.on = true; lift(); }
    aim(e); const g = point(picked.fi); if (!g) return;
    const p = { ...picked.p, x: g[0] + drag.off[0], z: g[1] + drag.off[1] };
    if (settle(p, S().floors[picked.fi].rooms[p.room])) picked.p = p;
    picked.bad = !clear(S().floors[picked.fi], picked.p, picked.i); hold(); mark();
  });
  const up = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (!d.on) return;
    if (picked.bad || e.type === "pointercancel") { picked.p = d.was; picked.bad = false; hold(); mark(); refurnish(picked.fi); if (e.type !== "pointercancel") A.hint("Something is already there, or it blocks a door"); return; }
    commit();
  };
  window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);

  /* ── the front of the house: colours here and now, the rest is built by the server ── */
  let front = null, frontPast = [];
  const E = () => S().elevation;
  const frontNow = () => { if (!front) front = { style: E().id, overrides: copy(E().overrides || {}) }; return front; };
  function setFront(patch, label) {
    const f = frontNow(); frontPast.push(copy(f));
    if (patch.style) front = { style: patch.style, overrides: {} }; else { front = { style: f.style, overrides: { ...f.overrides, ...patch } }; }
    if (label) A.restyle(front, patch.style ? `Building the ${label} front…` : "Changing the front…"); else paintFront();
    show();
  }
  function paintFront() { const p = { ...E().palette, ...(front.overrides.palette || {}) }; A.palette(p); clearTimeout(paintFront.t); paintFront.t = setTimeout(() => A.post({ type: "elevation", quiet: true, style: front.style, overrides: front.overrides }), 500); }
  const pal = () => ({ ...E().palette, ...(frontNow().overrides.palette || {}) });

  /* ── the tray ── */
  const el = (html, fn, cls = "") => { const b = document.createElement("button"); b.innerHTML = html; b.className = cls; b.onclick = fn; return b; };
  const swatch = (name, hex, on, fn) => el(`<i style="background:${hex}"></i><span>${name}</span>`, fn, `sw${on ? " on" : ""}`);
  const same = (a, b) => String(a || "").toLowerCase() === String(b || "").toLowerCase();
  function tabList() {
    if (!inside()) { const n = E().now || {}, l = ["style", "palette", "paint", "trim"]; for (const k of ["frontWall", "screen"]) if (n[k] != null) l.push(k); return [...l, "rail", "windows", "roof", "idea"]; }
    const has = (...k) => (whole ? true : itemsOf(F(), room[1]).some((p) => k.includes(p.k))), out = ["looks", "wall", "feature", "floor"];
    if (whole || (F().openings || []).some((o) => o.kind === "window")) out.push("curtain");
    if (!whole) out.push("items");
    if (has("sofa", "chaise", "armchair", "chair", "swing")) out.push("sofa"); if (has("bed")) out.push("bed"); if (has("counter")) out.push("kitchen"); out.push("wood"); if (has("rug")) out.push("rug");
    return out;
  }
  function pickList(list, now, none, set) { if (none) row.append(el("<i class=\"none\"></i><span>As designed</span>", () => set(null), `sw${now ? "" : " on"}`)); for (const [n, h] of list) row.append(swatch(n, h, same(now, h), () => set(h))); }
  function show() {
    if (!open) return;
    const list = tabList(); if (!list.includes(tab)) tab = list[0];
    const was = row.dataset.tab === tab + whole + (room || "") ? row.scrollLeft : 0; row.dataset.tab = tab + whole + (room || "");
    side = inside(); $("diy-name").textContent = !inside() ? "Front of the house" : whole ? "Whole house" : R().name;
    $("diy-scope").hidden = !inside(); for (const b of $("diy-scope").children) b.classList.toggle("on", (b.dataset.all === "1") === whole);
    $("diy-undo").disabled = !(inside() ? past : frontPast).length;
    if (tabs.dataset.list !== list.join()) { tabs.dataset.list = list.join(); tabs.innerHTML = ""; for (const k of list) { const b = el(TITLES[k], () => { tab = k; if (k !== "items") { picked = null; mark(); } show(); b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); if (k === "items") A.hint("Touch a piece and slide it"); }); b.dataset.k = k; tabs.append(b); } }
    for (const b of tabs.children) b.classList.toggle("on", b.dataset.k === tab);
    row.innerHTML = ""; row.className = "diy-row";
    const C = S().diy || { themes: [], floors: [], pieces: [] };
    if (!inside()) {
      const f = frontNow(), n = E().now || {};
      if (tab === "style") { for (const s of E().styles || []) row.append(el(`<em>${s.colors.map((c) => `<i style="background:${c}"></i>`).join("")}</em><b>${s.name}</b><small>${s.region}</small>`, () => setFront({ style: s.id }, s.name), `look${s.id === E().id ? " on" : ""}`)); }
      else if (tab === "palette") { row.append(el("<i class=\"none\"></i><span>As designed</span>", () => { const o = { ...f.overrides }; delete o.palette; frontPast.push(copy(f)); front = { style: f.style, overrides: o }; A.restyle(front, "Changing the front…"); }, `sw${f.overrides.palette ? "" : " on"}`)); for (const p of A.PALETTES) row.append(el(`<i style="background:linear-gradient(${p.wall} 62%, ${p.trim} 62%)"></i><span>${p.name}</span>`, () => setFront({ palette: { wall: p.wall, trim: p.trim, accent: p.trim, plinth: p.plinth } }), `sw wide${same(pal().wall, p.wall) && same(pal().trim, p.trim) ? " on" : ""}`)); }
      else if (tab === "paint") pickList(PAINTS, pal().wall, false, (h) => setFront({ palette: { ...f.overrides.palette, wall: h } }));
      else if (tab === "trim") pickList(ACCENTS, pal().accent, false, (h) => setFront({ palette: { ...f.overrides.palette, trim: h, accent: h } }));
      else if (tab === "idea") row.append(idea);
      else for (const [k, name] of Object.entries(NAMES[tab])) row.append(el(`<i style="background:${k ? SHADE[k] || pal().wall : pal().wall}"></i><span>${name}</span>`, () => { if ((n[tab] || "") !== k) setFront({ [tab]: k || null }, name.toLowerCase()); }, `sw wide${(n[tab] || "") === k ? " on" : ""}`));
    } else {
      const L = whole ? decor.all : lookOf(decor, F(), room[1]);
      if (tab === "looks") {
        row.append(el("<em><i class=\"none\"></i></em><b>As designed</b>", () => theme(null), `look${(whole ? decor.theme || Object.keys(decor.all).length : L.wall || L.floor) ? "" : " on"}`));
        for (const t of C.themes) row.append(el(`<em>${["wall", "feature", "sofa", "wood"].map((k) => `<i style="background:${t.look[k]}"></i>`).join("")}</em><b>${t.name}</b>`, () => theme(t), `look${(whole ? decor.theme === t.id : same(L.wall, t.look.wall) && same(L.wood, t.look.wood)) ? " on" : ""}`));
      } else if (tab === "floor") { row.append(el("<i class=\"none\"></i><span>As designed</span>", () => choose("floor", null), `sw wide${L.floor ? "" : " on"}`)); for (const x of C.floors) row.append(el(`<i style="background:${x.colour}"></i><span>${x.name}</span>`, () => choose("floor", x.k), `sw wide${L.floor === x.k ? " on" : ""}`)); }
      else if (tab === "feature") {
        if (!whole && L.feature) row.append(el(`${ICON.turn}<span>Other wall</span>`, () => { const s = (L.side + 1) % 4; change((n) => { const q = n.rooms[keyOf(F(), R())] || (n.rooms[keyOf(F(), R())] = {}); q.feature = L.feature; q.side = s; }); }, "do"));
        row.append(el("<i class=\"none\"></i><span>None</span>", () => choose("feature", whole ? null : ""), `sw${L.feature ? "" : " on"}`)); for (const [n, h] of PAINTS) row.append(swatch(n, h, same(L.feature, h), () => choose("feature", h)));
      } else if (tab === "items") pieces(C.pieces);
      else pickList({ wall: PAINTS, curtain: CLOTHS, sofa: CLOTHS, bed: CLOTHS, rug: CLOTHS, wood: WOODS, kitchen: KITCHENS }[tab], L[tab], true, (h) => choose(tab, h));
    }
    row.scrollLeft = was;
    if (!was) { const on = row.querySelector(".on"); if (on && on.offsetLeft > row.clientWidth - 90) row.scrollLeft = on.offsetLeft - 60; }
  }
  function pieces(list) {
    if (picked) {
      const p = picked.p, c = list.find((q) => q.k === p.k);
      row.classList.add("hand");
      row.append(Object.assign(document.createElement("p"), { className: "held", innerHTML: `<b>${c ? c.name : "This piece"}</b><small>${feet(p.w)} × ${feet(p.d)}</small>` }));
      row.append(el(`${ICON.turn}<span>Turn</span>`, act.turn, "do"));
      if (SIZES[p.k]) row.append(el(`${ICON.less}<span>Smaller</span>`, () => act.size(-0.5), "do"), el(`${ICON.more}<span>Bigger</span>`, () => act.size(0.5), "do"));
      row.append(el(`${ICON.out}<span>Take out</span>`, act.out, "do"), el("<span>Done</span>", () => { picked = null; mark(); show(); }, "do gold"));
      return;
    }
    const type = R().type, mine = list.filter((c) => c.rooms.includes(type));
    row.append(Object.assign(document.createElement("p"), { className: "held", innerHTML: mine.length ? "<b>Add</b><small>or touch a piece<br>and slide it</small>" : "<b>Nothing to add here</b><small>Colours and floor can change</small>" }));
    // each drawn to one scale, as it stands on the plan
    for (const c of mine) row.append(el(`<svg viewBox="-4 -3.6 8 7.2"><rect x="${-c.w / 2}" y="${-c.d / 2}" width="${c.w}" height="${c.d}" rx=".35"/>${BACKED.has(c.k) ? `<path d="M${-c.w / 2} ${-c.d / 2 + 0.45}h${c.w}"/>` : ""}</svg><span>${c.name}</span>`, () => act.add(c), "piece"));
  }
  const feet = (v) => { const n = Math.round(v * 12); return `${Math.floor(n / 12)}'${n % 12 ? ` ${n % 12}"` : ""}`; };

  function where() {
    // walking, it is the room you are in; from above, the one you touched last, or the living room
    if (A.mode === "walk") { const h = A.here(); if (h) room = h; }
    if (!room) { const fi = Math.max(0, A.focus), f = S().floors[fi]; const ri = ["living", "dining", "master_bedroom", "bedroom", "kitchen"].map((t) => f.rooms.findIndex((r) => r.type === t)).find((i) => i >= 0); room = [fi, ri ?? 0]; }
  }
  const api = {
    get open() { return open; }, take, tintOf, get decor() { return decor; }, get room() { return room; }, get dragging() { return !!drag; },
    /** The new front is up: carry on where we were. */
    back() { put(decor, { still: true }); },
    start() {
      if (open) return api.stop();
      open = true; whole = false; picked = null; front = null; frontPast = [];
      if (inside()) where();
      document.body.classList.add("designing"); box.hidden = false; tab = ""; show();
      if (A.mode === "dollhouse") { A.see(...room); A.hint("Touch any room to change it"); } else if (A.mode === "walk") A.hint("Walk to a room, then change it"); else A.hint("");
    },
    stop() {
      if (!open) return;
      open = false; drop(); document.body.classList.remove("designing"); box.hidden = true;
      if (timer) send();
      if (A.mode === "dollhouse") A.home();
    },
    /** A room touched from above, or walked into. */
    enter(fi, ri) { if (!open || (room && room[0] === fi && room[1] === ri)) return; if (drag) return; room = [fi, ri]; picked = null; mark(); show(); if (A.mode === "dollhouse") A.see(fi, ri); },
    /** The way of looking changed under the open tray. */
    turned() { if (!open) return; picked = null; mark(); if (inside() !== side) tab = ""; if (inside()) where(); else { front = null; } show(); if (A.mode === "dollhouse") A.see(...room); },
    failed(msg) { A.hint(msg || "Not saved. Check the signal and try again."); },
  };
  $("diy-x").onclick = api.stop;
  $("diy-undo").onclick = () => {
    if (inside()) { if (past.length) put(past.pop(), { back: true }); return; }
    if (!frontPast.length) return;
    const was = front; front = frontPast.pop();
    const { palette: a, ...x } = was.overrides, { palette: b, ...y } = front.overrides;
    if (was.style === front.style && JSON.stringify(x) === JSON.stringify(y) && b) paintFront(); else A.restyle(front, "Putting the front back…");
    show();
  };
  for (const b of $("diy-scope").children) b.onclick = () => { whole = b.dataset.all === "1"; picked = null; mark(); if (!whole && !room) where(); show(); };
  return api;
}
