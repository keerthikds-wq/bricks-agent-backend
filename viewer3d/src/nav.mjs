// How a person moves through the house, and what they can see from where they stand.
//
// Pure functions over the scene the server sends (no three.js), so the viewer uses them
// and the node tests (tests/dollhouse.test.js) hold them to it:
//   glide     ease a value to where it is going and arrive without a jolt, at any frame rate
//   step      one move on the walk grid: round corners, along walls, never through
//   route     the way from here to there, through the doors, down the middle of the passage
//   smooth    that way with its corners rounded, the way feet take them
//   look      which rooms the eye reaches from a spot (the rest need not be drawn)
//   aim       where on the plan a tap on the screen lands

/** Ease `v.at` to `to` in about `time` seconds, starting and stopping softly (a critically damped spring). */
export function glide(v, to, time, dt, max = Infinity) {
  const w = 2 / Math.max(1e-4, time), x = w * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const lim = max * time, d = Math.max(-lim, Math.min(lim, v.at - to)), goal = v.at - d, t = (v.v + w * d) * dt;
  v.v = (v.v - w * t) * e;
  let out = goal + (d + t) * e;
  if ((to - v.at > 0) === (out > to)) { out = to; v.v = 0; }
  v.at = out;
  return out;
}
/** The short way round from one heading to another. */
export const turnBy = (from, to) => { let d = (to - from) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

/* ── standing and moving ── */
export const BODY = 0.2;                 // the grid already keeps a shoulder off the walls: this only rounds the corners
const solid = (w, i, k) => i < 0 || k < 0 || i >= w.nx || k >= w.nz || w.rows[k][i] !== "0";
export function open(w, x, z) { return !!w && !solid(w, Math.floor(x / w.cell), Math.floor(z / w.cell)); }

/** The floor you can actually walk to: open cells joined to the main part of the house, not the corner a bed shuts off. Worked out once a floor. */
const WHOLE = new WeakMap();
export function reachable(w, x, z) {
  let m = WHOLE.get(w);
  if (!m) {
    m = new Int32Array(w.nx * w.nz);
    let id = 0, best = 0, size = 0;
    for (let n = 0; n < m.length; n++) {
      if (m[n] || solid(w, n % w.nx, Math.floor(n / w.nx))) continue;
      const q = [n]; m[n] = ++id;
      for (let h = 0; h < q.length; h++) { const i = q[h] % w.nx, k = Math.floor(q[h] / w.nx); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!solid(w, i + a, k + b)) { const c = (k + b) * w.nx + i + a; if (!m[c]) { m[c] = id; q.push(c); } } }
      if (q.length > size) { size = q.length; best = id; }
    }
    m.main = best; WHOLE.set(w, m);
  }
  const i = Math.floor(x / w.cell), k = Math.floor(z / w.cell);
  return !solid(w, i, k) && m[k * w.nx + i] === m.main;
}

/** Ease a point out of anything it touches. Returns [x, z] a body's width clear. */
function clearOf(w, x, z, r) {
  const c = w.cell;
  for (let pass = 0; pass < 4; pass++) {
    let worst = 1e-4, px = 0, pz = 0;
    const i0 = Math.floor((x - r) / c), i1 = Math.floor((x + r) / c), k0 = Math.floor((z - r) / c), k1 = Math.floor((z + r) / c);
    for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) {
      if (!solid(w, i, k)) continue;
      const nx = Math.max(i * c, Math.min((i + 1) * c, x)), nz = Math.max(k * c, Math.min((k + 1) * c, z)), dx = x - nx, dz = z - nz, d = Math.hypot(dx, dz);
      if (d >= r) continue;
      if (d > 1e-6) { if (r - d > worst) { worst = r - d; px = (dx / d) * worst; pz = (dz / d) * worst; } } else return null;     // inside something
    }
    if (worst <= 1e-4) return [x, z];
    x += px; z += pz;
  }
  return open(w, x, z) ? [x, z] : null;
}

/** Move by (dx, dz) from (x, z): along whatever is in the way, and gently toward a doorway you are only just missing. */
export function step(w, x, z, dx, dz) {
  const L = Math.hypot(dx, dz);
  if (L < 1e-7) return [x, z];
  // a hair inside a corner (a curve taken close, a rounding error): step out of it first, never stay held
  if (!open(w, x, z)) {
    let near = null;
    for (let r = 0.05; r < 2.5 && !near; r += 0.05) for (let a = 0; a < 16 && !near; a++) { const p = [x + Math.cos(a * 0.3927) * r, z + Math.sin(a * 0.3927) * r]; if (open(w, p[0], p[1])) near = p; }
    if (!near) return [x, z];
    [x, z] = near;
  }
  const walk = (x0, z0, ux, uz, dist) => {
    const n = Math.max(1, Math.ceil(dist / 0.12)), s = dist / n;
    let p = [x0, z0];
    for (let i = 0; i < n; i++) { const q = clearOf(w, p[0] + ux * s, p[1] + uz * s, BODY); if (!q) break; p = q; }
    return p;
  };
  const ux = dx / L, uz = dz / L;
  const p = walk(x, z, ux, uz, L), got = (p[0] - x) * ux + (p[1] - z) * uz;
  if (got > L * 0.4) return p;
  // held up: is there a way through a little to one side?
  let best = p, far = Math.max(0, got);
  for (const a of [0.35, -0.35, 0.75, -0.75, 1.15, -1.15]) {
    const c = Math.cos(a), s = Math.sin(a), vx = ux * c - uz * s, vz = ux * s + uz * c;
    const e = walk(x, z, vx, vz, 1.1), on = walk(e[0], e[1], ux, uz, 0.9), ahead = (on[0] - x) * ux + (on[1] - z) * uz;
    if (ahead < 0.95) continue;                       // it doesn't lead on
    const q = walk(x, z, vx, vz, L * 0.75), d = (q[0] - x) * ux + (q[1] - z) * uz;
    if (d > far + L * 0.05) { best = q; far = d; }
  }
  return best;
}

/** How far each open cell is from anything solid, in feet (to 3). Worked out once a floor. */
const FIELDS = new WeakMap();
function room(w) {
  let f = FIELDS.get(w);
  if (f) return f;
  f = new Float32Array(w.nx * w.nz).fill(0);
  const c = w.cell, R = Math.ceil(3 / c);
  for (let k = 0; k < w.nz; k++) for (let i = 0; i < w.nx; i++) {
    if (solid(w, i, k)) continue;
    let d = 3;
    for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) if (solid(w, i + a, k + b)) { const x = Math.max(0, Math.abs(a) - 0.5) * c, z = Math.max(0, Math.abs(b) - 0.5) * c, q = Math.hypot(x, z); if (q < d) d = q; }
    f[k * w.nx + i] = d;
  }
  FIELDS.set(w, f);
  return f;
}

/** Can you walk straight from a to b? */
export function straight(w, a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 0.03));
  for (let s = 1; s < n; s++) { const t = s / n; if (!open(w, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)) return false; }
  return true;
}

/**
 * A way over the walk grid from (x, z) to (tx, tz): through the doors, keeping to the
 * middle of passages rather than brushing along a wall, then pulled into straight lines.
 * Both ends must be open floor. null if there is no way.
 */
export function route(w, from, to) {
  if (!w) return null;
  const c = w.cell, nx = w.nx, nz = w.nz, cell = (p) => [Math.floor(p[0] / c), Math.floor(p[1] / c)];
  const [si, sk] = cell(from), [ti, tk] = cell(to);
  if (solid(w, si, sk) || solid(w, ti, tk)) return null;
  const f = room(w), N = nx * nz, cost = new Float32Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), start = sk * nx + si, end = tk * nx + ti;
  const heap = [], key = [];
  const push = (n, v) => { let i = heap.length; heap.push(n); key.push(v); while (i) { const p = (i - 1) >> 1; if (key[p] <= v) break; heap[i] = heap[p]; key[i] = key[p]; i = p; } heap[i] = n; key[i] = v; };
  const pop = () => { const top = heap[0], n = heap.pop(), v = key.pop(); if (heap.length) { let i = 0; for (;;) { let q = 2 * i + 1; if (q >= heap.length) break; if (q + 1 < heap.length && key[q + 1] < key[q]) q++; if (key[q] >= v) break; heap[i] = heap[q]; key[i] = key[q]; i = q; } heap[i] = n; key[i] = v; } return top; };
  cost[start] = 0; push(start, 0);
  const done = new Uint8Array(N);
  while (heap.length) {
    const n = pop();
    if (done[n]) continue;
    done[n] = 1;
    if (n === end) break;
    const i = n % nx, k = (n - i) / nx;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
      if ((!a && !b) || solid(w, i + a, k + b) || (a && b && (solid(w, i + a, k) || solid(w, i, k + b)))) continue;
      const m = (k + b) * nx + i + a, v = cost[n] + (a && b ? 1.4142 : 1) * (1 + 0.55 * Math.max(0, 1.1 - f[m]));
      if (v < cost[m] - 1e-5) { cost[m] = v; prev[m] = n; push(m, v + Math.hypot(i + a - ti, k + b - tk)); }
    }
  }
  if (!done[end]) return null;
  const cells = [];
  for (let p = end; p !== -1; p = prev[p]) cells.push([((p % nx) + 0.5) * c, (Math.floor(p / nx) + 0.5) * c]);
  cells.reverse(); cells[0] = from.slice(); cells[cells.length - 1] = to.slice();
  if (cells.length === 1) cells.push(to.slice());
  // pull the string: a point stays only where the straight line past it is blocked or scrapes a wall
  const roomy = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 0.4); let low = 3; for (let s = 1; s < n; s++) { const t = s / n; low = Math.min(low, f[Math.floor((a[1] + (b[1] - a[1]) * t) / c) * nx + Math.floor((a[0] + (b[0] - a[0]) * t) / c)]); } return low; };
  const out = [cells[0]];
  for (let i = 0; i < cells.length - 1;) {
    let j = cells.length - 1;
    while (j > i + 1 && !straight(w, cells[i], cells[j])) j--;
    // rather than cut the corner close, keep one more point where the passage is wider
    if (j > i + 3 && j < cells.length - 1 && roomy(cells[i], cells[j]) < 0.3) { let k = j - 1; while (k > i + 1 && roomy(cells[i], cells[k]) < 0.3) k--; if (k > i + 1) j = k; }
    out.push(cells[j]); i = j;
  }
  return out;
}

/** The same way with its corners rounded (as wide as the floor allows), as many short steps. */
export function smooth(w, pts, turn = 1.8) {
  if (!pts || pts.length < 3) return pts;
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1], b = pts[i], c = pts[i + 1], la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]);
    let t = Math.min(turn, la * 0.48, lc * 0.48), done = false;
    for (; t > 0.2 && !done; t *= 0.55) {
      const p = [b[0] + ((a[0] - b[0]) / la) * t, b[1] + ((a[1] - b[1]) / la) * t], q = [b[0] + ((c[0] - b[0]) / lc) * t, b[1] + ((c[1] - b[1]) / lc) * t], arc = [];
      for (let s = 0; s <= 8; s++) { const k = s / 8, u = 1 - k; arc.push([u * u * p[0] + 2 * u * k * b[0] + k * k * q[0], u * u * p[1] + 2 * u * k * b[1] + k * k * q[1]]); }
      if (!w || (arc.every(([x, z]) => open(w, x, z)) && arc.every((q, i) => !i || straight(w, arc[i - 1], q)))) { out.push(...arc); done = true; }
    }
    if (!done) out.push(b);
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/* ── seeing ── */
/** What stops the eye on a floor, on a 3" grid: walls, not their windows and doors. Built once. */
const EYES = new WeakMap();
export function eyes(F) {
  let g = EYES.get(F);
  if (g) return g;
  const c = 0.25, pad = 1, W = Math.max(...F.rooms.map((r) => r.x + r.w)) + 2 * pad, D = Math.max(...F.rooms.map((r) => r.z + r.d)) + 2 * pad;
  const nx = Math.ceil(W / c), nz = Math.ceil(D / c), a = new Uint8Array(nx * nz), lo = F.base + 3.6, hi = F.base + 6.4, w = F.walls || {};
  for (const b of [...(w.inside || []), ...(w.front || []), ...(w.back || []), ...(w.left || []), ...(w.right || []), ...(F.detail || [])]) {
    if (String(b[6]).startsWith("glass") || b[1] > lo || b[4] < hi) continue;
    // a cell whose middle is in the wall
    for (let k = Math.max(0, Math.ceil((b[2] + pad) / c - 0.5)); k <= Math.min(nz - 1, Math.floor((b[5] + pad) / c - 0.5)); k++) for (let i = Math.max(0, Math.ceil((b[0] + pad) / c - 0.5)); i <= Math.min(nx - 1, Math.floor((b[3] + pad) / c - 0.5)); i++) a[k * nx + i] = 1;
  }
  g = { c, pad, nx, nz, a };
  EYES.set(F, g);
  return g;
}
const shut = (g, x, z) => { const i = Math.floor((x + g.pad) / g.c), k = Math.floor((z + g.pad) / g.c); return i >= 0 && k >= 0 && i < g.nx && k < g.nz && g.a[k * g.nx + i] === 1; };
const roomAt = (F, x, z) => F.rooms.findIndex((r) => x > r.x && x < r.x + r.w && z > r.z && z < r.z + r.d);

/** Every room some part of which can be seen from (x, z), looking all the way round: a Set of indexes. */
export function look(F, x, z, rays = 240) {
  const g = eyes(F), out = new Set(), here = roomAt(F, x, z);
  if (here >= 0) out.add(here);
  const span = Math.hypot(g.nx, g.nz) * g.c;
  for (let q = 0; q < rays; q++) {
    const a = (q / rays) * Math.PI * 2, dx = Math.cos(a), dz = Math.sin(a);
    let last = here;
    for (let d = 0.2; d < span; d += 0.2) {
      const px = x + dx * d, pz = z + dz * d;
      if (px < -1 || pz < -1 || px > g.nx * g.c || pz > g.nz * g.c || shut(g, px, pz)) break;
      const r = F.rooms[last];
      if (r && px > r.x && px < r.x + r.w && pz > r.z && pz < r.z + r.d) continue;
      last = roomAt(F, px, pz);
      if (last >= 0) out.add(last);
    }
  }
  return out;
}

/**
 * Where a look from (x, y, z) along (dx, dy, dz) lands: { x, z, floor } on open floor, or a
 * step short of the wall or furniture in the way. y is up; F is the floor stood on.
 */
export function aim(F, x, y, z, dx, dy, dz, reach = 70) {
  const g = eyes(F), w = F.walk, up = y - F.base;
  let bx = x, bz = z;
  for (let d = 0.1; d < reach; d += 0.1) {
    const px = x + dx * d, pz = z + dz * d, h = up + dy * d;
    if (h <= 0.02) return { x: px, z: pz, floor: true };
    const i = Math.floor(px / w.cell), k = Math.floor(pz / w.cell), out = i < 0 || k < 0 || i >= w.nx || k >= w.nz;
    if (out || shut(g, px, pz) || h > 10) return { x: bx, z: bz, floor: false };
    if (w.rows[k][i] === "2" && h < 2.4) return { x: bx, z: bz, floor: false };
    if (w.rows[k][i] === "0") { bx = px; bz = pz; }
  }
  return { x: bx, z: bz, floor: false };
}

/* ── keeping pace ── */
/**
 * Decides how much a frame may cost, from how the frames are arriving. Level 0 is
 * everything at full sharpness; each level down draws a little less. It steps down within
 * a second of falling behind, back up only after a long smooth stretch, and never see-saws.
 * A phone that is held to 30 frames a second (battery saver) gains nothing from drawing
 * less, so when stepping down doesn't help it goes back.
 */
/**
 * An even beat. A screen refreshes 60, 90 or 120 times a second; a house drawn at whatever
 * the phone can manage in between lands on uneven refreshes, and the eye reads that as a jerk
 * even when the average is high. So the house is drawn on every refresh, every second or every
 * third one, whichever this phone can hold, and the walk moves on by exactly that much.
 */
export class Beat {
  constructor() { this.hz = 60; this.div = 1; this.at = 0; this.was = 0; this.gaps = []; this.err = 0; this.known = false; }
  get rate() { return this.hz / this.div; }
  /** Every refresh, with its time in ms: true when a frame is due. */
  due(ms) {
    if (this.was) { const g = ms - this.was; if (g > 2 && g < 60) this.gaps.push(g); }
    this.was = ms;
    if (this.gaps.length >= 48) {
      // the quick refreshes say what the screen does; the slow ones say what the phone did
      const g = this.gaps.sort((a, b) => a - b)[12], near = [60, 72, 90, 120, 144, 165].reduce((a, b) => (Math.abs(1000 / b - g) < Math.abs(1000 / a - g) ? b : a));
      this.gaps = [];
      if (near !== this.hz || !this.known) { const r = this.known ? this.rate : 60; this.hz = near; this.known = true; this.div = Math.max(1, Math.round(near / Math.min(near, Math.max(30, r)))); }
    }
    if (ms - this.at < (this.div - 0.5) * (1000 / this.hz)) return false;
    this.at = ms;
    return true;
  }
  /** The time to walk on by: whole beats, with what is left over let in a little at a time. */
  even(dt) {
    const b = 1 / this.rate;
    if (dt > 0.2) { this.err = 0; return dt; }
    const n = Math.max(1, Math.round(dt / b)), left = Math.max(-0.08 * b, Math.min(0.08 * b, this.err + dt - n * b));
    this.err = Math.max(-b, Math.min(b, this.err + dt - n * b - left));
    return n * b + left;
  }
  /** This phone can't hold the beat even drawing less: a slower, steady one. Never under 30. */
  ease() { if (this.hz / (this.div + 1) < 29) return false; this.div++; this.err = 0; return true; }
}

export class Pace {
  constructor(levels, start = 0) { this.levels = levels; this.level = start; this.t = 0; this.n = 0; this.good = 0; this.ban = {}; this.clock = 0; this.trail = []; this.capped = false; this.skip = 0; }
  /**
   * Feed one frame's length in seconds, the beat it should keep, and whether the view is moving.
   * Returns the level, or null while it hasn't changed. Never sharpens mid-step: that is a hitch.
   */
  frame(dt, rate = 60, moving = false) {
    dt *= rate / 60;
    this.clock += dt;
    if (dt > 0.25) { this.t = this.n = 0; return null; }              // a pause, not a slow frame
    if (this.skip > 0) { this.skip--; return null; }                  // the frames just after a change don't count
    this.t += dt; this.n++;
    if (this.t < 0.7) return null;
    const fps = this.n / this.t;
    this.t = this.n = 0;
    const was = this.level;
    if (fps < 46 && !this.capped) {
      this.good = 0;
      const back = this.trail[this.trail.length - 2];
      if (back && fps < back.fps * 1.12 && fps > 24) { this.capped = true; this.level = back.level; this.trail = []; } else if (was < this.levels - 1) { this.trail.push({ level: was, fps }); this.ban[was] = this.clock + 45; this.level = Math.min(this.levels - 1, was + (fps < 24 ? 2 : 1)); } else this.slow = (this.slow || 0) + 1;
    } else if (fps < 24 && was < this.levels - 1) { this.good = 0; this.capped = false; this.level++; }
    else if (fps < 46) this.slow = (this.slow || 0) + 1;
    else if (fps > 56) { this.trail = []; this.slow = 0; if (++this.good >= 7 && !moving && was > 0 && !(this.ban[was - 1] > this.clock)) { this.level--; this.good = 0; } }
    if (this.level === was) return null;
    this.skip = 3;
    return this.level;
  }
}
