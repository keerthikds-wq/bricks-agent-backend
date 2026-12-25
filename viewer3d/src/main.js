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
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { makeMaterials, applyPalette, PALETTES } from "./materials.js";
import { buildScene, buildPlan, FACADE_NORMAL } from "./build.js";
import { Walker } from "./walk.js";
import { LIGHT, ALL, twin, RoomPoints, layout, bake, airOf } from "./light.js";
import { trimBoxes, lampList } from "./dress.js";
import { repaint } from "./surfaces.js";
import { SKY, skyMaterial, garden, farLight, ASIDE } from "./outdoors.js";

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
renderer.shadowMap.type = THREE.PCFShadowMap;
// Colour the way a camera sees it: bright windows roll off to white without turning lurid
// (AgX), then a print's contrast and a little of the colour back.
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }", `vec3 CustomToneMapping( vec3 color ) {
  vec3 c = clamp(AgXToneMapping(color), 0.0, 1.0);
  c = pow(c, vec3(1.32)) * 1.16;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return clamp(mix(vec3(l), c, 1.2), 0.0, 1.0);
}`);
renderer.toneMapping = THREE.CustomToneMapping;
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
    ao.updateGtaoMaterial({ radius: 1.3, distanceExponent: 1.6, thickness: 2.5, scale: 1.0, samples: PHONE ? 10 : 16, distanceFallOff: 1, screenSpaceRadius: false });
    ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: PHONE ? 5 : 8, radiusExponent: 1, rings: 2, samples: PHONE ? 10 : 16 });
    ao.blendIntensity = 0.6;                   // the baked light already shades the corners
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

// the sky: clouds and sun drawn by the graphics chip (no image downloads)
SKY.gain.value = 1.9;             // the sky you look at is brighter than the light the house is balanced to
const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 48, 24), skyMaterial());
sky.renderOrder = -1;
scene.add(sky);
scene.fog = new THREE.Fog("#EDE6DA", 260, 900);

// the land beyond the plot: a soft field that fades into the horizon fog
const land = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshStandardMaterial({ color: "#8f9c63", roughness: 1 }));
land.rotation.x = -Math.PI / 2;
land.position.y = -0.2;
land.receiveShadow = true;
scene.add(land);

// What shines in glass, granite and polished floors is this same sky; one picture of it for
// the day and one for the evening, made here.
const envs = { day: null, dusk: null };
function makeEnv(T) {
  const pm = new THREE.PMREMGenerator(renderer), sc = new THREE.Scene(), g = new THREE.SphereGeometry(40, 32, 16), was = {};
  for (const k of ["top", "horizon", "bottom", "cloudLit", "cloudShade"]) { was[k] = SKY[k].value.clone(); SKY[k].value.set(T[k]); }
  const d = SKY.disc.value; SKY.disc.value = 0.25; const gain = SKY.gain.value; SKY.gain.value = 1;
  const mesh = new THREE.Mesh(g, skyMaterial()); sc.add(mesh);
  const t = pm.fromScene(sc, 0.01, 1, 100);
  for (const k in was) SKY[k].value.copy(was[k]);
  SKY.disc.value = d; SKY.gain.value = gain; g.dispose(); mesh.material.dispose(); pm.dispose();
  return t.texture;
}
const sun = new THREE.DirectionalLight("#FFF4E2", 3.2);
sun.castShadow = true;
sun.shadow.mapSize.set(PHONE ? 2048 : 4096, PHONE ? 2048 : 4096);
sun.shadow.bias = -0.00008;              // over the whole depth of the sun's view: about half an inch
sun.shadow.normalBias = 0.05;
sun.shadow.radius = 2;
scene.add(sun, sun.target);

const M = makeMaterials(renderer, { quick: PHONE });
const landPlain = land.material, landGrass = M.grass.clone();
landPlain.color.set("#c3bda6"); landGrass.color.set("#c9c79f"); landGrass.normalScale.setScalar(0.35); land.material = landGrass;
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
    trimBoxes(S);
    const map = layout(S), points = new RoomPoints(S);
    built = buildScene(S, M, { place: map.place, points });
    built.points = points;
    built.garden = garden(S, PHONE, M);
    built.site.add(built.garden);
    scene.add(built.root);
    levels = [...built.floors];
    if (S.roof.walk) levels.push({ F: { index: S.floors.length, label: "Terrace", base: S.roof.base, walk: S.roof.walk, rooms: S.roof.rooms, stairRoom: S.roof.stairRoom, stair: null }, group: built.roof });
    fitSun();
    startBake(map, points);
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

/** Work the house's light out in the background; until it lands the open sky stands in for it. */
let bakedIn = 0;
function startBake(map, points) {
  bakedIn = 0;
  dropProbes();
  const lin = (c) => { const q = new THREE.Color(c); return [q.r, q.g, q.b].map((v) => v * Math.PI * DAY.env); };
  const dir = sun.position.clone().sub(sun.target.position).normalize(), sc = new THREE.Color(DAY.sunC);
  LIGHT.uniforms.uSkyE.value = 0.72 * Math.PI * DAY.env * 0.62;
  bake(map, points, {
    tris: new Float32Array(0), lamps: lampList(S), rooms: airOf(S), open: 5,
    sun: { dir: [dir.x, dir.y, dir.z], e: DAY.sun, colour: [sc.r, sc.g, sc.b] },
    sky: { top: lin(DAY.top), horizon: lin(DAY.horizon), ground: lin(DAY.bottom) },
    passes: 5, rays: PHONE ? 69 : 111,
  }, () => { dropProbes(); if (!bakedIn) tween(0.9, (k) => { bakedIn = k; }); });
}
/**
 * A picture of the room from its middle, taken once per room and hour, for its polished floor,
 * its granite and its mirror to reflect: the window where the window is, not a patch of open sky.
 */
const probes = new Map();
let probeAt = null;
function dropProbes() { for (const p of probes.values()) p.rt.dispose(); probes.clear(); probeAt = null; LIGHT.uniforms.uProbe.value = 0; for (const m of ALL) m.envMap = null; }
function probeRoom(f, i) {
  const r = f.F.rooms[i], key = `${f.F.index}:${i}:${dusk}`, U = LIGHT.uniforms;
  if (probeAt === key) return;
  let p = probes.get(key);
  if (!p) {
    const cam = new THREE.CubeCamera(0.2, 2000, new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }));
    cam.position.set(r.x + r.w / 2, f.F.base + 4.6, -(r.z + r.d / 2));
    U.uProbe.value = 0; for (const m of ALL) m.envMap = null;
    marker.visible = false;
    cam.update(renderer, scene);
    const pm = new THREE.PMREMGenerator(renderer);
    const m = built.points.meter(built.points.room(f.F, i));
    p = { rt: pm.fromCubemap(cam.renderTarget.texture), at: cam.position.clone(), E: m ? m[0] * lum(U.uDay.value) + m[1] * lum(U.uLamp.value) : 1 };
    cam.renderTarget.dispose(); pm.dispose();
    probes.set(key, p);
    // a few rooms are remembered; walking back to an older one takes its picture again
    if (probes.size > 4) { const [k, q] = probes.entries().next().value; q.rt.dispose(); probes.delete(k); }
  }
  probeAt = key;
  for (const m of ALL) { m.envMap = p.rt.texture; m.envMapIntensity = 1; }
  U.uProbe.value = 1; U.uRoomE.value = p.E; U.pAt.value.copy(p.at);
  U.pMin.value.set(r.x + 0.37, f.F.base, -(r.z + r.d) + 0.37); U.pMax.value.set(r.x + r.w - 0.37, f.F.base + 9.5, -r.z - 0.37);
}
/** How far the eye has opened: wide in a dim room, closed down in the sun. */
let eye = 1;
const lum = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
function adapt(dt) {
  const U = LIGHT.uniforms, inside = mode === "walk" && walker.active;
  // from above, with the roof off, the rooms are lit by the open sky as well as their own light
  const share = mode === "plan" ? 0 : mode === "dollhouse" ? 0.45 : 1;
  U.uBaked.value += (bakedIn * share - U.uBaked.value) * Math.min(1, dt * 5);
  // haze is for looking across the land, not down on the plan
  const R = S.camera.radius, away = Math.hypot(camera.position.x - S.footprint.width / 2, camera.position.z + S.footprint.depth / 2);
  scene.fog.near = mode === "plan" ? 1e6 : away + R * 0.9; scene.fog.far = mode === "plan" ? 2e6 : away + R * 10.5;
  scene.fog.color.copy(SKY.horizon.value).multiplyScalar(SKY.gain.value * 0.82);
  ASIDE.uHouse.value.set(S.footprint.width / 2, 0, -S.footprint.depth / 2); ASIDE.uClear.value = mode === "walk" && walker.active ? -1 : R * 0.45;
  let want = (dusk ? DUSK.exp : DAY.exp) * (mode === "dollhouse" ? 1.2 : 1);
  if (mode === "walk" && bakedIn) {
    // which room the eye is in, on foot or on the way through the door
    const p = camera.position, fl = built.floors.find((f) => p.y > f.F.base && p.y < f.F.base + 9.6), i = fl ? fl.F.rooms.findIndex((r) => p.x > r.x && p.x < r.x + r.w && -p.z > r.z && -p.z < r.z + r.d) : -1;
    // the eye starts to open at the doorstep
    if (!inside && i < 0 && fl === built.floors[0]) want *= 1 + 1.4 * Math.max(0, Math.min(1, (7 - p.z) / 6));
    const m = i >= 0 ? built.points.meter(built.points.room(fl.F, i)) : null;
    if (m && inside && !tweens.size && !walker.guiding) probeRoom(fl, i);
    if (m) want = Math.max(want * 0.9, Math.min(want * 7, KEY / Math.max(0.05, m[0] * lum(U.uDay.value) + m[1] * lum(U.uLamp.value))));
  }
  if (!inside && probeAt) { probeAt = null; U.uProbe.value = 0; for (const m of ALL) { m.envMap = null; } }
  eye += (want - eye) * Math.min(1, dt * (want < eye ? 2.6 : 1.7));
  renderer.toneMappingExposure = eye;
}

function dispose(obj) {
  obj.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); });
}

function fitSun() {
  const W = S.footprint.width, D = S.footprint.depth, R = Math.max(W, D) * 1.4 + 20;
  // land and haze sized to the house, so the scene reads the same at any size
  const r = S.camera.radius;
  {
    const k = r * 12, g = land.geometry, uv = g.attributes.uv, p = g.attributes.position;
    land.scale.setScalar(k);
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * k * 0.6, p.getY(i) * k * 0.6);   // the turf's own size, a little larger
    uv.needsUpdate = true;
  }
  land.position.set(W / 2, -0.2, -D / 2);
  scene.fog.near = r * 1.8;
  scene.fog.far = r * 9;
  // from the front-left, the way an architect lights a render: the front in sun, the side
  // you see from the road in soft shade, and the house's shadow laid across the plot. Lit
  // from where you stand, both faces came out the same white and the house read flat.
  sun.position.set(W / 2 - R * 1.55, R * 2.5 * (dusk ? DUSK.sunH : DAY.sunH), -D / 2 + R * 2.15);
  SKY.sunDir.value.copy(sun.position).sub(new THREE.Vector3(W / 2, 0, -D / 2)).normalize();
  sun.target.position.set(W / 2, 0, -D / 2);
  const c = sun.shadow.camera;
  c.left = c.bottom = -R; c.right = c.top = R; c.near = R * 0.8; c.far = R * 7;
  c.updateProjectionMatrix();
}

/**
 * Fit the house — its real corners, not a bounding sphere — into the part of
 * the screen the top bar and the dock leave free, looking from `dir`, and
 * centre it there. A sphere fitted to a portrait phone's narrow width left the
 * house a small thing off to one side.
 */
function fitView(dir, { lift = 0, open = false } = {}) {
  // roof off, the top floor's cut walls are the top of it
  const W = S.footprint.width, D = S.footprint.depth, H = S.heights.plinth + S.floors.length * S.heights.floor + (open ? -5 : 3) + lift;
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
  dressRooms();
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
      const v = fitView(new THREE.Vector3(0.42, 0.95, 0.86), { lift: f ? 0 : (built.floors.length - 1) * 12, open: true });
      if (f) { const dy = f.base + 2 - v.target.y; v.target.y += dy; v.pos.y += dy; }
      flyTo(v.pos, v.target);
    } else {
      flyTo(home.pos, home.target);
    }
  }
}

/** Ceilings and what hangs from them are for people in the room: seen from above they are in the way. */
function dressRooms() {
  const up = mode === "walk" || mode === "outside";
  for (const f of built.floors) { if (f.ceil) f.ceil.visible = up; for (const m of f.furniture.children) if (m.userData.hang) m.visible = up; }
  // from above the house is a model on a table: no countryside round it
  land.material = up ? landGrass : landPlain;
  for (const m of built.garden.children) if (m.userData.far) m.visible = up;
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
  if (built.garden) built.garden.visible = false;     // trees would be cut through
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
  if (built.garden) built.garden.visible = true;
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
/** The front door on the road side: where it is, and its leaf on a hinge (0 shut … 1 open). */
function frontDoor(f) {
  const q = (f.F.openings || []).find((o) => o.main && o.kind === "door" && o.o === "h" && Math.abs(o.at) < 0.6);
  if (!q) return null;
  const leaf = f.facades.front.children.find((m) => m.userData.material === "teak"), hz = -q.at;
  return { x: (q.a + q.b) / 2, swing: (k, right) => { if (!leaf) return; const a = k * (right ? -1.65 : 1.65), hx = right ? q.b : q.a; leaf.rotation.y = a; leaf.position.set(hx - (hx * Math.cos(a) + hz * Math.sin(a)), leaf.position.y, hz - (-hx * Math.sin(a) + hz * Math.cos(a))); } };
}
function enterWalk(room = null, floorIndex = null, through = false) {
  if (mode === "plan") leavePlan();
  setCaps(false);
  mode = "walk";
  dressRooms();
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
  const eyeY = f.F.base + S.heights.eye, spot = walker.bestSpot(f.F, r) || { x: r.x + r.w / 2, pz: r.z + r.d / 2, yaw: 0 };
  const inside = () => { walker.enter(f, r, S.heights.eye); showWalkUI(); };
  const way = fi === 0 && (through || !room) && frontDoor(f);
  const route = way && walker.route(f.F, walker.nearestFree(f.F, way.x, 2.2), [spot.x, spot.pz]);
  const V = (x, y, z) => new THREE.Vector3(x, y, z), ahead = V(spot.x - Math.sin(spot.yaw) * 6, eyeY - 0.5, -spot.pz - Math.cos(spot.yaw) * 6);
  if (route) {
    // the way a visitor comes: along to the gate, up the steps, the door swings open, in
    const pts = [orbitSaved.pos, V(way.x + 1, eyeY + 3, 19), V(way.x, eyeY + 0.4, 7), V(way.x, eyeY, 1.4), ...route.map(([x, z]) => V(x, eyeY, -z)), V(spot.x, eyeY, -spot.pz)].filter((p, i, a) => !i || p.distanceTo(a[i - 1]) > 0.6);
    const path = new THREE.CatmullRomCurve3(pts, false, "centripetal"), look0 = orbitSaved.target.clone(), door = V(way.x, eyeY - 0.3, 0), at = new THREE.Vector3(), hall = V(spot.x, eyeY - 0.5, -spot.pz), sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    // slower as the house comes close
    const total = path.getLength(), near = (total - orbitSaved.pos.distanceTo(pts[1])) / total;
    const pace = (k) => (k < 0.32 ? (1 - near) * sm(0, 0.36, k) / sm(0, 0.36, 0.32) : 1 - near + near * (1 - Math.pow(1 - (k - 0.32) / 0.68, 1.5)));
    tween(5.2, (k) => {
      const u = pace(k); path.getPointAt(Math.min(1, u), camera.position);
      const z = camera.position.z, close = sm(16, 3, z);
      at.lerpVectors(look0, door, sm(0, 0.3, k)); at.lerp(hall, sm(8, -1, z)); at.lerp(ahead, sm(0.72, 1, k));
      if (at.distanceTo(camera.position) < 1.5) at.copy(ahead);
      camera.lookAt(at);
      way.swing(z > -3.5 ? close : 1 - sm(0.8, 0.98, k), spot.x < way.x);
      camera.fov = lerp(40, walkFov(), sm(0, 0.6, k)); camera.updateProjectionMatrix();
    }, { e: (t) => t, done: () => { way.swing(0, spot.x < way.x); inside(); } });
  } else {
    const p1 = V(spot.x, eyeY, -spot.pz), q0 = camera.quaternion.clone(), m = new THREE.Matrix4().lookAt(p1, ahead, UPV), q1 = new THREE.Quaternion().setFromRotationMatrix(m);
    tween(1.1, (k) => {
      camera.position.lerpVectors(orbitSaved.pos, p1, k); camera.quaternion.slerpQuaternions(q0, q1, k);
      camera.fov = lerp(40, walkFov(), k); camera.updateProjectionMatrix();
    }, { done: inside });
  }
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
  marker.visible = false;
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
      if (Math.abs(next - cur) > 1e-3) renderer.shadowMap.needsUpdate = true;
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
// evening is blue hour, not brown: cool sky light on the walls, every room's own lamps in its windows
const DAY = { top: "#3f78b8", horizon: "#d5e2ea", bottom: "#8f917c", cloudLit: "#ffffff", cloudShade: "#9fb0c2", env: 1, sun: 7.4, sunC: "#FFE7C4", exp: 0.74, sunH: 0.92, uDay: "#ffffff", dayK: 1, lampC: "#c9dfff", lampK: 0.5, glassOp: 0.2, glow: 0.35, shade: 0.35 };
const DUSK = { top: "#1c356f", horizon: "#b7958c", bottom: "#33353c", cloudLit: "#d99a8c", cloudShade: "#465482", env: 0.3, sun: 0.16, sunC: "#ffb48a", exp: 1.8, sunH: 0.24, uDay: "#e6c9a8", dayK: 0.24, lampC: "#dfe9ff", lampK: 2.4, glassOp: 0.24, glow: 7, shade: 2.6 };
const KEY = 2.1;             // how bright a room should land on the screen, whatever its light
{
  const skies = () => { envs.day = makeEnv(DAY); envs.dusk = makeEnv({ ...DUSK, top: "#4a4b5c", horizon: "#7d8094", cloudLit: "#8d8fae" }); };
  skies();
  // the graphics memory came back empty (the app was away): paint the finishes and the sky again
  renderer.domElement.addEventListener("webglcontextrestored", () => setTimeout(() => {
    repaint(renderer); skies(); scene.environment = dusk ? envs.dusk : envs.day; dropProbes(); renderer.shadowMap.needsUpdate = true;
  }, 0));
  scene.environment = envs.day; scene.environmentIntensity = DAY.env;
  for (const k of ["top", "horizon", "bottom", "cloudLit", "cloudShade"]) SKY[k].value.set(DAY[k]);
  LIGHT.uniforms.uLamp.value.set(DAY.lampC).multiplyScalar(DAY.lampK); SKY.sunC.value.set(DAY.sunC); sun.color.set(DAY.sunC); sun.intensity = DAY.sun; eye = DAY.exp;
}
function setTime(toDusk) {
  if (toDusk === dusk && !tweens.size) return;
  dusk = toDusk;
  $("time").classList.toggle("on", dusk);
  $("time-label").textContent = dusk ? "Daytime" : "Evening";
  const a = dusk ? DAY : DUSK, b = dusk ? DUSK : DAY, U = LIGHT.uniforms, A = {}, B = {};
  for (const k of ["top", "horizon", "bottom", "cloudLit", "cloudShade", "sunC", "uDay", "lampC"]) { A[k] = new THREE.Color(a[k]); B[k] = new THREE.Color(b[k]); }
  const y0 = sun.position.y, y1 = (y0 / a.sunH) * b.sunH;
  tween(1.8, (k) => {
    for (const n of ["top", "horizon", "bottom", "cloudLit", "cloudShade"]) SKY[n].value.lerpColors(A[n], B[n], k);
    SKY.sunC.value.lerpColors(A.sunC, B.sunC, k); SKY.disc.value = lerp(dusk ? 1 : 0.5, dusk ? 0.5 : 1, k); SKY.gain.value = lerp(dusk ? 1.9 : 0.95, dusk ? 0.95 : 1.9, k);
    if (k > 0.5) scene.environment = dusk ? envs.dusk : envs.day;
    scene.environmentIntensity = lerp(a.env, b.env, k);
    sun.intensity = lerp(a.sun, b.sun, k); sun.color.lerpColors(A.sunC, B.sunC, k);
    sun.position.y = lerp(y0, y1, k);
    SKY.sunDir.value.copy(sun.position).sub(sun.target.position).normalize();
    U.uDay.value.lerpColors(A.uDay, B.uDay, k).multiplyScalar(lerp(a.dayK, b.dayK, k));
    U.uLamp.value.lerpColors(A.lampC, B.lampC, k).multiplyScalar(lerp(a.lampK, b.lampK, k));
    M.glass.opacity = lerp(a.glassOp, b.glassOp, k);
    M.f.glow.emissiveIntensity = lerp(a.glow, b.glow, k); M.f.shade.emissiveIntensity = lerp(a.shade, b.shade, k);
    for (const m of [M.f.glow, M.f.shade]) { const t = twin(m, "point"); if (t) t.emissiveIntensity = m.emissiveIntensity; }
    farLight(new THREE.Color("#ffffff").lerp(new THREE.Color("#2e3350"), dusk ? k : 1 - k));
    renderer.shadowMap.needsUpdate = true;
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
  // the tour had picked a floor to show; the whole house is yours again
  if (focus >= 0 && mode !== "plan") { focus = -1; markChips(false); if (mode !== "walk") layoutFloors(); }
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
      tourSay("Come in", "Through the front door");
      enterWalk(rooms[0], f.F.index, true);
      await until(() => walker.active, 9000); if (!on()) return;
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
  // the sun stands still: its shadows are drawn again only when something moves
  renderer.shadowMap.autoUpdate = intro || tweens.size > 0 || performance.now() < settleUntil;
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
function tick(dt) {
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
      if (mode !== "walk") controls.update();        // on the way in, the path has the camera
      updateCutaway(dt);
    }
    updateLabels();
    adapt(dt);
  }
  sky.position.copy(view.position);
}
function frame() {
  const t0 = performance.now();
  tick(Math.min(clock.getDelta(), 0.12));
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
if (/[?&]dev(&|$)/.test(location.search)) window.bricks3d._dev = { renderer, scene, camera, perf, M, sun, controls, walker, LIGHT, scene3: scene, get built() { return built; }, get eye() { return eye; },
  /** Run the clock on without waiting for the screen, then draw: for checking pictures in a hidden tab. */
  step(sec) { for (let t = 0; t < sec; t += 0.05) tick(0.05); renderer.shadowMap.needsUpdate = true; draw(); return renderer.domElement.toDataURL("image/jpeg", 0.92); }, get levels() { return levels; } };
post({ type: "boot" });
