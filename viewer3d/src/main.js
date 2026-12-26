// Bricks Agent · 3D dollhouse viewer.
//
// The app hands over a scene (Utils/dollhouse.js, GET /ai/plan-dollhouse) with
// window.bricks3d.load(scene); everything else happens here, on the phone:
//   Outside   — orbit the finished house on its plot
//   Rooms     — ("dollhouse") roof off, floors lifted apart, the walls facing you lowered
//               so every room is in view; tap a room (or its label) to step in
//   Walk in   — eye height inside, drag to look, thumb to walk, stairs between floors
// and two buttons: change the front (its style and colours; the app does the asking for a
// description or a photo) and day / evening. The measured plan is the 2D sheet's job.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { makeMaterials, applyPalette, PALETTES } from "./materials.js";
import { buildScene, FACADE_NORMAL } from "./build.js";
import { Walker } from "./walk.js";
import { Lens } from "./lens.js";
import { Pace, Beat, look, aim, straight } from "./nav.mjs";
import { LIGHT, ALL, twin, RoomPoints, layout, bake, rest, airOf } from "./light.js";
import { planPaint } from "./look.js";
import { createDiy } from "./diy.js";
import { trimBoxes, lampList } from "./dress.js";
import { repaint } from "./surfaces.js";
import { SKY, skyMaterial, garden, farLight, ASIDE } from "./outdoors.js";
import { earth, streetNight } from "./street.js";

const $ = (id) => document.getElementById(id);
const post = (msg) => {
  try { window.BricksBridge?.postMessage(JSON.stringify(msg)); } catch (_) { /* not inside the app */ }
};
const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
// opened from a shared link (Controller/share): look, don't change — no restyling, nothing sent anywhere
const SHARED = /[?&]shared(&|=|$)/.test(location.search);
if (SHARED) document.body.classList.add("shared");

/* ───────────────────────────── tweens ───────────────────────────── */
const tweens = new Set();
const ease = {
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: (t) => { const c = 1.45; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
};
// `cast`: something that throws a shadow is moving, so shadows are drawn again as it goes
function tween(dur, fn, { e = ease.inOut, delay = 0, done, cast = false } = {}) {
  const tw = { t: -delay, dur: reduceMotion ? 0.001 : dur, fn, e, done, cast };
  tweens.add(tw);
  return tw;
}
function stepTweens(dt) {
  for (const tw of [...tweens]) {
    tw.t += dt;
    if (tw.t < 0) continue;
    if (tw.cast) renderer.shadowMap.needsUpdate = true;
    const k = Math.min(1, tw.t / tw.dur);
    tw.fn(tw.e(k));
    if (k >= 1) { tweens.delete(tw); tw.done?.(); }
  }
}
const lerp = (a, b, k) => a + (b - a) * k;

/* ───────────────────────────── renderer ───────────────────────────── */
const stage = $("stage");
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
// A phone's 3× screen at full resolution, with soft shadows, is what made walking crawl:
// start at a sensible density for the device, then let the frame rate decide (see quality()).
const PHONE = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || Math.min(screen.width, screen.height) < 600;
// The canvas is 2× dense at most (crisp on any phone); how much of that the house is drawn at
// follows the frame rate, in small steps the lens sharpens back up (nav.mjs Pace, lens.js).
const DEVICE_DPR = window.devicePixelRatio || 1;
const DPR_MAX = Math.min(DEVICE_DPR, 2);
const LEVELS = [{ scale: 1 }, { scale: 0.86 }, { scale: 0.74 }, { scale: 0.64, shade: false }, { scale: 0.52, shade: false, glow: false }];
// a phone starts where it settled last time: no hunting for its speed in the middle of a walk
const LEVEL_KEY = "bricks3d.level";
let firstLevel = PHONE ? 2 : 0;
try { const v = parseInt(localStorage.getItem(LEVEL_KEY), 10); if (v >= 0 && v < LEVELS.length) firstLevel = v; } catch (_) { /* private mode */ }
const pace = new Pace(LEVELS.length, firstLevel), beatOf = new Beat();
renderer.setPixelRatio(DPR_MAX);
renderer.info.autoReset = false;
renderer.shadowMap.enabled = true;
renderer.shadowMap.autoUpdate = false;            // the sun stands still: shadows are drawn again only when something moves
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

/* The lens (lens.js) draws every view, on every phone: contact shade, the glow of a bright window, the
 * print. Slowing down only makes it draw a little less; nothing is ever rebuilt half way through a walk. */
let lens = null;
if (!/[?&]plain(&|$)/.test(location.search)) try { lens = new Lens(renderer, { phone: PHONE }); } catch (_) { lens = null; }
function sizeLens() {
  if (!lens) return;
  const L = LEVELS[pace.level];
  lens.shade = L.shade !== false && !/[?&]noao(&|$)/.test(location.search); lens.glow = L.glow !== false;
  lens.size(stage.clientWidth * renderer.getPixelRatio(), stage.clientHeight * renderer.getPixelRatio(), L.scale);
}
/** One frame. */
function draw(cam = camera) {
  // shadows fall from the whole house, whatever part of it is being drawn
  renderer.info.reset();
  const recast = renderer.shadowMap.needsUpdate && seen;
  if (recast) showRooms(null);
  if (lens) {
    try {
      const walking = mode === "walk";
      lens.render(scene, cam, { exposure: renderer.toneMappingExposure, shade: walking ? 0.75 : 0.6, glow: walking ? 0.055 : 0.035, vig: walking ? 0.2 : 0.06 });
    } catch (_) { lens = null; renderer.setRenderTarget(null); }
  }
  if (!lens) renderer.render(scene, cam);
  if (recast) showRooms(seen);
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
landPlain.color.set("#c3bda6"); landGrass.color.set("#b9b493"); landGrass.normalScale.setScalar(0.35); earth(landGrass); land.material = landGrass;
// where a tap-to-walk is taking you: a ring on the floor
const marker = new THREE.Mesh(
  new THREE.RingGeometry(0.42, 0.56, 48),
  new THREE.MeshBasicMaterial({ color: "#ffd48a", transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
marker.rotation.x = -Math.PI / 2;
marker.renderOrder = 10;
marker.visible = false;
scene.add(marker);
// every level you can walk: the storeys, then the terrace (reached by the last stair)
let levels = [];
const walker = new Walker(camera, renderer.domElement, $("stick"), () => levels);

/* ───────────────────────────── state ───────────────────────────── */
let S = null, built = null, mode = "outside", focus = -1, dusk = false, intro = false;
const facadeCut = new Map();   // facade group → current scale
const CUT = 3 / 9.5;           // walls facing the camera drop to 3'

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  if (mode === "walk" && walker.active) camera.fov = walkFov();   // turning the phone re-opens the lens
  camera.updateProjectionMatrix();
  sizeLens();
  wake();
}
window.addEventListener("resize", resize);

/**
 * Every wall, sofa and tile goes to the graphics chip while the loading card is still up. Left to
 * itself each one goes the first time you see it, which is a stumble at every new room.
 */
function warm() {
  const was = [], size = new THREE.Vector4();
  built.root.traverse((o) => { was.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; });
  try {
    const to = lens ? lens.main : null;
    renderer.setRenderTarget(to);
    if (to) { size.copy(to.scissor); to.scissor.set(0, 0, 2, 2); to.scissorTest = true; renderer.setRenderTarget(to); }
    renderer.render(scene, camera);
    if (to) { to.scissor.copy(size); to.scissorTest = false; }
  } catch (_) { /* on first sight instead */ }
  renderer.setRenderTarget(null);
  for (const [o, v, f] of was) { o.visible = v; o.frustumCulled = f; }
  renderer.shadowMap.needsUpdate = true;
}

/* ───────────────────────────── load ───────────────────────────── */
function load(scn, opts = {}) {
  try {
    if (!scn || !Array.isArray(scn.floors) || !scn.floors.length) throw new Error("no floors");
    // a new style for the same house: no intro, same view, same floor
    const keep = !!(opts.keep && built && S);
    stopFlight(); stopMoves(); seen = null; seenAt = "";
    if (built) { scene.remove(built.root); dispose(built.root); }
    S = scn;
    trimBoxes(S);
    if ("diy" in opts) DIY = !!opts.diy && !SHARED && !!S.diy;
    const inWalk = keep && mode === "walk" && walker.active ? levels.indexOf(walker.floor) : -1;
    planPaint(S); diy.take(S, keep);
    const map = layout(S), points = new RoomPoints(S);
    plan = map;
    built = buildScene(S, M, { place: map.place, points, tint: diyTint });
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
    $("sub").textContent = `${S.floors.length === 1 ? "1 floor" : `${S.floors.length} floors`} · ${Math.round(S.footprint.width)}' × ${Math.round(S.footprint.depth)}'${S.elevation ? ` · ${S.elevation.name}` : ""}`;
    // the style's own colours lead; a colour picked by hand for this house still wins
    const styleP = stylePalette();
    const savedId = opts.palette || (DIY ? null : localStorage.getItem(`bricks3d.palette.${S.elevation?.id || ""}`));
    const saved = PALETTES.find((p) => p.id === savedId);
    setPalette(saved ? saved.id : styleP ? "style" : PALETTES[0].id, false);
    buildPalettes();
    $("front").hidden = SHARED || opts.view || !S.elevation;
    document.body.classList.toggle("diy", DIY); $("front").querySelector("span").textContent = DIY ? "Design" : "Change front";
    resize();
    // Build every shader before anything moves: the first frames used to wait for them, and read as a slow
    // phone. They are built for the lens (light values, not screen colours), the only way the house is drawn.
    renderer.shadowMap.needsUpdate = true;
    settleUntil = performance.now() + 2500;
    $("restyle").hidden = true;
    clearTimeout(restyleTimer);
    let begun = false;
    const begin = () => {
      if (begun || S !== scn) return;
      begun = true;
      if (!keep) warm();
      settleUntil = performance.now() + 1500; wake(3000);
      if (keep) {
        $("loading").classList.add("gone");
        hideUI(false);
        if (inWalk >= 0 && levels[inWalk]) { walker.floor = levels[inWalk]; dressRooms(); sight(); } else setMode(mode === "walk" ? "outside" : mode, { fly: false });
        if (DIY) diy.back();
        if (S.elevation) showHint(`${S.elevation.name}${S.elevation.note ? " — " + S.elevation.note : ""}`);
        setTimeout(() => post({ type: "settled" }), 900);
      } else playIntro(!!opts.film);
    };
    if (film) { film = null; intro = false; }
    if (keep) begin();
    else {
      bare = !!opts.film; intro = true; rigFilm(); if (dusk) setTime(false);
      let built1 = null;
      try { renderer.setRenderTarget(lens ? lens.main : null); built1 = renderer.compileAsync(scene, camera); } catch (_) { /* on first draw instead */ }
      renderer.setRenderTarget(null);
      if (built1) { built1.then(begin, begin); setTimeout(begin, 5000); } else begin();
    }
    post({ type: "ready", floors: S.floors.length });
    return { ok: true };
  } catch (e) {
    post({ type: "error", error: String(e && e.message || e) });
    return { ok: false, error: String(e && e.message || e) };
  }
}

/* ── the Design tray (diy.js) ── */
let DIY = false, plan = null, relit = null;
const diyTint = (g, tag, slot, hex) => { const f = g && g.F; if (!f) return null; let t = diyTint.of.get(f); if (!t || diyTint.for !== diy.decor) { if (diyTint.for !== diy.decor) diyTint.of = new WeakMap(); diyTint.for = diy.decor; diyTint.of.set(f, t = diy.tintOf(f)); } return t(g, tag, slot, hex); };
diyTint.of = new WeakMap();
const diy = createDiy({
  get S() { return S; }, get mode() { return mode; }, get focus() { return focus; }, get built() { return built; }, M, scene, camera, dom: renderer.domElement, PALETTES,
  post: (m) => { post(m); if (!window.BricksBridge && typeof window.__bricks3dRestyle === "function" && m.type === "elevation") window.__bricks3dRestyle(m); },
  hint: (t) => showHint(t), dispose,
  changed(cast = true) { if (cast) { renewProbes(); if (seen) showRooms(seen); else dressRooms(); } renderer.shadowMap.needsUpdate = true; wake(900); },
  restyle: (f, text) => chooseStyle({ style: f.style, overrides: f.overrides }, null, text),
  palette: (p) => { applyPalette(M, p); wake(900); },
  relay(fi) { const f = built.floors[fi], old = f.laid; f.laid = f.lay(); f.content.add(f.laid); f.content.remove(old); dispose(old); },
  /** Where furniture stops a walker, after it has moved. */
  restamp(fi, ri) {
    const F = S.floors[fi], r = F.rooms[ri], w = F.walk; if (!w) return;
    const rows = w.rows.map((q) => q.split("")), each = (x0, z0, x1, z1, fn) => { for (let k = Math.max(0, Math.floor(z0 / w.cell)); k <= Math.min(w.nz - 1, Math.floor(z1 / w.cell)); k++) for (let i = Math.max(0, Math.floor(x0 / w.cell)); i <= Math.min(w.nx - 1, Math.floor(x1 / w.cell)); i++) fn(k, i); };
    each(r.x, r.z, r.x + r.w - 0.01, r.z + r.d - 0.01, (k, i) => { if (rows[k][i] === "2") rows[k][i] = "0"; });
    for (const p of F.items) { if (p.room !== ri || p.h < 0.5 || p.k === "uppers") continue; const a = p.r % 180 === 0, hw = (a ? p.w : p.d) / 2 + 0.35, hd = (a ? p.d : p.w) / 2 + 0.35; each(p.x - hw, p.z - hd, p.x + hw, p.z + hd, (k, i) => { if (rows[k][i] === "0") rows[k][i] = "2"; }); }
    F.walk = { ...w, rows: rows.map((q) => q.join("")) };
  },
  /** The shade under a sofa goes with the sofa: the light is worked out again out of sight, and hung when it is finished. */
  rebake() {
    clearTimeout(relit); const mine = built;
    relit = setTimeout(function go() {
      if (built !== mine) return; if (diy.dragging || !(LIGHT.report && LIGHT.report.done)) { relit = setTimeout(go, 900); return; }
      const B = plan.boxes.slice(), more = [];
      for (const F of S.floors) { for (const b of F.furniture) { const i = plan.index.get(b); if (i != null && F.items) B.fill(-500, i * 9, i * 9 + 6); } for (const p of F.items || []) { if (p.h < 0.4) continue; const a = p.r % 180 === 0, hw = (a ? p.w : p.d) / 2, hd = (a ? p.d : p.w) / 2, y = p.y ?? F.base, legs = ["table", "coffee", "desk", "console", "side", "uppers"].includes(p.k); more.push(p.x - hw, p.k === "uppers" ? y + 4.9 : legs ? y + p.h - 0.35 : y + 0.1, -p.z - hd, p.x + hw, y + p.h, -p.z + hd, 0.42, 0.36, 0.3); } }
      const all = new Float32Array(B.length + more.length); all.set(B); all.set(more, B.length);
      startBake({ ...plan, boxes: all }, built.points, true);
    }, 1200);
  },
  see(fi, ri) {
    const f = built.floors[fi], r = f.F.rooms[ri], tan = Math.tan(THREE.MathUtils.degToRad(20)), wide = camera.aspect, h = stage.clientHeight, low = Math.min(0.62, ($("diy").offsetHeight + 104) / h);
    if (S.floors.length > 1 && focus !== fi) { focus = fi; markChips(false); layoutFloors(); }
    // the room, whole, in the part of the screen above the tray
    const dir = new THREE.Vector3(0.1, 1.5, 0.62).normalize(), free = 1 - low - 0.08, dist = Math.max((r.w / 2 + 1.4) / (tan * wide), (r.d / 2 + 2.4) / (tan * free), 16), up = tan * dist * (low - 0.08);
    const at = new THREE.Vector3(r.x + r.w / 2, f.F.base + 2, -(r.z + r.d / 2) + up);
    flyTo(at.clone().addScaledVector(dir, dist), at, 0.8);
  },
  home: () => setMode(mode),
  here() { const f = walker.floor, r = walker.active && f && f.F.index < S.floors.length ? walker.roomHere() : null, i = r ? f.F.rooms.findIndex((q) => q.name === r.name && q.x === r.x) : -1; return i < 0 ? null : [f.F.index, i]; },
});

/** Work the house's light out in the background; until it lands the open sky stands in for it. */
let bakedIn = 0;
function startBake(map, points, again = false) {
  if (!again) { bakedIn = 0; dropProbes(); }
  const lin = (c) => { const q = new THREE.Color(c); return [q.r, q.g, q.b].map((v) => v * Math.PI * DAY.env); };
  const dir = sun.position.clone().sub(sun.target.position).normalize(), sc = new THREE.Color(DAY.sunC);
  LIGHT.uniforms.uSkyE.value = 0.72 * Math.PI * DAY.env * 0.62;
  bake(map, points, {
    tris: new Float32Array(0), lamps: lampList(S), rooms: airOf(S), open: 5,
    sun: { dir: [dir.x, dir.y, dir.z], e: DAY.sun, colour: [sc.r, sc.g, sc.b] },
    sky: { top: lin(DAY.top), horizon: lin(DAY.horizon), ground: lin(DAY.bottom) },
    passes: 5, rays: PHONE ? 69 : 111,
  }, () => { dropProbes(); wake(900); if (!bakedIn) tween(0.9, (k) => { bakedIn = k; }); }, again);
}
/**
 * A picture of the room from its middle, taken once per room and hour, for its polished floor,
 * its granite and its mirror to reflect: the window where the window is, not a patch of open sky.
 */
const probes = new Map();
let stillFor = 0, renew = null, probeAt = null, shot = null, pmrem = null, cube = null;
/** Something in the room changed colour: its picture is taken again, and the old one stays up till then. */
function renewProbes() {
  for (const [k, p] of probes) if (k !== probeAt) { p.rt.dispose(); probes.delete(k); }
  const now = probeAt && probes.get(probeAt); if (now) for (const m of ALL) { m.envMap = now.rt.texture; m.envMapIntensity = 1; }
  renew = now ? probeAt : null; shot = null; stillFor = 0;
}
function dropProbes() { renew = null; for (const p of probes.values()) p.rt.dispose(); probes.clear(); probeAt = shot = null; LIGHT.uniforms.uProbe.value = 0; for (const m of ALL) m.envMap = null; }
/**
 * Taken one side at a time, a side a frame, and faded in: all six at once, the moment you came
 * through a door, was a stumble at every threshold.
 */
function probeRoom(f, i, dt) {
  const r = f.F.rooms[i], key = `${f.F.index}:${i}:${dusk}`, U = LIGHT.uniforms;
  if (probeAt === key) { U.uProbe.value = Math.min(1, U.uProbe.value + dt * 3); if (renew !== key) return; }
  const p = probes.get(key);
  if (p && renew !== key) {
    // the last room's picture goes as this one comes
    U.uProbe.value -= dt * 7;
    if (probeAt && U.uProbe.value > 0) return;
    U.uProbe.value = 0; probeAt = key; shot = null;
    probes.delete(key); probes.set(key, p);
    for (const m of ALL) { m.envMap = p.rt.texture; m.envMapIntensity = 1; }
    U.uRoomE.value = p.E; U.pAt.value.copy(p.at);
    U.pMin.value.set(r.x + 0.37, f.F.base, -(r.z + r.d) + 0.37); U.pMax.value.set(r.x + r.w - 0.37, f.F.base + 9.5, -r.z - 0.37);
    return;
  }
  if (!cube) cube = new THREE.CubeCamera(0.2, 2000, new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }));
  if (!shot || shot.key !== key) {
    shot = { key, side: 0, rooms: seeFrom(f.F, r.x + r.w / 2, r.z + r.d / 2) };
    cube.position.set(r.x + r.w / 2, f.F.base + 4.6, -(r.z + r.d / 2));
    if (cube.coordinateSystem !== renderer.coordinateSystem) { cube.coordinateSystem = renderer.coordinateSystem; cube.updateCoordinateSystem(); }
    cube.updateMatrixWorld(true);
  }
  // six more pictures and their blurring are for when you stop to look, never for mid-step
  if (walker.busy) { stillFor = 0; return; }
  if ((stillFor += dt) < 0.3) return;
  if (shot.side < 6) {
    const was = U.uProbe.value, ring = marker.visible;
    U.uProbe.value = 0; marker.visible = false; showRooms(shot.rooms);
    renderer.setRenderTarget(cube.renderTarget, shot.side++); renderer.render(scene, cube.children[shot.side - 1]); renderer.setRenderTarget(null);
    U.uProbe.value = was; marker.visible = ring; showRooms(seen);
    return;
  }
  if (!pmrem) pmrem = new THREE.PMREMGenerator(renderer);
  const m = built.points.meter(built.points.room(f.F, i));
  const fresh = { rt: pmrem.fromCubemap(cube.renderTarget.texture), at: cube.position.clone(), E: m ? m[0] * lum(U.uDay.value) + m[1] * lum(U.uLamp.value) : 1 };
  if (renew === key) { probes.get(key).rt.dispose(); for (const m of ALL) m.envMap = fresh.rt.texture; U.uRoomE.value = fresh.E; renew = null; shot = null; }
  probes.set(key, fresh);
  // a few rooms are remembered; walking back to an older one takes its picture again
  if (probes.size > 5) for (const [k, q] of probes) if (k !== probeAt && k !== key) { q.rt.dispose(); probes.delete(k); break; }
}

/* ── what can be seen from where you stand is all that is drawn ── */
let seen = null, seenAt = "";
/** Which rooms show their furniture from a spot: a Map of floor → room indexes, through doorways, windows and the stairwell. */
function seeFrom(F, x, z) {
  const out = new Map(), here = look(F, x, z), st = F.rooms.findIndex((r) => r.type === "stairs");
  out.set(F.index, here);
  if ((st >= 0 && here.has(st)) || walker.onStair || walker.guiding || F.index >= S.floors.length) for (const g of [F.index - 1, F.index + 1]) {
    const G = built.floors[g] && built.floors[g].F, r = G && G.rooms.find((q) => q.type === "stairs");
    if (r) out.set(g, look(G, r.x + r.w / 2, r.z + r.d / 2));
  }
  return out;
}
const UNSEEN = new Set(["rug", "metal", "matt", "gloss"]);
function showRooms(map) {
  const up = mode === "walk" || mode === "outside";
  for (const f of built.floors) {
    const set = map && map.get(f.F.index), split = f.F.items && built.points;
    for (const m of f.furniture.children) {
      const u = m.userData;
      if (!split) m.visible = !map || !!set;
      else if (map) m.visible = u.room != null && !!set && set.has(u.room);
      // from the street a window shows the bed and the curtains, not the rug's fringe or a handle
      else m.visible = u.fan ? up : u.room == null && (up || !u.hang) && !(mode === "outside" && UNSEEN.has(m.name));
    }
    f.interior.visible = !map || !!set;
    if (f.ceil) f.ceil.visible = up && (!map || !!set);
  }
}
function sight() {
  if (mode === "walk" && walker.active && walker.floor) {
    const p = camera.position, F = walker.floor.F, at = `${F.index}:${Math.floor(p.x * 2)}:${Math.floor(p.z * 2)}:${walker.onStair || walker.guiding ? 1 : 0}`;
    if (at === seenAt) return;
    seenAt = at; seen = seeFrom(F, p.x, -p.z); showRooms(seen);
  } else if (seen) { seen = null; seenAt = ""; showRooms(null); }
}
/** How far the eye has opened: wide in a dim room, closed down in the sun. */
let eye = 1;
const lum = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
function adapt(dt) {
  const U = LIGHT.uniforms, inside = mode === "walk" && walker.active;
  // from above, with the roof off, the rooms are lit by the open sky as well as their own light
  const share = mode === "dollhouse" ? 0.45 : 1;
  U.uBaked.value += (bakedIn * share - U.uBaked.value) * Math.min(1, dt * 5);
  const R = S.camera.radius, away = Math.hypot(camera.position.x - S.footprint.width / 2, camera.position.z + S.footprint.depth / 2);
  scene.fog.near = away + R * 0.9; scene.fog.far = away + R * 10.5;
  scene.fog.color.copy(SKY.horizon.value).multiplyScalar(SKY.gain.value * 0.96);
  ASIDE.uHouse.value.set(S.footprint.width / 2, 0, -S.footprint.depth / 2); ASIDE.uClear.value = mode === "walk" && walker.active ? -1 : R * 0.45;
  let want = (dusk ? DUSK.exp : DAY.exp) * (mode === "dollhouse" ? 1.2 : 1);
  if (mode === "walk" && bakedIn) {
    // which room the eye is in, on foot or on the way through the door
    const p = camera.position, fl = built.floors.find((f) => p.y > f.F.base && p.y < f.F.base + 9.6), i = fl ? fl.F.rooms.findIndex((r) => p.x > r.x && p.x < r.x + r.w && -p.z > r.z && -p.z < r.z + r.d) : -1;
    // the eye starts to open at the doorstep
    if (!inside && i < 0 && fl === built.floors[0]) want *= 1 + 1.4 * Math.max(0, Math.min(1, (7 - p.z) / 6));
    const m = i >= 0 ? built.points.meter(built.points.room(fl.F, i)) : null;
    if (m && inside && !tweens.size && !walker.guiding && !built.points.job) probeRoom(fl, i, dt);
    if (m) want = Math.max(want * 0.9, Math.min(want * 7, KEY / Math.max(0.05, m[0] * lum(U.uDay.value) + m[1] * lum(U.uLamp.value))));
  }
  if (!inside && (probeAt || shot)) { probeAt = shot = null; U.uProbe.value = 0; for (const m of ALL) { m.envMap = null; } }
  eye += (want - eye) * Math.min(1, dt * (want < eye ? 2.6 : 1.7));
  renderer.toneMappingExposure = eye;
  ASIDE.uOut.value = Math.min(1, Math.pow((dusk ? DUSK.exp : DAY.exp) / eye, 0.7));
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
  // the free band of the screen in NDC: below the house card, above the two buttons and the dial
  const tight = h < 500;
  const yTop = 1 - (2 * (tight ? 70 : 100)) / h, yBot = -1 + (2 * (tight ? 96 : 146)) / h, xMin = -0.9;
  const wpx = Math.max(1, stage.clientWidth), xMax = open && S.floors.length > 1 ? 1 - (2 * 76) / wpx : 0.9;   // the lift panel on the right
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
// from across the road and a little to one side, no higher than a balcony over there:
// how an architect draws a house, and how you come to one
const homeView = () => fitView(new THREE.Vector3(0.52, 0.17, 0.84));

/**
 * The camera makes one journey at a time. Asking for another (or taking hold of the house)
 * ends the one under way cleanly; two at once pulled the picture both ways, and leaving a
 * walk while still being led in put you back inside a few seconds later.
 */
let flight = null;
function stopFlight() { if (!flight) return; const f = flight; flight = null; tweens.delete(f.tw); if (f.undo) f.undo(); }
function journey(dur, fn, { e, done, undo } = {}) {
  stopFlight();
  const end = () => { flight = null; if (done) done(); };
  const f = flight = { tw: tween(dur, fn, { e, done: end }), undo, skip: () => { if (flight !== f) return; tweens.delete(f.tw); fn(1); end(); } };
}
function flyTo(pos, target, dur = 1.1, done) {
  const p0 = camera.position.clone(), t0 = controls.target.clone(), f0 = camera.fov;
  journey(dur, (k) => {
    camera.position.lerpVectors(p0, pos, k); controls.target.lerpVectors(t0, target, k); camera.lookAt(controls.target);
    if (camera.fov !== 40) { camera.fov = lerp(f0, 40, k); camera.updateProjectionMatrix(); }
  }, { done });
}
controls.addEventListener("start", () => { if (!intro && mode !== "walk") stopFlight(); });
/** Floors and the roof likewise: one move each. */
const moves = new Map();
function moveY(o, y1, done) {
  const old = moves.get(o), y0 = o.position.y;
  if (old) tweens.delete(old);
  o.visible = true;
  moves.set(o, tween(0.7, (k) => { o.position.y = lerp(y0, y1, k); }, { cast: true, done: () => { moves.delete(o); if (done) done(); } }));
}
function stopMoves() { for (const tw of moves.values()) tweens.delete(tw); moves.clear(); }

/* ───────────────────────────── the house goes up, in the order a site builds it ───────────────────────────── */
/**
 * Columns and slabs first, floor on floor; then brickwork; then plaster, glass and the
 * front, from the top down; then the furniture and the lights. One slow walk round it.
 * `full` takes its time and ends at dusk with the lamps on; the everyday opening is the
 * same thing, quicker. A tap finishes it.
 */
let film = null;
const RAW = new Set(["ext", "int"]);            // what is brick before it is plaster
function rigFilm() {
  if (film && film.rig) film.end();
  const rig = new THREE.Group(), cols = [], steps = [], undo = [];
  const n = S.floors.length;
  S.floors.forEach((F, i) => {
    // a column at the house's corners and wherever walls meet, a sensible span apart
    const pts = [], W = S.footprint.width, D = S.footprint.depth, want = [];
    for (const r of F.rooms) for (const x of [r.x, r.x + r.w]) for (const z of [r.z, r.z + r.d]) want.push([x, z, (x < 0.2 || x > W - 0.2 ? 1 : 0) + (z < 0.2 || z > D - 0.2 ? 1 : 0)]);
    want.sort((a, b) => b[2] - a[2]);
    const open = F.rooms.filter((r) => r.type === "balcony" && /terrace/i.test(r.name));
    for (const [x, z] of want) if (pts.every((p) => Math.hypot(p[0] - x, p[1] - z) > 7.5) && !open.some((r) => x > r.x - 0.1 && x < r.x + r.w + 0.1 && z < r.z + r.d - 0.1 && z > r.z - 0.1)) pts.push([x, z]);
    const g = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 1, 0.7).translate(0, 0.5, 0), M.concrete, pts.length), m = new THREE.Matrix4();
    const y0 = i ? F.base : 0, h = F.base + S.heights.floor - y0;
    pts.forEach(([x, z], k) => g.setMatrixAt(k, m.makeScale(1, h, 1).setPosition(x, 0, -z)));
    g.position.y = y0; g.castShadow = g.receiveShadow = true; g.frustumCulled = false; rig.add(g); cols.push(g);
  });
  // every finish is made ready before the first wall needs it: a speck of each, too small to see
  const ready = new Map(), speck = (mat, geo) => { if (ready.has(mat)) return; const q = new THREE.Mesh(geo, mat); q.scale.setScalar(1e-5); q.receiveShadow = true; ready.set(mat, q); rig.add(q); };
  built.root.add(rig);
  const add = (t, d, f, e = ease.out) => { steps.push({ t, d, f, e, x: -1 }); f(0); };
  const show = (list, t) => add(t, 0.01, (k) => { for (const o of list) o.visible = k > 0.5; });
  const grow = (o, t, d) => add(t, d, (k) => { o.visible = k > 0; o.scale.y = Math.max(0.001, k); });
  const mats = (o) => { const list = []; o.traverse((q) => { if (q.isMesh) list.push(q); }); return list; };
  let t = 0.5;
  const [deck, ...cap] = built.roof.children;
  const base = (f) => f.content.children.filter((c) => c.name === "slab" || c.name === "floors");
  // the frame: bare concrete, the flooring comes last
  const laid = built.floors.map((f) => {
    const list = base(f).flatMap(mats), own = list.map((q) => q.material);
    list.forEach((q) => { speck(q.material, q.geometry); speck(M.concrete, q.geometry); q.material = M.concrete; });
    const done = () => list.forEach((q, k) => { q.material = own[k]; });
    undo.push(done);
    return done;
  });
  built.floors.forEach((f, i) => {
    grow(cols[i], t, 0.6);
    if (i) show(base(f), t - 0.12);
    t += 0.72;
  });
  show([deck], t - 0.12);
  const walls = t + 0.15;
  // the walls, course by course
  t = walls;
  const skin = [];                             // [floor from the top, face] → what plaster uncovers
  built.floors.forEach((f, i) => {
    const kids = f.content.children.filter((c) => !base(f).includes(c)), inner = [f.interior, ...Object.values(f.facades)];
    for (const g of inner) {
      const raw = mats(g).filter((q) => RAW.has(q.userData.material)), rest = mats(g).filter((q) => !raw.includes(q));
      raw.forEach((q) => { speck(M.brick, q.geometry); for (const m of [q.material].flat()) speck(m, q.geometry); });
      const own = raw.map((q) => q.material), late = rest.map((q) => q.visible);
      raw.forEach((q) => { q.material = Array.isArray(q.material) ? [M.brick, M.brick] : M.brick; });
      const done = () => { raw.forEach((q, k) => { q.material = own[k]; }); rest.forEach((q, k) => { q.visible = late[k]; }); g.scale.y = 1; g.visible = true; };
      rest.forEach((q) => { q.visible = false; });
      grow(g, t, 0.75);
      undo.push(done); skin.push({ i, g, done });
    }
    const others = kids.filter((c) => !inner.includes(c) && !c.userData.room), was = others.map((c) => c.visible);
    others.forEach((c) => { c.visible = false; });
    undo.push(() => others.forEach((c, k) => { c.visible = was[k]; }));
    skin.push({ i, g: null, done: () => others.forEach((c, k) => { c.visible = was[k]; }) });
    t += 0.62;
  });
  // plaster, glass and the front: down from the top, a face at a time
  const finish = t + 0.35;
  t = finish;
  show(cap, t);
  for (let i = n - 1; i >= 0; i--) for (const face of ["back", "left", "right", "front", null]) {
    const f = built.floors[i], one = skin.filter((q) => q.i === i && (face ? q.g === f.facades[face] : q.g === f.interior || !q.g));
    if (one.length) { add(t, 0.01, (k) => { if (k > 0.5) { one.forEach((q) => q.done()); if (!face) laid[i](); } }); t += 0.17; }
  }
  show([], t);
  add(t, 0.01, (k) => { rig.visible = k < 0.5; });
  film = {
    rig, steps, len: t + 0.5, marks: [["frame", 0], ["walls", walls], ["finish", finish]], at: "",
    set(sec) {
      for (const s of this.steps) { const x = Math.max(0, Math.min(1, (sec - s.t) / s.d)); if (x !== s.x) { s.x = x; s.f(s.e(x)); } }
      for (const [name, from] of this.marks) if (sec >= from && this.marks.findIndex((q) => q[0] === name) > this.marks.findIndex((q) => q[0] === this.at)) { this.at = name; post({ type: "film", at: name }); }
    },
    end() { this.set(1e6); undo.forEach((u) => u()); built.root.remove(rig); cols.forEach((c) => { c.geometry.dispose(); c.dispose(); }); this.rig = null; },
  };
  renderer.shadowMap.needsUpdate = true;
  return film;
}
function playIntro(full = false) {
  intro = true;
  const f = film && film.rig ? film : rigFilm();
  controls.enabled = false;
  hideUI(true);
  setTimeout(() => $("loading").classList.add("gone"), 150);
  const home = homeView(), dist = home.pos.distanceTo(home.target), a1 = Math.atan2(home.pos.x - home.target.x, home.pos.z - home.target.z), up1 = (home.pos.y - home.target.y) / dist;
  const a0 = a1 - (full ? 1.75 : 0.7), secs = f.len * (full ? 1.35 : 0.62);
  const over = () => {
    f.end(); film = null; intro = false; controls.enabled = true;
    camera.position.copy(home.pos); controls.target.copy(home.target); camera.lookAt(home.target);
    renderer.shadowMap.needsUpdate = true; settleUntil = performance.now() + 1500; wake(3000);
    if (!bare) { hideUI(false); showHint(S.floors.length > 1 ? "Tap Rooms to see inside every floor" : "Tap Rooms to see inside"); }
    setMode("outside", { fly: false });
    if (bare) hideUI(true);
    // the house is standing and framed: the app can take its picture now
    post({ type: "settled" });
    // evening, once the rooms' own light is worked out: never a dark house on a lit street
    if (full) { const t0 = performance.now(), hs = S, lit = () => { if (S !== hs || !bare || film || performance.now() - t0 > 40000) return; if (!bakedIn) return setTimeout(lit, 200); if (!dusk) setTime(true); }; lit(); post({ type: "film", at: "done" }); }
  };
  journey(secs, (k) => {
    f.set(k * f.len);
    const e = ease.inOut(k), a = lerp(a0, a1, e), y = lerp(up1 + 0.2, up1, e), r = dist * lerp(1.06, 1, e), c = Math.sqrt(Math.max(0, 1 - y * y));
    camera.position.set(home.target.x + Math.sin(a) * c * r, home.target.y + y * r, home.target.z + Math.cos(a) * c * r);
    controls.target.copy(home.target); camera.lookAt(home.target);
  }, { e: (k) => k, done: over });
  flight.tw.cast = true;
}
/** Watch it go up again (the app's button). */
function playFilm() { if (!built || intro) return; if (mode !== "outside") setMode("outside", { fly: false }); if (dusk) setTime(false); stopFlight(); rigFilm(); playIntro(true); }
/** The app shows its own words over the film: the page keeps its controls to itself until they are asked for. */
let bare = false;
function setBare(b) { bare = !!b; if (built && !intro) hideUI(bare); }

/* ───────────────────────────── modes ───────────────────────────── */
const MODES = ["outside", "dollhouse", "walk"];
/** The lens dial: slide its pill to the mode, and let the page know (the walk hides the house card and the lift). */
function markMode(m) {
  const box = document.querySelector(".modes");
  box.style.setProperty("--at", String(Math.max(0, MODES.indexOf(m))));
  for (const b of box.querySelectorAll("button")) { b.classList.toggle("on", b.dataset.mode === m); b.setAttribute("aria-selected", String(b.dataset.mode === m)); }
  document.body.dataset.mode = m;
  closeSheet();
}
function setMode(m, { fly = true } = {}) {
  if (!MODES.includes(m)) m = "dollhouse";
  const was = mode;
  if (m === "walk" && was === "walk" && (walker.active || flight)) return;      // you are already on your way in
  stopFlight(); wake(1500);
  mode = m;
  markMode(m);
  setCaps(m === "dollhouse");
  if (m === "walk") { const at = diy.open && diy.room; return at ? enterWalk({ ...S.floors[at[0]].rooms[at[1]], floor: at[0] }, at[0]) : enterWalk(); }
  exitWalkUI(!fly);
  sight(); dressRooms();
  controls.enabled = true;
  layoutFloors();
  if (fly) {
    const home = homeView();
    if (m === "dollhouse") {
      // higher, so you look down into the rooms
      const f = focus >= 0 ? built.floors[focus].F : null;
      // one floor: nearly straight down, so it reads as its plan and every room's name has space
      const v = fitView(f ? new THREE.Vector3(0.12, 1.5, 0.62) : new THREE.Vector3(0.34, 0.95, 0.86), { lift: f ? 0 : (built.floors.length - 1) * 12, open: true });
      if (f) { const dy = f.base + 2 - v.target.y; v.target.y += dy; v.pos.y += dy; }
      flyTo(v.pos, v.target);
    } else {
      flyTo(home.pos, home.target);
    }
  }
  diy.turned();
}

/** Ceilings and what hangs from them are for people in the room: seen from above they are in the way. */
function dressRooms() {
  const up = mode === "walk" || mode === "outside";
  showRooms(seen);
  // from above the house is a model on a table: no countryside round it
  land.material = up ? landGrass : landPlain;
  for (const m of built.garden.children) if (m.userData.far) m.visible = up;
}
/** Where each floor and the roof should sit for the current mode and focus. */
function layoutFloors() {
  const n = built.floors.length;
  // floors lifted far enough apart to see into each one from above
  const gap = mode === "dollhouse" && n > 1 && focus < 0 ? 12 : 0;
  built.floors.forEach((f, i) => {
    const away = focus >= 0 && i > focus && mode !== "walk";
    moveY(f.group, away ? 70 + i * 10 : i * gap, () => { f.group.visible = !away; });
  });
  const roofAway = mode === "dollhouse" || focus >= 0;
  moveY(built.roof, roofAway ? 80 : n * gap, () => { built.roof.visible = !roofAway; });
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
  setMode(mode === "outside" && i >= 0 ? "dollhouse" : mode);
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
  return Math.max(56, Math.min(77, v));
}
/** The front door on the road side: where it is, and its leaf on a hinge (0 shut … 1 open). */
function frontDoor(f) {
  const q = (f.F.openings || []).find((o) => o.main && o.kind === "door" && o.o === "h" && Math.abs(o.at) < 0.6);
  if (!q) return null;
  const leaf = f.facades.front.children.find((m) => m.userData.material === "teak"), hz = -q.at;
  return { x: (q.a + q.b) / 2, swing: (k, right) => { if (!leaf) return; const a = k * (right ? -1.65 : 1.65), hx = right ? q.b : q.a; leaf.rotation.y = a; leaf.position.set(hx - (hx * Math.cos(a) + hz * Math.sin(a)), leaf.position.y, hz - (-hx * Math.sin(a) + hz * Math.cos(a))); } };
}
function enterWalk(room = null, floorIndex = null, through = false, then = null) {
  stopFlight(); stopMoves();
  setCaps(false);
  mode = "walk";
  dressRooms();
  markMode("walk");
  const fi = floorIndex ?? Math.max(0, focus);
  // everything back in place, walls up, ceilings on
  built.floors.forEach((f) => { f.group.visible = true; f.group.position.y = 0; });
  built.roof.visible = true; built.roof.position.y = 0;
  for (const f of built.floors) for (const g of Object.values(f.facades)) { g.scale.y = 1; facadeCut.set(g, 1); }
  orbitSaved = { pos: camera.position.clone(), target: controls.target.clone() };
  controls.enabled = false;
  const f = built.floors[fi];
  const r = room || pickStartRoom(f.F);
  const eyeY = f.F.base + S.heights.eye, spot = walker.bestSpot(f.F, r) || { x: r.x + r.w / 2, pz: r.z + r.d / 2, yaw: 0 };
  const inside = () => { walker.enter(f, r, S.heights.eye); renderer.shadowMap.needsUpdate = true; showWalkUI(); if (then) then(); };
  const f0 = camera.fov;
  const way = fi === 0 && (through || !room) && frontDoor(f);
  renderer.shadowMap.needsUpdate = true;
  const route = way && walker.route(f.F, walker.nearestFree(f.F, way.x, 2.2), [spot.x, spot.pz]);
  let leaf = -1; const swing = (k) => { if (Math.abs(k - leaf) < 0.02 && k !== 0) return; leaf = k; way.swing(k, spot.x < way.x); renderer.shadowMap.needsUpdate = true; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z), ahead = V(spot.x - Math.sin(spot.yaw) * 6, eyeY + 6 * Math.tan(walker.tiltFor(r)), -spot.pz - Math.cos(spot.yaw) * 6);
  if (route) {
    // the way a visitor comes: along to the gate, up the steps, the door swings open, in
    const pts = [orbitSaved.pos, V(way.x + 1, eyeY + 3, 19), V(way.x, eyeY + 0.4, 7), V(way.x, eyeY, 1.4), ...route.map(([x, z]) => V(x, eyeY, -z)), V(spot.x, eyeY, -spot.pz)].filter((p, i, a) => !i || p.distanceTo(a[i - 1]) > 0.6);
    const path = new THREE.CatmullRomCurve3(pts, false, "centripetal"), look0 = orbitSaved.target.clone(), door = V(way.x, eyeY - 0.3, 0), at = new THREE.Vector3(), hall = V(spot.x, eyeY - 0.5, -spot.pz), sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    // slower as the house comes close
    const total = path.getLength(), near = (total - orbitSaved.pos.distanceTo(pts[1])) / total;
    const pace = (k) => (k < 0.32 ? (1 - near) * sm(0, 0.36, k) / sm(0, 0.36, 0.32) : 1 - near + near * (1 - Math.pow(1 - (k - 0.32) / 0.68, 1.5)));
    journey(5.2, (k) => {
      const u = pace(k); path.getPointAt(Math.min(1, u), camera.position);
      const z = camera.position.z, close = sm(16, 3, z);
      at.lerpVectors(look0, door, sm(0, 0.3, k)); at.lerp(hall, sm(8, -1, z)); at.lerp(ahead, sm(0.72, 1, k));
      if (at.distanceTo(camera.position) < 1.5) at.copy(ahead);
      camera.lookAt(at);
      swing(z > -3.5 ? close : 1 - sm(0.8, 0.98, k));
      camera.fov = lerp(f0, walkFov(), sm(0, 0.6, k)); camera.updateProjectionMatrix();
    }, { e: (t) => t, done: () => { swing(0); inside(); }, undo: () => swing(0) });
    showHint("Tap to step straight in");
  } else {
    const p1 = V(spot.x, eyeY, -spot.pz), q0 = camera.quaternion.clone(), m = new THREE.Matrix4().lookAt(p1, ahead, UPV), q1 = new THREE.Quaternion().setFromRotationMatrix(m);
    journey(1.1, (k) => {
      camera.position.lerpVectors(orbitSaved.pos, p1, k); camera.quaternion.slerpQuaternions(q0, q1, k);
      camera.fov = lerp(f0, walkFov(), k); camera.updateProjectionMatrix();
    }, { done: inside });
  }
  $("labels").innerHTML = "";
}
function showWalkUI() {
  document.body.classList.add("walking");
  $("walkui").hidden = false;
  buildGoto();
  if (diy.open) diy.turned(); else showHint("Tap a room, or tap the floor, to walk there");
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
  const face = () => { if (spot) { walker.turn = spot.yaw; walker.look.toPitch = walker.tiltFor(r); } };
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
  // straight on to it if it is right in front of you; otherwise over to it, round whatever stands between
  if (!route || (Math.hypot(end[0] - p.x, end[1] + p.z) < 5 && straight(F.walk, [p.x, -p.z], end))) return climb();
  walker.goTo(route, climb);
  showHint("Walking to the stair");
}
/** Leave the walk. `jump`: back to where you were looking from at once; otherwise you rise out of the house from where you stand. */
function exitWalkUI(jump = true) {
  const away = () => { if (camera.fov !== 40) { camera.fov = 40; camera.updateProjectionMatrix(); } if (orbitSaved) { camera.position.copy(orbitSaved.pos); controls.target.copy(orbitSaved.target); orbitSaved = null; } controls.update(); };
  if (!walker.active) {
    // still being led in: turn back from here
    if (orbitSaved) { if (jump) away(); else { controls.target.copy(camera.getWorldDirection(new THREE.Vector3())).multiplyScalar(10).add(camera.position); orbitSaved = null; } }
    return;
  }
  walker.active = false; walker.stopAuto(); walker.guide = null; walker.move = { x: 0, y: 0 };
  document.body.classList.remove("walking");
  $("walkui").hidden = true;
  camera.up.set(0, 1, 0);
  marker.visible = false;
  if (jump) away();
  else { controls.target.copy(camera.getWorldDirection(new THREE.Vector3())).multiplyScalar(10).add(camera.position); orbitSaved = null; }
}

/* ───────────────────────────── taps: step into a room ───────────────────────────── */
const ray = new THREE.Raycaster();
let downAt = null;
// one finger only: the second finger of a pinch is not a tap
renderer.domElement.addEventListener("pointerdown", (e) => { downAt = !e.isPrimary ? null : [e.clientX, e.clientY, performance.now()]; });
renderer.domElement.addEventListener("pointerup", (e) => {
  if (!downAt || (intro && !film)) return;
  const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]), at0 = downAt[2];
  downAt = null;
  if (moved > 8 || performance.now() - at0 > 450) return;
  if (intro && film && flight) return flight.skip();                            // …nor for the house to be built
  if (mode === "walk" && flight && !walker.active) return flight.skip();      // don't make anyone wait at the door
  const r = renderer.domElement.getBoundingClientRect();
  if (mode === "walk") return walkTap((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
  const targets = built.floors.filter((f) => f.group.visible).flatMap((f) => f.pick);
  const hit = ray.intersectObjects(targets, false)[0];
  if (hit && mode === "dollhouse") {
    const room = hit.object.userData.room;
    if (diy.open) diy.enter(room.floor, built.floors[room.floor].pick.indexOf(hit.object)); else enterWalk(room, room.floor);
  } else if (hit && mode === "outside") {
    showHint("Tap Rooms to step into one");
  }
});

/** Tap in walk mode: walk to the spot on the floor you tapped (or up to the wall you tapped). */
function walkTap(u, v) {
  if (!walker.active || walker.guiding || !walker.floor) return;
  ray.setFromCamera(new THREE.Vector2(u * 2 - 1, -v * 2 + 1), camera);
  const F = walker.floor.F, p = camera.position, d = ray.ray.direction;
  // worked out on the plan, not against every triangle of the house: a tap answers at once
  const hit = aim(F, p.x, p.y, -p.z, d.x, d.y, -d.z);
  if (!hit) return;
  const x = hit.x, pz = hit.z;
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
      const st = f.F.stair, sr = f.F.stairRoom;
      items.push({ key: `stair|${f.F.index}`, text: "Stairs", sub: st.report ? `${st.report.risers} steps` : "", tap: () => climbFrom(f.F.index), cls: "label stair",
        at: [sr.x + sr.w / 2, f.group.position.y + f.F.base + 6.5, -(sr.z + sr.d / 2)], prio: -1e6 });
    }
    for (const r of f.F.rooms) {
      if (r.type === "stairs" || r.area < 30) continue;
      items.push({ key: `d${f.F.index}|${r.name}|${r.x}|${r.z}`, text: r.name, sub: `${feet(r.w)} × ${feet(r.d)}`, tap: () => { focus = f.F.index; enterWalk(r, f.F.index); }, cls: "label",
        at: [r.x + r.w / 2, f.group.position.y + f.F.base + 1.2, -(r.z + r.d / 2)], prio: -r.area * (/bath|toilet|dress|passage|store|utility|balcony|sitout/.test(r.type) ? 0.2 : 1) });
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
      el._w = el.offsetWidth || 90; el._h = el.offsetHeight || 26;
    }
    tmp.set(it.at[0], it.at[1], it.at[2]).project(camera);
    const w = el._w, h = el._h, y = ((1 - tmp.y) / 2) * H;
    let x = ((tmp.x + 1) / 2) * W;
    if (it.prio === 0 && x > -w && x < W + w) x = Math.max(w / 2 + 10, Math.min(W - w / 2 - 10, x));   // a floor's name stays whole at the edge
    const onScreen = tmp.z < 1 && x > 0 && x < W && y > 74 && y < H - 150;
    // a name in another's way moves up or down a little before it gives up, and keeps the place it had
    let show = false, dy = 0;
    if (onScreen) for (dy of [el._dy || 0, 0, -h * 0.55, h * 0.55]) {
      const rect = [x - w / 2 - 3, y + dy - h / 2 - 2, x + w / 2 + 3, y + dy + h / 2 + 2];
      if (placed.some((p) => rect[0] < p[2] && rect[2] > p[0] && rect[1] < p[3] && rect[3] > p[1])) continue;
      placed.push(rect); el._dy = dy; show = true; break;
    }
    if (el._on !== show) { el._on = show; el.style.opacity = show ? "1" : "0"; el.style.pointerEvents = show ? "auto" : "none"; }
    if (show) el.style.translate = `${x.toFixed(1)}px ${(y + dy).toFixed(1)}px`;
  }
  for (const [k, el] of labelEls) if (!want.has(k)) { el.remove(); labelEls.delete(k); }
}

/** 12.5 → 12'6" */
function feet(n) {
  let f = Math.floor(n + 1e-6), i = Math.round((n - f) * 12);
  if (i === 12) { f++; i = 0; }
  return `${f}'${i ? i + '"' : ""}`;
}

/** From the stairs' label: stand at the foot of the flight and go up it. */
function climbFrom(i) {
  const [x, pz] = built.floors[i].F.stair.foot;
  focus = i;
  enterWalk({ name: "Staircase", type: "stairs", x: x - 0.5, z: pz - 0.5, w: 1, d: 1 }, i, false, () => walker.climb(true));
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
      facadeCut.set(g, next); if (Math.abs(next - cur) > 0.002) { renderer.shadowMap.needsUpdate = true; wake(200); }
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
  return e && e.palette ? { id: "style", name: "As designed", ...e.palette } : null;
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
  for (const b of $("palette-list").children) b.classList.toggle("on", b.dataset.id === p.id);
  try { localStorage.setItem(`bricks3d.palette.${S?.elevation?.id || ""}`, p.id); } catch (_) { /* private mode */ }
  if (tell) post({ type: "palette", id: p.id });
}
// evening is blue hour, not brown: cool sky light on the walls, every room's own lamps in its windows
const DAY = { top: "#3f78b8", horizon: "#d5e2ea", bottom: "#a7aa98", cloudLit: "#ffffff", cloudShade: "#bccad8", env: 1, sun: 7.4, sunC: "#FFE7C4", exp: 0.84, sunH: 0.92, uDay: "#ffffff", dayK: 1, lampC: "#c9dfff", lampK: 0.5, glassOp: 0.2, glow: 0.35, shade: 0.35, cove: 1.1 };
const DUSK = { top: "#1c356f", horizon: "#b7958c", bottom: "#33353c", cloudLit: "#d99a8c", cloudShade: "#465482", env: 0.3, sun: 0.16, sunC: "#ffb48a", exp: 1.8, sunH: 0.24, uDay: "#e6c9a8", dayK: 0.24, lampC: "#dfe9ff", lampK: 2.4, glassOp: 0.24, glow: 7, shade: 2.6, cove: 1.5 };
const KEY = 2.5;             // how bright a room should land on the screen, whatever its light
{
  const skies = () => { envs.day = makeEnv(DAY); envs.dusk = makeEnv({ ...DUSK, top: "#4a4b5c", horizon: "#7d8094", cloudLit: "#8d8fae" }); };
  skies();
  // the graphics memory came back empty (the app was away): paint the finishes and the sky again
  renderer.domElement.addEventListener("webglcontextrestored", () => setTimeout(() => {
    repaint(renderer); skies(); scene.environment = dusk ? envs.dusk : envs.day; dropProbes(); renderer.shadowMap.needsUpdate = true;
  }, 0));
  scene.environment = envs.day; scene.environmentIntensity = DAY.env;
  for (const k of ["top", "horizon", "bottom", "cloudLit", "cloudShade"]) SKY[k].value.set(DAY[k]);
  M.f.cove.color.setScalar(DAY.cove);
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
    sun.position.y = lerp(y0, y1, k); M.f.cove.color.setScalar(lerp(a.cove, b.cove, k));
    SKY.sunDir.value.copy(sun.position).sub(sun.target.position).normalize();
    U.uDay.value.lerpColors(A.uDay, B.uDay, k).multiplyScalar(lerp(a.dayK, b.dayK, k));
    U.uLamp.value.lerpColors(A.lampC, B.lampC, k).multiplyScalar(lerp(a.lampK, b.lampK, k));
    M.glass.opacity = lerp(a.glassOp, b.glassOp, k);
    M.f.glow.emissiveIntensity = lerp(a.glow, b.glow, k); M.f.shade.emissiveIntensity = lerp(a.shade, b.shade, k); M.lamp.emissiveIntensity = lerp(a.glow, b.glow, k) * 0.6;
    // after dark the downlights wash the timber lining and the stone wall
    const wash = dusk ? k : 1 - k; M.wood.emissiveIntensity = wash * 0.55; M.stone.emissiveIntensity = wash * 0.16;
    for (const m of [M.f.glow, M.f.shade]) { const t = twin(m, "point"); if (t) t.emissiveIntensity = m.emissiveIntensity; }
    streetNight(dusk ? k : 1 - k);
    farLight(new THREE.Color("#ffffff").lerp(new THREE.Color("#2e3350"), dusk ? k : 1 - k));
  }, { cast: true });
  post({ type: "time", dusk });
}

/* ───────────────────────────── UI wiring ───────────────────────────── */
for (const b of document.querySelectorAll(".modes button")) b.onclick = () => setMode(b.dataset.mode);
$("time").onclick = () => setTime(!dusk);

/* ───────────────────────────── the front elevation ───────────────────────────── */
// The styles come with the scene (Utils/elevation); choosing one, describing one or
// sending a photo goes to the app, which asks the server and hands back the house
// in its new front (load(scene, { keep: true })).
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
  $("sheet-body").scrollTop = 0;
}
function closeSheet() { $("styles").hidden = true; }
let restyleTimer = null;
function chooseStyle(req, label, text) {
  closeSheet();
  $("restyle").hidden = false;
  // an older app doesn't answer this message: stop waiting rather than spin for ever
  clearTimeout(restyleTimer);
  restyleTimer = setTimeout(() => {
    if ($("restyle").hidden) return;
    $("restyle").hidden = true;
    showHint("Couldn't change the front — update the app, or try again on a better connection.");
  }, req.photo ? 120000 : 45000);
  $("restyle-text").textContent = text || (label ? `Building the ${label} front…` : "Reading your idea…");
  post({ type: "elevation", ...req });
  // looking at the page on its own (a local preview): whatever the preview set up answers instead of the app.
  // The page itself never fetches anything (tests/dollhouse.test.js holds it to that).
  if (!window.BricksBridge && typeof window.__bricks3dRestyle === "function") window.__bricks3dRestyle(req);
}
$("front").onclick = () => (DIY ? diy.start() : $("styles").hidden ? openStyles() : closeSheet());
$("styles-close").onclick = closeSheet;
for (const [form, words] of [["style-describe", "style-words"], ["diy-describe", "diy-words"]]) $(form).onsubmit = (ev) => {
  ev.preventDefault();
  const t = $(words).value.trim();
  if (t.length < 3) return;
  chooseStyle({ prompt: t.slice(0, 300) });
};
$("style-photo").onclick = $("diy-photo").onclick = () => chooseStyle({ photo: true });
// touching the house closes the sheet
renderer.domElement.addEventListener("pointerdown", closeSheet);
buildPalettes();

function hideUI(h) {
  $("top").hidden = h;
  $("tour").hidden = h;
  $("dock").hidden = h;
  $("tools").hidden = h;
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
  // stopped while still being led in at the door: step straight into the room, with the controls
  if (!walker.active) { if (mode === "walk" && flight) flight.skip(); else stopFlight(); }
  if (walker.active && !walker.guide) { walker.stopAuto(); walker.move = { x: 0, y: 0 }; }
  document.body.classList.remove("touring");
  $("tourcap").hidden = true;
  if (mode === "outside" || mode === "dollhouse") controls.enabled = true;
  if (!quiet) showHint("Tour stopped — you're in control");
  post({ type: "tour", playing: false });
  // the tour had picked a floor to show; the whole house is yours again
  if (focus >= 0) { focus = -1; markChips(false); if (mode !== "walk") layoutFloors(); }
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
  if (diy.open) diy.stop();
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
  closeSheet();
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

/* ───────────────────────────── a computer's keys ───────────────────────────── */
// W A S D or the arrows to walk (Q E or ← → to turn, Shift to hurry); 1–3 the views;
// T the tour; Esc out of the walk.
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
  const v = { 1: "outside", 2: "dollhouse", 3: "walk" }[k];
  if (v && built && !intro) setMode(v);
  else if (k === "t") playTour();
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
  if (turn) { walker.look.toYaw -= turn * 2 * dt; walker.turn = null; if (walker.auto) walker.auto.look = true; }
  if (fwd || side) {
    if (!keyMoving) walker.stopAuto();
    const run = keys.has("shift") ? 1.7 : 1;
    walker.move = { x: side * run, y: -fwd * run };
    keyMoving = true;
  } else if (keyMoving) { walker.move = { x: 0, y: 0 }; keyMoving = false; }
}

/* ───────────────────────────── loop ───────────────────────────── */
// A frame is drawn when there is something new in it. Standing in a room, the fan turns and the
// curtains stir at an easy half pace; looking at a house that isn't moving costs nothing at all.
// A phone that isn't kept busy doesn't get hot, and a hot phone is a slow one.
let settleUntil = 0, live = 0;
function wake(ms = 600) { live = Math.max(live, performance.now() + ms); }
for (const n of ["pointerdown", "pointerup", "wheel", "keydown", "input"]) window.addEventListener(n, () => wake(), { capture: true, passive: true });
const last = { p: new THREE.Vector3(), q: new THREE.Quaternion(), zoom: 0, eye: 0, baked: 0, t: 0 };
function moved() {
  const U = LIGHT.uniforms, w = camera, z = w.fov;
  const same = last.p.distanceToSquared(w.position) < 1e-7 && 1 - Math.abs(last.q.dot(w.quaternion)) < 1e-9 && last.zoom === z && Math.abs(last.eye - eye) < 0.0015 * eye && Math.abs(last.baked - U.uBaked.value) < 0.002;
  if (!same) { last.p.copy(w.position); last.q.copy(w.quaternion); last.zoom = z; last.eye = eye; last.baked = U.uBaked.value; }
  return !same;
}
const clock = new THREE.Clock();
const perf = { frames: 0, cpuMs: 0, worstMs: 0 };
let castAt = NaN, stickDim = false, gotoOn = null;
function tick(dt) {
  if (performance.now() < settleUntil && intro) renderer.shadowMap.needsUpdate = true;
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
        marker.scale.setScalar(1 + 0.1 * Math.sin(performance.now() / 260));
      }
      const here = walker.roomHere();
      setHere(walker.guiding ? "Staircase" : here ? here.name : "");
      if (diy.open && here && !walker.guiding && walker.floor.F.index < S.floors.length) { const i = walker.floor.F.rooms.findIndex((q) => q.name === here.name && q.x === here.x); if (i >= 0) diy.enter(walker.floor.F.index, i); }
      if (walker.guiding !== stickDim) { stickDim = walker.guiding; $("stick").style.opacity = stickDim ? "0.35" : ""; }
      if (walker.floor !== gotoFloor && !walker.guiding) {
        // just off a stair: turn to the most open view of the new floor
        if (gotoFloor) { const p = camera.position; walker.turn = walker.bestView(walker.floor.F, p.x, -p.z); }
        buildGoto();
      }
      const hereName = here ? here.name : "";
      if (hereName !== gotoOn) { gotoOn = hereName; for (const b of $("goto").children) b.classList.toggle("on", b.textContent === hereName); }
    } else {
      if (mode !== "walk" && !flight) controls.update();        // on a journey, the path has the camera
      updateCutaway(dt);
    }
    sight();
    // a floor lifted away, hidden or put back casts a different shadow
    let cast = built.roof.visible ? Math.round(built.roof.position.y * 8) : -1;
    for (const f of built.floors) cast = cast * 31 + (f.group.visible ? Math.round(f.group.position.y * 8) + 7 : 0);
    if (cast !== castAt) { castAt = cast; renderer.shadowMap.needsUpdate = true; wake(200); }
    if (built.points && built.points.job) built.points.job(mode === "walk" && walker.busy ? 1 : PHONE ? 3 : 5);
    if (mode === "walk") { LIGHT.uniforms.uTime.value = (LIGHT.uniforms.uTime.value + dt) % 3600; if (!reduceMotion) for (const f of built.floors) for (const m of f.furniture.children) if (m.userData.fan && m.visible) m.rotation.y = (m.rotation.y + dt * 2.6) % 6.28318; }
    updateLabels();
    adapt(dt);
  }
  sky.position.copy(camera.position);
}
let beat = 0, ran = 0, handAt = -1e9;
function frame(now) {
  requestAnimationFrame(frame);
  if (!beatOf.due(now || performance.now())) return;
  const t0 = performance.now(), dt = clock.getDelta();
  tick(Math.min(beatOf.even(dt), 0.12));
  const walking = mode === "walk" && walker.active;
  const moving = walking && walker.busy;
  const busy = intro || tweens.size > 0 || t0 < live || !!shot || (walking ? walker.busy : false) || !!(built && built.points && built.points.job);
  const changed = moved();
  // the light still being worked out steps back while a hand is moving the view (never for the film or the tour)
  if ((moving || (changed && !walking)) && !intro && !tour) handAt = t0;
  rest(LIGHT.report && t0 - handAt < 350 ? 60 : 0);
  if (!busy && !changed) {
    ran = 0;
    if (walking ? ++beat % 2 : t0 - last.t < 1500) return;
  } else if (++ran > 2 && !intro && t0 > settleUntil && LIGHT.report && LIGHT.report.done && !(built && built.points && built.points.job)) {
    // only frames drawn one after another say how fast this phone is
    if (pace.frame(dt, beatOf.rate, moving) != null) {
      sizeLens(); post({ type: "quality", level: pace.level });
      try { localStorage.setItem(LEVEL_KEY, String(pace.level)); } catch (_) { /* private mode */ }
    } else if (pace.slow >= 2) { pace.slow = 0; pace.trail = []; pace.capped = false; beatOf.ease(); }
    if (walking && moving) smooth(dt);
  }
  last.t = t0;
  draw();
  const ms = performance.now() - t0;
  perf.frames++; perf.cpuMs += ms; perf.worstMs = Math.max(perf.worstMs, ms);
}
/** How even the walk is on this phone: told to the app now and then, so a jerk on a real phone can be seen here. */
const strideLog = { n: 0, t: 0, late: 0, worst: 0 };
function smooth(dt) {
  const L = strideLog, b = 1 / beatOf.rate;
  L.n++; L.t += dt; if (dt > b * 1.5) L.late++; L.worst = Math.max(L.worst, dt);
  if (L.t < 10) return;
  post({ type: "smooth", fps: Math.round(L.n / L.t), hz: beatOf.hz, beat: Math.round(beatOf.rate), late: Math.round(L.late / L.n * 100), worst: Math.round(L.worst * 1000), level: pace.level });
  L.n = L.t = L.late = L.worst = 0;
}
resize();
requestAnimationFrame(frame);

window.bricks3d = {
  load,
  setPalette: (id) => setPalette(id),
  setTime: (t) => setTime(t === "dusk"),
  mode: (m) => setMode(m),
  film: () => playFilm(),
  bare: (b) => setBare(b),
  tour: () => playTour(),
  stopTour: () => stopTour(true),
  /**
   * A picture of the house for a shared link's preview: 1200 × 630 (what WhatsApp
   * shows), the house framed from the way you are looking at it now (from the
   * road if you're walking). JPEG data URL.
   */
  snapshot: (w = 1200, h = 630, from = null) => {
    if (!built) return null;
    const size = renderer.getSize(new THREE.Vector2()), was = renderer.getPixelRatio();
    const cam = camera.clone();
    cam.aspect = w / h; cam.fov = 40; cam.updateProjectionMatrix();
    const dir = from ? new THREE.Vector3(...from.dir).normalize() : mode === "outside" || mode === "dollhouse" ? camera.position.clone().sub(controls.target).normalize() : new THREE.Vector3(0.42, 0.36, 0.86).normalize();
    const W = S.footprint.width, D = S.footprint.depth, roofTop = from && S.roof ? Math.max(0, ...(S.roof.boxes || []).map((b) => b[4]), ...(S.roof.shapes || []).flatMap((s) => (s.p || []).map((p) => p[1]))) : 0, H = Math.max(S.heights.plinth + S.floors.length * S.heights.floor + 3, roofTop + 0.5);
    const pts = [];
    for (const x of from ? [-1, W + 1] : [-4, W + 4]) for (const y of [0, H]) for (const z of from ? [4, -D * 0.4] : [4, -D - 4]) pts.push(new THREE.Vector3(x, y, z));
    const target = from ? new THREE.Vector3(W / 2, H * 0.44, -D * 0.12) : new THREE.Vector3(W / 2, H * 0.42, -D / 2);
    const fits = (dist) => {
      cam.position.copy(target).addScaledVector(dir, dist); cam.lookAt(target); cam.updateMatrixWorld();
      return pts.every((q) => { const v = q.clone().project(cam); return Math.abs(v.x) < (from ? 0.94 : 0.86) && Math.abs(v.y) < (from ? 0.94 : 0.86); });
    };
    let lo = 5, hi = 3000;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (fits(mid)) hi = mid; else lo = mid; }
    fits(hi);
    renderer.setPixelRatio(1);
    renderer.setSize(w, h, false);
    if (lens) { lens.shade = lens.glow = true; lens.size(w, h, 1); }
    draw(cam);
    const url = renderer.domElement.toDataURL("image/jpeg", 0.86);
    renderer.setPixelRatio(was);
    renderer.setSize(size.x, size.y, false);
    sizeLens(); draw(); wake();
    return url;
  },
  // the app could not restyle (no network, a photo it couldn't read): stop waiting and say why
  styleFailed: (msg) => { $("restyle").hidden = true; if (msg) showHint(String(msg)); },
  // the app could not keep a change (no network): say so, the house stays as it looks
  saveFailed: (msg) => diy.failed(msg),
  palettes: PALETTES.map(({ id, name }) => ({ id, name })),
  // how hard the phone is working: draw calls, triangles, average and worst frame (CPU side)
  quality: () => ({ level: pace.level, scale: LEVELS[pace.level].scale, dpr: +(DPR_MAX * LEVELS[pace.level].scale).toFixed(2), max: DPR_MAX, device: DEVICE_DPR, fov: +camera.fov.toFixed(1), ao: !!(lens && lens.shade), capped: pace.capped, hz: beatOf.hz, rate: Math.round(beatOf.rate) }),
  stats: () => ({
    calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
    frames: perf.frames, avgMs: perf.frames ? +(perf.cpuMs / perf.frames).toFixed(2) : 0, worstMs: +perf.worstMs.toFixed(2),
  }),
};
// developer hook (only with ?dev in the URL): look inside while tuning performance
if (/[?&]dev(&|$)/.test(location.search)) window.bricks3d._dev = { pace, diy, get film() { return film; }, get lens() { return lens; }, get seen() { return seen; }, get flight() { return flight; }, draw, tick, sizeLens, renderer, scene, camera, perf, M, sun, controls, walker, LIGHT, scene3: scene, get built() { return built; }, get eye() { return eye; },
  /** Run the clock on without waiting for the screen, then draw: for checking pictures in a hidden tab. */
  step(sec) { for (let t = 0; t < sec; t += 0.05) tick(0.05); renderer.shadowMap.needsUpdate = true; draw(); return renderer.domElement.toDataURL("image/jpeg", 0.92); }, get levels() { return levels; } };
post({ type: "boot" });
