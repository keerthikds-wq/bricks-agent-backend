// The street the house stands in: a layout, the way Indian towns are built.
//
// Plots in rows, back to back, a road every second row and a cross road every few plots.
// Most have a house — one, two or three storeys, a parapet, a black tank, a sunshade over
// every window, a compound wall and a gate. A few are still empty; one is going up, columns
// and slab. Poles carry the wires along the road. Trees stand where people plant them: by
// the gate, behind the house, along the street.
//
// The plot beside the house and the ground across the road are left open, as a new layout's
// usually are, so the house is seen from the road; a neighbour that would stand between you
// and it sinks away, and is back when you are down at eye level.
import * as THREE from "three";
import { ASIDE, DIM } from "./outdoors.js";

const rand = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const NIGHT = { value: 0 };
/** 0 by day, 1 in the evening: windows light up along the street. */
export const streetNight = (k) => { NIGHT.value = k; };

const C = new THREE.Color();
/** Plain blocks and panes poured into one buffer. `wall` = takes the house's own colour, `glow` = lit in the evening. */
class Block {
  constructor() { this.p = []; this.n = []; this.c = []; this.k = []; this.i = []; }
  quad(a, b, c, d, n, col, wall = 0, glow = 0) {
    const s = this.p.length / 3; C.set(col);
    for (const q of [a, b, c, d]) { this.p.push(...q); this.n.push(...n); this.c.push(C.r, C.g, C.b); this.k.push(wall, glow); }
    this.i.push(s, s + 1, s + 2, s, s + 2, s + 3);
    return this;
  }
  box(x0, y0, z0, x1, y1, z1, col, wall = 0, bottom = false) {
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], col, wall);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], col, wall);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], col, wall);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], col, wall);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], col, wall);
    if (bottom) this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], col, wall);
    return this;
  }
  drum(x, y0, z, r, h, col, seg = 12) {
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * 6.2832, b = ((i + 1) / seg) * 6.2832, p = (t, y) => [x + Math.cos(t) * r, y, z + Math.sin(t) * r], m = (a + b) / 2;
      this.quad(p(b, y0), p(a, y0), p(a, y0 + h), p(b, y0 + h), [Math.cos(m), 0, Math.sin(m)], col);
      this.quad([x, y0 + h, z], p(b, y0 + h), p(a, y0 + h), [x, y0 + h, z], [0, 1, 0], col);
    }
    return this;
  }
  /** A window on a wall: a frame, two panes set in it, and the sunshade over it. side: 0 front, 1 back, 2 right, 3 left. */
  window(side, at, y, w, h, face, lit, near) {
    const put = (u, v, o) => (side === 0 ? [at + u, v, face + o] : side === 1 ? [at - u, v, face - o] : side === 2 ? [face + o, v, at - u] : [face - o, v, at + u]);
    const N = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]][side], a = w / 2;
    const pane = (u0, u1, v0, v1, o, col, g) => this.quad(put(u0, v0, o), put(u1, v0, o), put(u1, v1, o), put(u0, v1, o), N, col, 0, g);
    pane(-a, a, y, y + h, 0.04, "#cfc8ba", 0);
    if (near) { pane(-a + 0.15, -0.07, y + 0.15, y + h - 0.15, 0.07, "#2b363d", lit); pane(0.07, a - 0.15, y + 0.15, y + h - 0.15, 0.07, "#303c44", lit * 0.8); }
    else pane(-a + 0.15, a - 0.15, y + 0.15, y + h - 0.15, 0.08, "#2d383f", lit);
    if (!near) return this;
    const e = put(-a - 0.5, y + h + 0.25, 0), f = put(a + 0.5, y + h + 0.55, 1.6);
    return this.box(Math.min(e[0], f[0]), e[1], Math.min(e[2], f[2]), Math.max(e[0], f[0]), f[1], Math.max(e[2], f[2]), "#d9d3c6", 0, true);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute("aKind", new THREE.Float32BufferAttribute(this.k, 2)); g.setIndex(this.i);
    return g;
  }
}

/** The wall round a plot, with its gate on the road. */
function compound(B, w, d, gx) {
  const c = "#d8d0c0", h = 4.6, t = 0.4, a = w / 2 - 0.05;
  B.box(-a, 0, -t, gx - 5, h, 0, c, 0.6).box(gx + 5, 0, -t, a, h, 0, c, 0.6).box(-a, 0, -d, -a + t, h, 0, c, 0.6).box(a - t, 0, -d, a, h, 0, c, 0.6);
  B.box(gx - 5.7, 0, -0.6, gx - 4.7, 5.6, 0.15, "#b9ae9c").box(gx + 4.7, 0, -0.6, gx + 5.7, 5.6, 0.15, "#b9ae9c");
  // the gate: a dark frame with bars
  B.box(gx - 4.7, 0.35, -0.3, gx + 4.7, 0.6, -0.15, "#2f3336").box(gx - 4.7, 4.5, -0.3, gx + 4.7, 4.72, -0.15, "#2f3336");
  for (let i = 0; i <= 14; i++) { const x = gx - 4.65 + (i * 9.3) / 14; B.box(x - 0.05, 0.5, -0.26, x + 0.05, 4.6, -0.18, "#34383b"); }
  B.box(gx - 4.6, -0.05, -10, gx + 4.6, 0.08, 0.6, "#a59c8d");      // the paved way in
}

/**
 * One kind of house, its gate on the road at z = 0 and its back toward −z.
 * near: every sunshade, bar and tank; otherwise only what reads from a street away.
 */
function house({ w, d, floors, seed, near, tiled = false, stilt = false, balcony = 1 }) {
  const B = new Block(), r = rand(seed), side = 3 + r() * 1.4, hw = w / 2 - side, z1 = -9.5, z0 = -d + 4, F = 10, base = stilt ? 9 : 1.6, wall = "#ffffff", top = base + floors * F;
  const gx = r() < 0.5 ? -w / 2 + 8 : w / 2 - 8, off = Math.sign(-gx) || 1;
  if (near) compound(B, w, d, gx); else B.box(-w / 2 + 0.1, 0, -d, -w / 2 + 0.5, 4.6, 0, "#d8d0c0", 0.6).box(-w / 2, 0, -0.4, w / 2, 4.6, 0, "#d8d0c0", 0.6);
  if (stilt) { for (const x of [-hw + 0.5, 0, hw - 0.5]) for (const z of [z1 - 0.5, (z0 + z1) / 2, z0 + 0.5]) B.box(x - 0.5, 0, z - 0.5, x + 0.5, base, z + 0.5, "#b8b0a3"); B.box(-hw, base - 0.6, z0, hw, base, z1, "#c9c2b6", 0, true); }
  else B.box(-hw - 0.2, 0, z0 - 0.2, hw + 0.2, base, z1 + 0.2, "#8d8478");
  B.box(-hw, base, z0, hw, top, z1, wall, 1);
  // the slab line of every floor, a shade lighter, and the damp skirting of a few monsoons
  for (let f = 1; f <= floors; f++) B.box(-hw - 0.12, base + f * F - 0.55, z0 - 0.12, hw + 0.12, base + f * F, z1 + 0.12, "#efe9dd", 0.35);
  for (let f = 0; f < floors; f++) {
    const y = base + f * F, lit = () => (r() < 0.55 ? 0.6 + 0.4 * r() : 0), deep = balcony && f > 0 && hw > 7;
    // front: a window one side; the door below, or a balcony above, on the other
    B.window(0, off * hw * 0.48, y + 3, Math.min(5.5, hw * 0.7), 4.2, z1, lit(), near);
    if (f === 0 && !stilt) { B.quad([gx * 0.6 - 1.8, y, z1 + 0.05], [gx * 0.6 + 1.8, y, z1 + 0.05], [gx * 0.6 + 1.8, y + 7, z1 + 0.05], [gx * 0.6 - 1.8, y + 7, z1 + 0.05], [0, 0, 1], "#5b3420"); if (near) B.box(gx * 0.6 - 3, y + 7.6, z1, gx * 0.6 + 3, y + 8, z1 + 3.4, "#ded7ca", 0, true).box(gx * 0.6 - 2.6, 0, z1, gx * 0.6 + 2.6, base * 0.66, z1 + 1.6, "#9a9083"); }
    if (deep) {
      const x0 = off > 0 ? -hw : hw * 0.12, x1 = off > 0 ? -hw * 0.12 : hw;
      B.box(x0, y - 0.5, z1, x1, y, z1 + 3.6, "#e6dfd2", 0.4, true);
      if (near) { B.box(x0, y + 3, z1 + 3.45, x1, y + 3.15, z1 + 3.6, "#3a3f43"); for (let x = x0 + 0.1; x < x1; x += 0.62) B.box(x, y, z1 + 3.49, x + 0.07, y + 3, z1 + 3.56, "#454a4e"); } else B.box(x0, y, z1 + 3.4, x1, y + 3, z1 + 3.6, "#efe9dd", 0.5);
      B.quad([(x0 + x1) / 2 - 1.6, y, z1 + 0.05], [(x0 + x1) / 2 + 1.6, y, z1 + 0.05], [(x0 + x1) / 2 + 1.6, y + 7, z1 + 0.05], [(x0 + x1) / 2 - 1.6, y + 7, z1 + 0.05], [0, 0, 1], "#38444b", 0, lit());
    }
    const L = z1 - z0;
    for (const s of [2, 3]) for (const t of near ? [0.24, 0.55, 0.82] : [0.3, 0.72]) { const small = t > 0.8; B.window(s, z1 - L * t, y + (small ? 5 : 3), small ? 2 : 4, small ? 2 : 4.2, hw * (s === 2 ? 1 : -1), lit(), near); }
    for (const x of [-0.45, 0.45]) B.window(1, x * hw, y + 3, 4, 4.2, z0, lit(), near);
  }
  if (tiled) {
    // a hipped roof of country tiles
    const o = 2, x0 = -hw - o, x1 = hw + o, a = z0 - o, b = z1 + o, h = Math.min(hw, (z1 - z0) / 2) * 0.62, m = (a + b) / 2, k = Math.max(0, (b - a) / 2 - (x1 - x0) / 2), T = "#8d5038", Y = top;
    const nY = 0.85, nS = 0.52;
    B.quad([x0, Y, b], [x1, Y, b], [0, Y + h, m + k], [0, Y + h, m + k], [0, nY, nS], T).quad([x1, Y, a], [x0, Y, a], [0, Y + h, m - k], [0, Y + h, m - k], [0, nY, -nS], T);
    B.quad([x1, Y, b], [x1, Y, a], [0, Y + h, m - k], [0, Y + h, m + k], [nS, nY, 0], T).quad([x0, Y, a], [x0, Y, b], [0, Y + h, m + k], [0, Y + h, m - k], [-nS, nY, 0], T);
    B.quad([x0, Y, a], [x1, Y, a], [x1, Y, b], [x0, Y, b], [0, -1, 0], "#5d3a28");
    return B;
  }
  // the terrace: a parapet, the head of the stair, and the black tank everyone has
  const p = 3, t = 0.4;
  B.box(-hw, top, z1 - t, hw, top + p, z1, wall, 1).box(-hw, top, z0, hw, top + p, z0 + t, wall, 1).box(-hw, top, z0, -hw + t, top + p, z1, wall, 1).box(hw - t, top, z0, hw, top + p, z1, wall, 1);
  B.quad([-hw, top + 0.05, z1], [hw, top + 0.05, z1], [hw, top + 0.05, z0], [-hw, top + 0.05, z0], [0, 1, 0], "#b7ada0");
  const sx = off * hw * 0.42, sz = z0 + 7;
  B.box(sx - 4, top, sz - 6, sx + 4, top + 8.2, sz + 4, wall, 1).box(sx - 4.5, top + 8.2, sz - 6.5, sx + 4.5, top + 8.7, sz + 4.5, "#e3dccf", 0.3, true);
  const tank = ["#1d1f21", "#1d1f21", "#d9dad6", "#2b4a6b"][Math.floor(r() * 4)];
  B.drum(sx + 1.5, top + 8.7, sz - 2.4, 1.9, 4, tank, near ? 14 : 8);
  if (!near) return B;
  // the ground floor in a second, deeper coat up to the sill
  B.box(-hw - 0.05, base, z0 - 0.05, hw + 0.05, base + 3, z1 + 0.05, "#cdbfa9", 0.8);
  // rainwater pipes, an air conditioner's outer unit, a dish, rods left for the next floor
  for (const [x, z] of [[hw + 0.12, z1 - 1.4], [-hw - 0.36, z0 + 2]]) B.box(x, 0.4, z, x + 0.24, top, z + 0.24, "#cfcac0");
  for (let f = 0; f < floors; f++) if (r() < 0.7) { const z = z1 - (z1 - z0) * 0.4, y = base + f * F + 6.2; B.box(hw, y, z - 1.4, hw + 1.1, y + 2, z + 1.4, "#e4e3de", 0, true).quad([hw + 1.12, y + 0.25, z + 0.9], [hw + 1.12, y + 0.25, z - 0.7], [hw + 1.12, y + 1.75, z - 0.7], [hw + 1.12, y + 1.75, z + 0.9], [1, 0, 0], "#6d7274"); }
  for (const x of [-hw + 0.5, hw - 0.5]) for (const o of [-0.25, 0.25]) B.box(x + o - 0.03, top + p, z1 - 0.5 + o, x + o + 0.03, top + p + 2 + r(), z1 - 0.44 + o, "#6b4a38");
  // the washing, on a line between two posts
  const ly = top + 5.6, lz = (z1 + sz + 4) / 2; B.box(-hw + 1.4, top, lz - 0.08, -hw + 1.56, ly + 0.2, lz + 0.08, "#8b8f92").box(hw - 1.56, top, lz - 0.08, hw - 1.4, ly + 0.2, lz + 0.08, "#8b8f92").box(-hw + 1.5, ly, lz - 0.02, hw - 1.5, ly + 0.04, lz + 0.02, "#3a3d3f");
  const cloth = ["#c9c4bb", "#7d8fa6", "#a8695c", "#d8cfae", "#6f7f6a", "#b9a7b4"];
  for (let x = -hw + 2.4; x < hw - 4; x += 2.1 + r() * 1.6) { const ww = 1.4 + r() * 1.3, hh = 2 + r() * 2; B.quad([x, ly - hh, lz + 0.25], [x + ww, ly - hh, lz - 0.1], [x + ww, ly, lz], [x, ly, lz], [0, 0, 1], cloth[Math.floor(r() * cloth.length)]); }
  return B;
}

/** A house going up: columns, slabs, a few courses of block work, rods left long for the next floor. */
function rising(w, d) {
  const B = new Block(), hw = w / 2 - 4, z1 = -9, z0 = -d + 5, col = "#a8a297", base = 1.4;
  B.box(-hw - 0.3, 0, z0 - 0.3, hw + 0.3, base, z1 + 0.3, "#8b857b");
  for (const [f, on] of [[0, 1], [1, 1]]) {
    const y = base + f * 10;
    for (const x of [-hw + 0.5, 0, hw - 0.5]) for (const z of [z1 - 0.5, (z0 + z1) / 2, z0 + 0.5]) B.box(x - 0.45, y, z - 0.45, x + 0.45, y + 9.5, z + 0.45, col);
    if (on && f === 0) B.box(-hw - 1, y + 9.5, z0 - 1, hw + 1, y + 10, z1 + 1, "#b3ada2", 0, true);
  }
  // block walls: one side up to the lintel, the back half done
  B.box(-hw, base, z0 + 1, -hw + 0.5, base + 7, z1 - 1, "#b98a6c").box(-hw + 1, base, z0, hw - 1, base + 4, z0 + 0.5, "#b07f61");
  for (const x of [-hw + 0.5, 0, hw - 0.5]) for (const z of [z1 - 0.5, (z0 + z1) / 2, z0 + 0.5]) for (const [a, b] of [[-0.3, -0.3], [0.3, -0.3], [0.3, 0.3], [-0.3, 0.3]]) B.box(x + a - 0.04, base + 19.5, z + b - 0.04, x + a + 0.04, base + 22.4, z + b + 0.04, "#6b4a38");
  // casting props under the slab, sand and a stack of bricks by the road
  for (let i = 0; i < 12; i++) { const x = -hw + 2 + (i % 4) * ((2 * hw - 4) / 3), z = z1 - 4 - Math.floor(i / 4) * 7; B.box(x - 0.12, base, z - 0.12, x + 0.12, base + 9.5, z + 0.12, "#8c6b45"); }
  B.box(hw - 6, 0, -6, hw - 1, 3, -3.4, "#a55a3b");
  const n = 14, R = 5, H = 2.7, c = [-hw + 5, -4.6];
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, b = ((i + 1) / n) * 6.2832, k = 0.86 + 0.2 * Math.sin(i * 2.3), j = 0.86 + 0.2 * Math.sin((i + 1) * 2.3); B.quad([c[0] + Math.cos(b) * R * j, 0, c[1] + Math.sin(b) * 3 * j], [c[0] + Math.cos(a) * R * k, 0, c[1] + Math.sin(a) * 3 * k], [c[0], H, c[1]], [c[0], H, c[1]], [Math.cos(a) * 0.45, 0.88, Math.sin(a) * 0.45], "#c4a878"); }
  return B;
}

/** A pole of the electricity board: concrete, a cross arm, insulators, a street light. The wires are drawn apart. */
const POLE = 27, SPAN = 96;
function pole() {
  const B = new Block();
  B.box(-0.38, 0, -0.3, 0.38, POLE, 0.3, "#a9a59c").box(-0.18, POLE - 2, -2.6, 0.18, POLE - 1.6, 2.6, "#6f7274", 0, true).box(-0.18, POLE - 4.5, -1.6, 0.18, POLE - 4.2, 1.6, "#6f7274", 0, true);
  for (const z of [-2.4, 0, 2.4]) B.drum(0, POLE - 1.6, z, 0.16, 0.6, "#5a3b30", 6);
  B.box(-0.1, 19.5, 0, 0.1, 19.8, 5, "#7c8082", 0, true).box(-0.35, 19.2, 4.4, 0.35, 19.55, 6.4, "#8f9496");
  B.quad([-0.3, 19.18, 4.5], [0.3, 19.18, 4.5], [0.3, 19.18, 6.3], [-0.3, 19.18, 6.3], [0, -1, 0], "#e8e4d8", 0, 1.6);
  return B;
}

let mat = null;
function material() {
  if (mat) return mat;
  mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    DIM(sh); Object.assign(sh.uniforms, ASIDE, { uNight: NIGHT });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>
      attribute vec2 aKind; attribute vec4 aWall; uniform vec3 uHouse; uniform float uClear; varying float vGlow; varying vec3 vAt;`)
      .replace("#include <color_vertex>", "#include <color_vertex>\n vColor.rgb = mix(vColor.rgb, vColor.rgb * aWall.rgb, aKind.x); vGlow = aKind.y;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
      {
        // a building standing on the line from you to the house, and tall enough to hide it, sinks
        vec3 ip = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, -20.0, 1.0)).xyz; vec2 to = uHouse.xz - cameraPosition.xz; float d = max(length(to), 0.001);
        vec2 dir = to / d, rel = ip.xz - cameraPosition.xz; float along = dot(rel, dir), off = abs(rel.x * dir.y - rel.y * dir.x);
        float line = cameraPosition.y * (1.0 - clamp((along + 16.0) / d, 0.0, 1.0));
        float hides = uClear < 0.0 ? 0.0 : (1.0 - smoothstep(38.0, 58.0, off)) * (1.0 - smoothstep(d - 24.0, d - 10.0, along)) * (1.0 - smoothstep(aWall.w * 0.8, aWall.w * 1.25, line));
        transformed.y *= 1.0 - 0.985 * hides;
        vAt = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      }`);
    sh.fragmentShader = sh.fragmentShader.replace("#include <normal_fragment_begin>", "float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <common>", `#include <common>
      uniform float uNight; varying float vGlow; varying vec3 vAt;
      float sN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); vec4 h = fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1,0),vec2(12.9,78.2)),dot(i+vec2(0,1),vec2(12.9,78.2)),dot(i+vec2(1,1),vec2(12.9,78.2))))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
      { // years of weather: streaks down the walls, darker near the ground
        float up = abs(normalize(cross(dFdx(vAt), dFdy(vAt))).y), streak = sN(vec2((vAt.x + vAt.z) * 1.7, vAt.y * 0.12)), blot = sN(vec2(vAt.x + vAt.z, vAt.y) * 0.21);
        if (up > 0.5) { streak = 0.5; blot = sN(vAt.xz * 0.3); }
        diffuseColor.rgb *= (0.86 + 0.16 * streak) * (0.9 + 0.14 * blot) * mix(0.8, 1.0, smoothstep(0.0, 5.0, vAt.y));
        // courses of tile up a sloping roof, while they are big enough to see
        if (up > 0.6 && up < 0.97) { float t = vAt.y * 2.1, w = fwidth(t); diffuseColor.rgb *= mix(0.94, 0.8 + 0.28 * smoothstep(0.0, 0.5, fract(t)) , 1.0 - smoothstep(0.2, 0.6, w)) * (0.86 + 0.28 * sN(vAt.xz * 0.9)); }
        // a step quieter than the house you came to see
        diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1))), diffuseColor.rgb, 0.8) * 0.9; }`)
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(1.0, 0.55, 0.22) * vGlow * uNight * 0.34;");
  };
  mat.customProgramCacheKey = () => "street";
  return mat;
}

/** Bare earth with grass coming through, in the size of real patches: the ground of a layout, not a golf course. */
export function earth(m) {
  m.onBeforeCompile = (sh) => {
    DIM(sh);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vG;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vG = (modelMatrix * vec4(position, 1.0)).xz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
      varying vec2 vG;
      float gN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); vec4 h = fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1,0),vec2(12.9,78.2)),dot(i+vec2(0,1),vec2(12.9,78.2)),dot(i+vec2(1,1),vec2(12.9,78.2))))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }`)
      .replace("#include <map_fragment>", `#include <map_fragment>
      { float a = gN(vG * 0.03) * 0.34 + gN(vG * 0.11 + 7.0) * 0.26 + gN(vG * 0.42) * 0.2 + gN(vG * 1.9) * 0.2, l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        vec3 soil = mix(vec3(0.3, 0.22, 0.15), vec3(0.42, 0.33, 0.235), gN(vG * 0.3) * 0.6 + gN(vG * 2.3) * 0.4) * (0.72 + 1.3 * l);
        diffuseColor.rgb = mix(soil, mix(diffuseColor.rgb, vec3(l) * vec3(1.12, 1.0, 0.68), 0.35), 0.88 * smoothstep(0.3, 0.62, a)); }`);
  };
  m.customProgramCacheKey = () => "earth";
  return m;
}

const PAINT = ["#f3ead8", "#f1e3c4", "#ead9c0", "#f4efe6", "#dfe6dd", "#e9cdb0", "#f0d9a8", "#d8dfe3", "#e7bfa4", "#f6f2ea", "#cfdccb", "#e4e0d8"];

/**
 * Everything round the plot. `at` = [x0, z0, x1, z1] of the plot in plan feet (z away from
 * the road), `road` = [z near, z far] of the road before it. Returns the group and the
 * places where trees belong.
 */
export function street(at, road, quick, roadMat) {
  const g = new THREE.Group(), r = rand(2711), [X0, , X1, Z1] = at, M = material();
  g.name = "street";
  const PW = 34, PD = Math.max(44, Math.min(62, Z1)), RW = road[1] - road[0], mid = (X0 + X1) / 2, reach = quick ? 430 : 520, trees = [];
  // the kinds of house, each in a near and a far telling
  const KIND = [
    { floors: 2, seed: 11 }, { floors: 1, seed: 29 }, { floors: 3, seed: 47, stilt: true }, { floors: 2, seed: 83, tiled: true, balcony: 0 }, { floors: 2, seed: 101 }, { floors: 3, seed: 131 },
  ].map((k) => ({ ...k, tall: (k.stilt ? 9 : 2) + k.floors * 10 + 10, near: [], far: [] }));
  const up = [];
  // rows of plots: each has the road it faces (its front edge, plan z) and which way it looks
  const rows = [], pitch = PD * 2 + RW + 3;
  for (let k = -3; k <= 3; k++) { const front = k * pitch; rows.push([front, 1, k]); rows.push([front - RW - 1, -1, k]); }
  // cross roads: one a few plots to each side, then every block
  const cross = [X1 + PW * 3 + 14, X0 - PW * 4 - 14, X1 + PW * 10 + 42, X0 - PW * 11 - 42];
  const spots = [];
  for (let i = 0; i < 16; i++) { const e = X1 + PW * (i + 0.5) + (i >= 3 ? 28 : 0) + (i >= 10 ? 28 : 0), w = X0 - PW * (i + 0.5) - (i >= 4 ? 28 : 0) - (i >= 11 ? 28 : 0); spots.push([e, i + 1], [w, -i - 1]); }
  for (const [front, look, k] of rows) {
    const list = k === 0 && look === 1 ? spots : [[mid, 0], ...spots];
    for (const [x, i] of list) {
      const zc = front + look * PD * 0.5, away = Math.hypot(x - mid, zc - Z1 / 2), n = r(), p = r(), q = r();
      if (away > reach) continue;
      const own = k === 0 && look === 1, facing = k === 0 && look === -1;
      // the open ground across the road runs through to the next one
      if (k === -1 && look === 1 && Math.abs(i) <= 2) { trees.push([x + (q - 0.5) * 20, front + 12 + p * 24, 0.7 + 0.4 * q]); continue; }
      // open ground: beside us, and across the road
      if ((own && i === -1) || (facing && Math.abs(i) <= 2) ) { if (own) trees.push([x - 9, front + PD - 8, 0.9]); else if (i) trees.push([x + 6, front - PD + 10, 0.8], [x - 10, front - 12 - 8 * q, 0.6]); continue; }
      const m = new THREE.Matrix4().makeRotationY(look > 0 ? 0 : Math.PI).setPosition(x, -0.12, -front);
      if (facing && i === -3) { up.push([m, "#ffffff", 34]); continue; }
      if (n < 0.13 && !(own && i === 1)) { if (p < 0.6) trees.push([x + (q - 0.5) * 16, front + look * (12 + p * 30), 0.8 + 0.5 * q]); continue; }
      const kind = KIND[own && i === 1 ? 0 : own && i === 2 ? 3 : Math.floor(p * KIND.length)];
      m.multiply(new THREE.Matrix4().makeScale((r() < 0.5 ? -1 : 1) * (0.93 + 0.07 * r()), 0.94 + 0.12 * r(), 0.9 + 0.1 * r()));
      (away < (quick ? 108 : 140) ? kind.near : kind.far).push([m, PAINT[Math.floor(q * PAINT.length)], kind.tall]);
      if (r() < 0.3) trees.push([x + (r() - 0.5) * 12, front + look * (PD - 3.5), 0.75 + 0.5 * r()]);
      if (r() < 0.55) trees.push([x + (r() < 0.5 ? -1 : 1) * (PW / 2 - 3.5), front + look * (r() < 0.45 ? 4 : PD - 4), 0.6 + 0.45 * r()]);
    }
  }
  const lay = (geo, list, name, shadow) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, M, list.length), w = new Float32Array(list.length * 4);
    list.forEach(([m, paint, tall], i) => { im.setMatrixAt(i, m); C.set(paint); w.set([C.r, C.g, C.b, tall], i * 4); });
    geo.setAttribute("aWall", new THREE.InstancedBufferAttribute(w, 4));
    im.name = name; im.castShadow = shadow; im.receiveShadow = shadow; im.frustumCulled = false; im.userData.far = true; g.add(im);
  };
  for (const k of KIND) { const o = { w: PW, d: PD, ...k }; lay(house({ ...o, near: true }).geometry(), k.near, "homes", true); lay(house({ ...o, near: false }).geometry(), k.far, "homes-far", false); }
  lay(rising(PW, PD).geometry(), up, "going-up", true);

  // the other roads, and the ones across
  const flat = (x0, x1, za, zb, y) => { const geo = new THREE.PlaneGeometry(x1 - x0, zb - za); geo.rotateX(-Math.PI / 2); geo.translate((x0 + x1) / 2, y, -(za + zb) / 2); const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getZ(i)); const m = new THREE.Mesh(geo, roadMat); m.receiveShadow = true; m.userData.far = true; m.name = "road"; g.add(m); };
  for (let k = -3; k <= 3; k++) if (k) flat(mid - 700, mid + 700, k * pitch - RW - 1, k * pitch - 1, -0.03);
  cross.forEach((x) => flat(x - 10, x + 10, -3.4 * pitch, 3.4 * pitch, -0.04));

  // poles along our road, on the far side, and the wires between them, hanging as wires do
  const zp = road[0] - 1.2, poles = [], wires = [];
  for (const [z, from, look] of [[zp, mid - 4 * SPAN + 40, 0], [zp + pitch, mid - 3.5 * SPAN + 12, 0], [zp - pitch, mid - 3.5 * SPAN - 8, 0]]) {
    for (let i = 0; i < 8; i++) {
      const x = from + i * SPAN; poles.push([new THREE.Matrix4().makeRotationY(look + Math.PI).setPosition(x, 0, -z), "#ffffff", 0]);
      if (i < 7) for (const o of [-2.4, 0, 2.4]) for (let s = 0; s < 12; s++) for (const t of [s / 12, (s + 1) / 12]) wires.push(x + t * SPAN, POLE - 0.95 - 2.6 * 4 * t * (1 - t), -z + o);
    }
  }
  lay(pole().geometry(), poles, "poles", true);
  const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute(wires, 3));
  const wl = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: "#26292b", transparent: true, opacity: 0.4 })); wl.userData.far = true; wl.name = "wires"; g.add(wl);
  // street trees, outside the footpath, never before our own gate
  for (let i = -5; i <= 5; i++) { const x = mid + i * 47 + 20; if (Math.abs(x - mid) > 44) trees.push([x, road[0] - 3.5, 0.75 + 0.3 * r()]); }
  return { group: g, trees, edge: reach };
}
