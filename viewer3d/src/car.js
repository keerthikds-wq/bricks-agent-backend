// The family hatchback under the porch: pressed steel with soft edges, real wheel arches,
// glass set into the doors, lamps, plates and mirrors. No maker's badge.
//
// The nose points at +z. Everything is drawn from the side view first (z, y in feet), pulled
// out to the width, then pressed: narrower at both ends, bowed bumpers, leaning in above the belt.
import * as THREE from "three";
import { block, turned, bar, sheet, soften } from "./kit.js";

// the colours cars on an Indian street really are: mostly white and silver
export const BODY = ["#e9e9e5", "#8f2f1d", "#b4b8bb", "#3a3f46", "#e9e9e5", "#2d4a68"];

const tris = (pts) => THREE.ShapeUtils.triangulateShape(pts.map(([z, y]) => new THREE.Vector2(z, y)), []);
const smooth = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

/** A side view pulled out to `hw` each way with a rounded edge `r`, every point then passed through `press`. */
function pressed(side, hw, r, press, across = 6) {
  const n = side.length, P = { pos: [], nor: [], uv: [], idx: [] };
  // which way is out, along the outline
  let area = 0; for (let i = 0; i < n; i++) { const a = side[i], b = side[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
  const sg = area > 0 ? 1 : -1, out = side.map((q, i) => {
    const a = side[(i + n - 1) % n], b = side[(i + 1) % n], n1 = [q[1] - a[1], a[0] - q[0]], n2 = [b[1] - q[1], q[0] - b[0]], l1 = Math.hypot(...n1) || 1, l2 = Math.hypot(...n2) || 1;
    const m = [n1[0] / l1 + n2[0] / l2, n1[1] / l1 + n2[1] / l2], l = Math.hypot(...m) || 1; return [(sg * m[0]) / l, (sg * m[1]) / l];
  });
  const rings = [];
  for (let k = 0; k <= 3; k++) { const a = (k / 3) * (Math.PI / 2); rings.push([-hw + r - r * Math.cos(a), r - r * Math.sin(a)]); }
  for (let k = 1; k < across; k++) rings.push([-hw + r + ((2 * (hw - r)) * k) / across, 0]);
  for (let k = 3; k >= 0; k--) { const a = (k / 3) * (Math.PI / 2); rings.push([hw - r + r * Math.cos(a), r - r * Math.sin(a)]); }
  for (const [x, inset] of rings) for (let i = 0; i < n; i++) { const q = press(x, side[i][1] - out[i][1] * inset, side[i][0] - out[i][0] * inset); P.pos.push(...q); P.nor.push(0, 1, 0); P.uv.push(q[2], q[1]); }
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + ((i + 1) % n), c = a + n, e = b + n; P.idx.push(a, b, c, b, e, c); }
  const last = (rings.length - 1) * n;
  for (const [a, b, c] of tris(side)) { P.idx.push(a, c, b, last + a, last + b, last + c); }
  // inside out? a closed skin holds a positive volume
  let vol = 0; const v = (i) => [P.pos[i * 3], P.pos[i * 3 + 1], P.pos[i * 3 + 2]];
  for (let t = 0; t < P.idx.length; t += 3) { const [a, b, c] = [v(P.idx[t]), v(P.idx[t + 1]), v(P.idx[t + 2])]; vol += a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); }
  if (vol < 0) for (let t = 0; t < P.idx.length; t += 3) [P.idx[t + 1], P.idx[t + 2]] = [P.idx[t + 2], P.idx[t + 1]];
  return soften(P);
}
/** A flat pane from its corners in the side view, on a skin `x(y, z)`; `s` is the side of the car. */
function pane(pts, x, s) {
  const P = { pos: [], nor: [], uv: [], idx: [] };
  for (const [z, y] of pts) { P.pos.push(s * x(y, z), y, z); P.nor.push(s, 0, 0); P.uv.push(z, y); }
  let area = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
  for (const [a, b, c] of tris(pts)) { if (s * area > 0) P.idx.push(a, c, b); else P.idx.push(a, b, c); }
  return soften(P);
}

export function car(K, { w, d, x = 0, z = 0 }) {
  const h = d / 2, hw = w / 2 - 0.05, body = BODY[Math.abs(Math.round(x * 7 + z * 13 + d * 31)) % BODY.length], R = 1.0, ARCH = 1.2, WZ = [0.65 * h, -0.62 * h];
  // pressed: both ends drawn in, the bumpers bowed
  const plan = (t) => 1 - 0.13 * smooth(0.62, 1, Math.abs(t)) , bow = (px, t) => Math.sign(t) * 0.55 * smooth(0.55, 1, Math.abs(t)) * Math.min(1.2, Math.abs(px / hw)) ** 3;
  const swell = (y) => 1 - 0.045 * Math.abs((y - 2.2) / 1.4) ** 2;
  const press = (px, y, pz) => { const t = pz / h; return [px * plan(t) * swell(y), y + 0.07 * (1 - (px / hw) ** 2) * smooth(2.4, 3, y), pz - bow(px, t)]; };
  const arch = (zc) => { const o = [], a0 = Math.asin((0.74 - R) / ARCH); for (let k = 0; k <= 14; k++) { const a = Math.PI - a0 - ((Math.PI - 2 * a0) * k) / 14; o.push([zc + ARCH * Math.cos(a), R + ARCH * Math.sin(a)]); } return o; };
  const low = [
    [0.965 * h, 0.78], [0.99 * h, 1.05], [h, 1.45], [0.995 * h, 1.85], [0.975 * h, 2.15], [0.935 * h, 2.42], [0.88 * h, 2.6], [0.76 * h, 2.8], [0.62 * h, 2.97], [0.47 * h, 3.12], [0.3 * h, 3.18], [0, 3.24],
    [-0.3 * h, 3.3], [-0.6 * h, 3.36], [-0.86 * h, 3.36], [-0.945 * h, 3.24], [-0.965 * h, 2.9], [-0.972 * h, 2.4], [-0.985 * h, 2.1], [-h, 1.8], [-0.995 * h, 1.3], [-0.97 * h, 0.82],
    ...arch(WZ[1]), ...arch(WZ[0]),
  ];
  K.add("paint", body, pressed(low, hw, 0.2, press));

  // the cabin: body colour, leaning in to the roof, the glass set on it
  const lean = (y) => 0.93 - 0.235 * smooth(3.0, 5.1, y) * 1.15, cab = [[0.5 * h, 3.0], [0.43 * h, 3.3], [0.3 * h, 3.92], [0.2 * h, 4.4], [0.13 * h, 4.66], [0.03 * h, 4.82], [-0.14 * h, 4.9], [-0.36 * h, 4.87], [-0.56 * h, 4.76], [-0.655 * h, 4.64], [-0.72 * h, 4.4], [-0.82 * h, 3.86], [-0.9 * h, 3.36], [-0.91 * h, 3.0]];
  const cabPress = (px, y, pz) => [px * lean(y), y + 0.05 * (1 - (px / hw) ** 2) * smooth(4.4, 4.8, y), pz - 0.22 * Math.sign(pz) * Math.min(1, Math.abs(px / hw)) ** 2.4 * smooth(0.2, 0.6, Math.abs(pz / h))];
  K.add("paint", body, pressed(cab, hw, 0.16, cabPress));
  const GLASS = "#171c21", skin = (y) => hw * lean(y) + 0.012;
  for (const s of [-1, 1]) {
    K.add("screen", GLASS, pane([[0.375 * h, 3.36], [0.18 * h, 4.3], [0.11 * h, 4.5], [0.02 * h, 4.6], [-0.15 * h, 4.64], [-0.15 * h, 3.4]], skin, s));
    K.add("screen", GLASS, pane([[-0.19 * h, 3.41], [-0.19 * h, 4.64], [-0.38 * h, 4.6], [-0.52 * h, 4.48], [-0.62 * h, 4.1], [-0.66 * h, 3.72], [-0.6 * h, 3.46]], skin, s));
  }
  const slope = (a, b, up) => sheet((u, v) => { const y = a[1] + (b[1] - a[1]) * v, pz = a[0] + (b[0] - a[0]) * v, k = u * 2 - 1, half = hw * lean(y) - 0.24 - 0.1 * v, q = cabPress((k * half) / lean(y), y, pz); return [q[0], q[1] + 0.03, q[2] + up * 0.045]; }, 10, 6);
  const front = slope([0.445 * h, 3.24], [0.14 * h, 4.62], 1), back = slope([-0.885 * h, 3.5], [-0.69 * h, 4.52], -1);
  for (let t = 0; t < back.idx.length; t += 3) [back.idx[t + 1], back.idx[t + 2]] = [back.idx[t + 2], back.idx[t + 1]];
  soften(back);
  // both ways round: a pane is never see-through because of which side it was drawn from
  for (const P of [front, back]) { const n = P.idx.length; let up = 0; for (let i = 1; i < P.nor.length; i += 3) up += P.nor[i]; if (up < 0) { for (let t = 0; t < n; t += 3) [P.idx[t + 1], P.idx[t + 2]] = [P.idx[t + 2], P.idx[t + 1]]; soften(P); } K.add("screen", GLASS, P); }

  // under it: dark, so the arches and the gap below the sills read as shadow
  K.add("dark", "#0d0d0e", block(2 * hw - 1.5, 1.5, 1.84 * h, 0.1), 0, 1.45, 0);
  for (const s of [-1, 1]) for (const zc of WZ) {
    const at = s * (hw - 0.47), turn = s * -90;
    K.add("dark", "#17181a", turned([[0.64, -0.3], [0.94, -0.3], [R, -0.2], [R, 0.2], [0.94, 0.3], [0.64, 0.3]], 26), at, R, zc, 0, 0, 90);
    K.add("dark", "#101112", turned([[0.66, 0.05], [0, 0.05]], 20), at, R, zc, 0, 0, turn);
    K.add("paint", "#aeb3b8", turned([[0.67, 0.2], [0.67, 0.29], [0.62, 0.27], [0.56, 0.12]], 26), at, R, zc, 0, 0, turn);
    K.add("paint", "#aeb3b8", turned([[0.17, 0.12], [0.13, 0.24], [0, 0.24]], 14), at, R, zc, 0, 0, turn);
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 + 0.3, X = at + s * 0.18; K.add("paint", "#aeb3b8", bar([X, R + Math.sin(a) * 0.1, zc + Math.cos(a) * 0.1], [X + s * 0.03, R + Math.sin(a) * 0.62, zc + Math.cos(a) * 0.62], 0.085, 0.07, 6)); }
  }
  for (const s of [-1, 1]) {
    // door gaps, a handle on each door, the black sill, the mirror
    const X = (y, pz) => s * (hw * plan(pz / h) * swell(y) + 0.016);
    for (const t of [0.33, -0.17]) for (let k = 0; k < 5; k++) { const y0 = 0.95 + k * 0.44, y1 = y0 + 0.44; K.add("dark", "#1a1b1c", bar([X(y0, t * h), y0, t * h], [X(y1, t * h), y1, t * h], 0.014, 0.014, 4)); }
    for (const t of [-0.09, -0.46]) K.add("paint", body, block(0.07, 0.09, 0.42, 0.03), X(2.82, t * h) + s * 0.02, 2.82, t * h);
    K.add("dark", "#17181a", block(0.1, 0.2, 0.62 * h, 0.04), s * (hw - 0.06), 0.8, 0.015 * h);
    K.add("dark", "#17181a", bar([s * (hw - 0.3), 3.3, 0.36 * h], [s * (hw + 0.12), 3.42, 0.35 * h], 0.05, 0.05, 6));
    K.add("paint", body, block(0.42, 0.34, 0.24, 0.1, 2), s * (hw + 0.2), 3.5, 0.35 * h, 0, s * 8);
    // lamps, wrapped round the corners
    K.add("dark", "#22262a", block(1.3, 0.34, 0.5, 0.1, 2), s * (hw - 0.98), 2.16, h - 0.52, -16, s * 24, s * 5);
    K.add("ceramic", "#eef2f4", block(1.12, 0.21, 0.5, 0.07, 2), s * (hw - 0.98), 2.16, h - 0.495, -16, s * 24, s * 5);
    K.add("paint", "#8d1713", block(0.62, 0.86, 0.34, 0.1, 2), s * (hw - 0.68), 2.74, -0.966 * h + 0.24, 0, s * -18);
    K.add("dark", "#17181a", block(0.5, 0.22, 0.2, 0.06), s * (hw - 1.05), 1.18, h - 0.36, 0, s * 18);
  }
  // the grille, the air dam, the plates with their letters too far off to read
  K.add("dark", "#121314", block(2.4, 0.24, 0.16, 0.06), 0, 2.1, 0.985 * h - 0.05); K.add("paint", "#c4c8cb", block(2.3, 0.045, 0.05, 0.015), 0, 2.1, 0.985 * h + 0.03);
  K.add("dark", "#121314", block(2.7, 0.46, 0.2, 0.08), 0, 1.14, h - 0.09); K.add("dark", "#17181a", block(3.4, 0.5, 0.2, 0.08), 0, 1.1, -h + 0.1);
  for (const [y, zz, s] of [[1.62, h + 0.02, 1], [2.32, -0.98 * h - 0.02, -1]]) {
    K.add("ceramic", "#f4f4ef", block(1.62, 0.36, 0.05, 0.02), 0, y, zz);
    for (let k = 0; k < 9; k++) if (k !== 2 && k !== 5) K.add("dark", "#1b1c1d", block(0.085, 0.18, 0.02, 0.005), -0.62 + k * 0.155, y, zz + s * 0.03);
  }
}
