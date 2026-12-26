// The baked light of a house, on this side of the worker (baker.js solves it).
//
// Lays every wall, floor and ceiling out on one small picture (the light map), sends the
// house to the worker, and pours the answers in as they come: rough in a second or two,
// finished a little later. Furniture, curtains and doors take their light from a lattice
// of points in their own room, so a sofa never glows with the light of the room next door.
//
// Day and lamplight are kept apart, so evening is a change of two numbers, and the eye
// (exposure) opens up indoors the way yours does.
import * as THREE from "three";
import { PAINT, PAINT_VS, PAINT_FS } from "./look.js";

const VERSION = document.currentScript && (document.currentScript.src.match(/[?&]v=([a-f0-9]+)/) || [])[1];

// how much of the light each finish sends back, for the bounce (linear)
const ALBEDO = {
  int: [0.8, 0.76, 0.69], ceil: [0.86, 0.84, 0.79], rail: [0.78, 0.74, 0.68], slab: [0.76, 0.73, 0.68], riser: [0.76, 0.72, 0.66], tread: [0.05, 0.05, 0.05], frame: [0.05, 0.06, 0.07], teak: [0.16, 0.08, 0.04],
  steel: [0.04, 0.04, 0.05], handrail: [0.08, 0.05, 0.03], grass: [0.09, 0.16, 0.04], road: [0.09, 0.09, 0.1], paver: [0.4, 0.36, 0.3], plinth: [0.22, 0.18, 0.15], shade: [0.75, 0.71, 0.64], compound: [0.7, 0.66, 0.57],
  "floor:tile": [0.62, 0.55, 0.45], "floor:marble": [0.68, 0.63, 0.55], "floor:kitchen": [0.55, 0.49, 0.4], "floor:wood": [0.3, 0.16, 0.08], "floor:wet": [0.42, 0.41, 0.38], "floor:terrace": [0.4, 0.17, 0.09], "floor:paver": [0.35, 0.32, 0.28], "floor:granite": [0.12, 0.11, 0.1], "floor:kota": [0.24, 0.27, 0.22], "floor:oak": [0.48, 0.31, 0.17], "floor:oxide": [0.26, 0.04, 0.03], "floor:athangudi": [0.24, 0.24, 0.18],
  stone: [0.32, 0.29, 0.25], brick: [0.33, 0.1, 0.05], laterite: [0.35, 0.09, 0.04], wood: [0.24, 0.12, 0.06], acp: [0.06, 0.07, 0.08],
};
// light passes these, or they are too fine to matter
const CLEAR = new Set(["glass", "glassrail", "jaali", "contact"]);
// patch size, feet
const FINE = 1.0, WIDE = 1.9, SITE = 2.6;

export const LIGHT = {
  uniforms: {
    lmDay: { value: null }, lmLamp: { value: null }, lmSize: { value: new THREE.Vector2(1, 1) },
    uDay: { value: new THREE.Color(1, 1, 1) }, uLamp: { value: new THREE.Color(0, 0, 0) },
    uBaked: { value: 0 }, uSkyE: { value: 1 }, uTime: { value: 0 },
    // the room you are in, as its own polished floor sees it (main.js probeRoom)
    uProbe: { value: 0 }, uRoomE: { value: 1 }, pMin: { value: new THREE.Vector3() }, pMax: { value: new THREE.Vector3() }, pAt: { value: new THREE.Vector3() },
  },
};
const blank = new THREE.DataTexture(new Float32Array([1, 1, 1, 1]), 1, 1, THREE.RGBAFormat, THREE.FloatType);
blank.needsUpdate = true;
LIGHT.uniforms.lmDay.value = LIGHT.uniforms.lmLamp.value = blank;

const LOOKUP = {
  map: { v: "attribute vec2 aLm; centroid varying vec2 vLm;", vs: "vLm = aLm;", f: "centroid varying vec2 vLm; uniform sampler2D lmDay, lmLamp; uniform vec2 lmSize;", fs: "vec3 bakedDay = texture2D(lmDay, vLm / lmSize).rgb, bakedLamp = texture2D(lmLamp, vLm / lmSize).rgb;" },
  point: { v: "attribute vec3 aDay, aLamp; centroid varying vec3 vDay, vLamp;", vs: "vDay = aDay; vLamp = aLamp;", f: "centroid varying vec3 vDay, vLamp;", fs: "vec3 bakedDay = max(vDay, vec3(0.0)), bakedLamp = max(vLamp, vec3(0.0));" },
};
// a reflection of the room belongs to a place, not to the sky: bend it to where the wall really is
const ROOM_REFLECTION = THREE.ShaderChunk.envmap_physical_pars_fragment.replace("reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );", `reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
  if (uProbe > 0.0) {
    vec3 wp = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
    if (all(greaterThan(wp, pMin - 0.5)) && all(lessThan(wp, pMax + 0.5))) {
      vec3 a = (pMax - wp) / reflectVec, b = (pMin - wp) / reflectVec, m = max(a, b); float far = max(0.0, min(min(m.x, m.y), m.z));
      reflectVec = normalize(wp + reflectVec * far - pAt);
    }
  }`);
/** Every material that takes the baked light. */
export const ALL = [];
const MADE = new WeakMap();
export const twin = (mat, kind) => (MADE.get(mat) || {})["baked_" + kind];
/**
 * A material that takes its soft light from the bake instead of from the open sky:
 * `kind` "map" (walls, floors: the atlas) or "point" (furniture: per vertex).
 * Reflections of the sky are held back by as much as the spot is shut in.
 */
export function baked(mat, kind) {
  const slot = "baked_" + kind;
  const had = MADE.get(mat) || {};
  if (had[slot]) return had[slot];
  const m = mat.clone();
  m.color = mat.color;                      // one colour object, so a new paint scheme reaches both
  if (mat.emissive) m.emissive = mat.emissive;
  const L = LOOKUP[kind], sway = mat.userData.sway || 0, paint = mat.userData.paint;
  ALL.push(m);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, LIGHT.uniforms, paint ? PAINT : null);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>\n${L.v}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${L.vs}`);
    // cloth at a window is never quite still
    if (sway) sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime;").replace(L.vs, `${L.vs}\n float sw = sin(uTime * 0.9 + position.x * 0.7 + position.z * 0.9) * 0.6 + sin(uTime * 1.7 + position.y * 0.8 + position.x * 2.1 + position.z * 1.7) * 0.4; transformed += vec3(normal.x, 0.0, normal.z) * sw * ${sway.toFixed(3)};`);
    // the inside walls wear each room's own paint (look.js)
    if (paint) {
      sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>\n${PAINT_VS.pars}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${PAINT_VS.main}`);
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\n${PAINT_FS.pars}`).replace("#include <color_fragment>", `#include <color_fragment>\n${PAINT_FS.main}`);
    }
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>\n${L.f}\nuniform vec3 uDay, uLamp; uniform float uBaked, uSkyE, uProbe, uRoomE; uniform vec3 pMin, pMax, pAt;`)
      .replace("#include <envmap_physical_pars_fragment>", ROOM_REFLECTION)
      .replace("#include <lights_fragment_maps>", `#include <lights_fragment_maps>
        ${L.fs}
        vec3 bakedE = bakedDay * uDay + bakedLamp * uLamp;
        irradiance = mix(irradiance, bakedE, uBaked);
        iblIrradiance *= 1.0 - uBaked;
        // what this spot can see of the sky, it can also reflect; indoors that is the lit room
        vec3 openTo = min(bakedE / max(uSkyE, 0.02), vec3(1.15)), lit = 0.35 + 0.65 * min(bakedE / max(uRoomE, 0.02), vec3(1.2));
        radiance *= mix(vec3(1.0), mix(openTo, lit, uProbe), uBaked);`);
  };
  m.customProgramCacheKey = () => slot + sway + (paint ? "paint" : "");
  had[slot] = m; MADE.set(mat, had);
  return m;
}

/** Every solid of the scene, with a place on the light map for each face that can be seen. */
export function layout(S) {
  const list = [];
  const take = (arr, dens) => { for (const b of arr) if (!CLEAR.has(b[6])) list.push({ b, dens: typeof dens === "function" ? dens(b[6]) : dens }); };
  take(S.site.boxes, SITE);
  const inside = (m) => (m === "int" || m === "rail" || m.startsWith("floor:") || m === "ceil" ? FINE : m.startsWith("f:") ? 1.5 : WIDE);
  for (const F of S.floors) { take(F.slab, WIDE); take(F.ceil || [], FINE); take(F.floors, inside); take(F.walls.inside, inside); take(F.detail, inside); take(F.stairs, inside); take(F.furniture, inside); for (const s of ["front", "back", "left", "right"]) take(F.walls[s], inside); }
  take(S.roof.boxes, WIDE);
  const n = list.length, B = new Float32Array(n * 9);
  const c = new THREE.Color();
  const index = new Map(list.map(({ b }, i) => [b, i]));
  list.forEach(({ b }, i) => {
    B.set([b[0], b[1], -b[5], b[3], b[4], -b[2]], i * 9);
    const a = b[6].startsWith("f:") ? (c.set(b[6].slice(2)), [c.r, c.g, c.b]) : ALBEDO[b[6]] || [0.6, 0.55, 0.48];
    B.set(a, i * 9 + 6);
  });
  // which boxes are near a spot: a coarse grid over the plan
  const G = 4, grid = new Map(), key = (x, z) => x * 4096 + z;
  for (let i = 0; i < n; i++) { const o = i * 9; if (B[o + 3] - B[o] > 60) continue; for (let x = Math.floor(B[o] / G); x <= Math.floor(B[o + 3] / G); x++) for (let z = Math.floor(B[o + 2] / G); z <= Math.floor(B[o + 5] / G); z++) { const k = key(x + 2000, z + 2000); let l = grid.get(k); if (!l) grid.set(k, l = []); l.push(i); } }
  const buried = (x, y, z, self) => { const l = grid.get(key(Math.floor(x / G) + 2000, Math.floor(z / G) + 2000)); if (l) for (const i of l) { const o = i * 9; if (i !== self && x > B[o] && x < B[o + 3] && y > B[o + 1] && y < B[o + 4] && z > B[o + 2] && z < B[o + 5]) return true; } return false; };
  const AX = [[0, 1, 2, 1], [0, -1, 2, 1], [1, 1, 0, 2], [1, -1, 0, 2], [2, 1, 0, 1], [2, -1, 0, 1]];
  const charts = [], place = new Map();
  for (let i = 0; i < n; i++) {
    const o = i * 9, dens = list[i].dens, faces = new Array(6).fill(null);
    for (let f = 0; f < 6; f++) {
      const [ax, sg, ua, va] = AX[f], lu = B[o + 3 + ua] - B[o + ua], lv = B[o + 3 + va] - B[o + va];
      if (lu < 0.02 || lv < 0.02) continue;
      // hidden all over (a wall's end in the next wall, a floor finish's underside): no light needed
      let seen = false; const p = [0, 0, 0]; p[ax] = (sg > 0 ? B[o + 3 + ax] : B[o + ax]) + sg * 0.02;
      for (let q = 0; q < 25 && !seen; q++) { p[ua] = B[o + ua] + lu * (0.03 + 0.235 * (q % 5)); p[va] = B[o + va] + lv * (0.03 + 0.235 * Math.floor(q / 5)); seen = !buried(p[0], p[1], p[2], i); }
      if (!seen) continue;
      const cut = (L) => (L < 0.6 ? 1 : Math.max(2, Math.min(96, Math.ceil(L / dens) + 1))), nu = cut(lu), nv = cut(lv);
      const ch = { nu, nv, box: i, face: f, x: 0, y: 0 };
      charts.push(ch); faces[f] = ch;
    }
    place.set(list[i].b, faces);
  }
  // shelves, tallest first
  const W = 512; let x = 2, y = 0, row = 2;
  for (const c2 of [...charts].sort((a, b) => b.nv - a.nv)) { if (x + c2.nu > W) { x = 0; y += row; row = 0; } c2.x = x; c2.y = y; x += c2.nu; row = Math.max(row, c2.nv); }
  const H = y + row;
  const C = new Int32Array(charts.length * 7);
  charts.forEach((c2, i) => C.set([c2.x, c2.y, c2.nu, c2.nv, c2.box, c2.face, 0], i * 7));
  // where two pieces of one wall meet, each edge patch also reads the other's light: no step down the wall
  const planes = new Map(), seams = [];
  const world = (ch) => { const o = ch.box * 9, [ax, sg, ua, va] = AX[ch.face]; return { at: sg > 0 ? B[o + 3 + ax] : B[o + ax], u0: B[o + ua], u1: B[o + 3 + ua], v0: B[o + va], v1: B[o + 3 + va] }; };
  for (const ch of charts) { ch.w = world(ch); const k = ch.face + ":" + Math.round(ch.w.at * 20); let l = planes.get(k); if (!l) planes.set(k, l = []); l.push(ch); }
  for (const l of planes.values()) for (const a of l) for (const b of l) {
    if (a === b || a.w.u0 > b.w.u1 + 0.06 || b.w.u0 > a.w.u1 + 0.06 || a.w.v0 > b.w.v1 + 0.06 || b.w.v0 > a.w.v1 + 0.06) continue;
    for (let j = 0; j < a.nv; j++) for (let i = 0; i < a.nu; i++) {
      const edgeU = i === 0 || i === a.nu - 1, edgeV = j === 0 || j === a.nv - 1; if (!edgeU && !edgeV) continue;
      const u = a.w.u0 + (a.w.u1 - a.w.u0) * (a.nu > 1 ? i / (a.nu - 1) : 0.5), v = a.w.v0 + (a.w.v1 - a.w.v0) * (a.nv > 1 ? j / (a.nv - 1) : 0.5);
      if (u < b.w.u0 - 0.06 || u > b.w.u1 + 0.06 || v < b.w.v0 - 0.06 || v > b.w.v1 + 0.06) continue;
      const fu = b.nu > 1 ? Math.max(0, Math.min(1, (u - b.w.u0) / (b.w.u1 - b.w.u0))) * (b.nu - 1) : 0, fv = b.nv > 1 ? Math.max(0, Math.min(1, (v - b.w.v0) / (b.w.v1 - b.w.v0))) * (b.nv - 1) : 0;
      const i0 = Math.min(Math.floor(fu), Math.max(0, b.nu - 2)), j0 = Math.min(Math.floor(fv), Math.max(0, b.nv - 2));
      seams.push((a.y + j) * W + a.x + i, (b.y + j0) * W + b.x + i0, b.nu > 1 ? 1 : 0, b.nv > 1 ? W : 0, fu - i0, fv - j0);
    }
  }
  return { index, seams, boxes: B, charts: C, place, W, H, patches: charts.reduce((a, q) => a + q.nu * q.nv, 0) };
}

/* ── a lattice of light points in each room, for everything that isn't a wall ── */
const LV = [0.3, 2.2, 5, 8.9];
export class RoomPoints {
  constructor(S) {
    this.rooms = [];
    let at = 0;
    const list = [];
    for (const F of S.floors) for (const r of F.rooms) {
      const m = 0.5, x0 = r.x + m, z0 = r.z + m, w = Math.max(0.1, r.w - 2 * m), d = Math.max(0.1, r.d - 2 * m);
      const nx = Math.max(2, Math.min(9, Math.round(w / 2.6) + 1)), nz = Math.max(2, Math.min(9, Math.round(d / 2.6) + 1));
      const g = { F, r, x0, z0, w, d, nx, nz, at, base: F.base };
      for (let k = 0; k < nz; k++) for (let j = 0; j < LV.length; j++) for (let i = 0; i < nx; i++) for (let f = 0; f < 6; f++) {
        list.push(x0 + (w * i) / (nx - 1), F.base + LV[j], -(z0 + (d * k) / (nz - 1)), f === 0 ? 1 : f === 1 ? -1 : 0, f === 2 ? 1 : f === 3 ? -1 : 0, f === 4 ? 1 : f === 5 ? -1 : 0);
        at++;
      }
      g.n = at - g.at;
      this.rooms.push(g);
    }
    this.data = new Float32Array(list);
    this.meshes = [];
    this.day = this.lamp = null;
  }
  /** Light this geometry (world feet) from room `index` of floor F. ranges: [{start, count, room, F}] */
  add(mesh, ranges) { this.meshes.push({ mesh, ranges }); }
  room(F, i) { let q = this.rooms.findIndex((g) => g.F === F); return this.rooms[q + i]; }
  /** Average light in a room: [day, lamps] luminance, for the eye. */
  meter(g) {
    if (!this.day) return null;
    let a = 0, b = 0;
    for (let i = g.at * 3; i < (g.at + g.n) * 3; i += 3) { a += 0.21 * this.day[i] + 0.72 * this.day[i + 1] + 0.07 * this.day[i + 2]; b += 0.21 * this.lamp[i] + 0.72 * this.lamp[i + 1] + 0.07 * this.lamp[i + 2]; }
    return [a / g.n, b / g.n];
  }
  /** Pour the light over every piece, now. */
  spread() { for (const _ of this.pouring()) void _; }
  /** …or a little at a time, so nobody walking about feels it: call the returned step each frame with a few ms to spend. */
  spreadSlowly(done) {
    const it = this.pouring();
    this.job = (ms) => { const t = performance.now(); do { if (it.next().done) { this.job = null; if (done) done(); return; } } while (performance.now() - t < ms); };
  }
  /** These pieces only; the others keep the light they have. */
  * pouring(only = this.meshes) {
    if (!this.day) return;
    const fresh = [];
    let n9 = 0;
    for (const { mesh, ranges } of only) {
      const p = mesh.geometry.attributes.position, n = mesh.geometry.attributes.normal, aD = mesh.geometry.attributes.aDay, aL = mesh.geometry.attributes.aLamp;
      // worked out to one side, shown all at once: no patchwork while it lands
      const outD = new Float32Array(aD.array.length), outL = new Float32Array(aL.array.length); fresh.push([aD, outD], [aL, outL]);
      for (const q of ranges) {
        const g = q.room, [ox, oy, oz] = q.off || [0, 0, 0];
        for (let v = q.start; v < q.start + q.count; v++) {
          if (!(++n9 & 511)) yield;
          const x = p.getX(v) + ox, y = p.getY(v) + oy - g.base, z = -(p.getZ(v) + oz);
          let fx = ((x - g.x0) / g.w) * (g.nx - 1), fz = ((z - g.z0) / g.d) * (g.nz - 1);
          fx = Math.max(0, Math.min(g.nx - 1.001, fx)); fz = Math.max(0, Math.min(g.nz - 1.001, fz));
          let j = 0; while (j < LV.length - 2 && y > LV[j + 1]) j++;
          const ty = Math.max(0, Math.min(1, (y - LV[j]) / (LV[j + 1] - LV[j]))), i = Math.floor(fx), k = Math.floor(fz), tx = fx - i, tz = fz - k;
          const nx = n.getX(v), ny = n.getY(v), nz = n.getZ(v);
          const ax = [nx > 0 ? 0 : 1, ny > 0 ? 2 : 3, nz > 0 ? 4 : 5], wx = [nx * nx, ny * ny, nz * nz];
          let d0 = 0, d1 = 0, d2 = 0, l0 = 0, l1 = 0, l2 = 0;
          for (let c = 0; c < 8; c++) {
            const w = (c & 1 ? tx : 1 - tx) * (c & 2 ? ty : 1 - ty) * (c & 4 ? tz : 1 - tz);
            if (w < 1e-4) continue;
            const o = g.at + (((k + (c >> 2)) * LV.length + j + ((c >> 1) & 1)) * g.nx + i + (c & 1)) * 6;
            for (let a = 0; a < 3; a++) { const s = w * wx[a], e = (o + ax[a]) * 3; if (s < 1e-4) continue; d0 += s * this.day[e]; d1 += s * this.day[e + 1]; d2 += s * this.day[e + 2]; l0 += s * this.lamp[e]; l1 += s * this.lamp[e + 1]; l2 += s * this.lamp[e + 2]; }
          }
          outD[v * 3] = d0; outD[v * 3 + 1] = d1; outD[v * 3 + 2] = d2; outL[v * 3] = l0; outL[v * 3 + 1] = l1; outL[v * 3 + 2] = l2;
        }
      }
    }
    for (const [at, a] of fresh) { at.array.set(a); at.needsUpdate = true; yield; }
  }
}

let crew = [], seq = 0, resting = 0;
/** The workers step back while someone is walking: `ms` of rest after every short stretch of work, 0 for full speed. */
export function rest(ms) { if (ms === resting) return; resting = ms; for (const w of crew) w.postMessage({ rest: ms }); }
const tex = (d, w, h) => {
  const t = new THREE.DataTexture(d instanceof Uint16Array ? d : half(d), w, h, THREE.RGBAFormat, THREE.HalfFloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
};
/**
 * Solve the house's light. Two or three workers each solve the whole house with their own
 * share of the rays, and their answers are averaged: no waiting on each other, and each
 * one's leftover error is smoothed by the rest. `onLight` is called as better answers land.
 */
export function bake(plan, points, extra, onLight, quiet = false) {
  LIGHT.report = null;
  const id = ++seq, n = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1)), have = [];
  const t0 = performance.now();
  for (const w of crew) w.terminate();
  crew = [];
  let landed = 0;
  const land = (last) => {
    const parts = have.filter(Boolean), mean = (k) => { const o = new Float32Array(parts[0][k].length); let W = 0; for (const p of parts) { const w = p.pass * p.pass; W += w; const d = p[k]; for (let i = 0; i < o.length; i++) o[i] += d[i] * w; } for (let i = 0; i < o.length; i++) o[i] /= W; return o; };
    const U = LIGHT.uniforms;
    const join = (d) => {
      const q = plan.seams, n = d.slice(), hits = new Uint8Array(d.length / 4).fill(1);
      for (let i = 0; i < q.length; i += 6) { const [t, s0, du, dv, fu, fv] = [q[i], q[i + 1], q[i + 2], q[i + 3], q[i + 4], q[i + 5]]; hits[t]++; for (let c = 0; c < 3; c++) { const g = (k) => d[k * 4 + c]; n[t * 4 + c] += (g(s0) * (1 - fu) + g(s0 + du) * fu) * (1 - fv) + (g(s0 + dv) * (1 - fu) + g(s0 + du + dv) * fu) * fv; } }
      for (let t = 0; t < hits.length; t++) if (hits[t] > 1) for (let c = 0; c < 3; c++) n[t * 4 + c] /= hits[t];
      return n;
    };
    for (const [u, k] of [[U.lmDay, "day"], [U.lmLamp, "lamps"]]) { const old = u.value; u.value = tex(join(mean(k)), plan.W, plan.H); if (old !== blank) old.dispose(); }
    U.lmSize.value.set(plan.W, plan.H);
    points.day = mean("probeDay"); points.lamp = mean("probeLamps");
    if (last) keep(name, plan, U, points);
    settle(last);
  };
  const settle = (last, kept = false) => {
    const it = ++landed;
    points.spreadSlowly(() => { if (id === seq && it === landed) onLight(last); });
    LIGHT.report = { ms: Math.round(performance.now() - t0), workers: n, patches: plan.patches, done: last, kept };
  };
  const name = nameOf(plan, points, extra);
  const solve = () => { try {
    for (let k = 0; k < n; k++) {
      const w = new Worker(`baker.js${VERSION ? `?v=${VERSION}` : ""}`);
      crew.push(w);
      w.onmessage = (e) => {
        const m = e.data;
        if (m.id !== seq || m.ms) return;
        have[k] = m;
        // shown when everyone has a first answer, and when everyone has their last
        const got = have.filter(Boolean);
        if (got.length === n && got.every((p) => p.done)) { land(true); for (const q of crew) q.terminate(); crew = []; } else if (got.length === n && Math.min(...got.map((p) => p.pass)) > (have.shown || 1)) { have.shown = Math.min(...got.map((p) => p.pass)); if (!quiet) land(false); }
      };
      w.postMessage({ id, rest: resting, part: k, boxes: plan.boxes, charts: plan.charts, atlasW: plan.W, atlasH: plan.H, probes: points.data, ...extra, rays: Math.round(extra.rays / n) });
    }
  } catch (_) { /* no workers here: the house keeps its simple light */ } };
  // this very house was lit on this phone before: hang the same light, at once
  recall(name).then((had) => {
    if (id !== seq) return;
    if (!had || had.W !== plan.W || had.H !== plan.H || had.probeDay.length !== points.data.length / 2) return solve();
    const U = LIGHT.uniforms, hang = (u, a) => { const old = u.value; u.value = tex(a, plan.W, plan.H); if (old !== blank) old.dispose(); };
    hang(U.lmDay, had.day); hang(U.lmLamp, had.lamp); U.lmSize.value.set(plan.W, plan.H);
    points.day = had.probeDay; points.lamp = had.probeLamp;
    settle(true, true);
  });
}

/* ── the light of houses already seen, kept on this phone (the last few) ── */
const KEEP = 6;
function nameOf(plan, points, extra) {
  let a = 2166136261, b = 5381;
  const eat = (arr) => { const u = new Uint32Array(arr.buffer, arr.byteOffset, arr.byteLength >> 2); for (let i = 0; i < u.length; i++) { a = Math.imul(a ^ u[i], 16777619); b = (Math.imul(b, 33) + u[i]) | 0; } };
  eat(plan.boxes); eat(plan.charts); eat(points.data); eat(extra.lamps); eat(new Float32Array([...extra.sun.dir, extra.sun.e, ...extra.sky.top, ...extra.sky.horizon, extra.rays, extra.passes]));
  return `${VERSION || "dev"}:${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}`;
}
const shelf = () => new Promise((ok, no) => {
  try {
    const q = indexedDB.open("bricks3d-light", 1);
    q.onupgradeneeded = () => q.result.createObjectStore("light", { keyPath: "name" });
    q.onsuccess = () => ok(q.result); q.onerror = q.onblocked = () => no(new Error("shut"));
  } catch (e) { no(e); }
});
const half = (d) => { const o = new Uint16Array(d.length); for (let i = 0; i < d.length; i++) o[i] = THREE.DataUtils.toHalfFloat(Math.min(d[i], 60000)); return o; };
const full = (d) => { const o = new Float32Array(d.length); for (let i = 0; i < d.length; i++) o[i] = THREE.DataUtils.fromHalfFloat(d[i]); return o; };
async function recall(name) {
  try {
    const db = await Promise.race([shelf(), new Promise((_, no) => setTimeout(() => no(new Error("slow")), 1200))]);
    const r = await new Promise((ok, no) => { const t = db.transaction("light").objectStore("light").get(name); t.onsuccess = () => ok(t.result); t.onerror = () => no(t.error); });
    db.close();
    return r ? { W: r.W, H: r.H, day: r.day, lamp: r.lamp, probeDay: full(r.probeDay), probeLamp: full(r.probeLamp) } : null;
  } catch (_) { return null; }
}
async function keep(name, plan, U, points) {
  try {
    const row = { name, at: Date.now(), W: plan.W, H: plan.H, day: U.lmDay.value.image.data.slice(), lamp: U.lmLamp.value.image.data.slice(), probeDay: half(points.day), probeLamp: half(points.lamp) };
    const db = await shelf(), st = db.transaction("light", "readwrite").objectStore("light");
    st.put(row);
    st.getAll().onsuccess = (e) => { for (const old of e.target.result.sort((p, q) => q.at - p.at).slice(KEEP)) st.delete(old.name); };
    st.transaction.oncomplete = () => db.close();
  } catch (_) { /* private window, or no room: it is worked out again next time */ }
}
/** The air of every room with a ceiling, for the baker. */
export const airOf = (S) => new Float32Array(S.floors.flatMap((F) => (F.ceil || []).filter((b) => !b[7]).flatMap((b) => [b[0], F.base - 0.1, -b[5], b[3], b[4] + 0.05, -b[2]])));
