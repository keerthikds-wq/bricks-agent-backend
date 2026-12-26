// A joiner's kit: soft-edged blocks, cushions, turned pieces, bent sheets.
//
// Nothing real has a razor edge, and the thin bright line a rounded edge catches is
// much of what tells the eye "object" from "diagram". Every piece is made from these,
// in feet, and poured into one mesh per material per floor.
import * as THREE from "three";

const C = new THREE.Color();

/** A block with rounded edges, centred. s = steps in the curve; `mid` adds points across the faces, for bending. */
export function block(w, h, d, r = 0.03, s = 1, mid = 0) {
  r = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3);
  const line = (L) => { const a = L / 2, o = []; for (let k = 0; k <= s; k++) o.push(-a + (r * k) / s); for (let k = 1; k <= mid; k++) o.push(-a + r + ((L - 2 * r) * k) / (mid + 1)); for (let k = s; k >= 0; k--) o.push(a - (r * k) / s); return o; };
  const D = [w, h, d], X = D.map(line), P = { pos: [], nor: [], uv: [], idx: [] };
  for (let f = 0; f < 6; f++) {
    const ax = f >> 1, sg = f & 1 ? -1 : 1, u = ax === 0 ? 2 : 0, v = ax === 1 ? 2 : 1, U = X[u], V = X[v], base = P.pos.length / 3;
    // grain and weave run the long way of each face
    const turn = D[u] > D[v];
    for (const b of V) for (const a of U) {
      const p = [0, 0, 0]; p[ax] = sg * D[ax] / 2; p[u] = a; p[v] = b;
      const q = p.map((x, i) => Math.max(-D[i] / 2 + r, Math.min(D[i] / 2 - r, x))), n = p.map((x, i) => x - q[i]), l = Math.hypot(...n) || 1;
      for (let i = 0; i < 3; i++) { P.pos.push(q[i] + (n[i] / l) * r); P.nor.push(n[i] / l); }
      if (turn) P.uv.push(b, a); else P.uv.push(a, b);
    }
    // winding: outward whichever way the axes run
    const flip = (ax === 0 ? -1 : ax === 1 ? -1 : 1) * sg < 0, nu = U.length;
    for (let j = 0; j < V.length - 1; j++) for (let i = 0; i < nu - 1; i++) { const a = base + j * nu + i, b = a + 1, c = a + nu, e = c + 1; if (flip) P.idx.push(a, c, b, b, c, e); else P.idx.push(a, b, c, b, e, c); }
  }
  return P;
}

/** Move every point, then work the soft normals out again (points that meet share one). */
export function bend(P, fn) {
  for (let i = 0; i < P.pos.length; i += 3) { const q = fn(P.pos[i], P.pos[i + 1], P.pos[i + 2]); P.pos[i] = q[0]; P.pos[i + 1] = q[1]; P.pos[i + 2] = q[2]; }
  return soften(P);
}
export function soften(P) {
  const m = new Map(), k = (i) => `${Math.round(P.pos[i * 3] * 400)},${Math.round(P.pos[i * 3 + 1] * 400)},${Math.round(P.pos[i * 3 + 2] * 400)}`, keys = [];
  for (let i = 0; i < P.pos.length / 3; i++) { keys.push(k(i)); if (!m.has(keys[i])) m.set(keys[i], [0, 0, 0]); }
  for (let t = 0; t < P.idx.length; t += 3) {
    const [a, b, c] = [P.idx[t], P.idx[t + 1], P.idx[t + 2]], g = (i, x) => P.pos[i * 3 + x];
    const ux = g(b, 0) - g(a, 0), uy = g(b, 1) - g(a, 1), uz = g(b, 2) - g(a, 2), vx = g(c, 0) - g(a, 0), vy = g(c, 1) - g(a, 1), vz = g(c, 2) - g(a, 2);
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    for (const i of [a, b, c]) { const q = m.get(keys[i]); q[0] += n[0]; q[1] += n[1]; q[2] += n[2]; }
  }
  for (let i = 0; i < keys.length; i++) { const q = m.get(keys[i]), l = Math.hypot(...q) || 1; P.nor[i * 3] = q[0] / l; P.nor[i * 3 + 1] = q[1] / l; P.nor[i * 3 + 2] = q[2] / l; }
  return P;
}

/** A stuffed cushion: full in the middle, held in at the seams, no two quite alike. */
export function cushion(w, h, d, { r = 0.16, puff = 0.12, seed = 1 } = {}) {
  const a = w / 2, b = d / 2;
  return bend(block(w, h, d, r, 2, 3), (x, y, z) => {
    const e = (1 - (x / a) ** 2) * (1 - (z / b) ** 2), s = Math.sin(x * 2.3 + seed * 5.1) * Math.cos(z * 2.9 + seed * 3.7);
    return [x * (1 + 0.012 * s), y + Math.sign(y) * puff * Math.max(0, e) + 0.02 * s * (y > 0 ? 1 : 0), z];
  });
}
/** A loose pillow, corners drawn out to points. */
export function pillow(w, h, t, seed = 1) {
  const n = 9, P = { pos: [], nor: [], uv: [], idx: [] };
  for (const side of [1, -1]) {
    const base = P.pos.length / 3;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const u = (i / (n - 1)) * 2 - 1, v = (j / (n - 1)) * 2 - 1, f = Math.pow(Math.max(0, (1 - u ** 4) * (1 - v ** 4)), 0.55), pinch = 1 - 0.09 * (1 - Math.abs(u * v));
      const cr = 0.05 * Math.sin(u * 7 + seed * 9) * Math.cos(v * 5 + seed) * f;
      P.pos.push((u * w / 2) * (Math.abs(v) > 0.99 ? pinch : 1 - 0.09 * (1 - Math.abs(v)) * (Math.abs(u) > 0.99 ? 1 : 0)), (v * h / 2) * (Math.abs(u) > 0.99 ? 1 : pinch + 0.09 * (1 - Math.abs(v))), side * (t / 2) * (f + cr));
      P.nor.push(0, 0, side); P.uv.push(u * w / 2, v * h / 2);
    }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = base + j * n + i, b = a + 1, c = a + n, e = c + 1; if (side > 0) P.idx.push(a, b, c, b, e, c); else P.idx.push(a, c, b, b, c, e); }
  }
  return soften(P);
}
/** Turned on a lathe: [[radius, height], …] from the bottom up. */
export function turned(prof, seg = 20, sx = 1, sz = 1) {
  const P = { pos: [], nor: [], uv: [], idx: [] }, N = [];
  for (let i = 0; i < prof.length - 1; i++) { const dr = prof[i + 1][0] - prof[i][0], dy = prof[i + 1][1] - prof[i][1], l = Math.hypot(dr, dy) || 1; N.push([dy / l, -dr / l]); }
  let run = 0;
  for (let i = 0; i < prof.length - 1; i++) {
    const base = P.pos.length / 3, mix = (a, b) => (a && b && a[0] * b[0] + a[1] * b[1] > 0.72 ? [a[0] + b[0], a[1] + b[1]] : b || a);
    const len = Math.hypot(prof[i + 1][0] - prof[i][0], prof[i + 1][1] - prof[i][1]);
    for (const e of [0, 1]) {
      const [r, y] = prof[i + e]; const n = e ? mix(N[i + 1], N[i]) : mix(N[i - 1], N[i]); const nn = e && N[i + 1] && N[i][0] * N[i + 1][0] + N[i][1] * N[i + 1][1] <= 0.72 ? N[i] : n;
      for (let k = 0; k <= seg; k++) { const a = (k / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); P.pos.push(r * c * sx, y, r * s * sz); const l = Math.hypot(nn[0] * c / sx, nn[1], nn[0] * s / sz) || 1; P.nor.push((nn[0] * c) / sx / l, nn[1] / l, (nn[0] * s) / sz / l); P.uv.push((k / seg) * Math.max(0.6, r * 6.28), run + e * len); }
    }
    run += len;
    for (let k = 0; k < seg; k++) { const a = base + k, b = a + 1, c = a + seg + 1, e = c + 1; P.idx.push(a, c, b, b, c, e); }
  }
  return P;
}
/** A round bar from one point to another, tapering. */
export function bar(a, b, r0, r1 = r0, seg = 10) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
  const P = turned([[0, 0], [r0, 0], [r1, L], [0, L]], seg), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()), v = new THREE.Vector3();
  for (let i = 0; i < P.pos.length; i += 3) { v.fromArray(P.pos, i).applyQuaternion(q).add(A).toArray(P.pos, i); v.fromArray(P.nor, i).applyQuaternion(q).toArray(P.nor, i); }
  return P;
}
/** A bent sheet: fn(u, v) → point, u and v from 0 to 1. Drapes, leaves, a chair's back. */
export function sheet(fn, nu, nv, su = 1, sv = 1) {
  const P = { pos: [], nor: [], uv: [], idx: [] };
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { P.pos.push(...fn(i / nu, j / nv)); P.nor.push(0, 1, 0); P.uv.push((i / nu) * su, (j / nv) * sv); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, e = c + 1; P.idx.push(a, b, c, b, e, c); }
  return soften(P);
}

/** Everything poured into one set of buffers per material. */
export class Pour {
  constructor() { this.slots = new Map(); this.m = new THREE.Matrix4(); this.room = null; this.tag = null; this.item = -1; this.tint = null; }
  /** Pieces that follow are placed here: centre (viewer feet) and heading. */
  at(x, y, z, deg = 0, mirror = false) { this.m.makeRotationY((deg * Math.PI) / 180).setPosition(x, y, z); if (mirror) this.m.multiply(new THREE.Matrix4().makeScale(-1, 1, 1)); this.flip = mirror; return this; }
  in(room) { this.room = room; return this; }
  /** Add a part: material slot, colour, the part, and where it goes in the piece (x y z, then turns in degrees). */
  add(slot, colour, P, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    let s = this.slots.get(slot);
    if (!s) this.slots.set(slot, s = { pos: [], nor: [], uv: [], col: [], idx: [], ranges: [], parts: [] });
    const D = Math.PI / 180, M = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx * D, ry * D, rz * D, "YXZ")).setPosition(x, y, z).premultiply(this.m), N = new THREE.Matrix3().setFromMatrix4(M);
    const base = s.pos.length / 3, n = P.pos.length / 3, v = new THREE.Vector3(), own = this.tint && this.tint(this.room, this.tag, slot, colour); if (own) C.copy(own); else C.set(colour);
    if (!P.col) s.parts.push({ start: base, count: n, hex: colour, tag: this.tag, item: this.item, room: this.room });
    // a different stretch of the cloth or timber for every part
    const ou = P.raw ? 0 : (base * 0.37) % 7, ov = P.raw ? 0 : (base * 0.73) % 5;
    for (let i = 0; i < n; i++) {
      v.fromArray(P.pos, i * 3).applyMatrix4(M); s.pos.push(v.x, v.y, v.z);
      v.fromArray(P.nor, i * 3).applyMatrix3(N).normalize(); s.nor.push(v.x, v.y, v.z);
      s.uv.push(P.uv[i * 2] + ou, P.uv[i * 2 + 1] + ov);
      if (P.col) s.col.push(C.r * P.col[i], C.g * P.col[i], C.b * P.col[i]); else s.col.push(C.r, C.g, C.b);
    }
    for (let t = 0; t < P.idx.length; t += 3) if (this.flip) s.idx.push(base + P.idx[t], base + P.idx[t + 2], base + P.idx[t + 1]); else s.idx.push(base + P.idx[t], base + P.idx[t + 1], base + P.idx[t + 2]);
    const last = s.ranges[s.ranges.length - 1];
    if (last && last.room === this.room) last.count += n; else s.ranges.push({ start: base, count: n, room: this.room });
    return this;
  }
  /**
   * → [{ slot, geometry, ranges, rooms }]. With `byRoom`, `rooms` holds one more geometry for each room:
   * the same buffers on the graphics chip, drawing only that room's share of them.
   */
  meshes(lit = true, byRoom = false) {
    const out = [];
    for (const [slot, s] of this.slots) {
      let shares = null;
      if (byRoom) {
        // each room's triangles together, one after another
        const of = new Map(), at = (v) => { let lo = 0, hi = s.ranges.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (s.ranges[m].start <= v) lo = m; else hi = m - 1; } return s.ranges[lo].room; };
        for (let t = 0; t < s.idx.length; t += 3) { const r = at(s.idx[t]); let l = of.get(r); if (!l) of.set(r, l = []); l.push(s.idx[t], s.idx[t + 1], s.idx[t + 2]); }
        s.idx = []; shares = [];
        for (const [room, l] of of) { shares.push({ room, start: s.idx.length, count: l.length }); for (const i of l) s.idx.push(i); }
      }
      const g = new THREE.BufferGeometry(), n = s.pos.length / 3;
      g.setAttribute("position", new THREE.Float32BufferAttribute(s.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(s.nor, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(s.uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(s.col, 3));
      if (lit) { g.setAttribute("aDay", new THREE.Float32BufferAttribute(new Float32Array(n * 3).fill(0.5), 3)); g.setAttribute("aLamp", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); }
      g.setIndex(n > 65535 ? new THREE.Uint32BufferAttribute(s.idx, 1) : new THREE.Uint16BufferAttribute(s.idx, 1));
      g.computeBoundingSphere();
      const rooms = shares && shares.map(({ room, start, count }) => {
        const q = new THREE.BufferGeometry(), b = new THREE.Box3(), v = new THREE.Vector3();
        for (const k in g.attributes) q.setAttribute(k, g.attributes[k]);
        q.setIndex(g.index); q.setDrawRange(start, count);
        for (let i = start; i < start + count; i++) b.expandByPoint(v.fromArray(s.pos, s.idx[i] * 3));
        q.boundingBox = b; q.boundingSphere = b.getBoundingSphere(new THREE.Sphere());
        return { room, geometry: q };
      });
      out.push({ slot, geometry: g, ranges: s.ranges, rooms, parts: s.parts });
    }
    return out;
  }
}
/** Parts of a piece built round a point of their own. */
Pour.prototype.at2 = function (x, y, z, fn) { const was = this.m.clone(); this.m.multiply(new THREE.Matrix4().makeTranslation(x, y, z)); fn(); this.m.copy(was); };
/** …with its texture placed exactly as given (a picture in its frame). */
Pour.prototype.addRaw = function (slot, colour, P) { P.raw = true; return this.add(slot, colour, P); };
