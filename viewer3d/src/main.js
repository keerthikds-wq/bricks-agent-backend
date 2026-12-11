// Bricks Agent · 3D dollhouse viewer.
//
// The app hands over a scene (Utils/dollhouse.js, GET /ai/plan-dollhouse) with
// window.bricks3d.load(scene); everything else happens here, on the phone:
//   Outside   — orbit the finished house on its plot
//   Dollhouse — roof off, floors lifted apart, the walls facing you lowered so
//               every room is in view; tap a room (or its label) to step in
//   Plan      — straight down, cut at sill height like an architect's plan: dark
//               walls, windows and door swings, every room named and sized
//   Walk in   — eye height inside, drag to look, thumb to walk, stairs between floors
// plus the front elevation in an Indian style (Utils/elevation), chosen from a
// list, a description or a photo (the app does the asking),
// plus outside colour schemes and a day / evening switch.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { makeMaterials, applyPalette, PALETTES } from "./materials.js";
import { buildScene, buildPlan, FACADE_NORMAL } from "./build.js";
import { Walker } from "./walk.js";

const $ = (id) => document.getElementById(id);
const post = (msg) => {
  try { window.BricksBridge?.postMessage(JSON.stringify(msg)); } catch (_) { /* not inside the app */ }
};
const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
// opened from a shared link (Controller/share): look, don't change — no restyling, nothing sent anywhere
const SHARED = /[?&]shared(&|=|$)/.test(location.search);
if (SHARED) document.body.classList.add("shared");
// in a browser (not inside the app): full screen, save a picture, keys on a computer
const BROWSER = !window.BricksBridge;
if (BROWSER) document.body.classList.add("browser");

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
// A phone's 3× screen at full resolution, with soft shadows, is what made walking crawl:
// start at a sensible density for the device, then let the frame rate decide (see quality()).
const PHONE = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || Math.min(screen.width, screen.height) < 600;
// Sharpness: a phone's screen is 2–3× dense. 1× (where a slow frame used to push it, for good)
// smears every edge; 2× is crisp on any phone. Never below 1.5× on a dense screen.
const DEVICE_DPR = window.devicePixelRatio || 1;
const DPR_MAX = Math.min(DEVICE_DPR, 2);
const DPR_MIN = Math.min(DEVICE_DPR, 1.5);
let dpr = DPR_MAX;
renderer.setPixelRatio(dpr);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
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

// the plan: an orthographic camera straight down, moved by its own touch handling
// (pan with a finger, pinch to zoom) — no perspective, nothing leaning, every wall true
const planCam = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.5, 2000);
const plan = { center: new THREE.Vector3(), up: new THREE.Vector3(0, 0, -1), scale: 0.05, fit: 0.05, floor: 0, groups: new Map() };
const PLAN_CUT = 4;                                       // feet above the floor: through the windows, under the lintels
const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
let view = camera;                                        // the camera drawing the frame

/*
 * Ambient occlusion: the soft contact shade where a wall meets the floor, under a sunshade,
 * round a sofa's feet, in a room's corners — what makes a model read as a real place.
 * It costs a second look at the scene each frame, so the frame rate decides: a phone that
 * can't keep up loses it first (before any sharpness), and keeps it off for the visit.
 * Drawn through a 4× multisampled target so edges stay as clean as without it.
 */
const fx = { composer: null, ao: null, on: false, blocked: /[?&]noao(&|$)/.test(location.search) };
function makeFx() {
  if (fx.blocked || fx.composer) return;
  try {
    const size = renderer.getSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    const c = new EffectComposer(renderer, rt);
    c.addPass(new RenderPass(scene, camera));
    const ao = new GTAOPass(scene, camera, Math.max(1, size.x), Math.max(1, size.y));
    // in feet: shade reaches about two feet from a corner, fades with distance, never blackens
    ao.updateGtaoMaterial({ radius: 2.4, distanceExponent: 1.6, thickness: 2.5, scale: 1.0, samples: PHONE ? 10 : 16, distanceFallOff: 1, screenSpaceRadius: false });
    ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: PHONE ? 5 : 8, radiusExponent: 1, rings: 2, samples: PHONE ? 10 : 16 });
    ao.blendIntensity = 0.85;
    c.addPass(ao);
    c.addPass(new OutputPass());
    fx.composer = c; fx.ao = ao; fx.on = true;
    sizeFx();
  } catch (e) {
    fx.composer = null; fx.ao = null; fx.on = false; fx.blocked = true;
  }
}
function sizeFx() {
  if (!fx.composer) return;
  fx.composer.setPixelRatio(renderer.getPixelRatio());
  fx.composer.setSize(Math.max(1, stage.clientWidth), Math.max(1, stage.clientHeight));
}
function dropFx() {
  fx.on = false; fx.blocked = true;
  if (fx.composer) { try { fx.composer.dispose(); fx.ao.dispose(); } catch (_) { /* gone anyway */ } }
  fx.composer = null; fx.ao = null;
}
/** One frame: through the ambient-occlusion passes when they are on and the house is seen in perspective. */
function draw() {
  if (fx.on && fx.composer && view === camera) fx.composer.render();
  else renderer.render(scene, view);
}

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

// Image-based light: a soft studio room made in code (no download). Every surface gets the
// light a real sky and ground would bounce onto it, and glass, tiles and granite their
// reflections — the flat "computer model" look goes. The hemisphere fills a little less for it.
{
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
}
const ENV_DAY = 0.4, ENV_DUSK = 0.1, ENV_WALK = 0.5;
scene.environmentIntensity = ENV_DAY;
const hemi = new THREE.HemisphereLight("#FFFFFF", "#BFA88A", 0.55);
scene.add(hemi);
const sun = new THREE.DirectionalLight("#FFF4E2", 3.2);
sun.castShadow = true;
sun.shadow.mapSize.set(PHONE ? 1024 : 2048, PHONE ? 1024 : 2048);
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
// indoors only: daylight through the windows, from one fixed direction (no shadows — cheap)
const daylight = new THREE.DirectionalLight("#FFF3E4", 0);
daylight.position.set(0.55, 1, 0.3);
scene.add(daylight, daylight.target);
// where a tap-to-walk is taking you: a ring on the floor
const marker = new THREE.Mesh(
  new THREE.RingGeometry(0.55, 0.85, 40),
  new THREE.MeshBasicMaterial({ color: "#C8643B", transparent: true, opacity: 0.9, depthTest: false, side: THREE.DoubleSide }));
marker.rotation.x = -Math.PI / 2;
marker.renderOrder = 10;
marker.visible = false;
scene.add(marker);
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
  if (mode === "walk" && walker.active) camera.fov = walkFov();   // turning the phone re-opens the lens
  camera.updateProjectionMatrix();
  if (mode === "plan" && S) fitPlan(true);
  sizeFx();
}
window.addEventListener("resize", resize);

/* ───────────────────────────── load ───────────────────────────── */
function load(scn, opts = {}) {
  try {
    if (!scn || !Array.isArray(scn.floors) || !scn.floors.length) throw new Error("no floors");
    // a new style for the same house: no intro, same view, same floor
    const keep = !!(opts.keep && built && S);
    if (built) { scene.remove(built.root); dispose(built.root); }
    for (const g of plan.groups.values()) { scene.remove(g); dispose(g); }
    plan.groups.clear();
    S = scn;
    built = buildScene(S, M);
    scene.add(built.root);
    levels = [...built.floors];
    if (S.roof.walk) levels.push({ F: { index: S.floors.length, label: "Terrace", base: S.roof.base, walk: S.roof.walk, rooms: S.roof.rooms, stairRoom: S.roof.stairRoom, stair: null }, group: built.roof });
    fitSun();
    buildChips();
    $("name").textContent = opts.title || S.name || "Your house";
    $("sub").textContent = `${S.floors.length === 1 ? "1 floor" : `${S.floors.length} floors`} · ${Math.round(S.footprint.width)}' × ${Math.round(S.footprint.depth)}'`;
    // the style's own colours lead; a colour picked by hand for this house still wins
    const styleP = stylePalette();
    const savedId = opts.palette || localStorage.getItem(`bricks3d.palette.${S.elevation?.id || ""}`);
    const saved = PALETTES.find((p) => p.id === savedId);
    setPalette(saved ? saved.id : styleP ? "style" : PALETTES[0].id, false);
    buildPalettes();
    showStyle();
    resize();
    // build every shader now, not in the first frames (they were 1.7 s, and read as "slow phone")
    makeFx();
    try { renderer.compile(scene, camera); } catch (_) { /* compiled on first draw instead */ }
    settleUntil = performance.now() + 2500;
    $("restyle").hidden = true;
    clearTimeout(restyleTimer);
    if (keep) {
      $("loading").classList.add("gone");
      hideUI(false);
      setMode(mode === "walk" ? "outside" : mode, { fly: false });
      if (S.elevation) showHint(`${S.elevation.name}${S.elevation.note ? " — " + S.elevation.note : ""}`);
      setTimeout(() => post({ type: "settled" }), 900);
    } else playIntro();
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
  // from the front-left, the way an architect lights a render: the front in sun, the side
  // you see from the road in soft shade, and the house's shadow laid across the plot. Lit
  // from where you stand, both faces came out the same white and the house read flat.
  sun.position.set(W / 2 - R * 0.6, R * 1.1, -D / 2 + R * 0.78);
  sun.target.position.set(W / 2, 0, -D / 2);
  const c = sun.shadow.camera;
  c.left = c.bottom = -R; c.right = c.top = R; c.near = 1; c.far = R * 4;
  c.updateProjectionMatrix();
}

/**
 * Fit the house — its real corners, not a bounding sphere — into the part of
 * the screen the top bar and the dock leave free, looking from `dir`, and
 * centre it there. A sphere fitted to a portrait phone's narrow width left the
 * house a small thing off to one side.
 */
function fitView(dir, { lift = 0 } = {}) {
  const W = S.footprint.width, D = S.footprint.depth, H = S.heights.plinth + S.floors.length * S.heights.floor + 3 + lift;
  const pts = [];
  for (const x of [-1, W + 1]) for (const y of [0, H]) for (const z of [1, -D - 1]) pts.push(new THREE.Vector3(x, y, z));
  const h = Math.max(1, stage.clientHeight);
  // the free band of the screen in NDC: below the top bar, above the dock
  // minimised, the controls are gone: the house can use (nearly) the whole screen
  const mini = document.body.classList.contains("mini");
  const yTop = 1 - (2 * (mini ? 28 : 112)) / h, yBot = -1 + (2 * (mini ? 28 : 96)) / h, xMin = mini ? -0.94 : -0.9;
  const wpx = Math.max(1, stage.clientWidth), xMax = mini ? 0.94 : S.floors.length > 1 ? 1 - (2 * 76) / wpx : 0.9;   // the lift panel on the right
  const cam = camera.clone();
  cam.fov = 40; cam.aspect = camera.aspect; cam.updateProjectionMatrix();
  const d = dir.clone().normalize();
  let target = new THREE.Vector3(W / 2, H * 0.42, -D / 2);
  const bounds = (dist) => {
    cam.position.copy(target).addScaledVector(d, dist);
    cam.lookAt(target);
    cam.updateMatrixWorld();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of pts) { const q = p.clone().project(cam); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); }
    return { x0, x1, y0, y1 };
  };
  const fits = (b) => b.x0 >= xMin && b.x1 <= xMax && b.y0 >= yBot && b.y1 <= yTop;
  let dist = 10;
  for (let pass = 0; pass < 2; pass++) {
    let lo = 5, hi = 3000;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (fits(bounds(mid))) hi = mid; else lo = mid; }
    dist = hi;
    // centre the house in the free band: slide the target by the leftover offset
    const b = bounds(dist);
    const cx = (b.x0 + b.x1) / 2 - (xMin + xMax) / 2, cy = (b.y0 + b.y1) / 2 - (yTop + yBot) / 2;
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), upv = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) * dist, halfW = halfH * cam.aspect;
    target = target.clone().addScaledVector(right, cx * halfW).addScaledVector(upv, cy * halfH);
  }
  return { pos: target.clone().addScaledVector(d, dist), target };
}
// from the road, a little to the right, a little above: how you'd first see it
const homeView = () => fitView(new THREE.Vector3(0.42, 0.36, 0.86));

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
      // the house is standing and framed: the app can take its picture now
      post({ type: "settled" });
      void H;
    },
  });
}

/* ───────────────────────────── modes ───────────────────────────── */
const MODES = ["outside", "dollhouse", "plan", "walk"];
/** The lens dial: slide its pill to the mode, and let the page know (the walk hides the house card, lift and tools). */
function markMode(m) {
  const box = document.querySelector(".modes");
  box.style.setProperty("--at", String(Math.max(0, MODES.indexOf(m))));
  for (const b of box.querySelectorAll("button")) { b.classList.toggle("on", b.dataset.mode === m); b.setAttribute("aria-selected", String(b.dataset.mode === m)); }
  document.body.dataset.mode = m;
  closeFan();
}
function setMode(m, { fly = true } = {}) {
  const was = mode;
  mode = m;
  markMode(m);
  $("palettes").hidden = true;
  $("styles").hidden = true;
  setCaps(m === "dollhouse");
  if (was === "plan" && m !== "plan") leavePlan();
  if (m === "walk") return enterWalk();
  exitWalkUI();
  if (m === "plan") return enterPlan();
  controls.enabled = true;
  layoutFloors();
  if (fly) {
    const home = homeView();
    if (m === "dollhouse") {
      // higher, so you look down into the rooms
      const f = focus >= 0 ? built.floors[focus].F : null;
      const v = fitView(new THREE.Vector3(0.42, 0.95, 0.86), { lift: f ? 0 : (built.floors.length - 1) * 12 });
      if (f) { const dy = f.base + 2 - v.target.y; v.target.y += dy; v.pos.y += dy; }
      flyTo(v.pos, v.target);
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
  $("explode").querySelector("span").textContent = explodeOn ? "Floors together" : "Lift floors";
}

/* ───────────────────────────── floors ───────────────────────────── */
/**
 * The lift panel: every floor, the top storey at the top and the ground at the
 * bottom — like the building — with "all floors" above them. A slider rides to
 * the one you pick and its name slides out beside it.
 */
const floorCode = (label, i) => (i === 0 ? "G" : String(i));
function buildChips() {
  const box = $("floors");
  box.innerHTML = "";
  if (S.floors.length < 2) { box.hidden = true; return; }
  box.hidden = mode === "walk";
  const slider = document.createElement("span");
  slider.className = "lift-slider";
  const name = document.createElement("span");
  name.className = "lift-name";
  box.append(slider, name);
  const add = (html, i, label) => {
    const b = document.createElement("button");
    b.innerHTML = html;
    b.dataset.i = i;
    b.dataset.label = label;
    b.setAttribute("aria-label", label);
    b.onclick = () => focusFloor(i);
    box.appendChild(b);
  };
  add('<svg viewBox="0 0 24 24"><path d="M12 3.5 20 7.5 12 11.5 4 7.5z"/><path d="M4 12 12 16 20 12"/><path d="M4 16.5 12 20.5 20 16.5"/></svg>', -1, "All floors");
  for (let i = S.floors.length - 1; i >= 0; i--) add(floorCode(S.floors[i].label, i), i, String(S.floors[i].label).split(" — ")[0]);
  markChips(false);
}
function markChips(flash = true) {
  const box = $("floors");
  const btns = [...box.querySelectorAll("button")];
  if (!btns.length) return;
  const at = btns.findIndex((b) => Number(b.dataset.i) === focus);
  btns.forEach((b, k) => b.classList.toggle("on", k === at));
  box.style.setProperty("--at", String(Math.max(0, at)));
  const name = box.querySelector(".lift-name");
  if (name && at >= 0) {
    name.textContent = btns[at].dataset.label;
    name.classList.remove("flash");
    if (flash) { void name.offsetWidth; name.classList.add("flash"); }
  }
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
  if (mode === "plan") return enterPlan();
  setMode(mode === "outside" && i >= 0 ? "dollhouse" : mode);
}

/* ───────────────────────────── plan ───────────────────────────── */
/**
 * Straight down on one floor, cut at sill height: the plan a builder reads.
 * The floor is turned so its long side runs up a portrait phone, framed in the
 * band between the top card and the dial, and drawn with the walls filled dark,
 * glass lines in the window gaps, door swings and every room's size.
 */
function enterPlan() {
  controls.enabled = false;
  const fi = Math.max(0, Math.min(built.floors.length - 1, focus));
  plan.floor = fi;
  built.floors.forEach((f, i) => { f.group.visible = i === fi; f.group.position.y = 0; for (const g of Object.values(f.facades)) { g.scale.y = 1; facadeCut.set(g, 1); } });
  built.roof.visible = false;
  if (built.site.children[1]) built.site.children[1].visible = false;     // trees would be cut through
  const F = built.floors[fi].F;
  clipPlane.constant = F.base + PLAN_CUT;
  renderer.clippingPlanes = [clipPlane];
  for (const [i, g] of plan.groups) g.visible = i === fi;
  if (!plan.groups.has(fi)) { const g = buildPlan(F, M, PLAN_CUT); scene.add(g); plan.groups.set(fi, g); }
  fitPlan(false);
  view = planCam;
  $("scalebar").hidden = false;
  if (!plan.told) { plan.told = true; showHint("Drag to move · pinch to zoom · tap a room to walk in"); }
}
function leavePlan() {
  renderer.clippingPlanes = [];
  for (const g of plan.groups.values()) g.visible = false;
  if (built.site.children[1]) built.site.children[1].visible = true;
  view = camera;
  $("scalebar").hidden = true;
}
/** Frame the floor in the free band; `keep` holds the zoom and position (a resize). */
function fitPlan(keep) {
  const F = built.floors[plan.floor].F, W = S.footprint.width, D = S.footprint.depth;
  const w = Math.max(1, stage.clientWidth), h = Math.max(1, stage.clientHeight);
  const mini = document.body.classList.contains("mini");
  const pad = { top: mini ? 24 : 118, bot: mini ? 24 : 104, left: 18, right: !mini && S.floors.length > 1 ? 74 : 18 };
  const fw = w - pad.left - pad.right, fh = h - pad.top - pad.bot;
  // the long side of the plan along the long side of the screen
  const turn = (fh > fw) !== (D + 2 > W + 2);
  plan.up.set(...(turn ? [1, 0, 0] : [0, 0, -1]));
  const spanX = (turn ? D : W) + 3, spanY = (turn ? W : D) + 3;
  plan.fit = Math.max(spanX / fw, spanY / fh);
  if (!keep) {
    plan.scale = plan.fit;
    // the plan's middle at the middle of the free band
    const mid = new THREE.Vector3(W / 2, F.base, -D / 2);
    const right = new THREE.Vector3(0, -1, 0).cross(plan.up);
    const dx = (pad.left + fw / 2) - w / 2, dy = (pad.top + fh / 2) - h / 2;
    plan.center.copy(mid).addScaledVector(right, -dx * plan.scale).addScaledVector(plan.up, dy * plan.scale);
  }
  applyPlanCam();
}
function applyPlanCam() {
  const w = Math.max(1, stage.clientWidth), h = Math.max(1, stage.clientHeight), k = plan.scale;
  planCam.left = (-w / 2) * k; planCam.right = (w / 2) * k; planCam.top = (h / 2) * k; planCam.bottom = (-h / 2) * k;
  planCam.up.copy(plan.up);
  planCam.position.set(plan.center.x, plan.center.y + 400, plan.center.z);
  planCam.lookAt(plan.center);
  planCam.updateProjectionMatrix();
  // a 10-foot scale bar, as long on screen as 10 feet are
  const px = 10 / k;
  const bar = $("scalebar");
  if (bar) { const ft = px > 160 ? 5 : px < 46 ? 20 : 10; bar.style.setProperty("--w", `${(ft / k).toFixed(0)}px`); bar.querySelector("b").textContent = `${ft} ft`; }
}
// one finger moves the plan, two pinch it; the wheel zooms on a computer
{
  const pts = new Map();
  let pinch = 0;
  const el = renderer.domElement;
  const right = () => new THREE.Vector3(0, -1, 0).cross(plan.up);
  const zoomBy = (f) => { plan.scale = Math.min(plan.fit * 1.6, Math.max(plan.fit / 6, plan.scale * f)); applyPlanCam(); };
  el.addEventListener("pointerdown", (e) => { if (mode !== "plan") return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  el.addEventListener("pointermove", (e) => {
    if (mode !== "plan" || !pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId);
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) {
      plan.center.addScaledVector(right(), -(e.clientX - prev[0]) * plan.scale).addScaledVector(plan.up, (e.clientY - prev[1]) * plan.scale);
      applyPlanCam();
    } else if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pinch > 0) zoomBy(pinch / d);
      pinch = d;
    }
  });
  const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch = 0; };
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
  el.addEventListener("wheel", (e) => { if (mode !== "plan") return; e.preventDefault(); zoomBy(e.deltaY > 0 ? 1.1 : 1 / 1.1); }, { passive: false });
}

/** Wall tops dark in the dollhouse (each room outlined, like a model's cut walls); plaster everywhere else. */
let capsDark = false;
function setCaps(dark) {
  if (dark === capsDark) return;
  capsDark = dark;
  M.capExt.userData.dark = dark;
  const ink = new THREE.Color("#3A3531");
  const e0 = M.capExt.color.clone(), i0 = M.capInt.color.clone();
  const e1 = dark ? ink : M.ext.color.clone(), i1 = dark ? ink : new THREE.Color("#F6F2EA");
  tween(0.45, (k) => { M.capExt.color.lerpColors(e0, e1, k); M.capInt.color.lerpColors(i0, i1, k); });
}

/* ───────────────────────────── walking ───────────────────────────── */
function setHere(name) {
  const el = $("here");
  if (el.textContent === name) return;
  el.textContent = name;
  el.classList.remove("roll");
  void el.offsetWidth;
  el.classList.add("roll");
}
function pickStartRoom(F) {
  const order = ["living", "dining", "passage", "master_bedroom", "bedroom", "kitchen"];
  for (const t of order) { const r = F.rooms.find((x) => x.type === t); if (r) return r; }
  return F.rooms[0];
}
let orbitSaved = null;
/** Indoors you need about 65° side to side to read a room; a portrait phone is narrow, so open the lens up for it. */
function walkFov() {
  // a phone camera's lens, not a fish-eye: past ~75° the floor and the nearest
  // furniture balloon at the edges and the room stops reading as a room
  const a = Math.max(0.3, camera.aspect);
  const v = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(60) / 2) / a));
  return Math.max(55, Math.min(74, v));
}
function enterWalk(room = null, floorIndex = null) {
  if (mode === "plan") leavePlan();
  setCaps(false);
  mode = "walk";
  markMode("walk");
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
    camera.fov = lerp(40, walkFov(), k); camera.updateProjectionMatrix();
  }, { done: () => { walker.enter(f, r, S.heights.eye); showWalkUI(); } });
  // indoors: daylight from one side (walls facing different ways get different tones — that is
  // what makes a room read as 3D), a soft bounce from behind you, and only a little flat ambient
  tween(0.8, (k) => {
    walkLight.intensity = lerp(0, dusk ? 20 : 30, k);
    hemi.intensity = lerp(dusk ? DUSK.hemi : DAY.hemi, dusk ? 0.5 : 0.75, k);
    scene.environmentIntensity = lerp(dusk ? ENV_DUSK : ENV_DAY, dusk ? 0.2 : ENV_WALK, k);
    daylight.intensity = lerp(0, dusk ? 0.3 : 0.85, k);
  });
  $("labels").innerHTML = "";
}
function showWalkUI() {
  document.body.classList.add("walking");
  $("walkui").hidden = false;
  $("gyro").hidden = !canGyro;
  buildGoto();
  showHint("Tap a room, or tap the floor, to walk there");
}

/** "Go to": every room on this floor, and the other floors — tap one and you walk there, through the doors. */
let gotoFloor = null;
function buildGoto() {
  const box = $("goto");
  box.innerHTML = "";
  const lv = walker.floor;
  gotoFloor = lv;
  if (!lv) return;
  const here = walker.roomHere();
  const add = (text, fn, cls = "") => { const b = document.createElement("button"); b.textContent = text; if (cls) b.className = cls; b.style.setProperty("--i", String(box.children.length)); b.onclick = fn; box.appendChild(b); };
  const rooms = lv.F.rooms.filter((r) => r.type !== "stairs" && r.w * r.d >= 12)
    .sort((a, b) => (a.type === "living" ? -1 : 0) - (b.type === "living" ? -1 : 0) || a.name.localeCompare(b.name));
  for (const r of rooms) add(r.name, () => goRoom(r), here && here.name === r.name ? "on" : "");
  const i = levels.indexOf(lv);
  if (walker.stairUp(lv) && levels[i + 1]) add(`↑ ${String(levels[i + 1].F.label).split(" — ")[0]}`, () => goStair(true), "floor");
  if (walker.stairDown(lv) && levels[i - 1]) add(`↓ ${String(levels[i - 1].F.label).split(" — ")[0]}`, () => goStair(false), "floor");
}
function goRoom(r) {
  const F = walker.floor.F, p = walker.camera.position;
  // walk to the spot that shows the room best, and turn to look into it
  const spot = walker.bestSpot(F, r);
  const to = spot ? [spot.x, spot.pz] : walker.nearestFree(F, r.x + r.w / 2, r.z + r.d / 2);
  const route = walker.route(F, [p.x, -p.z], to);
  if (!route) return showHint(`No way through to the ${r.name.toLowerCase()} from here`);
  const face = () => { if (spot) walker.turn = spot.yaw; };
  if (walker.goTo(route, face)) showHint(`Walking to the ${r.name.toLowerCase()}`);
  else face();
}
/** Walk to the stair, then climb it (or down). */
function goStair(up) {
  const S0 = up ? walker.stairUp() : walker.stairDown();
  if (!S0) return;
  const F = walker.floor.F, p = walker.camera.position;
  const end = up ? S0.foot : S0.head;
  const route = walker.route(F, [p.x, -p.z], end);
  const climb = () => { if (walker.climb(up)) showHint(up ? `Climbing — ${S0.report ? S0.report.risers : ""} steps, turning on the landing` : "Going down"); };
  if (!route || Math.hypot(end[0] - p.x, end[1] + p.z) < 1.5) return climb();
  walker.goTo(route, climb);
  showHint("Walking to the stair");
}
function exitWalkUI() {
  if (!walker.active) return;
  walker.active = false;
  if (gyro.on) setGyro(false);
  document.body.classList.remove("walking");
  $("walkui").hidden = true;
  camera.fov = 40; camera.updateProjectionMatrix();
  camera.up.set(0, 1, 0);
  walkLight.intensity = 0;
  daylight.intensity = 0;
  marker.visible = false;
  hemi.intensity = dusk ? DUSK.hemi : DAY.hemi;
  scene.environmentIntensity = dusk ? ENV_DUSK : ENV_DAY;
  if (orbitSaved) { camera.position.copy(orbitSaved.pos); controls.target.copy(orbitSaved.target); }
  controls.update();
}
$("exit").onclick = () => setMode("dollhouse");
// Up / Down walk you up (or down) the real stair: to the foot, both flights, round the landing
$("up").onclick = () => {
  const S0 = walker.stairUp();
  if (walker.climb(true)) showHint(S0 && S0.report ? `Climbing — ${S0.report.risers} steps, turning on the landing` : "Climbing");
};
$("down").onclick = () => { if (walker.climb(false)) showHint("Going down"); };

/* ───────────────────────────── taps: step into a room ───────────────────────────── */
const ray = new THREE.Raycaster();
let downAt = null;
renderer.domElement.addEventListener("pointerdown", (e) => { downAt = [e.clientX, e.clientY, performance.now()]; });
renderer.domElement.addEventListener("pointerup", (e) => {
  if (!downAt || intro || mode === "plan") return;
  const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
  if (moved > 8 || performance.now() - downAt[2] > 450) return;
  const r = renderer.domElement.getBoundingClientRect();
  if (mode === "walk") return walkTap((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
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

/** Tap in walk mode: walk to the spot on the floor you tapped (or up to the wall you tapped). */
function walkTap(u, v) {
  if (!walker.active || walker.guiding || !walker.floor) return;
  ray.setFromCamera(new THREE.Vector2(u * 2 - 1, -v * 2 + 1), camera);
  const lv = walker.floor;
  const hits = ray.intersectObject(lv.group, true).filter((h) => h.object.visible !== false);
  const hit = hits[0];
  if (!hit) return;
  const F = lv.F, p = camera.position;
  let x = hit.point.x, pz = -hit.point.z;
  if (hit.point.y > F.base + 0.6) {
    // a wall or furniture: stop a step short of it, on your side
    const back = ray.ray.direction.clone().multiplyScalar(-1.4);
    x += back.x; pz -= back.z;
  }
  // stop where there is room to stand and look, never nose to a wall; and if the way you
  // arrive faces a wall, turn to the most open view
  const to = walker.roomySpot(F, x, pz);
  const route = walker.route(F, [p.x, -p.z], to);
  if (!route) return showHint("Can't get there from here");
  const arrive = () => {
    const q = camera.position;
    if (walker.sight(F, q.x, -q.z, walker.yaw) < 6) walker.turn = walker.bestView(F, q.x, -q.z);
  };
  if (!walker.goTo(route, arrive)) arrive();
}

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
  if ((mode !== "dollhouse" && mode !== "plan") || intro) { if (labelEls.size) { box.innerHTML = ""; labelEls.clear(); } return; }
  const W = renderer.domElement.clientWidth, H = renderer.domElement.clientHeight;
  const items = [];
  const many = mode === "dollhouse" && focus < 0 && built.floors.length > 1;
  const inPlan = mode === "plan";
  for (const f of built.floors) {
    if (!f.group.visible) continue;
    if (many) {
      // a tag at the front-left corner of each floor
      items.push({ key: `floor|${f.F.index}`, text: `${String(f.F.label).split(" — ")[0]} ›`, sub: "", tap: () => focusFloor(f.F.index), cls: "label floor",
        at: [-1.5, f.group.position.y + f.F.base + 4.5, 1.5], prio: 0 });
      continue;
    }
    if (inPlan ? f.F.index !== plan.floor : focus >= 0 && f.F.index !== focus) continue;
    if (f.F.stair && f.F.stairRoom) {
      const st = f.F.stair, sr = f.F.stairRoom, ok = st.report?.ok;
      items.push({ key: `stair|${f.F.index}`, text: `Staircase ${ok ? "✓" : "!"}`, sub: `${st.report?.risers} × ${st.report?.riser_mm} mm`, tap: () => openStairSheet(f.F.index), cls: `label stair ${ok ? "ok" : "warn"}`,
        at: [sr.x + sr.w / 2, f.group.position.y + f.F.base + 6.5, -(sr.z + sr.d / 2)], prio: -1e6 });
    }
    for (const r of f.F.rooms) {
      if (r.type === "stairs" || r.area < 30) continue;
      items.push({ key: `${inPlan ? "p" : "d"}${f.F.index}|${r.name}|${r.x}|${r.z}`, text: r.name, sub: inPlan ? `${feet(r.w)} × ${feet(r.d)}` : `${r.area} sq ft`, tap: () => { if (mode === "plan") leavePlan(); focus = f.F.index; enterWalk(r, f.F.index); }, cls: inPlan ? "label plan" : "label",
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
    tmp.set(it.at[0], it.at[1], it.at[2]).project(view);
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

/** 12.5 → 12'6" */
function feet(n) {
  let f = Math.floor(n + 1e-6), i = Math.round((n - f) * 12);
  if (i === 12) { f++; i = 0; }
  return `${f}'${i ? i + '"' : ""}`;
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
function stylePalette() {
  const e = S && S.elevation;
  return e && e.palette ? { id: "style", name: `${e.name} colours`, ...e.palette } : null;
}
function buildPalettes() {
  const list = $("palette-list");
  list.innerHTML = "";
  const sp = stylePalette();
  for (const p of sp ? [sp, ...PALETTES] : PALETTES) {
    const b = document.createElement("button");
    b.dataset.id = p.id;
    b.innerHTML = `<i style="background:${p.wall};--trim:${p.trim}"></i>${p.name}`;
    b.onclick = () => setPalette(p.id);
    list.appendChild(b);
  }
}
function setPalette(id, tell = true) {
  const sp = stylePalette();
  const p = (id === "style" && sp) || PALETTES.find((x) => x.id === id) || sp || PALETTES[0];
  // a hand-picked scheme repaints the walls and trim; the style's accent, roof and details stay
  applyPalette(M, sp && p !== sp ? { ...sp, ...p, accent: sp.accent, roofColor: sp.roofColor } : p);
  $("paint").querySelector(".swatch").style.background = p.wall;
  for (const b of $("palette-list").children) b.classList.toggle("on", b.dataset.id === p.id);
  try { localStorage.setItem(`bricks3d.palette.${S?.elevation?.id || ""}`, p.id); } catch (_) { /* private mode */ }
  if (tell) post({ type: "palette", id: p.id });
}
// evening is blue hour, not brown: cool sky light on the walls, warm light in every window
const DAY = { top: "#7FB2E5", horizon: "#F4EADB", bottom: "#DCD3C3", fog: "#EDE6DA", hemi: 0.55, env: ENV_DAY, hemiSky: "#FFFFFF", hemiGround: "#BFA88A", sun: 3.2, sunC: "#FFF4E2", glow: 0, glassOp: 0.55, lamp: 0, exp: 1.0, sunH: 1.1 };
const DUSK = { top: "#1E2A55", horizon: "#E98A5E", bottom: "#2A2630", fog: "#4B4A68", hemi: 0.75, env: ENV_DUSK, hemiSky: "#7D8CC9", hemiGround: "#2B2530", sun: 0.7, sunC: "#FF8A4C", glow: 2.6, glassOp: 0.94, lamp: 46, exp: 1.15, sunH: 0.3 };
function setTime(toDusk) {
  dusk = toDusk;
  $("time").classList.toggle("on", dusk);
  $("time-label").textContent = dusk ? "Daytime" : "Evening";
  const a = dusk ? DAY : DUSK, b = dusk ? DUSK : DAY;
  const c = (x, y) => [new THREE.Color(x), new THREE.Color(y)];
  const [t0, t1] = c(a.top, b.top), [h0, h1] = c(a.horizon, b.horizon), [g0, g1] = c(a.bottom, b.bottom), [f0, f1] = c(a.fog, b.fog), [s0, s1] = c(a.sunC, b.sunC);
  const [k0, k1] = c(a.hemiSky, b.hemiSky), [q0, q1] = c(a.hemiGround, b.hemiGround);
  const base = sun.position.clone();
  tween(1.6, (k) => {
    skyU.top.value.lerpColors(t0, t1, k); skyU.horizon.value.lerpColors(h0, h1, k); skyU.bottom.value.lerpColors(g0, g1, k);
    scene.fog.color.lerpColors(f0, f1, k);
    hemi.intensity = lerp(a.hemi, b.hemi, k);
    if (mode !== "walk") scene.environmentIntensity = lerp(a.env, b.env, k);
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
$("paint").onclick = () => { $("palettes").hidden = !$("palettes").hidden; closeFan(); };
$("time").onclick = () => setTime(!dusk);

/* ───────────────────────────── the front elevation ───────────────────────────── */
// The styles come with the scene (Utils/elevation); choosing one, describing one or
// sending a photo goes to the app, which asks the server and hands back the house
// in its new front (load(scene, { keep: true })).
function showStyle() {
  const e = S && S.elevation;
  $("style-line").hidden = !e;
  if (e) $("style-name").textContent = e.name;
}
function openStyles() {
  const e = S && S.elevation;
  if (!e || SHARED) return;
  const list = $("style-list");
  list.innerHTML = "";
  for (const st of e.styles || []) {
    const b = document.createElement("button");
    b.className = `style-card${st.id === e.id ? " on" : ""}`;
    b.innerHTML = `<span class="sw">${st.colors.map((c) => `<i style="background:${c}"></i>`).join("")}</span><b>${st.name}</b><small>${st.region}</small>`;
    b.title = st.blurb;
    b.onclick = () => chooseStyle({ style: st.id }, st.name);
    list.appendChild(b);
  }
  $("styles").hidden = false;
  closeFan();
}
let restyleTimer = null;
function chooseStyle(req, label) {
  $("styles").hidden = true;
  $("restyle").hidden = false;
  // an older app doesn't answer this message: stop waiting rather than spin for ever
  clearTimeout(restyleTimer);
  restyleTimer = setTimeout(() => {
    if ($("restyle").hidden) return;
    $("restyle").hidden = true;
    showHint("Couldn't change the front — update the app, or try again on a better connection.");
  }, req.photo ? 120000 : 45000);
  $("restyle-text").textContent = label ? `Building the ${label} front…` : "Reading your idea…";
  post({ type: "elevation", ...req });
  // looking at the page on its own (a local preview): whatever the preview set up answers instead of the app.
  // The page itself never fetches anything (tests/dollhouse.test.js holds it to that).
  if (!window.BricksBridge && typeof window.__bricks3dRestyle === "function") window.__bricks3dRestyle(req);
}
$("style-line").onclick = openStyles;
$("styles-btn").onclick = openStyles;
$("styles-close").onclick = () => { $("styles").hidden = true; };
$("style-describe").onsubmit = (ev) => {
  ev.preventDefault();
  const t = $("style-words").value.trim();
  if (t.length < 3) return;
  chooseStyle({ prompt: t.slice(0, 300) });
};
$("style-photo").onclick = () => chooseStyle({ photo: true });
$("fan-toggle").onclick = () => {
  const open = !$("fan").classList.contains("open");
  $("fan").classList.toggle("open", open);
  $("fan-toggle").setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("fan-open", open);
  if (open) $("palettes").hidden = true;
};
/**
 * Minimise: every control slides away so the house has the whole screen (in a walk the
 * thumb pad stays, lower and smaller). The app hears it and goes full screen too — its
 * top bar and the phone's status and navigation bars hide — until the controls come back.
 */
function setMini(on) {
  document.body.classList.toggle("mini", on);
  // in a browser, minimising goes truly full screen (no address bar); leaving it brings the controls back
  if (BROWSER) {
    try {
      if (on && !document.fullscreenElement) document.documentElement.requestFullscreen?.({ navigationUI: "hide" })?.catch?.(() => {});
      else if (!on && document.fullscreenElement) document.exitFullscreen?.()?.catch?.(() => {});
    } catch (_) { /* no full screen here */ }
  }
  closeFan();
  $("palettes").hidden = true;
  $("stairsheet").hidden = true;
  post({ type: "chrome", mini: on });
  if (on) showHint("Tap the corner button to bring the controls back");
  // re-frame the house for the room it now has (after the app has hidden or shown its bars)
  if (built && !intro && mode !== "walk") setTimeout(() => setMode(mode), 380);
}
$("mini").onclick = () => setMini(true);
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && document.body.classList.contains("mini")) setMini(false); });
$("restore").onclick = () => setMini(false);
function closeFan() {
  $("fan").classList.remove("open");
  document.body.classList.remove("fan-open");
  $("fan-toggle").setAttribute("aria-expanded", "false");
}
// touching the house closes the fan and the colour sheet
renderer.domElement.addEventListener("pointerdown", () => { closeFan(); $("palettes").hidden = true; $("styles").hidden = true; });
buildPalettes();

function hideUI(h) {
  $("top").hidden = h;
  $("tour").hidden = h;
  $("dock").hidden = h;
  $("fan").hidden = h;
  $("floors").hidden = h || !S || S.floors.length < 2;
}
let hintTimer = null;
function showHint(text) {
  if (tour) return;          // the tour's caption already says where you are
  const el = $("hint");
  el.textContent = text;
  el.hidden = false;
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => { el.hidden = true; }, 3800);
}

/* ───────────────────────────── the guided tour ───────────────────────────── */
/**
 * One tap, and the house shows itself the way a builder walks an owner round it:
 * once round the outside, each floor opened from above with its rooms named, then
 * in through the door — room to room at walking pace, up the real stair — and back
 * out to the road. A caption says where you are; any touch or key hands control back.
 */
let tour = null;
const UPV = new THREE.Vector3(0, 1, 0);
function tourSay(title, sub, at) {
  const box = $("tourcap");
  box.hidden = false;
  const t = box.querySelector(".tc-text");
  $("tc-title").textContent = title;
  $("tc-sub").textContent = sub || "";
  t.classList.remove("roll"); void t.offsetWidth; t.classList.add("roll");
  if (at != null) $("tc-fill").style.setProperty("--p", `${Math.round(at * 100)}%`);
}
function stopTour(quiet = false) {
  if (!tour) return;
  const T = tour;
  T.stop = true;
  tour = null;
  for (const tw of T.tw) tweens.delete(tw);
  if (walker.active && !walker.guide) { walker.stopAuto(); walker.move = { x: 0, y: 0 }; }
  document.body.classList.remove("touring");
  $("tourcap").hidden = true;
  if (mode === "outside" || mode === "dollhouse") controls.enabled = true;
  if (!quiet) showHint("Tour stopped — you're in control");
  post({ type: "tour", playing: false });
}
const sqft = (n) => `${Math.round(n).toLocaleString("en-IN")} sq ft`;
/** The rooms worth stepping into on a floor: the big ones, the living room first. */
function tourRooms(F, n = 3) {
  return F.rooms.filter((r) => r.type !== "stairs" && r.area >= 70)
    .sort((a, b) => (b.type === "living") - (a.type === "living") || b.area - a.area)
    .slice(0, n);
}
async function playTour() {
  if (!built || intro) return;
  if (tour) return stopTour();
  const T = tour = { stop: false, tw: [] };
  const on = () => tour === T;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? Math.min(ms, 500) : ms));
  const tw = (dur, fn, e = ease.inOut) => new Promise((r) => { T.tw.push(tween(dur, fn, { e, done: r })); });
  const orbit = (sec, ang) => {
    const t0 = controls.target.clone(), off = camera.position.clone().sub(t0);
    return tw(sec, (k) => { if (on()) camera.position.copy(t0).add(off.clone().applyAxisAngle(UPV, ang * k)); });
  };
  // a slow look round the room, either side of its best view: ease to one side, sweep to the other
  const lookRound = async (center, half = 0.5) => {
    walker.turn = null;
    const y0 = walker.yaw;
    let a = center - half - y0;
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    const from = y0 + a;
    await tw(1.0, (k) => { if (on() && walker.active) walker.yaw = y0 + a * k; });
    if (!on()) return;
    await tw(3.4, (k) => { if (on() && walker.active) walker.yaw = from + half * 2 * k; });
  };
  const walkTo = (r) => new Promise((res) => {
    const F = walker.floor.F, p = camera.position;
    const spot = walker.bestSpot(F, r);
    const to = spot ? [spot.x, spot.pz] : walker.nearestFree(F, r.x + r.w / 2, r.z + r.d / 2);
    const route = walker.route(F, [p.x, -p.z], to);
    let done = false;
    const fin = () => { if (done) return; done = true; res(spot ? spot.yaw : walker.bestView(F, camera.position.x, -camera.position.z)); };
    if (!route || !walker.goTo(route, fin)) fin();
    setTimeout(fin, 16000);
  });
  const until = (test, ms) => new Promise((res) => { const t0 = performance.now(); (function poll() { if (!on() || test() || performance.now() - t0 > ms) return res(); setTimeout(poll, 150); })(); });

  document.body.classList.add("touring");
  closeFan(); $("palettes").hidden = true; $("styles").hidden = true; $("stairsheet").hidden = true;
  post({ type: "tour", playing: true });
  // the plan of the visit, so the bar shows how far along it is
  const walkFloors = built.floors.slice(0, 2).filter((f) => tourRooms(f.F).length);
  const steps = 1 + built.floors.length + walkFloors.reduce((n, f) => n + tourRooms(f.F, f.F.index ? 2 : 3).length, 0) + 1;
  let step = 0;
  const next = () => ++step / steps;
  const style = S.elevation ? `${S.elevation.name} front` : "";
  const floorsText = S.floors.length === 1 ? "1 floor" : `${S.floors.length} floors`;

  // 1 · round the outside
  focus = -1; markChips(false);
  setMode("outside");
  tourSay(S.name || $("name").textContent, [floorsText, `${Math.round(S.footprint.width)}' × ${Math.round(S.footprint.depth)}'`, style].filter(Boolean).join(" · "), next());
  await wait(1300); if (!on()) return;
  await orbit(10, Math.PI * 2); if (!on()) return;

  // 2 · each floor from above, its rooms named
  for (const f of built.floors) {
    const rooms = f.F.rooms.filter((r) => r.type !== "stairs");
    const area = rooms.reduce((a, r) => a + (r.area || 0), 0);
    focus = built.floors.length > 1 ? f.F.index : -1; markChips();
    setMode("dollhouse");
    tourSay(String(f.F.label).split(" — ")[0], `${rooms.length} rooms · ${sqft(area)}`, next());
    await wait(1400); if (!on()) return;
    await orbit(5.5, Math.PI / 2.2); if (!on()) return;
  }

  // 3 · in through the door, room to room, up the stair
  for (let i = 0; i < walkFloors.length; i++) {
    const f = walkFloors[i];
    const rooms = tourRooms(f.F, f.F.index ? 2 : 3);
    if (i === 0) {
      focus = f.F.index;
      enterWalk(rooms[0], f.F.index);
      await wait(1500); if (!on()) return;
    } else {
      const S0 = walker.stairUp();
      if (!S0) break;
      tourSay("Up the stairs", S0.report ? `${S0.report.risers} steps · ${S0.report.riser_mm} mm risers` : String(f.F.label).split(" — ")[0]);
      const from = walker.floor;
      goStair(true);
      await until(() => walker.floor !== from && !walker.guide, 30000); if (!on()) return;
      await wait(500); if (!on()) return;
    }
    for (let k = 0; k < rooms.length; k++) {
      const r = rooms[k];
      let view = walker.yaw;
      if (!(i === 0 && k === 0)) {
        tourSay(r.name, "Walking there…");
        view = await walkTo(r); if (!on()) return;
      }
      tourSay(r.name, `${feet(r.w)} × ${feet(r.d)} · ${sqft(r.area)}${walkFloors.length > 1 ? " · " + String(f.F.label).split(" — ")[0] : ""}`, next());
      await lookRound(view); if (!on()) return;
      await wait(300); if (!on()) return;
    }
  }

  // 4 · back out to the road
  focus = -1; markChips(false);
  setMode("outside");
  tourSay("That's the house", "Turn it, open a floor, or walk in yourself", 1);
  await wait(3600);
  if (on()) stopTour(true);
}
$("tour").onclick = () => playTour();
$("tour-stop").onclick = (e) => { e.stopPropagation(); stopTour(); };
// any touch on the house (or a control) hands it back to you
document.addEventListener("pointerdown", (e) => { if (tour && !e.target.closest("#tourcap")) stopTour(); }, true);

/* ───────────────────────────── a picture of this view ───────────────────────────── */
/** In a browser: the view as it is now, sharp (up to 3× the screen), saved as a JPEG. */
function savePicture() {
  if (!built) return;
  const w = Math.max(1, stage.clientWidth), h = Math.max(1, stage.clientHeight);
  const k = Math.max(1, Math.min(3, 3840 / Math.max(w, h), Math.max(2, DEVICE_DPR * 1.5)));
  let url = "";
  try {
    renderer.setPixelRatio(k); renderer.setSize(w, h, false); sizeFx();
    draw();
    url = renderer.domElement.toDataURL("image/jpeg", 0.92);
  } finally {
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); sizeFx();
  }
  const f = $("flash"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
  const a = document.createElement("a");
  a.href = url;
  a.download = `${String(S.name || "house").replace(/[^\w\- ]+/g, "").trim() || "house"} - 3D.jpg`;
  document.body.appendChild(a); a.click(); a.remove();
  showHint("Picture saved");
  closeFan();
}
$("photo").onclick = savePicture;

/* ───────────────────────────── a computer's keys ───────────────────────────── */
// W A S D or the arrows to walk (Q E or ← → to turn, Shift to hurry); 1–4 the views;
// T the tour; F full screen; Esc out of the walk.
const keys = new Set();
let keyMoving = false;
window.addEventListener("keydown", (e) => {
  if (e.target && e.target.closest && e.target.closest("input, textarea")) return;
  const k = e.key.toLowerCase();
  if (tour && k !== "t") stopTour(true);
  if (["w", "a", "s", "d", "q", "e", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift"].includes(k)) {
    keys.add(k);
    if (mode === "walk") e.preventDefault();
  }
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  const v = { 1: "outside", 2: "dollhouse", 3: "plan", 4: "walk" }[k];
  if (v && built && !intro) setMode(v);
  else if (k === "t") playTour();
  else if (k === "f" && BROWSER) setMini(!document.body.classList.contains("mini"));
  else if (k === "escape" && mode === "walk") setMode("dollhouse");
});
window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
window.addEventListener("blur", () => keys.clear());
function keyWalk(dt) {
  if (!(mode === "walk" && walker.active) || walker.guide) { if (keyMoving) { walker.move = { x: 0, y: 0 }; keyMoving = false; } return; }
  const has = (...a) => a.some((x) => keys.has(x));
  const fwd = (has("w", "arrowup") ? 1 : 0) - (has("s", "arrowdown") ? 1 : 0);
  const side = (has("d") ? 1 : 0) - (has("a") ? 1 : 0);
  const turn = (has("e", "arrowright") ? 1 : 0) - (has("q", "arrowleft") ? 1 : 0);
  if (turn) { walker.yaw -= turn * 1.8 * dt; walker.turn = null; }
  if (fwd || side) {
    if (!keyMoving) walker.stopAuto();
    const run = keys.has("shift") ? 1.7 : 1;
    walker.move = { x: side * run, y: -fwd * run };
    keyMoving = true;
  } else if (keyMoving) { walker.move = { x: 0, y: 0 }; keyMoving = false; }
}

/* ───────────────────────────── look round by moving the phone ───────────────────────────── */
// Walking: hold the phone up and turn — the room turns with you, like looking through it.
// A drag still works on top (it shifts where "straight ahead" is).
const gyro = { on: false, off: 0, last: null, got: false, q: new THREE.Quaternion(), e: new THREE.Euler(), q0: new THREE.Quaternion(),
  q1: new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)), z: new THREE.Vector3(0, 0, 1) };
const canGyro = "DeviceOrientationEvent" in window && window.matchMedia?.("(pointer: coarse)").matches;
function onOrient(ev) {
  if (!gyro.on || ev.alpha == null || ev.beta == null) return;
  gyro.got = true;
  if (!walker.active || walker.guide) { gyro.last = null; return; }
  const rad = THREE.MathUtils.degToRad;
  const orient = rad((screen.orientation && screen.orientation.angle) || Number(window.orientation) || 0);
  gyro.e.set(rad(ev.beta), rad(ev.alpha), -rad(ev.gamma || 0), "YXZ");
  gyro.q.setFromEuler(gyro.e).multiply(gyro.q1).multiply(gyro.q0.setFromAxisAngle(gyro.z, -orient));
  gyro.e.setFromQuaternion(gyro.q, "YXZ");
  if (gyro.last == null) gyro.off = walker.yaw - gyro.e.y;
  else gyro.off += walker.yaw - gyro.last;     // a drag or an arrival turn since: kept
  walker.yaw = gyro.off + gyro.e.y;
  walker.pitch = Math.max(-0.85, Math.min(0.85, gyro.e.x));
  gyro.last = walker.yaw;
}
async function setGyro(onIt) {
  if (onIt && typeof DeviceOrientationEvent.requestPermission === "function") {
    try { if ((await DeviceOrientationEvent.requestPermission()) !== "granted") return showHint("Motion was not allowed"); } catch (_) { return; }
  }
  gyro.on = onIt; gyro.last = null; gyro.got = false;
  $("gyro").setAttribute("aria-pressed", String(onIt));
  if (onIt) {
    window.addEventListener("deviceorientation", onOrient);
    showHint("Hold the phone up and turn — the room turns with you");
    setTimeout(() => { if (gyro.on && !gyro.got) { setGyro(false); showHint("This phone doesn't share its motion — drag to look instead"); } }, 1500);
  } else window.removeEventListener("deviceorientation", onOrient);
}
$("gyro").onclick = () => setGyro(!gyro.on);

/* ───────────────────────────── loop ───────────────────────────── */
// Frame rate decides the screen density: under ~28 fps for a couple of seconds, step down
// (to 1×); indoors the sun and the house stand still, so the shadow map is drawn once, not every frame.
// Only steady play is measured — never the intro, a fly-in or the seconds after loading, when
// shaders and geometry are being made (that once pushed phones to a blurry 1× for good).
// Two slow windows in a row step down a little, never below DPR_MIN; smooth again steps back up.
const fpsWin = { t: 0, n: 0, slow: 0, fast: 0 };
let settleUntil = 0;
function quality(dt) {
  renderer.shadowMap.autoUpdate = !(mode === "walk" && walker.active) || !!walker.guiding;
  if (intro || tweens.size || performance.now() < settleUntil || document.hidden) { fpsWin.t = 0; fpsWin.n = 0; return; }
  fpsWin.t += dt; fpsWin.n++;
  if (fpsWin.t < 2) return;
  const fps = fpsWin.n / fpsWin.t;
  fpsWin.t = 0; fpsWin.n = 0;
  fpsWin.slow = fps < 26 ? fpsWin.slow + 1 : 0;
  fpsWin.fast = fps > 52 ? fpsWin.fast + 1 : 0;
  if (fpsWin.slow >= 2 && fx.on) { dropFx(); fpsWin.slow = 0; post({ type: "quality", ao: false }); }
  else if (fpsWin.slow >= 2 && dpr > DPR_MIN) { dpr = Math.max(DPR_MIN, dpr - 0.25); fpsWin.slow = 0; renderer.setPixelRatio(dpr); resize(); }
  else if (fpsWin.fast >= 3 && dpr < DPR_MAX) { dpr = Math.min(DPR_MAX, dpr + 0.25); fpsWin.fast = 0; renderer.setPixelRatio(dpr); resize(); }
}
const clock = new THREE.Clock();
const perf = { frames: 0, cpuMs: 0, worstMs: 0 };
function frame() {
  const t0 = performance.now();
  const dt = Math.min(clock.getDelta(), 0.12);
  quality(dt);
  stepTweens(dt);
  keyWalk(dt);
  if (built) {
    if (mode === "walk" && walker.active) {
      walker.update(dt);
      // the ring shows where a tap-to-walk is going, and goes when you get there (or take over)
      const dest = walker.destination;
      marker.visible = !!dest;
      if (dest) {
        marker.position.set(dest[0], walker.floor.F.base + 0.06, -dest[1]);
        marker.scale.setScalar(1 + 0.12 * Math.sin(performance.now() / 180));
      }
      const here = walker.roomHere();
      setHere(walker.guiding ? "Staircase" : here ? here.name : "");
      const near = walker.nearStair();
      $("up").hidden = walker.guiding || !near.up;
      $("down").hidden = walker.guiding || !near.down;
      $("stick").style.opacity = walker.guiding ? "0.35" : "";
      if (walker.floor !== gotoFloor && !walker.guiding) {
        // just off a stair: turn to the most open view of the new floor
        if (gotoFloor) { const p = camera.position; walker.turn = walker.bestView(walker.floor.F, p.x, -p.z); }
        buildGoto();
      }
      const hereName = here ? here.name : "";
      for (const b of $("goto").children) b.classList.toggle("on", b.textContent === hereName);
    } else {
      controls.update();
      updateCutaway(dt);
    }
    updateLabels();
  }
  draw();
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
  tour: () => playTour(),
  stopTour: () => stopTour(true),
  savePicture: () => savePicture(),
  /**
   * A picture of the house for a shared link's preview: 1200 × 630 (what WhatsApp
   * shows), the house framed from the way you are looking at it now (from the
   * road if you're in the plan or walking). JPEG data URL.
   */
  snapshot: (w = 1200, h = 630) => {
    if (!built) return null;
    const size = renderer.getSize(new THREE.Vector2()), dpr = renderer.getPixelRatio();
    const cam = camera.clone();
    cam.aspect = w / h; cam.fov = 40; cam.updateProjectionMatrix();
    const dir = mode === "outside" || mode === "dollhouse" ? camera.position.clone().sub(controls.target).normalize() : new THREE.Vector3(0.42, 0.36, 0.86).normalize();
    const W = S.footprint.width, D = S.footprint.depth, H = S.heights.plinth + S.floors.length * S.heights.floor + 3;
    const pts = [];
    for (const x of [-4, W + 4]) for (const y of [0, H]) for (const z of [4, -D - 4]) pts.push(new THREE.Vector3(x, y, z));
    const target = new THREE.Vector3(W / 2, H * 0.42, -D / 2);
    const fits = (dist) => {
      cam.position.copy(target).addScaledVector(dir, dist); cam.lookAt(target); cam.updateMatrixWorld();
      return pts.every((q) => { const v = q.clone().project(cam); return Math.abs(v.x) < 0.86 && Math.abs(v.y) < 0.86; });
    };
    let lo = 5, hi = 3000;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (fits(mid)) hi = mid; else lo = mid; }
    fits(hi);
    const clip = renderer.clippingPlanes;
    renderer.clippingPlanes = [];
    renderer.setPixelRatio(1);
    renderer.setSize(w, h, false);
    renderer.render(scene, cam);
    const url = renderer.domElement.toDataURL("image/jpeg", 0.86);
    renderer.clippingPlanes = clip;
    renderer.setPixelRatio(dpr);
    renderer.setSize(size.x, size.y, false);
    renderer.render(scene, view);
    return url;
  },
  // the app could not restyle (no network, a photo it couldn't read): stop waiting and say why
  styleFailed: (msg) => { $("restyle").hidden = true; if (msg) showHint(String(msg)); },
  palettes: PALETTES.map(({ id, name }) => ({ id, name })),
  // how hard the phone is working: draw calls, triangles, average and worst frame (CPU side)
  quality: () => ({ dpr, min: DPR_MIN, max: DPR_MAX, device: DEVICE_DPR, fov: +camera.fov.toFixed(1), ao: fx.on }),
  stats: () => ({
    calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
    frames: perf.frames, avgMs: perf.frames ? +(perf.cpuMs / perf.frames).toFixed(2) : 0, worstMs: +perf.worstMs.toFixed(2),
  }),
};
// developer hook (only with ?dev in the URL): look inside while tuning performance
if (/[?&]dev(&|$)/.test(location.search)) window.bricks3d._dev = { renderer, scene, camera, perf, M, sun, controls, walker, get levels() { return levels; } };
post({ type: "boot" });
