// Bricks Agent · 3D dollhouse viewer.
//
// The app hands over a scene (Utils/dollhouse.js, GET /ai/plan-dollhouse) with
// window.bricks3d.load(scene); everything else happens here, on the phone:
//   Outside   — orbit the finished house on its plot
//   Dollhouse — roof off, floors lifted apart, the walls facing you lowered so
//               every room is in view; tap a room (or its label) to step in
//   Walk in   — eye height inside, drag to look, thumb to walk, stairs between floors
// plus outside colour schemes and a day / evening switch.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { makeMaterials, applyPalette, PALETTES } from "./materials.js";
import { buildScene, FACADE_NORMAL } from "./build.js";
import { Walker } from "./walk.js";

const $ = (id) => document.getElementById(id);
const post = (msg) => {
  try { window.BricksBridge?.postMessage(JSON.stringify(msg)); } catch (_) { /* not inside the app */ }
};
const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* ───────────────────────────── tweens ───────────────────────────── */
const tweens = new Set();
const ease = {
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: (t) => { const c = 1.45; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
};
function tween(dur, fn, { e = ease.inOut, delay = 0, done } = {}) {
  const tw = { t: -delay, dur: reduceMotion ? 0.001 : dur, fn, e, done };
  tweens.add(tw);
  return tw;
}
function stepTweens(dt) {
  for (const tw of [...tweens]) {
    tw.t += dt;
    if (tw.t < 0) continue;
    const k = Math.min(1, tw.t / tw.dur);
    tw.fn(tw.e(k));
    if (k >= 1) { tweens.delete(tw); tw.done?.(); }
  }
}
const lerp = (a, b, k) => a + (b - a) * k;

/* ───────────────────────────── renderer ───────────────────────────── */
const stage = $("stage");
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.3, 4000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minPolarAngle = 0.12;
controls.maxPolarAngle = 1.42;
controls.enablePan = true;
controls.screenSpacePanning = true;

// sky: a painted gradient dome (no image downloads)
const skyU = { top: { value: new THREE.Color("#7FB2E5") }, horizon: { value: new THREE.Color("#F4EADB") }, bottom: { value: new THREE.Color("#DCD3C3") } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false,
  vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
  fragmentShader: "uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(horizon, top, pow(h, 0.55)) : mix(horizon, bottom, pow(-h, 0.4)); gl_FragColor = vec4(c, 1.0); }",
}));
scene.add(sky);
scene.fog = new THREE.Fog("#EDE6DA", 260, 900);

// the land beyond the plot: a soft field that fades into the horizon fog
const land = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshStandardMaterial({ color: "#AEB98F", roughness: 1 }));
land.rotation.x = -Math.PI / 2;
land.position.y = -0.2;
land.receiveShadow = true;
scene.add(land);

const hemi = new THREE.HemisphereLight("#FFFFFF", "#BFA88A", 1.15);
scene.add(hemi);
const sun = new THREE.DirectionalLight("#FFF4E2", 2.4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.04;
scene.add(sun, sun.target);

const M = makeMaterials();
// indoors the ceiling blocks the sun: a soft light that walks with you, like daylight bouncing off the floor
const walkLight = new THREE.PointLight("#FFF1DD", 0, 34, 1.6);
// behind and above your head, like light bouncing off the room — never a flashlight on a wall a foot away
walkLight.position.set(0, 1.6, 3.2);
camera.add(walkLight);
scene.add(camera);
// every level you can walk: the storeys, then the terrace (reached by the last stair)
let levels = [];
const walker = new Walker(camera, renderer.domElement, $("stick"), () => levels);

/* ───────────────────────────── state ───────────────────────────── */
let S = null, built = null, mode = "outside", focus = -1, explodeOn = false, dusk = false, intro = false;
const facadeCut = new Map();   // facade group → current scale
const CUT = 3 / 9.5;           // walls facing the camera drop to 3'

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);

/* ───────────────────────────── load ───────────────────────────── */
function load(scn, opts = {}) {
  try {
    if (!scn || !Array.isArray(scn.floors) || !scn.floors.length) throw new Error("no floors");
    if (built) { scene.remove(built.root); dispose(built.root); }
    S = scn;
    built = buildScene(S, M);
    scene.add(built.root);
    levels = [...built.floors];
    if (S.roof.walk) levels.push({ F: { index: S.floors.length, label: "Terrace", base: S.roof.base, walk: S.roof.walk, rooms: S.roof.rooms, stairRoom: S.roof.stairRoom, stair: null }, group: built.roof });
    fitSun();
    buildChips();
    $("name").textContent = opts.title || S.name || "Your house";
    $("sub").textContent = `${S.floors.length === 1 ? "1 floor" : `${S.floors.length} floors`} · ${Math.round(S.footprint.width)}' × ${Math.round(S.footprint.depth)}'`;
    const saved = PALETTES.find((p) => p.id === (opts.palette || localStorage.getItem("bricks3d.palette")));
    setPalette((saved || PALETTES[0]).id, false);
    resize();
    playIntro();
    post({ type: "ready", floors: S.floors.length });
    return { ok: true };
  } catch (e) {
    post({ type: "error", error: String(e && e.message || e) });
    return { ok: false, error: String(e && e.message || e) };
  }
}

function dispose(obj) {
  obj.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
}

function fitSun() {
  const W = S.footprint.width, D = S.footprint.depth, R = Math.max(W, D) * 1.4 + 20;
  // land and haze sized to the house, so the scene reads the same at any size
  const r = S.camera.radius;
  land.scale.setScalar(r * 12);
  land.position.set(W / 2, -0.2, -D / 2);
  scene.fog.near = r * 3.2;
  scene.fog.far = r * 11;
  sun.position.set(W / 2 + R * 0.55, R * 1.1, -D / 2 + R * 0.75);
  sun.target.position.set(W / 2, 0, -D / 2);
  const c = sun.shadow.camera;
  c.left = c.bottom = -R; c.right = c.top = R; c.near = 1; c.far = R * 4;
  c.updateProjectionMatrix();
}

/** Camera distance that fits the whole house on this screen (portrait phones are narrow). */
function fitDistance() {
  const W = S.footprint.width, D = S.footprint.depth, H = S.heights.plinth + S.floors.length * S.heights.floor + 6;
  const R = 0.5 * Math.sqrt(W * W + D * D + H * H) * 1.12;
  const vfov = THREE.MathUtils.degToRad(camera.fov);
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
  // leave room for the top bar and the dock
  return R / Math.sin(Math.min(vfov * 0.82, hfov) / 2);
}

const homeView = () => {
  const [tx, ty, tz] = S.camera.target;
  const r = fitDistance();
  // from the road, a little to the right, a little above: how you'd first see it
  return { pos: new THREE.Vector3(tx + r * 0.42, ty + r * 0.36, -tz + r * 0.86), target: new THREE.Vector3(tx, ty * 0.75, -tz) };
};

function flyTo(pos, target, dur = 1.1, done) {
  const p0 = camera.position.clone(), t0 = controls.target.clone();
  tween(dur, (k) => { camera.position.lerpVectors(p0, pos, k); controls.target.lerpVectors(t0, target, k); }, { done });
}

/* ───────────────────────────── intro: the house builds itself ───────────────────────────── */
function playIntro() {
  intro = true;
  const H = S.heights.floor;
  for (const f of built.floors) f.group.position.y = 60 + f.F.index * 14;
  built.roof.position.y = 90;
  built.site.children[0].scale.set(1, 1, 1);
  const home = homeView();
  const far = home.pos.clone().sub(home.target).multiplyScalar(1.9).add(home.target);
  far.y += S.camera.radius * 0.6;
  camera.position.copy(far);
  controls.target.copy(home.target);
  controls.enabled = false;
  hideUI(true);
  setTimeout(() => $("loading").classList.add("gone"), 150);
  let d = 0.35;
  built.floors.forEach((f, i) => {
    const y0 = f.group.position.y;
    tween(0.75, (k) => { f.group.position.y = lerp(y0, 0, k); }, { e: ease.back, delay: d + i * 0.32 });
    // furniture settles a beat later
    f.furniture.scale.set(1, 0.001, 1);
    tween(0.45, (k) => f.furniture.scale.set(1, Math.max(0.001, k), 1), { e: ease.back, delay: d + i * 0.32 + 0.6 });
  });
  d += built.floors.length * 0.32 + 0.25;
  tween(0.8, (k) => { built.roof.position.y = lerp(90, 0, k); }, { e: ease.back, delay: d });
  flyTo(home.pos, home.target, 2.6 + built.floors.length * 0.3);
  tween(0.001, () => {}, {
    delay: d + 0.9,
    done: () => {
      intro = false;
      controls.enabled = true;
      hideUI(false);
      setMode("outside", { fly: false });
      showHint(S.floors.length > 1 ? "Tap Dollhouse to see inside every floor" : "Tap Dollhouse to see inside");
      void H;
    },
  });
}

/* ───────────────────────────── modes ───────────────────────────── */
function setMode(m, { fly = true } = {}) {
  mode = m;
  for (const b of document.querySelectorAll(".modes button")) b.classList.toggle("on", b.dataset.mode === m);
  $("palettes").hidden = true;
  if (m === "walk") return enterWalk();
  exitWalkUI();
  controls.enabled = true;
  layoutFloors();
  if (fly) {
    const home = homeView();
    if (m === "dollhouse") {
      // higher, so you look down into the rooms
      const f = focus >= 0 ? built.floors[focus].F : null;
      const tY = f ? f.base + 2 : home.target.y;
      const off = home.pos.clone().sub(home.target);
      off.y *= 1.75;
      flyTo(new THREE.Vector3(home.target.x, tY, home.target.z).add(off.multiplyScalar(f ? 0.82 : 1.05)), new THREE.Vector3(home.target.x, tY, home.target.z));
    } else {
      flyTo(home.pos, home.target);
    }
  }
}

/** Where each floor and the roof should sit for the current mode and focus. */
function layoutFloors() {
  const n = built.floors.length;
  // floors lifted far enough apart to see into each one from above
  const gap = mode === "dollhouse" && n > 1 && (explodeOn || focus < 0) ? 12 : explodeOn && mode === "outside" ? 9 : 0;
  built.floors.forEach((f, i) => {
    const away = focus >= 0 && i > focus && mode !== "walk";
    const y1 = away ? 70 + i * 10 : i * gap;
    const y0 = f.group.position.y;
    f.group.visible = true;
    tween(0.7, (k) => { f.group.position.y = lerp(y0, y1, k); }, { done: () => { f.group.visible = !away; } });
  });
  const roofAway = mode === "dollhouse" || focus >= 0;
  const r0 = built.roof.position.y, r1 = roofAway ? 80 : n * gap;
  built.roof.visible = true;
  tween(0.7, (k) => { built.roof.position.y = lerp(r0, r1, k); }, { done: () => { built.roof.visible = !roofAway; } });
  $("explode").classList.toggle("on", explodeOn);
}

/* ───────────────────────────── floors ───────────────────────────── */
function buildChips() {
  const box = $("floors");
  box.innerHTML = "";
  const add = (label, i) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.dataset.i = i;
    b.onclick = () => focusFloor(i);
    box.appendChild(b);
  };
  if (S.floors.length > 1) add("All floors", -1);
  S.floors.forEach((f, i) => add(String(f.label).split(" — ")[0], i));
  markChips();
}
function markChips() {
  for (const b of $("floors").children) b.classList.toggle("on", Number(b.dataset.i) === focus || (S.floors.length === 1 && Number(b.dataset.i) === 0));
}
function focusFloor(i) {
  focus = S.floors.length === 1 ? -1 : i;
  markChips();
  if (mode === "walk") {
    const f = built.floors[Math.max(0, i)];
    const room = pickStartRoom(f.F);
    walker.enter(f, room, S.heights.eye);
    return;
  }
  setMode(mode === "outside" && i >= 0 ? "dollhouse" : mode);
}

/* ───────────────────────────── walking ───────────────────────────── */
function pickStartRoom(F) {
  const order = ["living", "dining", "passage", "master_bedroom", "bedroom", "kitchen"];
  for (const t of order) { const r = F.rooms.find((x) => x.type === t); if (r) return r; }
  return F.rooms[0];
}
let orbitSaved = null;
function enterWalk(room = null, floorIndex = null) {
  mode = "walk";
  for (const b of document.querySelectorAll(".modes button")) b.classList.toggle("on", b.dataset.mode === "walk");
  const fi = floorIndex ?? Math.max(0, focus);
  // everything back in place, walls up, ceilings on
  explodeOn = false;
  built.floors.forEach((f) => { f.group.visible = true; f.group.position.y = 0; });
  built.roof.visible = true; built.roof.position.y = 0;
  for (const f of built.floors) for (const g of Object.values(f.facades)) { g.scale.y = 1; facadeCut.set(g, 1); }
  orbitSaved = { pos: camera.position.clone(), target: controls.target.clone() };
  controls.enabled = false;
  const f = built.floors[fi];
  const r = room || pickStartRoom(f.F);
  // fly in, then hand over to the walker
  const eyeY = f.F.base + S.heights.eye;
  const cx = r.x + r.w / 2, cz = -(r.z + r.d / 2);
  tween(1.0, (k) => {
    camera.position.lerpVectors(orbitSaved.pos, new THREE.Vector3(cx, eyeY, cz), k);
    camera.fov = lerp(40, 70, k); camera.updateProjectionMatrix();
  }, { done: () => { walker.enter(f, r, S.heights.eye); showWalkUI(); } });
  tween(0.8, (k) => { walkLight.intensity = lerp(0, dusk ? 26 : 40, k); hemi.intensity = lerp(dusk ? 0.42 : 1.15, dusk ? 0.7 : 1.55, k); });
  $("labels").innerHTML = "";
}
function showWalkUI() {
  $("walkui").hidden = false;
  $("dock").hidden = true;
  $("top").hidden = true;
  showHint("Drag to look around · use the circle to walk");
}
function exitWalkUI() {
  if (!walker.active) return;
  walker.active = false;
  $("walkui").hidden = true;
  $("dock").hidden = false;
  $("top").hidden = false;
  camera.fov = 40; camera.updateProjectionMatrix();
  camera.up.set(0, 1, 0);
  walkLight.intensity = 0;
  hemi.intensity = dusk ? 0.42 : 1.15;
  if (orbitSaved) { camera.position.copy(orbitSaved.pos); controls.target.copy(orbitSaved.target); }
  controls.update();
}
$("exit").onclick = () => setMode("dollhouse");
// Up / Down walk you up (or down) the real stair: to the foot, both flights, round the landing
$("up").onclick = () => { if (walker.climb(true)) showHint("Climbing — 17 steps, turning on the landing"); };
$("down").onclick = () => { if (walker.climb(false)) showHint("Going down"); };

/* ───────────────────────────── taps: step into a room ───────────────────────────── */
const ray = new THREE.Raycaster();
let downAt = null;
renderer.domElement.addEventListener("pointerdown", (e) => { downAt = [e.clientX, e.clientY, performance.now()]; });
renderer.domElement.addEventListener("pointerup", (e) => {
  if (!downAt || mode === "walk" || intro) return;
  const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
  if (moved > 8 || performance.now() - downAt[2] > 450) return;
  const r = renderer.domElement.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
  const targets = built.floors.filter((f) => f.group.visible).flatMap((f) => f.pick);
  const hit = ray.intersectObjects(targets, false)[0];
  if (hit && mode === "dollhouse") {
    const room = hit.object.userData.room;
    enterWalk(room, room.floor);
  } else if (hit && mode === "outside") {
    showHint("Switch to Dollhouse to step into a room");
  }
});

/* ───────────────────────────── labels ───────────────────────────── */
const labelEls = new Map();
const tmp = new THREE.Vector3();
/**
 * Labels over the dollhouse. All floors at once: one tag per floor (tap to open
 * it). One floor: its rooms, each with its area; a label that would overlap one
 * already placed waits its turn (it appears as you turn the house), so the
 * screen never turns into a pile of pills.
 */
function updateLabels() {
  const box = $("labels");
  if (mode !== "dollhouse" || intro) { if (labelEls.size) { box.innerHTML = ""; labelEls.clear(); } return; }
  const W = renderer.domElement.clientWidth, H = renderer.domElement.clientHeight;
  const items = [];
  const many = focus < 0 && built.floors.length > 1;
  for (const f of built.floors) {
    if (!f.group.visible) continue;
    if (many) {
      // a tag at the front-left corner of each floor
      items.push({ key: `floor|${f.F.index}`, text: `${String(f.F.label).split(" — ")[0]} ›`, sub: "", tap: () => focusFloor(f.F.index), cls: "label floor",
        at: [-1.5, f.group.position.y + f.F.base + 4.5, 1.5], prio: 0 });
      continue;
    }
    if (focus >= 0 && f.F.index !== focus) continue;
    if (f.F.stair && f.F.stairRoom) {
      const st = f.F.stair, sr = f.F.stairRoom, ok = st.report?.ok;
      items.push({ key: `stair|${f.F.index}`, text: `Staircase ${ok ? "✓" : "!"}`, sub: `${st.report?.risers} × ${st.report?.riser_mm} mm`, tap: () => openStairSheet(f.F.index), cls: `label stair ${ok ? "ok" : "warn"}`,
        at: [sr.x + sr.w / 2, f.group.position.y + f.F.base + 6.5, -(sr.z + sr.d / 2)], prio: -1e6 });
    }
    for (const r of f.F.rooms) {
      if (r.type === "stairs" || r.area < 30) continue;
      items.push({ key: `${f.F.index}|${r.name}|${r.x}|${r.z}`, text: r.name, sub: `${r.area} sq ft`, tap: () => enterWalk(r, f.F.index), cls: "label",
        at: [r.x + r.w / 2, f.group.position.y + f.F.base + 1.2, -(r.z + r.d / 2)], prio: -r.area });
    }
  }
  // biggest rooms claim their place first
  items.sort((a, b) => a.prio - b.prio);
  const placed = [];
  const want = new Set();
  for (const it of items) {
    want.add(it.key);
    let el = labelEls.get(it.key);
    if (!el) {
      el = document.createElement("button");
      el.className = it.cls;
      el.innerHTML = it.sub ? `${it.text}<small>${it.sub}</small>` : it.text;
      el.onclick = it.tap;
      box.appendChild(el);
      labelEls.set(it.key, el);
    }
    tmp.set(it.at[0], it.at[1], it.at[2]).project(camera);
    const x = ((tmp.x + 1) / 2) * W, y = ((1 - tmp.y) / 2) * H;
    const w = el.offsetWidth || 90, h = el.offsetHeight || 26;
    const rect = [x - w / 2 - 4, y - h / 2 - 3, x + w / 2 + 4, y + h / 2 + 3];
    const onScreen = tmp.z < 1 && x > 0 && x < W && y > 70 && y < H - 80;
    const clash = placed.some((p) => rect[0] < p[2] && rect[2] > p[0] && rect[1] < p[3] && rect[3] > p[1]);
    const show = onScreen && !clash;
    if (show) placed.push(rect);
    el.style.opacity = show ? "1" : "0";
    el.style.pointerEvents = show ? "auto" : "none";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }
  for (const [k, el] of labelEls) if (!want.has(k)) { el.remove(); labelEls.delete(k); }
}

/* ───────────────────────────── the staircase sheet ───────────────────────────── */
function openStairSheet(i) {
  const st = built.floors[i].F.stair, R = st.report;
  const el = $("stairsheet");
  const to = String(R.to || "").split(" — ")[0];
  el.innerHTML = `
    <p class="sheet-title">Staircase · ${String(built.floors[i].F.label).split(" — ")[0]} → ${to}</p>
    <p class="stair-sum">RCC dog-leg · ${R.risers} risers of ${R.riser_mm} mm · treads ${R.tread_mm} mm · ${R.width_mm} mm wide · headroom ${(R.headroom_mm / 1000).toFixed(2)} m${R.arrives_into ? ` · arrives into ${R.arrives_into}` : ""}</p>
    <div class="checks">${R.checks.map((c) => `<div class="chk ${c.ok ? "ok" : c.advice ? "adv" : "bad"}"><i>${c.ok ? "✓" : "!"}</i><span>${c.rule}</span><b>${c.value}${c.unit ? " " + c.unit : ""}</b><small>${c.limit}${c.unit && !String(c.limit).includes("mm") && c.unit === "mm" ? " mm" : ""}</small></div>`).join("")}</div>
    ${R.advice ? `<p class="stair-note">${R.advice}</p>` : ""}${R.issue ? `<p class="stair-note bad">${R.issue}</p>` : ""}
    <p class="stair-src">Checked against NBC 2016 (Part 3/4) for residential stairs. Waist slab 150 mm, granite treads with 25 mm nosing, MS railing at 900 mm.</p>
    <div class="sheet-actions"><button id="stair-walk" class="primary">Walk up the stairs</button><button id="stair-close">Close</button></div>`;
  el.hidden = false;
  $("stair-close").onclick = () => { el.hidden = true; };
  $("stair-walk").onclick = () => {
    el.hidden = true;
    const f = built.floors[i];
    const [x, pz] = f.F.stair.foot;
    enterWalk({ name: "Staircase", type: "stairs", x: x - 0.5, z: pz - 0.5, w: 1, d: 1 }, i);
    setTimeout(() => walker.climb(true), 1300);
  };
  post({ type: "stair", floor: i, ok: R.ok });
}

/* ───────────────────────────── cutaway: lower the walls facing you ───────────────────────────── */
const camDir = new THREE.Vector3();
function updateCutaway(dt) {
  camDir.copy(camera.position).sub(controls.target).setY(0).normalize();
  for (const f of built.floors) {
    for (const [side, g] of Object.entries(f.facades)) {
      const facing = FACADE_NORMAL[side].dot(camDir) > 0.18;
      const want = mode === "dollhouse" && facing ? CUT : 1;
      const cur = facadeCut.get(g) ?? 1;
      const next = cur + (want - cur) * Math.min(1, dt * 7);
      facadeCut.set(g, next);
      g.scale.y = next;
      // sunshades, glass and frames belong to a standing wall: hide them while it is lowered
      const standing = next > 0.92;
      for (const m of g.children) if (m.userData.material === "shade" || m.userData.material === "glass" || m.userData.material === "frame") m.visible = standing;
    }
  }
}

/* ───────────────────────────── colour + light ───────────────────────────── */
function buildPalettes() {
  const list = $("palette-list");
  list.innerHTML = "";
  for (const p of PALETTES) {
    const b = document.createElement("button");
    b.dataset.id = p.id;
    b.innerHTML = `<i style="background:${p.wall};--trim:${p.trim}"></i>${p.name}`;
    b.onclick = () => setPalette(p.id);
    list.appendChild(b);
  }
}
function setPalette(id, tell = true) {
  const p = PALETTES.find((x) => x.id === id) || PALETTES[0];
  applyPalette(M, p);
  $("paint").querySelector(".swatch").style.background = p.wall;
  for (const b of $("palette-list").children) b.classList.toggle("on", b.dataset.id === p.id);
  try { localStorage.setItem("bricks3d.palette", p.id); } catch (_) { /* private mode */ }
  if (tell) post({ type: "palette", id: p.id });
}
// evening is blue hour, not brown: cool sky light on the walls, warm light in every window
const DAY = { top: "#7FB2E5", horizon: "#F4EADB", bottom: "#DCD3C3", fog: "#EDE6DA", hemi: 1.15, hemiSky: "#FFFFFF", hemiGround: "#BFA88A", sun: 2.4, sunC: "#FFF4E2", glow: 0, glassOp: 0.55, lamp: 0, exp: 1.05, sunH: 1.1 };
const DUSK = { top: "#1E2A55", horizon: "#E98A5E", bottom: "#2A2630", fog: "#4B4A68", hemi: 0.75, hemiSky: "#7D8CC9", hemiGround: "#2B2530", sun: 0.7, sunC: "#FF8A4C", glow: 2.6, glassOp: 0.94, lamp: 46, exp: 1.15, sunH: 0.3 };
function setTime(toDusk) {
  dusk = toDusk;
  $("time").textContent = dusk ? "☾" : "☀";
  $("time").classList.toggle("on", dusk);
  const a = dusk ? DAY : DUSK, b = dusk ? DUSK : DAY;
  const c = (x, y) => [new THREE.Color(x), new THREE.Color(y)];
  const [t0, t1] = c(a.top, b.top), [h0, h1] = c(a.horizon, b.horizon), [g0, g1] = c(a.bottom, b.bottom), [f0, f1] = c(a.fog, b.fog), [s0, s1] = c(a.sunC, b.sunC);
  const [k0, k1] = c(a.hemiSky, b.hemiSky), [q0, q1] = c(a.hemiGround, b.hemiGround);
  const base = sun.position.clone();
  tween(1.6, (k) => {
    skyU.top.value.lerpColors(t0, t1, k); skyU.horizon.value.lerpColors(h0, h1, k); skyU.bottom.value.lerpColors(g0, g1, k);
    scene.fog.color.lerpColors(f0, f1, k);
    hemi.intensity = lerp(a.hemi, b.hemi, k);
    hemi.color.lerpColors(k0, k1, k); hemi.groundColor.lerpColors(q0, q1, k);
    M.glass.opacity = lerp(a.glassOp, b.glassOp, k);
    sun.intensity = lerp(a.sun, b.sun, k); sun.color.lerpColors(s0, s1, k);
    sun.position.y = lerp(base.y, (base.y / (dusk ? a.sunH : a.sunH)) * b.sunH, k);
    M.glass.emissiveIntensity = lerp(a.glow, b.glow, k);
    for (const f of built?.floors || []) f.lamp.intensity = lerp(a.lamp, b.lamp, k);
    renderer.toneMappingExposure = lerp(a.exp, b.exp, k);
  });
  post({ type: "time", dusk });
}

/* ───────────────────────────── UI wiring ───────────────────────────── */
for (const b of document.querySelectorAll(".modes button")) b.onclick = () => setMode(b.dataset.mode);
$("explode").onclick = () => { explodeOn = !explodeOn; if (mode === "walk") return; layoutFloors(); };
$("paint").onclick = () => { $("palettes").hidden = !$("palettes").hidden; };
$("time").onclick = () => setTime(!dusk);
buildPalettes();

function hideUI(h) {
  $("top").hidden = h;
  $("dock").hidden = h;
}
let hintTimer = null;
function showHint(text) {
  const el = $("hint");
  el.textContent = text;
  el.hidden = false;
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => { el.hidden = true; }, 3800);
}

/* ───────────────────────────── loop ───────────────────────────── */
const clock = new THREE.Clock();
const perf = { frames: 0, cpuMs: 0, worstMs: 0 };
function frame() {
  const t0 = performance.now();
  const dt = Math.min(clock.getDelta(), 0.05);
  stepTweens(dt);
  if (built) {
    if (mode === "walk" && walker.active) {
      walker.update(dt);
      const here = walker.roomHere();
      $("here").textContent = walker.guiding ? "Staircase" : here ? here.name : "";
      const near = walker.nearStair();
      $("up").hidden = walker.guiding || !near.up;
      $("down").hidden = walker.guiding || !near.down;
      $("stick").style.opacity = walker.guiding ? "0.35" : "";
    } else {
      controls.update();
      updateCutaway(dt);
    }
    updateLabels();
  }
  renderer.render(scene, camera);
  const ms = performance.now() - t0;
  perf.frames++; perf.cpuMs += ms; perf.worstMs = Math.max(perf.worstMs, ms);
  requestAnimationFrame(frame);
}
resize();
requestAnimationFrame(frame);

window.bricks3d = {
  load,
  setPalette: (id) => setPalette(id),
  setTime: (t) => setTime(t === "dusk"),
  mode: (m) => setMode(m),
  palettes: PALETTES.map(({ id, name }) => ({ id, name })),
  // how hard the phone is working: draw calls, triangles, average and worst frame (CPU side)
  stats: () => ({
    calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
    frames: perf.frames, avgMs: perf.frames ? +(perf.cpuMs / perf.frames).toFixed(2) : 0, worstMs: +perf.worstMs.toFixed(2),
  }),
};
// developer hook (only with ?dev in the URL): look inside while tuning performance
if (/[?&]dev(&|$)/.test(location.search)) window.bricks3d._dev = { renderer, scene, camera, perf, M, sun, controls, walker, get levels() { return levels; } };
post({ type: "boot" });
