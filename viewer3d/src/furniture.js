// The pieces that stand in the rooms (Utils/furnish decides which, and where).
// Each is modelled in its own frame: x across, z toward whoever faces it, y up from the
// floor, its back at −d/2. Sizes come from the plan, so a 5' bed is 5' wide.
import { block, bend, cushion, pillow, turned, bar, sheet } from "./kit.js";

const WALNUT = "#8a5a38", OAK = "#b98a5c", DARK = "#4a2f20", LINEN = "#d9d0c1", CREAM = "#ece5d8", TAN = "#a5532c", BRASS = "#b08a4c", BLACK = "#1d1c1b", SAND = "#c2a684", CLAY = "#bb8a68", RUST = "#b0683f", OLIVE = "#7d7a52", WHITE = "#f4f2ec";

const leg = (K, x, z, h, r = 0.075, lean = 0.12, c = WALNUT) => K.add("wood", c, bar([x + Math.sign(x) * lean, 0, z + Math.sign(z) * lean], [x, h, z], r * 0.62, r, 8));

/** One long arching leaf, folded along its rib. */
const leaf = (len, wide, rise, droop) => sheet((u, v) => { const a = v * len, w = wide * Math.sin(Math.PI * Math.min(1, v * 0.94 + 0.06)) ** 0.75 * (u - 0.5); return [w, rise * v - droop * v * v + Math.abs(w) * 0.32, a * (1 - 0.18 * v)]; }, 2, 6);
/** A pot of broad leaves, each from the crown at its own angle and age. */
export function foliage(K, h, spread, n, seed = 1, y0 = 0) {
  for (let i = 0; i < n; i++) {
    const q = (i + 0.5) / n, a = i * 137.5 + seed * 40, up = 1 - q * 0.75, L = spread * (0.75 + 0.45 * ((i * 7 + seed) % 5) / 5);
    const top = y0 + (h - y0) * (0.45 + 0.4 * up), g = ["#5f7d45", "#4e6f3c", "#6d8a4e", "#587a48"][i % 4], R = (a * Math.PI) / 180, s = 0.1 + 0.1 * q;
    K.add("wood", "#5b6b3a", bar([0, y0, 0], [Math.sin(R) * s, top * 0.72, Math.cos(R) * s], 0.03, 0.018, 5));
    K.add("leaf", g, leaf(L, L * 0.34, (h - top) * 1.5 + 0.5, 0.35 + q * 1.3), Math.sin(R) * s, top * 0.72, Math.cos(R) * s, -26 * up, a, 0);
  }
}
/** A slender indoor tree: a forked stem and sprays of small leaves. */
function sprigs(K, y, h, n, seed, spread = 0.5, cx = 0, cz = 0) {
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + seed, t = 0.4 + 0.6 * ((i * 5 + seed) % 7) / 7, x = Math.cos(a) * spread * t, z = Math.sin(a) * spread * t;
    K.add("wood", "#6b5436", bar([cx, y, cz], [cx + x, y + h * (0.7 + 0.3 * t), cz + z], 0.016, 0.008, 4));
    for (let k = 0; k < 5; k++) { const q = 0.45 + k * 0.13; K.add("leaf", ["#7f8f55", "#94a062", "#6c7f47"][k % 3], leaf(0.24, 0.1, 0.08, 0.1), cx + x * q, y + h * (0.7 + 0.3 * t) * q, cz + z * q, -20, a * 57 + k * 97, 0); }
  }
}
const pot = (r, h) => turned([[0, 0], [r * 0.72, 0], [r * 0.9, h * 0.3], [r, h * 0.82], [r * 0.98, h], [r * 0.86, h], [r * 0.82, h * 0.88], [0, h * 0.88]], 24);
const vase = (r, h) => turned([[0, 0], [r * 0.6, 0], [r, h * 0.35], [r * 0.85, h * 0.62], [r * 0.34, h * 0.82], [r * 0.42, h], [r * 0.3, h], [r * 0.26, h * 0.8]], 22);
function lamp(K, x, y, z, s = 1) {
  K.add("clay", "#8d8172", turned([[0, 0], [0.24 * s, 0], [0.33 * s, 0.22 * s], [0.3 * s, 0.6 * s], [0.1 * s, 0.86 * s], [0.05 * s, 1.0 * s]], 20), x, y, z);
  K.add("shade", "#fff1d8", turned([[0.5 * s, 0.95 * s], [0.38 * s, 1.75 * s]], 24), x, y, z);
}
const books = (K, x, y, z, n, seed = 0) => { let q = y; for (let i = 0; i < n; i++) { const t = 0.09 + 0.03 * ((i + seed) % 3); K.add("matt", ["#e6ddcd", "#5a4436", "#a3603a", "#6f7862"][(i + seed) % 4], block(0.85 - i * 0.06, t, 0.62 - i * 0.04, 0.015), x, q + t / 2, z, 0, i * 9 - 6, 0); q += t; } };
/** Doors or drawer fronts across a cabinet, a shadow gap between each. */
function fronts(K, w, h, z, y, n, c, slot = "wood", pull = true) {
  const fw = w / n;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + fw * (i + 0.5);
    K.add(slot, c, block(fw - 0.025, h - 0.03, 0.07, 0.012), x, y + h / 2, z);
    if (pull) { const side = n === 1 ? 1 : i % 2 ? -1 : 1; if (h > w / n) K.add("metal", BRASS, block(0.035, Math.min(1, h * 0.35), 0.05, 0.012), x + side * (fw / 2 - 0.13), y + h * 0.52, z + 0.07); else K.add("metal", BRASS, block(Math.min(0.7, fw * 0.4), 0.035, 0.05, 0.012), x, y + h - 0.16, z + 0.07); }
  }
}

export const PIECES = {
  bed(K, p) {
    const { w, d } = p, b = -d / 2;
    K.add("wood", WALNUT, block(w + 0.1, 0.55, d - 0.25, 0.05), 0, 0.62, 0.1);
    for (const x of [-1, 1]) for (const z of [-1, 1]) K.add("wood", DARK, block(0.2, 0.36, 0.2, 0.02), x * (w / 2 - 0.3), 0.18, z * (d / 2 - 0.5));
    // a channelled, padded headboard
    const n = Math.round(w / 0.72), cw = (w + 0.3) / n;
    for (let i = 0; i < n; i++) K.add("fabric", "#b9a88f", cushion(cw, 3, 0.24, { r: 0.09, puff: 0.03, seed: i }), -(w + 0.3) / 2 + cw * (i + 0.5), 2.15, b + 0.16);
    K.add("cloth", WHITE, block(w - 0.06, 0.72, d - 0.45, 0.17, 3), 0, 1.24, 0.18);
    // the quilt: turned back at the top, hanging a little past the mattress, creased where it lies
    const L = d * 0.64, q0 = d / 2 - L / 2 + 0.03;
    K.add("cloth", CREAM, bend(block(w + 0.22, 0.62, L, 0.15, 2, 9), (x, y, z) => { const e = Math.abs(x) / (w / 2 + 0.11); return [x + 0.02 * Math.sin(z * 5 + x), y + (y > 0 ? 0.035 * Math.sin(x * 3.1 + z * 1.7) * Math.cos(z * 2.6 - x) + 0.04 * (1 - e * e) : -0.05 * Math.sin(z * 4 + 1)), z + 0.02 * Math.sin(x * 4)]; }), 0, 1.37, q0);
    K.add("cloth", WHITE, bend(block(w + 0.24, 0.16, 0.85, 0.07, 2, 6), (x, y, z) => [x, y + 0.02 * Math.sin(x * 4 + z * 3), z]), 0, 1.71, q0 - L / 2 + 0.36);
    K.add("fabric", "#b08d6b", bend(block(w + 0.3, 0.68, 1.5, 0.1, 2, 7), (x, y, z) => [x, y + (y > 0 ? 0.03 * Math.sin(x * 5 + z * 2) : 0), z + 0.05 * Math.sin(x * 2.2)]), 0, 1.47, d / 2 - 1.15);
    const pw = Math.min(2.4, w / 2 - 0.15), two = w > 4.2 ? [-1, 1] : [0];
    for (const s of two) { K.add("cloth", WHITE, pillow(pw, 1.5, 0.62, s + 2), s * (w / 4), 2.18, b + 0.7, -28); K.add("cloth", "#e3d6c2", pillow(pw * 0.86, 1.25, 0.55, s + 4), s * (w / 4), 2.08, b + 1.12, -40); }
    K.add("fabric", RUST, pillow(1.35, 0.95, 0.42, 9), 0.1, 1.98, b + 1.55, -48, 4);
  },
  sofa(K, p) {
    const { w, d } = p, n = w > 5.6 ? 3 : 2, aw = 0.55, iw = w - 2 * aw, cw = iw / n;
    for (const x of [-1, 1]) for (const z of [-1, 1]) leg(K, x * (w / 2 - 0.35), z * (d / 2 - 0.35), 0.42, 0.08, 0.04, OAK);
    K.add("fabric", LINEN, block(w - 0.06, 0.5, d - 0.14, 0.07, 2), 0, 0.66, 0);
    for (const s of [-1, 1]) K.add("fabric", LINEN, bend(block(aw, 1.62, d - 0.02, 0.16, 3, 3), (x, y, z) => [x + (y > 0 ? 0.03 * Math.cos(z * 1.6) * Math.sign(x) : 0), y, z]), s * (w / 2 - aw / 2), 1.25, 0);
    K.add("fabric", LINEN, block(iw + 0.1, 1.95, 0.5, 0.16, 3), 0, 1.42, -d / 2 + 0.27);
    for (let i = 0; i < n; i++) {
      const x = -iw / 2 + cw * (i + 0.5);
      K.add("fabric", LINEN, cushion(cw - 0.02, 0.52, d - 0.72, { r: 0.13, puff: 0.09, seed: i + 1 }), x, 1.15, 0.3);
      K.add("fabric", LINEN, cushion(cw - 0.04, 0.58, 1.45, { r: 0.17, puff: 0.13, seed: i + 5 }), x, 2.02, -d / 2 + 0.83, 78);
    }
    K.add("fabric", OLIVE, pillow(1.45, 1.4, 0.5, 3), -iw / 2 + 0.72, 2.02, -d / 2 + 1.3, -20, 14);
    K.add("fabric", SAND, pillow(1.25, 1.2, 0.45, 5), -iw / 2 + 1.5, 1.92, -d / 2 + 1.52, -26, -8, 6);
    K.add("fabric", RUST, pillow(1.4, 1.35, 0.5, 7), iw / 2 - 0.72, 2.0, -d / 2 + 1.32, -20, -14);
    // a throw over one arm
    const ax = -(w / 2 - aw / 2), W = 1.25;
    K.add("fabric", RUST, sheet((u, v) => { const t = v * 3.1 - 1.05, over = aw / 2 + 0.06, y = t < 0 ? 2.1 + t : t < 2 * over ? 2.1 + 0.03 : 2.1 - (t - 2 * over), x = t < 0 ? over : t < 2 * over ? over - t : -over - 0.02; return [ax + x + 0.02 * Math.sin(u * 14), y + 0.01 * Math.sin(u * 9 + v * 4), (u - 0.5) * W + 0.55 + 0.05 * Math.sin(v * 5)]; }, 10, 14, W, 3));
  },
  armchair(K, p) {
    const { w, d } = p, hw = w / 2 - 0.12, f = d / 2 - 0.2, b = -d / 2 + 0.25;
    for (const s of [-1, 1]) {
      K.add("wood", OAK, bar([s * hw, 0, f + 0.12], [s * hw, 1.95, f - 0.12], 0.055, 0.08, 8)); K.add("wood", OAK, bar([s * hw, 0, b - 0.2], [s * hw, 1.86, b + 0.25], 0.055, 0.08, 8));
      K.add("wood", OAK, bend(block(0.24, 0.11, d - 0.25, 0.05, 2, 4), (x, y, z) => [x * (1 + 0.18 * z), y + 0.06 * z, z]), s * hw, 1.95, 0);
      K.add("wood", OAK, block(0.1, 0.2, d - 0.7, 0.03), s * hw, 1.0, 0, 6);
    }
    for (const z of [f - 0.05, b + 0.12]) K.add("wood", OAK, block(2 * hw, 0.17, 0.1, 0.03), 0, 1.02 + (z > 0 ? 0.06 : -0.06), z);
    K.add("leather", TAN, cushion(2 * hw - 0.2, 0.42, d - 0.6, { r: 0.14, puff: 0.07 }), 0, 1.3, 0.1, 5);
    K.add("leather", TAN, cushion(2 * hw - 0.2, 0.42, 1.75, { r: 0.15, puff: 0.09, seed: 3 }), 0, 2.15, b + 0.1, 72);
  },
  chair(K, p) {
    const { w, d } = p, a = w / 2 - 0.12, b = d / 2 - 0.14;
    for (const s of [-1, 1]) { K.add("wood", WALNUT, bar([s * a, 0, b], [s * (a - 0.06), 1.4, b - 0.05], 0.045, 0.065, 8)); K.add("wood", WALNUT, bar([s * a, 0, -b - 0.05], [s * (a - 0.02), 2.85, -b - 0.12], 0.045, 0.05, 8)); }
    K.add("wood", WALNUT, block(w - 0.24, 0.14, d - 0.28, 0.04), 0, 1.36, 0);
    K.add("fabric", "#cdbfa8", cushion(w - 0.14, 0.24, d - 0.2, { r: 0.09, puff: 0.05 }), 0, 1.5, 0.02);
    K.add("wood", WALNUT, sheet((u, v) => [(u - 0.5) * (w - 0.16), 2.25 + v * 0.62, -b - 0.1 - 0.12 * Math.sin(u * Math.PI)], 8, 2, w, 0.6)); K.add("wood", WALNUT, sheet((u, v) => [(0.5 - u) * (w - 0.16), 2.25 + v * 0.62, -b - 0.16 - 0.12 * Math.sin(u * Math.PI)], 8, 2, w, 0.6));
    K.add("wood", WALNUT, bend(block(w - 0.12, 0.07, 0.1, 0.03, 1, 6), (x, y, z) => [x, y, z - 0.12 * Math.cos((x / (w - 0.12)) * Math.PI)]), 0, 2.88, -b - 0.13);
  },
  table(K, p) {
    const { w, d, h } = p;
    K.add("wood", WALNUT, bend(block(w, 0.14, d, 0.06, 2, 6), (x, y, z) => [x * (1 - 0.035 * (2 * z / d) ** 2), y, z * (1 - 0.05 * (2 * x / w) ** 2)]), 0, h - 0.07, 0);
    for (const s of [-1, 1]) { K.add("wood", DARK, turned([[0, 0], [0.62, 0], [0.58, 0.1], [0.3, 0.55], [0.26, h - 0.6], [0.5, h - 0.14]], 22, 0.55, 1.15), s * w * 0.29, 0, 0); }
    K.add("fabric", CREAM, bend(block(w * 0.82, 0.014, 0.95, 0.006, 1, 6), (x, y, z) => [x, y + 0.004 * Math.sin(x * 9), z]), 0, h + 0.01, 0);
    K.add("clay", "#d9cdbb", vase(0.26, 0.85), 0.05, h + 0.02, 0); sprigs(K, h + 0.7, 1.1, 7, 2, 0.6);
    const n = w > 5 ? 3 : 2, q = w > 5 ? 1.75 : 0.92;
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const x = n === 3 ? (i - 1) * q : (i ? q : -q), z = s * (d / 2 - 0.48); K.add("ceramic", WHITE, turned([[0, 0], [0.24, 0], [0.4, 0.05], [0.41, 0.065], [0.24, 0.025], [0, 0.02]], 22), x, h + 0.01, z); K.add("ceramic", "#c9a98a", turned([[0, 0.02], [0.13, 0.02], [0.24, 0.12], [0.23, 0.13], [0.1, 0.05], [0, 0.045]], 18), x, h + 0.01, z); K.add("glass", "#ffffff", turned([[0.08, 0], [0.105, 0.36]], 12), x + 0.5, h + 0.01, z - s * 0.2); }
  },
  coffee(K, p) {
    const { w, d, h } = p;
    K.add("wood", WALNUT, turned([[0, h - 0.17], [0.92, h - 0.17], [0.99, h - 0.12], [1, h - 0.05], [0.97, h], [0, h]], 40, w / 2, d / 2));
    for (const s of [-1, 1]) K.add("wood", DARK, turned([[0, 0], [0.5, 0], [0.5, h - 0.16]], 24, 1, 0.9), s * w * 0.24, 0, s * 0.05);
    K.add("clay", "#d8c4aa", vase(0.3, 0.72), w * 0.14, h, -0.1); sprigs(K, h + 0.6, 0.95, 8, 4, 0.55, w * 0.14, -0.1);
    books(K, -w * 0.2, h, 0.1, 3); K.add("clay", OAK, turned([[0, 0], [0.12, 0], [0.26, 0.14], [0.24, 0.15], [0.1, 0.03], [0, 0.03]], 18), -w * 0.2, h + 0.34, 0.1);
  },
  side(K, p) {
    const r = Math.min(p.w, p.d) / 2, h = p.h;
    K.add("stone", "#d9cbb6", turned([[0, h - 0.12], [r, h - 0.12], [r, h - 0.02], [r - 0.02, h], [0, h]], 30)); K.add("wood", DARK, turned([[0, 0], [r * 0.6, 0], [r * 0.6, h - 0.12]], 26));
    lamp(K, 0, h, 0, 0.95);
  },
  tvunit(K, p) {
    const { w, d, h } = p, b = -d / 2;
    K.add("wood", WALNUT, block(w, h - 0.55, d - 0.1, 0.04), 0, 0.5 + (h - 0.55) / 2, 0); fronts(K, w - 0.06, h - 0.68, d / 2 - 0.02, 0.56, Math.max(2, Math.round(w / 1.7)), WALNUT, "wood", false);
    K.add("dark", BLACK, block(w - 0.7, 0.5, d - 0.5, 0.02), 0, 0.25, -0.1);
    K.add("stone", "#cbbba4", block(w + 0.08, 0.08, d + 0.02, 0.02), 0, h, 0);
    // the wall behind: ribbed timber either side of the screen
    if (w > 4.6 && !p.bare) for (const s of [-1, 1]) for (let i = 0; i < 7; i++) K.add("wood", WALNUT, block(0.12, 7.9 - h, 0.13, 0.02), s * (w / 2 + 0.05 - i * 0.2), h + (7.9 - h) / 2, b + 0.06);
    const sw = Math.min(4.4, w - (w > 4.6 ? 2.9 : 0.6)) || 3;
    K.add("dark", "#0c0d0f", block(Math.max(2.8, sw), Math.max(2.8, sw) * 0.565, 0.12, 0.03), 0, h + 2.05, b + 0.14); K.add("screen", "#0a0d12", block(Math.max(2.8, sw) - 0.08, Math.max(2.8, sw) * 0.565 - 0.08, 0.02, 0.005), 0, h + 2.05, b + 0.205);
    books(K, -w * 0.33, h + 0.04, 0.1, 2, 1); K.add("clay", "#6d655b", vase(0.2, 0.62), w * 0.36, h + 0.04, 0.05); K.add("clay", CLAY, vase(0.15, 0.4), w * 0.29, h + 0.04, 0.16);
  },
  nightstand(K, p) {
    const { w, d, h } = p;
    K.add("wood", WALNUT, block(w, h - 0.45, d, 0.04), 0, 0.45 + (h - 0.45) / 2, 0); fronts(K, w - 0.08, h - 0.6, d / 2, 0.52, 1, WALNUT);
    for (const x of [-1, 1]) for (const z of [-1, 1]) leg(K, x * (w / 2 - 0.15), z * (d / 2 - 0.15), 0.46, 0.05, 0.02);
    lamp(K, 0, h, -0.12, 0.82); K.add("matt", "#e6ddcd", block(0.5, 0.08, 0.36, 0.012), 0.3, h + 0.04, 0.38, 0, 14);
  },
  wardrobe(K, p) {
    const { w, d, h } = p, n = Math.max(2, Math.round(w / 1.6));
    K.add("dark", "#2a211b", block(w - 0.1, 0.25, d - 0.2, 0.02), 0, 0.125, -0.05); K.add("wood", WALNUT, block(w, h - 0.25, d - 0.06, 0.03), 0, 0.25 + (h - 0.25) / 2, -0.03);
    const top = h > 6.8 ? 1.4 : 0; fronts(K, w - 0.06, h - 0.35 - top, d / 2 - 0.01, 0.3, n, "#c9b99f", "gloss"); if (top) fronts(K, w - 0.06, top - 0.02, d / 2 - 0.01, h - top - 0.03, n, "#c9b99f", "gloss", false);
  },
  dresser(K, p) { PIECES.nightstand(K, p); },
  rug(K, p) {
    const { w, d } = p;
    K.add("rug", "#8d6a4a", block(w, 0.05, d, 0.02), 0, 0.03, 0); K.add("rug", "#d6c4a8", block(w - 0.5, 0.05, d - 0.5, 0.02), 0, 0.036, 0); K.add("rug", "#8d6a4a", block(w - 0.78, 0.05, d - 0.78, 0.02), 0, 0.04, 0); K.add("rug", "#c4ab89", block(w - 0.92, 0.055, d - 0.92, 0.02), 0, 0.043, 0);
    const n = Math.round(d * 5); for (const s of [-1, 1]) for (let i = 0; i < n; i++) K.add("rug", "#d6c4a8", block(0.24, 0.02, 0.05, 0.008), s * (w / 2 + 0.1), 0.02, -d / 2 + (d * (i + 0.5)) / n, 0, ((i * 37) % 13) - 6);
  },
  plant(K, p) { K.add("clay", ["#c3a489", "#8b7b6a", "#b98b68"][Math.abs(Math.round(p.x * 3)) % 3], pot(0.62, 1.25)); K.add("matt", "#3b2a1e", turned([[0, 1.1], [0.52, 1.12]], 18)); foliage(K, p.h, 1.35, 12, Math.round(p.x + p.z), 1.05); },
  planter(K, p) { K.add("clay", CLAY, block(p.w, 1.2, p.d, 0.06), 0, 0.6, 0); foliage(K, 2.6, 0.9, 10, 3, 1.1); },
  counter(K, p) {
    const { w, d, h, role } = p;
    K.add("dark", "#26221e", block(w - 0.04, 0.32, d - 0.35, 0.02), 0, 0.16, -0.12);
    K.add("gloss", "#cbbfa9", block(w, h - 0.46, d - 0.12, 0.02), 0, 0.32 + (h - 0.46) / 2, -0.06);
    fronts(K, w - 0.02, 0.62, d / 2 - 0.08, h - 0.8, Math.max(1, Math.round(w / 2)), "#d8ccb7", "gloss"); fronts(K, w - 0.02, h - 1.16, d / 2 - 0.08, 0.34, Math.max(2, Math.round(w / 1.5)), WALNUT);
    K.add("granite", "#ffffff", block(w + 0.02, 0.13, d + 0.06, 0.03, 2), 0, h - 0.065, 0.03);
    K.add("tile", "#ffffff", block(w, 1.95, 0.05, 0.01), 0, h + 0.98, -d / 2 + 0.03);
    if (role === "hob") {
      K.add("dark", "#101113", block(2.3, 0.06, 1.35, 0.03), 0, h + 0.03, 0.02);
      for (const x of [-0.62, 0.62]) { K.add("metal", "#55585c", turned([[0, 0.05], [0.22, 0.05], [0.24, 0.1], [0, 0.11]], 18), x, h, 0.02); for (const a of [0, 60, 120]) K.add("dark", BLACK, block(0.85, 0.035, 0.05, 0.01), x, h + 0.14, 0.02, 0, a); }
      K.add("metal", "#c9ccd0", turned([[0, 0.16], [0.4, 0.16], [0.42, 0.62], [0.44, 0.63], [0.42, 0.66], [0.06, 0.74], [0.05, 0.82], [0, 0.83]], 26), -0.62, h, 0.02); K.add("dark", BLACK, block(0.7, 0.07, 0.1, 0.03), -1.32, h + 0.52, 0.02);
      if (w > 5) { K.add("wood", OAK, block(0.95, 1.3, 0.07, 0.03), w / 2 - 0.75, h + 0.62, -d / 2 + 0.2, -9); for (let i = 0; i < 3; i++) K.add("ceramic", ["#efe9dd", "#b98b68", "#8a8f78"][i], turned([[0, 0], [0.17, 0], [0.18, 0.4], [0.15, 0.46], [0.15, 0.5], [0, 0.52]], 18), -w / 2 + 0.4 + i * 0.44, h, -d / 2 + 0.4); }
    } else {
      K.add("metal", "#b9bcbf", block(1.9, 0.05, 1.25, 0.02), 0, h + 0.012, 0.02); K.add("dark", "#5d6165", block(1.66, 0.02, 1.02, 0.008), 0, h + 0.036, 0.02);
      K.add("metal", "#cfd2d4", bar([0, h, -0.72], [0, h + 0.95, -0.72], 0.045)); K.add("metal", "#cfd2d4", bar([0, h + 0.95, -0.74], [0, h + 0.86, -0.1], 0.042, 0.036));
      if (w > 4) { K.add("clay", OAK, turned([[0, 0], [0.2, 0], [0.55, 0.28], [0.52, 0.3], [0.2, 0.06], [0, 0.05]], 22), w / 2 - 0.9, h, 0); for (let i = 0; i < 5; i++) K.add("matt", ["#d98a2b", "#c4502b", "#d9a53b"][i % 3], turned([[0, 0], [0.13, 0.06], [0.16, 0.16], [0.1, 0.28], [0, 0.3]], 12), w / 2 - 0.9 + 0.22 * Math.cos(i * 1.3), h + 0.12, 0.2 * Math.sin(i * 1.3)); }
    }
  },
  uppers(K, p) {
    const { w, d } = p, hood = w > 5.4 ? 2.4 : 0, side = (w - hood) / 2;
    for (const s of hood ? [-1, 1] : [0]) { const sw = hood ? side : w, x = s * (hood / 2 + side / 2); K.at2(x, 0, 0, () => { K.add("gloss", "#d8ccb7", block(sw - 0.02, 2.2, d - 0.08, 0.02), 0, 6, -0.04); fronts(K, sw - 0.04, 2.2, d / 2 - 0.03, 4.9, Math.max(1, Math.round(sw / 1.4)), "#d8ccb7", "gloss", false); K.add("glow", "#ffe2b5", block(sw - 0.4, 0.02, 0.1, 0.005), 0, 4.89, d / 2 - 0.35); }); }
    if (hood) { K.add("metal", "#8f9498", bend(block(2.3, 0.5, d + 0.35, 0.03, 1, 1), (x, y, z) => (y > 0 ? [x * 0.45, y, (z + (d + 0.35) / 2) * 0.55 - (d + 0.35) / 2] : [x, y, z])), 0, 5.2, 0.17); K.add("metal", "#8f9498", block(0.95, 3.9, 0.75, 0.02), 0, 7.4, -d / 2 + 0.38); }
  },
  fridge(K, p) {
    const { w, d, h } = p; K.add("steel", "#a9adb1", block(w, h - 0.12, d - 0.14, 0.05, 2), 0, h / 2 + 0.06, -0.07);
    K.add("steel", "#b9bdc1", block(w - 0.02, h * 0.62, 0.13, 0.05, 2), 0, h * 0.35, d / 2 - 0.08); K.add("steel", "#b9bdc1", block(w - 0.02, h * 0.31, 0.13, 0.05, 2), 0, h * 0.825, d / 2 - 0.08);
    for (const [y, l] of [[h * 0.5, 1.5], [h * 0.76, 0.8]]) K.add("metal", "#5f6468", bar([-w / 2 + 0.2, y - l / 2, d / 2 + 0.08], [-w / 2 + 0.2, y + l / 2, d / 2 + 0.08], 0.035));
  },
  wc(K, p) {
    const b = -p.d / 2;
    // wall-hung bowl, seat, and the flush plate above it
    K.add("ceramic", WHITE, bend(turned([[0, 0.45], [0.3, 0.42], [0.46, 0.75], [0.58, 1.1], [0.6, 1.28], [0, 1.28]], 30, 1, 1.42), (x, y, z) => [x * (z < -0.4 ? 1 + (0.4 + z) * -0.25 : 1), y, Math.max(z, -0.82)]), 0, 0, b + 0.95);
    K.add("ceramic", "#ffffff", bend(turned([[0, 1.29], [0.6, 1.29], [0.62, 1.34], [0.6, 1.39], [0, 1.41]], 30, 1, 1.42), (x, y, z) => [x, y, Math.max(z, -0.78)]), 0, 0, b + 0.95);
    K.add("ceramic", WHITE, block(1.2, 0.95, 0.16, 0.04), 0, 0.85, b + 0.08); K.add("metal", "#c7cacc", block(0.72, 0.46, 0.05, 0.03), 0, 3.1, b + 0.04); K.add("metal", "#c7cacc", bar([0.95, 1.2, b + 0.1], [0.95, 1.9, b + 0.1], 0.035));
  },
  basin(K, p) {
    const { w, d, h } = p, b = -d / 2;
    K.add("wood", WALNUT, block(w, 1.0, d - 0.06, 0.03), 0, h - 0.72, 0); fronts(K, w - 0.04, 0.94, d / 2 - 0.02, h - 1.2, 2, WALNUT); K.add("stone", "#e4dccd", block(w + 0.06, 0.12, d + 0.04, 0.03), 0, h - 0.16, 0);
    K.add("ceramic", WHITE, turned([[0, -0.1], [0.3, -0.1], [0.62, 0.32], [0.64, 0.35], [0.61, 0.36], [0.3, 0], [0, -0.02]], 30, 1, 0.8), 0, h, 0.06); K.add("metal", BRASS, bar([0, h - 0.1, b + 0.22], [0, h + 0.72, b + 0.22], 0.04)); K.add("metal", BRASS, bar([0, h + 0.7, b + 0.22], [0, h + 0.64, b + 0.72], 0.035));
    const mw = Math.min(w - 0.1, 1.9); K.add("dark", BLACK, turned([[0, 0], [mw / 2 + 0.05, 0], [mw / 2 + 0.05, 0.07], [0, 0.07]], 40), 0, h + 2.35, b + 0.02, 90); K.add("mirror", "#ffffff", turned([[mw / 2, 0], [0, 0.001]], 40), 0, h + 2.35, b + 0.1, 90);
    K.add("glow", "#ffe9c8", block(0.12, 0.75, 0.12, 0.05, 2), mw / 2 + 0.35, h + 2.35, b + 0.16);
  },
  shower(K, p) {
    const { w, d } = p; K.add("pane", "#e8f3f1", block(0.035, 6.4, d - 0.3, 0.008), -w / 2, 3.35, 0); K.add("dark", BLACK, block(0.06, 0.06, d - 0.3, 0.01), -w / 2, 6.58, 0); K.add("metal", BRASS, turned([[0, 0], [0.42, 0], [0.42, 0.05], [0, 0.09]], 26), 0, 7, 0); K.add("metal", BRASS, bar([0, 7.05, 0], [0, 7.1, -d / 2 + 0.05], 0.035)); K.add("metal", BRASS, bar([0, 3.6, -d / 2 + 0.08], [0, 7.1, -d / 2 + 0.08], 0.032)); K.add("metal", BRASS, turned([[0, 0], [0.18, 0], [0.18, 0.06], [0, 0.06]], 18), 0, 3.6, -d / 2 + 0.02, 90);
  },
  mandir(K, p) {
    const { w, d, h } = p;
    K.add("wood", OAK, block(w, 1.9, d, 0.04), 0, 0.95, 0); fronts(K, w - 0.1, 1.6, d / 2, 0.15, 2, OAK);
    K.add("stone", "#efe8dc", block(w + 0.1, 0.1, d + 0.08, 0.03), 0, 1.95, 0);
    for (const x of [-1, 1]) for (const z of [-1, 1]) K.add("wood", OAK, turned([[0.12, 0], [0.12, 0.12], [0.06, 0.2], [0.09, 0.8], [0.06, 1.5], [0.12, 1.62], [0.12, 1.75]], 14), x * (w / 2 - 0.2), 2, z * (d / 2 - 0.2));
    K.add("wood", OAK, block(w * 0.96, 1.75, 0.08, 0.02), 0, 2.88, -d / 2 + 0.08);
    [[1.06, 0.14], [0.84, 0.2], [0.58, 0.22], [0.32, 0.24]].reduce((y, [k, t]) => { K.add("wood", OAK, block(w * k, t, d * k, 0.04), 0, y + t / 2, 0); return y + t; }, 3.75); K.add("metal", BRASS, turned([[0, 0], [0.09, 0], [0.11, 0.12], [0.03, 0.22], [0.04, 0.28], [0, 0.42]], 14), 0, 4.55, 0);
    for (const s of [-1, 1]) { K.add("metal", BRASS, turned([[0, 0], [0.16, 0], [0.05, 0.1], [0.04, 0.5], [0.17, 0.62], [0.15, 0.64], [0, 0.58]], 16), s * w * 0.24, 2, 0.2); K.add("glow", "#ffb347", turned([[0, 0], [0.035, 0.05], [0, 0.16]], 8), s * w * 0.24, 2.6, 0.2); }
    K.add("metal", BRASS, turned([[0, 0], [0.22, 0], [0.26, 0.08], [0.12, 0.2], [0, 0.24]], 18), 0, 2, -0.1); for (let i = 0; i < 9; i++) K.add("matt", i % 2 ? "#e08a1e" : "#d9531f", turned([[0, 0], [0.07, 0.03], [0.07, 0.09], [0, 0.12]], 9), -0.45 + i * 0.11, 2.02, 0.48);
  },
  desk(K, p) {
    const { w, d, h } = p; K.add("wood", OAK, block(w, 0.12, d, 0.04), 0, h - 0.06, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) leg(K, x * (w / 2 - 0.2), z * (d / 2 - 0.2), h - 0.1, 0.08, 0.05, OAK);
    K.add("dark", BLACK, block(1.9, 1.12, 0.06, 0.02), 0, h + 0.85, -d / 2 + 0.5); K.add("screen", "#131a22", block(1.82, 1.04, 0.02, 0.005), 0, h + 0.85, -d / 2 + 0.54); K.add("metal", "#8a8d90", block(0.12, 0.5, 0.05, 0.01), 0, h + 0.25, -d / 2 + 0.46); K.add("metal", "#8a8d90", block(0.7, 0.03, 0.5, 0.012), 0, h + 0.015, -d / 2 + 0.5); K.add("matt", "#d9dadb", block(1.35, 0.05, 0.42, 0.015), 0, h + 0.025, 0.3); lamp(K, -w / 2 + 0.5, h, -d / 2 + 0.45, 0.72); books(K, w / 2 - 0.6, h, 0.1, 3, 2);
  },
  shelf(K, p) {
    const { w, d, h } = p, n = Math.max(2, Math.round(w / 1.8)), rows = 5;
    for (let i = 0; i <= n; i++) K.add("wood", WALNUT, block(0.08, h, d, 0.015), -w / 2 + (w * i) / n, h / 2, 0); K.add("wood", WALNUT, block(w, h, 0.05, 0.01), 0, h / 2, -d / 2 + 0.03);
    for (let r = 0; r <= rows; r++) K.add("wood", WALNUT, block(w, 0.08, d, 0.015), 0, 0.12 + ((h - 0.16) * r) / rows, 0);
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const y = 0.16 + ((h - 0.16) * r) / rows, x0 = -w / 2 + (w * i) / n + 0.1, k = (r * 3 + i * 5) % 4; if (k === 3) { K.add("clay", CLAY, vase(0.22, 0.7), x0 + 0.7, y, 0); continue; } let x = x0; for (let b = 0; b < 5 + k; b++) { const t = 0.09 + 0.05 * ((b * 7 + r) % 3), bh = 0.72 + 0.09 * ((b * 5 + i) % 4); K.add("matt", ["#7d3f2a", "#d9cfbc", "#39464f", "#8a7a52", "#a9927a", "#5b2f28"][(b + r * 2 + i) % 6], block(t - 0.01, bh, 0.62, 0.012), x + t / 2, y + bh / 2, 0.02); x += t; } }
  },
  console(K, p) { const { w, d, h } = p; K.add("wood", WALNUT, block(w, 0.12, d, 0.04), 0, h - 0.06, 0); K.add("wood", WALNUT, block(w - 0.3, 0.55, d - 0.15, 0.03), 0, h - 0.42, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) K.add("metal", BLACK, bar([x * (w / 2 - 0.15), 0, z * (d / 2 - 0.12)], [x * (w / 2 - 0.15), h - 0.6, z * (d / 2 - 0.12)], 0.035)); lamp(K, -w / 2 + 0.5, h, 0, 0.85); K.add("clay", "#d8c4aa", vase(0.22, 0.6), w / 2 - 0.5, h, 0); sprigs(K, h + 0.5, 0.8, 5, 3, 0.4); },
  washer(K, p) { const { w, d, h } = p; K.add("ceramic", "#eceeee", block(w, h, d, 0.06, 2), 0, h / 2, 0); K.add("metal", "#b7bbbf", turned([[0.5, 0], [0.62, 0.02], [0.6, 0.1], [0.5, 0.1]], 32), 0, h * 0.45, d / 2, 90); K.add("screen", "#20262c", turned([[0.51, 0.06], [0.3, 0.12], [0, 0.14]], 32), 0, h * 0.45, d / 2, 90); K.add("dark", "#30353a", block(w - 0.5, 0.22, 0.03, 0.01), 0.1, h - 0.3, d / 2 + 0.01); },
  swing(K, p) {
    const { w, d } = p, top = 9.3;
    K.add("wood", OAK, block(w, 0.16, d, 0.05), 0, 1.35, 0); K.add("wood", OAK, block(w, 0.14, 0.1, 0.03), 0, 2.9, -d / 2 + 0.05); for (let i = 0; i < 9; i++) K.add("wood", OAK, turned([[0.05, 0], [0.035, 0.5], [0.05, 1.0], [0.035, 1.4]], 8), -w / 2 + 0.3 + (i * (w - 0.6)) / 8, 1.43, -d / 2 + 0.05);
    for (const x of [-1, 1]) { K.add("wood", OAK, block(0.12, 0.12, d - 0.1, 0.03), x * (w / 2 - 0.08), 2.25, 0); for (const z of [-1, 1]) K.add("metal", BRASS, bar([x * (w / 2 - 0.06), 1.3, z * (d / 2 - 0.12)], [x * (w / 2 - 0.06), top, z * 0.3], 0.03, 0.03, 6)); }
    K.add("fabric", CREAM, cushion(w - 0.3, 0.32, d - 0.3, { r: 0.1, puff: 0.05 }), 0, 1.58, 0.04); K.add("fabric", RUST, pillow(1.3, 1.2, 0.45, 2), -w / 2 + 0.85, 2.25, -d / 2 + 0.42, -14); K.add("fabric", OLIVE, pillow(1.3, 1.2, 0.45, 4), w / 2 - 0.85, 2.25, -d / 2 + 0.42, -14);
  },
  car(K, p) {
    // an ordinary Indian hatchback, lofted from its side profile
    const { w, d } = p, L = d, hw = w / 2;
    const S = [[-1, 1.0, 1.9, 0.8], [-0.97, 0.75, 2.35, 0.9], [-0.86, 0.62, 2.72, 0.96], [-0.5, 0.6, 2.98, 1], [0, 0.6, 3.05, 1], [0.45, 0.6, 2.98, 1], [0.8, 0.62, 2.62, 0.96], [0.95, 0.75, 2.3, 0.9], [1, 1.0, 1.9, 0.8]];
    const at = (t) => { let i = 0; while (i < S.length - 2 && t > S[i + 1][0]) i++; const k = Math.max(0, Math.min(1, (t - S[i][0]) / (S[i + 1][0] - S[i][0]))), e = k * k * (3 - 2 * k); return S[i].map((a, q) => a + (S[i + 1][q] - a) * e); };
    K.add("paint", "#8f2f1d", sheet((u, v) => { const t = v * 2 - 1, [, y0, y1, ww] = at(t), a = u * Math.PI, c = Math.cos(a), s = Math.sin(a), sx = Math.sign(c) * Math.abs(c) ** 0.28, sy = s ** 0.42; return [-sx * hw * ww, y0 + (y1 - y0) * sy, (t * L) / 2]; }, 22, 30));
    const G = [[-0.86, 2.75, 0.84], [-0.62, 4.35, 0.74], [-0.2, 4.86, 0.72], [0.12, 4.8, 0.72], [0.52, 3.0, 0.85]], ga = (t) => { let i = 0; while (i < G.length - 2 && t > G[i + 1][0]) i++; const k = (t - G[i][0]) / (G[i + 1][0] - G[i][0]), e = i === 1 || i === 2 ? k * k * (3 - 2 * k) : k; return G[i].map((a, q) => a + (G[i + 1][q] - a) * e); };
    const cab = (grow, slot, c, t0, t1, u0, u1) => K.add(slot, c, sheet((u, v) => { const t = t0 + (t1 - t0) * v, [, y1, ww] = ga(t), a = (u0 + (u1 - u0) * u) * Math.PI, q = Math.cos(a), s = Math.sin(a), sx = Math.sign(q) * Math.abs(q) ** 0.42; return [-sx * hw * (ww + (1 - s) * 0.12) + -sx * grow, 2.6 + (y1 - 2.6) * s ** 0.6 + grow * s, (t * L) / 2]; }, 18, 14));
    cab(0, "screen", "#1b2126", -0.86, 0.52, 0, 1); cab(0.025, "paint", "#8f2f1d", -0.6, 0.1, 0.3, 0.7);
    for (const s of [-1, 1]) for (const z of [-0.62, 0.62]) { K.add("dark", "#17181a", turned([[0.62, -0.32], [0.98, -0.32], [1.06, -0.2], [1.06, 0.2], [0.98, 0.32], [0.62, 0.32]], 28), s * (hw - 0.3), 1.06, (z * L) / 2, 0, 0, 90); K.add("metal", "#a8acb0", turned([[0, 0.2], [0.18, 0.24], [0.62, 0.2], [0.66, 0.28]], 28), s * (hw - 0.3), 1.06, (z * L) / 2, 0, 0, s * -90); K.add("dark", "#0e0e0f", turned([[0, 0], [1.2, 0]], 24), s * (hw - 0.02) * 0.995, 1.12, (z * L) / 2, 0, 0, s * -90); }
    for (const s of [-1, 1]) { K.add("ceramic", "#f1f4f6", block(0.95, 0.34, 0.3, 0.12, 2), s * (hw - 0.85), 2.2, L / 2 - 0.22, -20, s * 22); K.add("matt", "#8d1713", block(0.6, 0.55, 0.25, 0.1, 2), s * (hw - 0.75), 2.35, -L / 2 + 0.2, 0, s * -20); }
    K.add("dark", "#121314", block(2.6, 0.55, 0.12, 0.05, 2), 0, 1.35, L / 2 - 0.04);
  },
};

/** Model every piece on a floor into `K`. */
export function furnish(K, F, rooms) {
  const counters = new Map();
  for (const p of F.items) {
    const make = PIECES[p.k];
    if (!make) continue;
    const q = { ...p };
    if (p.k === "counter") { const n = counters.get(p.room) || 0; counters.set(p.room, n + 1); q.role = n ? "sink" : F.rooms[p.room].type === "kitchen" ? "hob" : "sink"; }
    K.in(rooms(p.room)).at(p.x, p.y ?? F.base + 0.03, -p.z, p.r, !!p.m);
    make(K, q);
  }
}
