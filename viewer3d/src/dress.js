// What turns rooms with furniture into a home someone finished: ceilings, skirting,
// curtains that hang, doors standing open, a fan, downlights, a picture over the bed.
// All of it follows from the plan: its rooms, its doors and windows, its furniture.
import { block, bend, turned, bar, sheet } from "./kit.js";

const HALF = 0.375;                       // half a wall
const INDOOR = new Set(["living", "dining", "bedroom", "master_bedroom", "kitchen", "passage", "study", "pooja", "store", "dress", "bathroom", "toilet", "utility"]);
const SOFT = new Set(["living", "dining", "bedroom", "master_bedroom", "study"]);
const near = (a, b, e = 0.3) => Math.abs(a - b) < e;
/** Rooms with a dropped border round the ceiling and a line of light hidden behind it. */
const TRAY = new Set(["living", "dining", "bedroom", "master_bedroom", "study"]), TRAY_W = 1.35, TRAY_H = 0.4;
export const hasTray = (r) => TRAY.has(r.type) && Math.min(r.w, r.d) >= 8;

/** Plain solids to add to the scene before it is lit: a ceiling over each room, a skirting round its walls. */
export function trimBoxes(S) {
  const WALL = S.heights.wall;
  for (const F of S.floors) {
    F.ceil = [];
    const y = F.base + WALL;
    F.rooms.forEach((r) => { if (INDOOR.has(r.type) || r.type === "parking" || r.type === "sitout") F.ceil.push([r.x, y - 0.03, r.z, r.x + r.w, y - 0.005, r.z + r.d, "ceil", INDOOR.has(r.type) ? "" : "open"]); });
    F.rooms.forEach((r) => {
      if (!hasTray(r)) return;
      const x0 = r.x + HALF, x1 = r.x + r.w - HALF, z0 = r.z + HALF, z1 = r.z + r.d - HALF, a = y - TRAY_H, b = y - 0.03, t = TRAY_W;
      for (const q of [[x0, z0, x1, z0 + t], [x0, z1 - t, x1, z1], [x0, z0 + t, x0 + t, z1 - t], [x1 - t, z0 + t, x1, z1 - t]]) F.ceil.push([q[0], a, q[1], q[2], b, q[3], "ceil", "tray"]);
    });
    F.runs = wallRuns(F);
    if (F.skirt) continue;
    F.skirt = true;
    // the edge of the floor above, round the stairwell: the wall carries on past it
    const st = F.rooms.find((r) => r.type === "stairs");
    const next = F.index < S.floors.length - 1 ? S.floors[F.index + 1].base : S.roof.boxes.length ? F.base + S.heights.floor : 0;
    if (st && next) {
      const e = HALF - 0.012, a = y - 0.1, b = next + 0.1, X0 = st.x, X1 = st.x + st.w, Z0 = st.z, Z1 = st.z + st.d;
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

/** Stretches of plain, full-height wall in each room, clear of doors and windows: { room, o, at (its face), sg (which way it faces), a, b }. */
function wallRuns(F) {
  const out = [], walls = [...F.walls.inside, ...F.walls.front, ...F.walls.back, ...F.walls.left, ...F.walls.right].filter((b) => b[1] < F.base + 0.2 && b[4] > F.base + 8);
  F.rooms.forEach((r, room) => {
    if (!INDOOR.has(r.type)) return;
    for (const [o, line, sg] of [["h", r.z, 1], ["h", r.z + r.d, -1], ["v", r.x, 1], ["v", r.x + r.w, -1]]) {
      const at = line + sg * HALF, lo = (o === "h" ? r.x : r.z) + HALF, hi = (o === "h" ? r.x + r.w : r.z + r.d) - HALF, parts = [];
      for (const b of walls) {
        const flush = o === "h" ? near(sg > 0 ? b[5] : b[2], at, 0.02) : near(sg > 0 ? b[3] : b[0], at, 0.02);
        if (!flush) continue;
        const a = Math.max(lo, o === "h" ? b[0] : b[2]), e = Math.min(hi, o === "h" ? b[3] : b[5]);
        if (e - a > 0.1) parts.push([a, e]);
      }
      parts.sort((p, q) => p[0] - q[0]);
      let cur = null;
      for (const p of parts) { if (cur && p[0] <= cur.b + 0.03) cur.b = Math.max(cur.b, p[1]); else out.push(cur = { room, o, at, sg, a: p[0], b: p[1] }); }
    }
  });
  // where a door or window cuts it, it stops
  return out.flatMap((w) => {
    let parts = [[w.a, w.b]];
    for (const q of F.openings || []) if (q.o === w.o && Math.abs(q.at - w.at) < 0.8) parts = parts.flatMap(([a, b]) => (q.b <= a || q.a >= b ? [[a, b]] : [[a, q.a], [q.b, b]].filter(([s, e]) => e - s > 0.3)));
    return parts.map(([a, b]) => ({ ...w, a, b }));
  });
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
  // outside: one under the canopy at the front door, one under the porch
  const F = S.floors[0], d = (F.openings || []).find((o) => o.main && o.o === "h"), car = F.rooms.find((r) => r.type === "parking");
  const hang = (x, y, z, E) => out.push(x, y, z, E, E * 0.7, E * 0.38, 20);
  if (d) hang((d.a + d.b) / 2, S.heights.plinth + 7.7, 1.5 - d.at, 26);
  if (car) hang(car.x + car.w / 2, 7.9, -(car.z + car.d * 0.4), 34);
  return new Float32Array(out);
}

/** The room on one side of a wall line, at a point along it. */
function side(F, o, at, mid, s) { const [x, z] = o === "h" ? [mid, at + s * 0.6] : [at + s * 0.6, mid]; return F.rooms.findIndex((r) => x > r.x && x < r.x + r.w && z > r.z && z < r.z + r.d); }

/** Light spilling over a surface from a hidden strip: brightest at the strip, gone at the far edge. a, b along the strip; c, d the far side. */
function spill(K, a, b, c, d, power = 1, colour = "#ffb56b") {
  const P = { pos: [], nor: [], uv: [], idx: [], col: [], raw: true }, n = 5;
  for (let j = 0; j <= n; j++) for (const [p, q] of [[a, d], [b, c]]) { const t = j / n; P.pos.push(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t); P.nor.push(0, 1, 0); P.uv.push(0, 0); P.col.push(power * (1 - t) ** 2.2); }
  for (let j = 0; j < n; j++) { const i = j * 2; P.idx.push(i, i + 1, i + 2, i + 1, i + 3, i + 2); }
  K.add("cove", colour, P);
}

export function dress(K, S, F, rooms) {
  F.leaves = []; F.fans = []; K.tag = "room";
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
        K.add("stone", "#e6ddcf", block(w + 0.5, 0.1, 0.42, 0.025), 0, F.base + (q.sill ?? 3) + 0.02, 0.05);
        if (!SOFT.has(r.type)) continue;
        // a sofa or bed under the window keeps the curtain to the sill
        const strip = q.o === "h" ? [q.a, Math.min(q.at, q.at + s * 1.7), q.b, Math.max(q.at, q.at + s * 1.7)] : [Math.min(q.at, q.at + s * 1.7), q.a, Math.max(q.at, q.at + s * 1.7), q.b];
        const busy = F.items.some((p) => p.room === ri && p.k !== "rug" && (() => { const f = foot(p); return f[0] < strip[2] - 0.1 && f[2] > strip[0] + 0.1 && f[1] < strip[3] - 0.1 && f[3] > strip[1] + 0.1; })());
        const bedHead = busy && F.items.some((p) => p.room === ri && p.k === "bed" && (() => { const f = foot(p); return f[0] < strip[2] && f[2] > strip[0] && f[1] < strip[3] && f[3] > strip[1]; })());
        const y0 = bedHead ? F.base + 3.72 : busy ? F.base + 2.55 : base + 0.04, y1 = top - 0.35, room0 = q.o === "h" ? [q.a - r.x, r.x + r.w - q.b] : [q.a - r.z, r.z + r.d - q.b];
        const out = Math.min(0.9, Math.max(0.05, Math.min(...room0) - HALF - 0.08)), W = w + 2 * out;
        K.add("metal", "#6a553a", bar([-W / 2 - 0.08, y1 + 0.06, 0.56], [W / 2 + 0.08, y1 + 0.06, 0.56], 0.045));
        const drape = (x0, x1, folds, depth, z, slot, col, sd) => K.add(slot, col, sheet((u, v) => {
          const y = y1 + ((slot === "drape" && bedHead ? F.base + 2.75 : y0) - y1) * v, loose = 0.75 + 0.35 * v, a = u * folds * Math.PI * 2;
          return [x0 + (x1 - x0) * (u + 0.012 * Math.sin(a * 0.5 + sd)) + 0.05 * v * Math.sin(sd + u * 3), y + 0.015 * Math.cos(a) * v, z + depth * loose * (Math.sin(a) + 0.28 * Math.sin(a * 0.47 + sd + v * 1.1))];
        }, folds * 7, 7, (x1 - x0) * 2.2, y1 - y0));
        const dw = Math.min(1.15, W * 0.2);
        drape(-W / 2, -W / 2 + dw, 5, 0.1, 0.56, "drape", "#b79f80", 1 + mid); drape(W / 2 - dw, W / 2, 5, 0.1, 0.56, "drape", "#b79f80", 4 + mid);
        // sheers, drawn part of the way
        // living rooms and bedrooms have them nearly closed: a soft white glow with a slice of garden
        const soft = ["living", "bedroom", "master_bedroom"].includes(r.type), sw = (W - 2 * dw) * (soft ? 0.41 : 0.26); drape(-W / 2 + dw * 0.8, -W / 2 + dw + sw, soft ? 9 : 6, 0.045, 0.41, "sheer", "#fffaf0", 2 + mid); drape(W / 2 - dw - sw, W / 2 - dw * 0.8, soft ? 9 : 6, 0.045, 0.41, "sheer", "#fffaf0", 7 + mid);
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
    const tray = hasTray(r);
    if (tray) {
      // the border's own downlights, and the glow of the strip hidden above its inner edge
      const y = top - TRAY_H + 0.03, X = r.w / 2 - HALF, Z = r.d / 2 - HALF, x = X - TRAY_W / 2, z = Z - TRAY_W / 2, nx = Math.max(2, Math.round((2 * x) / 3.6) + 1), nz = Math.max(2, Math.round((2 * z) / 3.6) + 1), at = [];
      for (let i = 0; i < nx; i++) at.push([-x + (2 * x * i) / (nx - 1), -z], [-x + (2 * x * i) / (nx - 1), z]);
      for (let k = 1; k < nz - 1; k++) at.push([-x, -z + (2 * z * k) / (nz - 1)], [x, -z + (2 * z * k) / (nz - 1)]);
      for (const [px, pz] of at) { K.add("dark", "#2b2622", turned([[0.11, 0.03], [0.17, 0.03], [0.17, 0.0], [0.145, -0.012], [0.11, 0.015]], 16), px, y - 0.02, pz); K.add("glow", "#ffe3b8", turned([[0.115, 0], [0, 0.0005]], 14), px, y - 0.014, pz, 180); }
      const a = X - TRAY_W, b = Z - TRAY_W, h = top - 0.012, w = Math.min(2.6, Math.min(a, b) * 0.8);
      for (const s of [-1, 1]) {
        spill(K, [-a, h, s * b], [a, h, s * b], [a - w, h, s * (b - w)], [-a + w, h, s * (b - w)], 1);
        spill(K, [s * a, h, -b], [s * a, h, b], [s * (a - w), h, b - w], [s * (a - w), h, -b + w], 1);
        K.add("glow", "#ffcf94", block(2 * a, 0.05, 0.05, 0.01), 0, top - 0.09, s * (b + 0.01)); K.add("glow", "#ffcf94", block(0.05, 0.05, 2 * b, 0.01), s * (a + 0.01), top - 0.09, 0);
      }
    } else {
    // recessed downlights, set out evenly
    const nx = r.w > 11 ? 3 : r.w > 5.4 ? 2 : 1, nz = r.d > 11 ? 3 : r.d > 5.4 ? 2 : 1;
    for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
      if (nx === 3 && nz === 3 && i === 1 && k === 1) continue;
      const x = ((i + 0.5) / nx - 0.5) * r.w * 0.92, z = ((k + 0.5) / nz - 0.5) * r.d * 0.92;
      K.add("dark", "#2b2622", turned([[0.13, 0.03], [0.2, 0.03], [0.2, 0.0], [0.17, -0.015], [0.13, 0.02]], 20), x, top - 0.02, z); K.add("glow", "#ffe3b8", turned([[0.135, 0], [0, 0.0005]], 16), x, top - 0.012, z, 180);
    }
    }
    if (["living", "bedroom", "master_bedroom", "study"].includes(r.type) && Math.min(r.w, r.d) > 7) {
      // a ceiling fan, as every Indian room has
      const y = top;
      K.add("dark", "#2a2421", turned([[0, -0.3], [0.2, -0.26], [0.26, -0.06], [0.26, 0]], 22), 0, y, 0); K.add("dark", "#2a2421", bar([0, y, 0], [0, y - 1.05, 0], 0.04)); K.add("dark", "#2a2421", turned([[0, -1.42], [0.26, -1.38], [0.38, -1.22], [0.34, -1.04], [0.12, -0.94], [0, -0.92]], 26), 0, y, 0);
      F.fans.push({ room: ri, x: cx, y: y - 1.2, z: -cz });      // its blades turn (build.js)
    }
    const table = items.find((p) => p.k === "table");
    if (table) {
      const n = table.w > 5 ? 3 : 1, deg = table.r % 180 === 0;
      K.at(table.x, 0, -table.z); for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) * 1.6, x = deg ? t : 0, z = deg ? 0 : t, y = F.base + 5.5; K.add("dark", "#211d1a", bar([x, y + 0.5, z], [x, top, z], 0.012, 0.012, 5)); K.add("metal", "#a47c42", turned([[0.5, 0], [0.42, 0.24], [0.2, 0.44], [0.05, 0.56], [0, 0.57]], 28), x, y, z); K.add("shade", "#fff0d2", turned([[0, 0.1], [0.1, 0.12], [0.14, 0.22], [0.08, 0.34]], 16), x, y - 0.05, z); }
    }
    panels(K, F, r, ri, items, top, foot);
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

/** The blades of a ceiling fan, turning about their own middle. */
export function fanBlades(K) {
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; K.add("wood", "#4d3021", bend(block(1.85, 0.03, 0.44, 0.012, 1, 4), (x, yy, z) => [x, yy - 0.12 * (z / 0.22) * 0.5 + 0.05 * (x / 0.92) ** 2, z * (0.8 + 0.25 * (x / 0.92)) + 0.03 * (x / 0.92) ** 2]), Math.cos(a) * 1.24, 0, -Math.sin(a) * 1.24, 0, a * 57.2958); }
}

/** What a finished wall has on it: a panelled wall behind the bed with light above it, wall mouldings in the living and dining, an air conditioner, switches by the doors. */
function panels(K, F, r, ri, items, top, foot) {
  const runs = (F.runs || []).filter((w) => w.room === ri), base = F.base + 0.03;
  // stand at a wall facing into the room: x along it, z out from it
  const stand = (w, m) => { const deg = w.o === "h" ? (w.sg > 0 ? 180 : 0) : w.sg > 0 ? 90 : 270; K.at(w.o === "h" ? m : w.at, 0, -(w.o === "h" ? w.at : m), deg); };
  const behind = (p) => { const o = p.r % 180 === 0 ? "h" : "v", sg = p.r === 180 || p.r === 90 ? 1 : -1, m = o === "h" ? p.x : p.z; return runs.find((w) => w.o === o && w.sg === sg && w.a < m && w.b > m && Math.abs((o === "h" ? (sg > 0 ? foot(p)[1] : foot(p)[3]) : sg > 0 ? foot(p)[0] : foot(p)[2]) - w.at) < 0.9); };
  const used = new Set();
  const bed = items.find((p) => p.k === "bed"), tv = items.find((p) => p.k === "tvunit"), sofa = items.find((p) => p.k === "sofa");
  if (tv) { const w = behind(tv); if (w) used.add(w); }
  if (bed) {
    const w = behind(bed);
    if (w) {
      used.add(w);
      const m = bed.r % 180 === 0 ? bed.x : bed.z, reach = Math.min(bed.w / 2 + 2.2, m - w.a - 0.02, w.b - m - 0.02), W = reach * 2, H = 4.45;
      if (reach > bed.w / 2 - 0.2) {
        stand(w, m);
        const n = Math.max(3, Math.round(W / 1.35)), pw = W / n;
        for (let i = 0; i < n; i++) K.add("wood", ["#86603f", "#805a3b", "#8a6443"][i % 3], block(pw - 0.035, H, 0.06, 0.012), -W / 2 + pw * (i + 0.5), base + H / 2, 0.035);
        for (let i = 1; i < n; i++) K.add("metal", "#b9935a", block(0.022, H, 0.03, 0.005), -W / 2 + pw * i, base + H / 2, 0.025);
        K.add("wood", "#6f4d33", block(W + 0.04, 0.07, 0.13, 0.015), 0, base + H + 0.03, 0.065);
        const y = base + H + 0.07; spill(K, [-W / 2, y, 0.012], [W / 2, y, 0.012], [W / 2 + 0.25, y + 2.5, 0.012], [-W / 2 - 0.25, y + 2.5, 0.012], 0.85);
      }
    }
  }
  if (r.type === "living" || r.type === "dining") for (const w of runs) {
    // painted mouldings, two high, in even bays
    if (used.has(w) || w.b - w.a < 2.6 || items.some((p) => p.h > 5 && behind(p) === w)) continue;
    const L = w.b - w.a - 0.7, n = Math.max(1, Math.round(L / 3.4)), bw = (L - (n - 1) * 0.42) / n;
    stand(w, (w.a + w.b) / 2);
    for (let i = 0; i < n; i++) for (const [y0, y1] of [[0.62, 2.5], [2.92, 8.35]]) {
      const x = -L / 2 + bw / 2 + i * (bw + 0.42), c = "#f3ede1", t = 0.085;
      for (const s of [-1, 1]) { K.add("matt", c, block(t, y1 - y0, 0.05, 0.02), x + s * (bw / 2 - t / 2), base + (y0 + y1) / 2, 0.02); K.add("matt", c, block(bw - t, t, 0.05, 0.02), x, base + (s < 0 ? y0 + t / 2 : y1 - t / 2), 0.02); }
    }
  }
  if (["living", "bedroom", "master_bedroom", "study"].includes(r.type)) {
    const w = runs.filter((q) => !used.has(q) && q.b - q.a > 3.6 && !(sofa && behind(sofa) === q)).sort((a, b) => (b.b - b.a) - (a.b - a.a))[0];
    if (w) { stand(w, (w.a + w.b) / 2); const y = base + 7.95; K.add("gloss", "#f3f2ee", bend(block(3.05, 0.92, 0.72, 0.12, 3, 2), (x, yy, z) => [x, yy, z + (yy < 0 && z > 0 ? yy * 0.35 : 0)]), 0, y, 0.38); K.add("dark", "#3b3c3d", block(2.7, 0.03, 0.3, 0.01), 0, y - 0.42, 0.42, 14); K.add("metal", "#c9ccce", block(0.34, 0.05, 0.02, 0.004), 1.15, y - 0.02, 0.745); }
  }
  // switches at hand height beside each door
  for (const q of F.openings || []) {
    if (q.kind !== "door") continue;
    const w = runs.find((s) => s.o === q.o && Math.abs(s.at - q.at) < 0.8 && ((s.a > q.b - 0.3 && s.a < q.b + 0.4 && s.b - s.a > 1.2) || (s.b < q.a + 0.3 && s.b > q.a - 0.4 && s.b - s.a > 1.2)));
    if (!w) continue;
    const m = w.a > q.b - 0.3 ? Math.max(w.a, q.b) + 0.72 : Math.min(w.b, q.a) - 0.72;
    if (m < w.a + 0.2 || m > w.b - 0.2) continue;
    stand(w, m);
    K.add("gloss", "#f7f6f2", block(0.52, 0.3, 0.04, 0.02, 2), 0, base + 4.1, 0.02); for (const x of [-0.15, 0, 0.15]) K.add("gloss", "#ffffff", block(0.1, 0.17, 0.03, 0.01), x, base + 4.1, 0.045, -7);
  }
}
