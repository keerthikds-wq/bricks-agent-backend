// The light in the house, worked out once per house in a worker (dist/baker.js).
//
// What makes a room look real is not the sun patch on the floor but everything it
// does next: it lights the wall beside it, which lights the ceiling, which fills the
// corner behind the sofa. That is a radiosity problem, and a house of a few hundred
// boxes is small enough to solve on the phone: every patch of wall, floor and ceiling
// (about 8" square) looks round the house along a set of rays, and gathers the light of
// whatever each ray meets: sky through a window, a sunlit floor, a lit wall. Repeated a
// few times, each pass carries the light one bounce further and smooths the last one.
//
// Two solutions share the same rays: DAY (sky and sun) and LAMPS (every room's ceiling
// light). The viewer mixes them for the hour (light.js). The direct sun itself is left
// to the renderer's shadow map, which draws it crisp.
//
// In:  { boxes: Float32Array(n×9) [x0 y0 z0 x1 y1 z1 r g b], tris: Float32Array(m×12) [9 pos, rgb],
//        charts: Int32Array(k×7) [x y nu nv box face _], atlasW, atlasH, probes: Float32Array(p×6) [pos, normal],
//        lamps: Float32Array(l×7) [pos, r g b, reach], rooms: Float32Array(r×6) boxes of air, open: how far
//        window light is opened up indoors, part: which share of the rays this worker takes, sun: { dir, e }, sky: { top, horizon, ground } , passes, rays }
// Out: { pass, done, day, lamps (Float32 RGBA atlases), probeDay, probeLamps }
// Coordinates are the viewer's: feet, Y up, −Z away from the road.

const EPS = 0.02;
let job = 0;

function solve(m, id) {
  const { boxes: B, tris: T, charts: C, atlasW: W, atlasH: H, probes: P, lamps: L, sun, sky } = m;
  const nb = B.length / 9, nt = T.length / 12, np = nb + nt;

  /* ── a bounding tree over boxes and triangles ── */
  const lo = new Float32Array(np * 3), hi = new Float32Array(np * 3);
  for (let i = 0; i < nb; i++) for (let a = 0; a < 3; a++) { lo[i * 3 + a] = B[i * 9 + a]; hi[i * 3 + a] = B[i * 9 + 3 + a]; }
  for (let i = 0; i < nt; i++) for (let a = 0; a < 3; a++) {
    const p = T[i * 12 + a], q = T[i * 12 + 3 + a], r = T[i * 12 + 6 + a];
    lo[(nb + i) * 3 + a] = Math.min(p, q, r) - 1e-3; hi[(nb + i) * 3 + a] = Math.max(p, q, r) + 1e-3;
  }
  const order = new Int32Array(np); for (let i = 0; i < np; i++) order[i] = i;
  const nodeB = new Float32Array(np * 2 * 6 + 12), nodeI = new Int32Array(np * 2 * 2 + 4);   // [first or left, count (0 = inner)]
  let nn = 1;
  const build = (n, s, e) => {
    const b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
    for (let i = s; i < e; i++) for (let a = 0; a < 3; a++) { const o = order[i] * 3 + a; if (lo[o] < b[a]) b[a] = lo[o]; if (hi[o] > b[a + 3]) b[a + 3] = hi[o]; }
    nodeB.set(b, n * 6);
    if (e - s <= 3) { nodeI[n * 2] = s; nodeI[n * 2 + 1] = e - s; return; }
    // the best of a few cuts on each axis, by surface area
    let best = Infinity, ax = 0, cut = 0;
    for (let a = 0; a < 3; a++) for (let k = 1; k < 8; k++) {
      const c = b[a] + ((b[a + 3] - b[a]) * k) / 8;
      const l = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity], r = l.slice(); let nl = 0, nr = 0;
      for (let i = s; i < e; i++) { const o = order[i] * 3, side = (lo[o + a] + hi[o + a]) / 2 < c ? (nl++, l) : (nr++, r); for (let q = 0; q < 3; q++) { if (lo[o + q] < side[q]) side[q] = lo[o + q]; if (hi[o + q] > side[q + 3]) side[q + 3] = hi[o + q]; } }
      if (!nl || !nr) continue;
      const sa = (v) => { const x = v[3] - v[0], y = v[4] - v[1], z = v[5] - v[2]; return x * y + y * z + z * x; };
      const cost = sa(l) * nl + sa(r) * nr;
      if (cost < best) { best = cost; ax = a; cut = c; }
    }
    let mid = s;
    if (best < Infinity) { for (let i = s; i < e; i++) { const o = order[i] * 3 + ax; if ((lo[o] + hi[o]) / 2 < cut) { const t = order[i]; order[i] = order[mid]; order[mid++] = t; } } } else mid = (s + e) >> 1;
    const left = nn; nn += 2;
    nodeI[n * 2] = left; nodeI[n * 2 + 1] = 0;
    build(left, s, mid); build(left + 1, mid, e);
  };
  if (np) build(0, 0, np);

  // the nearest thing along a ray: hitP (which), hitT, hitF (box face: 0 +x 1 −x 2 +y 3 −y 4 +z 5 −z)
  let hitP = -1, hitT = 0, hitF = 0;
  const stack = new Int32Array(64);
  const trace = (ox, oy, oz, dx, dy, dz, max, any) => {
    hitP = -1; hitT = max;
    const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9);
    let sp = 0; stack[sp++] = 0;
    while (sp) {
      const n = stack[--sp], q = n * 6;
      let t0 = (nodeB[q] - ox) * ix, t1 = (nodeB[q + 3] - ox) * ix, a = Math.min(t0, t1), b = Math.max(t0, t1);
      t0 = (nodeB[q + 1] - oy) * iy; t1 = (nodeB[q + 4] - oy) * iy; a = Math.max(a, Math.min(t0, t1)); b = Math.min(b, Math.max(t0, t1));
      t0 = (nodeB[q + 2] - oz) * iz; t1 = (nodeB[q + 5] - oz) * iz; a = Math.max(a, Math.min(t0, t1)); b = Math.min(b, Math.max(t0, t1));
      if (b < 0 || a > b || a > hitT) continue;
      const c = nodeI[n * 2 + 1], f = nodeI[n * 2];
      if (!c) {
        // nearer child last on the stack, so it is looked at first
        const l = f * 6, r = l + 6;
        const dl = (nodeB[l] + nodeB[l + 3]) * dx + (nodeB[l + 1] + nodeB[l + 4]) * dy + (nodeB[l + 2] + nodeB[l + 5]) * dz;
        const dr = (nodeB[r] + nodeB[r + 3]) * dx + (nodeB[r + 1] + nodeB[r + 4]) * dy + (nodeB[r + 2] + nodeB[r + 5]) * dz;
        if (dl < dr) { stack[sp++] = f + 1; stack[sp++] = f; } else { stack[sp++] = f; stack[sp++] = f + 1; }
        continue;
      }
      for (let i = f; i < f + c; i++) {
        const p = order[i];
        if (p < nb) {
          const o = p * 9;
          const x0 = (B[o] - ox) * ix, x1 = (B[o + 3] - ox) * ix, y0 = (B[o + 1] - oy) * iy, y1 = (B[o + 4] - oy) * iy, z0 = (B[o + 2] - oz) * iz, z1 = (B[o + 5] - oz) * iz;
          const nx = Math.min(x0, x1), ny = Math.min(y0, y1), nz = Math.min(z0, z1);
          const tn = Math.max(nx, ny, nz), tf = Math.min(Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1));
          // a ray that starts inside a box is that box's own surface looking out: it passes
          if (tn < 0 || tn > tf || tn >= hitT) continue;
          hitT = tn; hitP = p; hitF = tn === nx ? (dx > 0 ? 1 : 0) : tn === ny ? (dy > 0 ? 3 : 2) : (dz > 0 ? 5 : 4);
          if (any) return true;
        } else {
          const o = (p - nb) * 12;
          const ax = T[o], ay = T[o + 1], az = T[o + 2], e1x = T[o + 3] - ax, e1y = T[o + 4] - ay, e1z = T[o + 5] - az, e2x = T[o + 6] - ax, e2y = T[o + 7] - ay, e2z = T[o + 8] - az;
          const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, det = e1x * px + e1y * py + e1z * pz;
          if (Math.abs(det) < 1e-9) continue;
          const inv = 1 / det, sx = ox - ax, sy = oy - ay, sz = oz - az, u = (sx * px + sy * py + sz * pz) * inv;
          if (u < 0 || u > 1) continue;
          const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x, v = (dx * qx + dy * qy + dz * qz) * inv;
          if (v < 0 || u + v > 1) continue;
          const t = (e2x * qx + e2y * qy + e2z * qz) * inv;
          if (t < 0.01 || t >= hitT) continue;
          hitT = t; hitP = p; hitF = 6;
          if (any) return true;
        }
      }
    }
    return hitP >= 0;
  };
  // is a point inside something solid? (a wall's end buried in the next wall)
  const buried = (x, y, z, self) => {
    let sp = 0; stack[sp++] = 0;
    while (sp) {
      const n = stack[--sp], q = n * 6;
      if (x < nodeB[q] || x > nodeB[q + 3] || y < nodeB[q + 1] || y > nodeB[q + 4] || z < nodeB[q + 2] || z > nodeB[q + 5]) continue;
      const c = nodeI[n * 2 + 1], f = nodeI[n * 2];
      if (!c) { stack[sp++] = f; stack[sp++] = f + 1; continue; }
      for (let i = f; i < f + c; i++) { const p = order[i]; if (p < nb && p !== self) { const o = p * 9; if (x > B[o] && x < B[o + 3] && y > B[o + 1] && y < B[o + 4] && z > B[o + 2] && z < B[o + 5]) return true; } }
    }
    return false;
  };

  /* ── the patches: atlas texels, then loose points (furniture) ── */
  const chartOf = new Int32Array(nb * 6).fill(-1), nc = C.length / 7;
  let nTex = 0; for (let c = 0; c < nc; c++) { chartOf[C[c * 7 + 4] * 6 + C[c * 7 + 5]] = c; nTex += C[c * 7 + 2] * C[c * 7 + 3]; }
  const nP = P.length / 6, N = nTex + nP;
  const pos = new Float32Array(N * 3), nor = new Int8Array(N), at = new Int32Array(nTex), start = new Int32Array(nc), ok = new Uint8Array(N);
  const AX = [[0, 1, 2, 1], [0, -1, 2, 1], [1, 1, 0, 2], [1, -1, 0, 2], [2, 1, 0, 1], [2, -1, 0, 1]];   // face → [axis, sign, u axis, v axis]
  let k = 0;
  for (let c = 0; c < nc; c++) {
    const [x, y, nu, nv, b, f] = C.subarray(c * 7, c * 7 + 6), [ax, sg, ua, va] = AX[f], o = b * 9;
    start[c] = k;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++, k++) {
      const q = k * 3, u0 = B[o + ua], u1 = B[o + 3 + ua], v0 = B[o + va], v1 = B[o + 3 + va];
      // corners pulled a touch in, so an edge patch doesn't sit in the crack between two walls
      const iu = Math.min(0.06, (u1 - u0) * 0.2), iv = Math.min(0.06, (v1 - v0) * 0.2);
      pos[q + ax] = (sg > 0 ? B[o + 3 + ax] : B[o + ax]) + sg * EPS;
      pos[q + ua] = u0 + iu + (u1 - u0 - 2 * iu) * (nu > 1 ? i / (nu - 1) : 0.5); pos[q + va] = v0 + iv + (v1 - v0 - 2 * iv) * (nv > 1 ? j / (nv - 1) : 0.5);
      nor[k] = f; at[k] = (y + j) * W + x + i;
      ok[k] = buried(pos[q], pos[q + 1], pos[q + 2], b) ? 0 : 1;
    }
  }
  for (let i = 0; i < nP; i++, k++) { for (let a = 0; a < 3; a++) pos[k * 3 + a] = P[i * 6 + a]; const n = P.subarray(i * 6 + 3, i * 6 + 6); nor[k] = n[0] > 0.5 ? 0 : n[0] < -0.5 ? 1 : n[1] > 0.5 ? 2 : n[1] < -0.5 ? 3 : n[2] > 0.5 ? 4 : 5; ok[k] = 1; }

  // which patches (and which solids) are inside a room: the light that comes in through their windows counts for more,
  // as a photographer opens up for the room and lets the view go bright
  const RM = m.rooms || new Float32Array(0), nr = RM.length / 6, inside = new Uint8Array(N), open = m.open || 1;
  const within = (x, y, z) => { for (let r = 0; r < nr; r++) { const o = r * 6; if (x > RM[o] && x < RM[o + 3] && y > RM[o + 1] && y < RM[o + 4] && z > RM[o + 2] && z < RM[o + 5]) return 1; } return 0; };
  for (let i = 0; i < N; i++) { const f = nor[i], q = i * 3, e = 0.25; inside[i] = within(pos[q] + (f === 0 ? e : f === 1 ? -e : 0), pos[q + 1] + (f === 2 ? e : f === 3 ? -e : 0), pos[q + 2] + (f === 4 ? e : f === 5 ? -e : 0)); }

  // direct light on each patch: the sun (a few points of its disc) and the lamps near it, softened over the shade's size
  const sunE = new Float32Array(N), lampE = new Float32Array(N * 3);
  const NX = [1, -1, 0, 0, 0, 0], NY = [0, 0, 1, -1, 0, 0], NZ = [0, 0, 0, 0, 1, -1];
  let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const nl = L.length / 7;
  const direct = (i) => {
    const q = i * 3, f = nor[i], x = pos[q], y = pos[q + 1], z = pos[q + 2];
    const c = NX[f] * sun.dir[0] + NY[f] * sun.dir[1] + NZ[f] * sun.dir[2];
    if (c > 0) { let v = 0; for (let s = 0; s < 3; s++) if (!trace(x + (s - 1) * 0.12, y, z + (s - 1) * 0.12, sun.dir[0], sun.dir[1], sun.dir[2], 400, true)) v++; sunE[i] = (sun.e * c * v) / 3; }
    for (let l = 0; l < nl; l++) {
      const o = l * 7, S = 2; let e = 0;
      const rx = L[o] - x, ry = L[o + 1] - y, rz = L[o + 2] - z; if (ry > 9.5 || ry < -3 || rx * rx + ry * ry + rz * rz > L[o + 6] * L[o + 6] || NX[f] * rx + NY[f] * ry + NZ[f] * rz < -0.8) continue;
      for (let s = 0; s < S; s++) {
        const a = (s + ((m.part || 0) + rnd()) / 3) * Math.PI, dx = rx + Math.cos(a) * 0.7, dy = ry, dz = rz + Math.sin(a) * 0.7, d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2);
        const cs = (NX[f] * dx + NY[f] * dy + NZ[f] * dz) / d; if (cs <= 0) continue;
        if (!trace(x, y, z, dx / d, dy / d, dz / d, d - 0.05, true)) e += (cs * (0.35 + 0.65 * Math.max(0, dy / d))) / Math.max(d2, 2.5);
      }
      e /= S; lampE[q] += e * L[o + 3]; lampE[q + 1] += e * L[o + 4]; lampE[q + 2] += e * L[o + 5];
    }
  };

  // gathered light so far: day and lamps, and what each patch sends back out
  const day = new Float32Array(N * 3), lamp = new Float32Array(N * 3), acc = new Float32Array(N * 6);
  let weight = 0;
  const outDay = new Float32Array(3), outLamp = new Float32Array(3); let outIn = 0;
  // the light leaving the point a ray met (as irradiance × colour)
  const leaving = (x, y, z) => {
    outIn = 0;
    if (hitP >= nb) { const o = (hitP - nb) * 12 + 9; for (let a = 0; a < 3; a++) { outDay[a] = T[o + a] * sky.horizon[a] * 0.5; outLamp[a] = 0; } return; }
    const o = hitP * 9, c = chartOf[hitP * 6 + hitF];
    if (c < 0) { for (let a = 0; a < 3; a++) { outDay[a] = 0; outLamp[a] = 0; } return; }
    const [, , ua, va] = AX[hitF], nu = C[c * 7 + 2], nv = C[c * 7 + 3], pu = ua === 0 ? x : ua === 1 ? y : z, pv = va === 0 ? x : va === 1 ? y : z;
    const i = Math.max(0, Math.min(nu - 1, Math.round(((pu - B[o + ua]) / (B[o + 3 + ua] - B[o + ua])) * (nu - 1)))), j = Math.max(0, Math.min(nv - 1, Math.round(((pv - B[o + va]) / (B[o + 3 + va] - B[o + va])) * (nv - 1))));
    const t = start[c] + j * nu + i, q = t * 3; outIn = inside[t];
    for (let a = 0; a < 3; a++) { const r = B[o + 6 + a]; outDay[a] = r * (day[q + a] + sunE[t] * sun.colour[a]); outLamp[a] = r * (lamp[q + a] + lampE[q + a]); }
  };

  const post = (pass, done) => {
    if (id !== job) return;
    // fill buried patches from their neighbours, and even out what noise is left within each face
    const A = [new Float32Array(W * H * 4), new Float32Array(W * H * 4)];
    for (let c = 0; c < nc; c++) {
      const nu = C[c * 7 + 2], nv = C[c * 7 + 3], s = start[c];
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const t = s + j * nu + i; let w = 0; const v = [0, 0, 0, 0, 0, 0];
        for (let R = 1; R <= 4 && !w; R++) for (let dj = -R; dj <= R; dj++) for (let di = -R; di <= R; di++) {
          const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= nu || b >= nv) continue;
          const n = s + b * nu + a; if (!ok[n]) continue;
          const g = R > 1 ? 1 / (di * di + dj * dj) : (di ? 0.5 : 1) * (dj ? 0.5 : 1) * (ok[t] && !di && !dj ? 1.6 : 1); w += g;
          for (let q = 0; q < 3; q++) { v[q] += g * day[n * 3 + q]; v[q + 3] += g * (lamp[n * 3 + q] + lampE[n * 3 + q]); }
        }
        const o = at[t] * 4; w = w || 1;
        for (let q = 0; q < 3; q++) { A[0][o + q] = v[q] / w; A[1][o + q] = v[q + 3] / w; } A[0][o + 3] = A[1][o + 3] = 1;
      }
    }
    const pd = day.slice(nTex * 3), pl = lamp.slice(nTex * 3); for (let i = 0; i < pl.length; i++) pl[i] += lampE[nTex * 3 + i];
    self.postMessage({ id, pass, done, day: A[0], lamps: A[1], probeDay: pd, probeLamps: pl }, [A[0].buffer, A[1].buffer, pd.buffer, pl.buffer]);
  };

  // two quick passes first, a quarter of the rays each: the rooms are lit within seconds, then refined
  const PASSES = m.passes, raysOf = (k) => (k < 3 ? Math.max(6, m.rays >> 2) : m.rays);
  let RAYS = 0, share = 0, stage = 0, cursor = 0, dirs = null;
  const t0 = Date.now();
  const step = () => {
    if (id !== job) return;
    const until = Date.now() + (rest ? 25 : 60);
    while (Date.now() < until) {
      if (stage === 0) { for (let n = 0; n < 400 && cursor < N; n++, cursor++) if (ok[cursor]) direct(cursor); if (cursor >= N) { stage = 1; cursor = 0; } continue; }
      if (!cursor) {
        // this pass's directions: a cosine-weighted spiral, turned a little differently each time, the same for every
        // patch — so what error is left is smooth across a wall, never speckled
        RAYS = raysOf(stage); share = stage * (RAYS / m.rays) ** 2;
        dirs = new Float32Array(RAYS * 3); const n0 = stage + (m.part || 0) * 7.31, turn = n0 * 2.39996 * 0.618, off = (n0 * 0.618034) % 1;
        for (let i = 0; i < RAYS; i++) { const u = (i + off) / RAYS, r = Math.sqrt(u), a = i * 2.39996323 + turn; dirs[i * 3] = r * Math.cos(a); dirs[i * 3 + 1] = Math.sqrt(1 - u); dirs[i * 3 + 2] = r * Math.sin(a); }
      }
      for (let n = 0; n < 60 && cursor < N; n++, cursor++) {
        if (!ok[cursor]) continue;
        const q = cursor * 3, f = nor[cursor], x = pos[q], y = pos[q + 1], z = pos[q + 2], w = cursor * 6, boost = inside[cursor] ? open : 1;
        let d0 = 0, d1 = 0, d2 = 0, l0 = 0, l1 = 0, l2 = 0;
        for (let i = 0; i < RAYS; i++) {
          const a = dirs[i * 3], b = dirs[i * 3 + 1], c = dirs[i * 3 + 2];
          const dx = f === 0 ? b : f === 1 ? -b : a, dy = f === 2 ? b : f === 3 ? -b : f < 2 ? a : c, dz = f === 4 ? b : f === 5 ? -b : c;
          if (trace(x, y, z, dx, dy, dz, 300, false)) {
            leaving(x + dx * hitT, y + dy * hitT, z + dz * hitT);
            const g = outIn ? 1 : boost; d0 += outDay[0] * g; d1 += outDay[1] * g; d2 += outDay[2] * g; l0 += outLamp[0]; l1 += outLamp[1]; l2 += outLamp[2];
          } else if (dy > 0) { const h = Math.sqrt(dy); d0 += (sky.horizon[0] + (sky.top[0] - sky.horizon[0]) * h) * boost; d1 += (sky.horizon[1] + (sky.top[1] - sky.horizon[1]) * h) * boost; d2 += (sky.horizon[2] + (sky.top[2] - sky.horizon[2]) * h) * boost; } else { d0 += sky.ground[0] * boost; d1 += sky.ground[1] * boost; d2 += sky.ground[2] * boost; }
        }
        // later passes carry more bounces: they count for more
        acc[w] += (d0 / RAYS) * share; acc[w + 1] += (d1 / RAYS) * share; acc[w + 2] += (d2 / RAYS) * share; acc[w + 3] += (l0 / RAYS) * share; acc[w + 4] += (l1 / RAYS) * share; acc[w + 5] += (l2 / RAYS) * share;
      }
      if (cursor >= N) {
        weight += share; cursor = 0;
        for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) { day[i * 3 + a] = acc[i * 6 + a] / weight; lamp[i * 3 + a] = acc[i * 6 + 3 + a] / weight; }
        const last = stage >= PASSES;
        post(stage, last);
        if (last) { self.postMessage({ id, ms: Date.now() - t0, patches: N, prims: np }); return; }
        stage++;
      }
    }
    setTimeout(step, rest);
  };
  step();
}

// told to rest while someone walks: the walk comes first, the light lands a little later
let rest = 0;
self.onmessage = (e) => { if (e.data.rest != null) rest = e.data.rest; if (e.data.id == null) return; job = e.data.id; if (e.data.boxes) solve(e.data, job); };
