// What turns rooms with furniture into a home someone finished: ceilings, skirting,
// curtains that hang, doors standing open, a fan, downlights, a picture over the bed.
// All of it follows from the plan: its rooms, its doors and windows, its furniture.
import { block, bend, turned, bar, sheet } from "./kit.js";

const HALF = 0.375;                       // half a wall
const INDOOR = new Set(["living", "dining", "bedroom", "master_bedroom", "kitchen", "passage", "study", "pooja", "store", "dress", "bathroom", "toilet", "utility"]);
const SOFT = new Set(["living", "dining", "bedroom", "master_bedroom", "study"]);
const near = (a, b, e = 0.3) => Math.abs(a - b) < e;

/** Plain solids to add to the scene before it is lit: a ceiling over each room, a skirting round its walls. */
export function trimBoxes(S) {
  const WALL = S.heights.wall;
  for (const F of S.floors) {
    F.ceil = [];
    const y = F.base + WALL;
    F.rooms.forEach((r) => { if (INDOOR.has(r.type) || r.type === "parking" || r.type === "sitout") F.ceil.push([r.x, y - 0.03, r.z, r.x + r.w, y - 0.005, r.z + r.d, "ceil", INDOOR.has(r.type) ? "" : "open"]); });
    if (F.skirt) continue;
    F.skirt = true;
    // the edge of the floor above, round the stairwell: the wall carries on past it
    const st = F.rooms.find((r) => r.type === "stairs");
    const next = F.index < S.floors.length - 1 ? S.floors[F.index + 1].base : S.roof.boxes.length ? F.base + S.heights.floor : 0;
    if (st && next) {
      const e = HALF - 0.002, a = y - 0.03, b = next + 0.02, X0 = st.x, X1 = st.x + st.w, Z0 = st.z, Z1 = st.z + st.d;
      const walled = (o, at, m) => [...F.walls.inside, ...F.walls.front, ...F.walls.back, ...F.walls.left, ...F.walls.right].some((q) => q[4] > y - 0.1 && q[1] < y - 1 && (o === "h" ? q[2] < at + 0.02 && q[5] > at - 0.02 && q[0] < m && q[3] > m : q[0] < at + 0.02 && q[3] > at - 0.02 && q[2] < m && q[5] > m));
      for (const at of [Z0, Z1]) if (walled("h", at, (X0 + X1) / 2)) F.detail.push([X0 - e, a, at - e, X1 + e, b, at + e, "int"]);
      for (const at of [X0, X1]) if (walled("v", at, (Z0 + Z1) / 2)) F.detail.push([at - e, a, Z0 - e, at + e, b, Z1 + e, "int"]);
    }
    const walls = [...F.walls.inside, ...F.walls.front, ...F.walls.back, ...F.walls.left, ...F.walls.right].filter((b) => (b[6] === "int" || b[6] === "rail") && b[1] < F.base + 0.1);
    for (const r of F.rooms) {
      if (!INDOOR.has(r.type) || r.type === "bathroom" || r.type === "toilet") continue;
      const t = 0.045, h = 0.32, e = HALF;
      for (const [o, at, sg] of [["h", r.z, 1], ["h", r.z + r.d, -1], ["v", r.x, 1], ["v", r.x + r.w, -1]]) {
        const a0 = (o === "h" ? r.x : r.z) + e, a1 = (o === "h" ? r.x + r.w : r.z + r.d) - e, f = at + sg * e;
        for (const b of walls) {
          const flush = o === "h" ? (sg > 0 ? near(b[5], f, 0.02) : near(b[2], f, 0.02)) : (sg > 0 ? near(b[3], f, 0.02) : near(b[0], f, 0.02));
          if (!flush) continue;
          const s0 = Math.max(a0, o === "h" ? b[0] : b[2]), s1 = Math.min(a1, o === "h" ? b[3] : b[5]);
          if (s1 - s0 < 0.2) continue;
          const [p, q] = sg > 0 ? [f, f + t] : [f - t, f];
          F.detail.push(o === "h" ? [s0, F.base + 0.03, p, s1, F.base + 0.03 + h, q, "skirt"] : [p, F.base + 0.03, s0, q, F.base + 0.03 + h, s1, "skirt"]);
        }
      }
    }
  }
}

/** Where the ceiling lights are, for the bake: [x, y, z, r, g, b, reach] in the viewer's frame. */
export function lampList(S) {
  const out = [];
  for (const F of S.floors) for (const r of F.rooms) {
    if (r.type === "terrace" || r.type === "parking") continue;
    const big = r.w * r.d > 150, long = r.w > r.d, wet = r.type === "bathroom" || r.type === "toilet", open = r.type === "balcony" || r.type === "sitout";
    const pts = big ? [-0.23, 0.23].map((k) => (long ? [0.5 + k, 0.5] : [0.5, 0.5 + k])) : [[0.5, 0.5]];
    const E = (Math.max(35, Math.min(170, r.w * r.d)) * (open ? 0.2 : wet ? 0.5 : 0.42)) / pts.length;
    for (const [u, v] of pts) out.push(r.x + r.w * u, F.base + (r.type === "stairs" ? 7.4 : 9.0), -(r.z + r.d * v), E * 1.0, E * 0.74, E * 0.46, 20);
  }
  return new Float32Array(out);
}

/** The room on one side of a wall line, at a point along it. */
function side(F, o, at, mid, s) { const [x, z] = o === "h" ? [mid, at + s * 0.6] : [at + s * 0.6, mid]; return F.rooms.findIndex((r) => x > r.x && x < r.x + r.w && z > r.z && z < r.z + r.d); }

export function dress(K, S, F, rooms) {
  F.leaves = [];
  const base = F.base + 0.03, top = F.base + S.heights.wall - 0.03;
  const foot = (p) => { const x = p.r % 180 === 0; return [p.x - (x ? p.w : p.d) / 2, p.z - (x ? p.d : p.w) / 2, p.x + (x ? p.w : p.d) / 2, p.z + (x ? p.d : p.w) / 2]; };
  for (const q of F.openings || []) {
    const mid = (q.a + q.b) / 2, w = q.b - q.a;
    for (const s of [-1, 1]) {
      const ri = side(F, q.o, q.at, mid, s), r = F.rooms[ri];
      if (!r) continue;
      // stand at the opening facing into the room: x along the wall, z into the room
      const deg = q.o === "h" ? (s > 0 ? 180 : 0) : s > 0 ? 90 : 270;
      const put = () => K.in(rooms(ri)).at(q.o === "h" ? mid : q.at + s * HALF, 0, -(q.o === "h" ? q.at + s * HALF : mid), deg);
      if (q.kind === "window") {
        if (!INDOOR.has(r.type)) continue;
        put();
        K.add("stone", "#e6ddcf", block(w + 0.5, 0.1, 0.42, 0.025), 0, F.base + 3 + (r.type === "bathroom" || r.type === "toilet" ? 2 : 0) + 0.02, 0.05);
        if (!SOFT.has(r.type)) continue;
        // a sofa or bed under the window keeps the curtain to the sill
        const strip = q.o === "h" ? [q.a, Math.min(q.at, q.at + s * 1.7), q.b, Math.max(q.at, q.at + s * 1.7)] : [Math.min(q.at, q.at + s * 1.7), q.a, Math.max(q.at, q.at + s * 1.7), q.b];
        const busy = F.items.some((p) => p.room === ri && p.k !== "rug" && (() => { const f = foot(p); return f[0] < strip[2] - 0.1 && f[2] > strip[0] + 0.1 && f[1] < strip[3] - 0.1 && f[3] > strip[1] + 0.1; })());
        const y0 = busy ? F.base + 2.55 : base + 0.04, y1 = top - 0.35, room0 = q.o === "h" ? [q.a - r.x, r.x + r.w - q.b] : [q.a - r.z, r.z + r.d - q.b];
        const out = Math.min(0.9, Math.max(0.05, Math.min(...room0) - HALF - 0.08)), W = w + 2 * out;
        K.add("metal", "#6a553a", bar([-W / 2 - 0.08, y1 + 0.06, 0.34], [W / 2 + 0.08, y1 + 0.06, 0.34], 0.045));
        const drape = (x0, x1, folds, depth, z, slot, col, sd) => K.add(slot, col, sheet((u, v) => {
          const y = y1 + (y0 - y1) * v, loose = 0.75 + 0.35 * v, a = u * folds * Math.PI * 2;
          return [x0 + (x1 - x0) * (u + 0.012 * Math.sin(a * 0.5 + sd)) + 0.05 * v * Math.sin(sd + u * 3), y + 0.015 * Math.cos(a) * v, z + depth * loose * (Math.sin(a) + 0.28 * Math.sin(a * 0.47 + sd + v * 1.1))];
        }, folds * 7, 7, (x1 - x0) * 2.2, y1 - y0));
        const dw = Math.min(1.15, W * 0.2);
        drape(-W / 2, -W / 2 + dw, 5, 0.1, 0.33, "drape", "#b79f80", 1 + mid); drape(W / 2 - dw, W / 2, 5, 0.1, 0.33, "drape", "#b79f80", 4 + mid);
        // sheers, drawn part of the way
        const sw = (W - 2 * dw) * 0.3; drape(-W / 2 + dw * 0.8, -W / 2 + dw + sw, 6, 0.055, 0.2, "sheer", "#fffaf0", 2 + mid); drape(W / 2 - dw - sw, W / 2 - dw * 0.8, 6, 0.055, 0.2, "sheer", "#fffaf0", 7 + mid);
      } else if (q.kind === "door" && !q.main && w < 4.6) {
        // the leaf stands open into the room that isn't the passage, against the nearer corner
        const oi = side(F, q.o, q.at, mid, -s), other = F.rooms[oi];
        const mine = !other || ((r.type === "passage" ? 0 : r.w * r.d < 34 ? 1 : 2) > (other.type === "passage" ? 0 : other.w * other.d < 34 ? 1 : 2)) || (r.type !== "passage" && other.type !== "passage" && s > 0);
        put();
        // an architrave round the opening, on both faces
        for (const x of [-1, 1]) K.add("wood", "#8a6244", block(0.3, 7.25, 0.09, 0.025), x * (w / 2 + 0.12), F.base + 3.62, 0.03);
        K.add("wood", "#8a6244", block(w + 0.54, 0.3, 0.09, 0.025), 0, F.base + 7.15, 0.03);
        // a leaf only where one side is a private room; an arch between living and dining stays open
        const PRIVATE = (q2) => q2 && ["bedroom", "master_bedroom", "bathroom", "toilet", "store", "study", "pooja", "dress", "utility"].includes(q2.type);
        if (PRIVATE(r) || PRIVATE(other) ? (PRIVATE(r) !== PRIVATE(other) ? !PRIVATE(r) : !mine) : true) continue;
        if (r.w * r.d < 42) continue;                     // a small bath: the door is folded away so you can see it
        const [n0, n1] = q.o === "h" ? [q.a - r.x, r.x + r.w - q.b] : [q.a - r.z, r.z + r.d - q.b];
        // which end is nearer a corner, in this frame's x
        const plusIsB = q.o === "h" ? s <= 0 : s > 0 ? false : true;
        const hinge = (n0 < n1) === plusIsB ? -1 : 1, L = w - 0.1;
        {
          // where the leaf stands, so nobody is stood nose to it (walk.js)
          const D = (deg * Math.PI) / 180, X = q.o === "h" ? mid : q.at + s * HALF, Z = -(q.o === "h" ? q.at + s * HALF : mid), h = hinge * (w / 2 - 0.06), P = (lx, lz) => [X + lx * Math.cos(D) + lz * Math.sin(D), -(Z - lx * Math.sin(D) + lz * Math.cos(D))];
          (F.leaves = F.leaves || []).push([...P(h, 0), ...P(h, L)]);
        }
        K.at2(hinge * (w / 2 - 0.06), F.base, 0.02, () => {
          K.add("wood", "#8f6446", block(0.13, 6.86, L, 0.02), 0, 3.48, L / 2);
          for (const f of [-1, 1]) { for (const [y, h] of [[1.7, 2.4], [5, 3]]) K.add("wood", "#83593c", block(0.02, h, L - 0.9, 0.008), f * 0.068, y, L / 2); K.add("metal", "#b08a4c", bar([f * 0.12, 3.35, L - 0.22], [f * 0.12, 3.35, L - 0.62], 0.03)); K.add("metal", "#b08a4c", turned([[0, 0], [0.09, 0], [0.09, 0.04], [0, 0.04]], 16), f * 0.07, 3.35, L - 0.22, 0, 0, f * -90); }
        });
      }
    }
  }

  F.rooms.forEach((r, ri) => {
    if (!INDOOR.has(r.type)) return;
    const cx = r.x + r.w / 2, cz = r.z + r.d / 2, items = F.items.filter((p) => p.room === ri);
    K.in(rooms(ri)).at(cx, 0, -cz);
    // recessed downlights, set out evenly
    const nx = r.w > 11 ? 3 : r.w > 5.4 ? 2 : 1, nz = r.d > 11 ? 3 : r.d > 5.4 ? 2 : 1;
    for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
      if (nx === 3 && nz === 3 && i === 1 && k === 1) continue;
      const x = ((i + 0.5) / nx - 0.5) * r.w * 0.92, z = ((k + 0.5) / nz - 0.5) * r.d * 0.92;
      K.add("dark", "#2b2622", turned([[0.13, 0.03], [0.2, 0.03], [0.2, 0.0], [0.17, -0.015], [0.13, 0.02]], 20), x, top - 0.02, z); K.add("glow", "#ffe3b8", turned([[0.135, 0], [0, 0.0005]], 16), x, top - 0.012, z, 180);
    }
    if (["living", "bedroom", "master_bedroom", "study"].includes(r.type) && Math.min(r.w, r.d) > 7) {
      // a ceiling fan, as every Indian room has
      const y = top;
      K.add("dark", "#2a2421", turned([[0, -0.3], [0.2, -0.26], [0.26, -0.06], [0.26, 0]], 22), 0, y, 0); K.add("dark", "#2a2421", bar([0, y, 0], [0, y - 1.05, 0], 0.04)); K.add("dark", "#2a2421", turned([[0, -1.42], [0.26, -1.38], [0.38, -1.22], [0.34, -1.04], [0.12, -0.94], [0, -0.92]], 26), 0, y, 0);
      for (let i = 0; i < 4; i++) K.add("wood", "#4d3021", bend(block(1.85, 0.03, 0.44, 0.012, 1, 4), (x, yy, z) => [x, yy - 0.12 * (z / 0.22) * 0.5 + 0.05 * (x / 0.92) ** 2, z * (0.8 + 0.25 * (x / 0.92)) + 0.03 * (x / 0.92) ** 2]), Math.cos((i * Math.PI) / 2 + 0.4) * 1.24, y - 1.2, -Math.sin((i * Math.PI) / 2 + 0.4) * 1.24, 0, ((i * Math.PI) / 2 + 0.4) * 57.2958);
    }
    const table = items.find((p) => p.k === "table");
    if (table) {
      const n = table.w > 5 ? 3 : 1, deg = table.r % 180 === 0;
      K.at(table.x, 0, -table.z); for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) * 1.6, x = deg ? t : 0, z = deg ? 0 : t, y = F.base + 5.5; K.add("dark", "#211d1a", bar([x, y + 0.5, z], [x, top, z], 0.012, 0.012, 5)); K.add("metal", "#a47c42", turned([[0.5, 0], [0.42, 0.24], [0.2, 0.44], [0.05, 0.56], [0, 0.57]], 28), x, y, z); K.add("shade", "#fff0d2", turned([[0, 0.1], [0.1, 0.12], [0.14, 0.22], [0.08, 0.34]], 16), x, y - 0.05, z); }
    }
    // a picture over the sofa or the bed, where the wall is free
    for (const p of items) {
      if (p.k !== "sofa" && p.k !== "bed" && p.k !== "console") continue;
      const f = foot(p), back = { 0: ["h", r.z + r.d], 180: ["h", r.z], 90: ["v", r.x], 270: ["v", r.x + r.w] }[p.r], mid = back[0] === "h" ? p.x : p.z;
      const hw = p.w / 2, clash = (F.openings || []).some((q) => q.o === back[0] && near(q.at, back[1]) && q.b > mid - hw && q.a < mid + hw);
      const gap = back[0] === "h" ? Math.min(Math.abs(f[1] - back[1]), Math.abs(f[3] - back[1])) : Math.min(Math.abs(f[0] - back[1]), Math.abs(f[2] - back[1]));
      if (clash || gap > 1) continue;
      const w = Math.min(4.2, p.w * 0.66), h = p.k === "console" ? 2.4 : w * 0.6, sg = p.r === 0 || p.r === 270 ? -1 : 1, y = F.base + (p.k === "bed" ? 5.6 : 5.35);
      K.at(back[0] === "h" ? p.x : back[1] + sg * HALF, y, -(back[0] === "h" ? back[1] + sg * HALF : p.z), p.r);
      const A = sheet((u, v) => [(u - 0.5) * (w - 0.16), (v - 0.5) * (h - 0.16), 0.125], 1, 1); A.uv = [0, 0, 1, 0, 0, 1, 1, 1].map((t, i) => (i % 2 ? t : t * 0.5 + (ri % 2) * 0.5));
      K.add("dark", "#5a3c26", block(w, h, 0.1, 0.015), 0, 0, 0.05); K.addRaw("art", "#ffffff", A);
    }
  });
}
