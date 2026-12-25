// Walking inside: look by dragging, move with a thumb joystick, never through
// walls or furniture (the server's per-floor walk grid) — and up and down the
// real staircase, step by step (stairWalk.mjs: the same rules the tests check).
import * as THREE from "three";
import { stairMove, stairPart, heightOn, toLocal, toPlan, climbPath } from "./stairWalk.mjs";

export class Walker {
  /**
   * @param levels  () => [{ F, group }] — every walkable level, ground first, the terrace last
   */
  constructor(camera, dom, joystick, levels) {
    this.camera = camera;
    this.dom = dom;
    this.levels = levels;
    this.active = false;
    this.yaw = 0;
    this.pitch = -0.05;
    this.floor = null;     // the level { F, group } you stand on (or the one the stair starts from)
    this.onStair = null;   // the stair you are on, if any
    this.y = 0;            // walking surface height
    this.move = { x: 0, y: 0 };
    this.speed = 4.2;      // feet per second, an easy indoor stroll
    this.guide = null;     // a guided climb in progress
    this.auto = null;      // a walk to somewhere you tapped
    this.turn = null;      // a heading to ease round to on arrival
    this._look(dom);
    this._stick(joystick);
  }

  /** Is (x, planZ) somewhere a person can stand on this level? */
  free(F, x, pz) {
    const w = F.walk;
    if (!w) return false;
    const i = Math.floor(x / w.cell), k = Math.floor(pz / w.cell);
    if (i < 0 || k < 0 || i >= w.nx || k >= w.nz) return false;
    return w.rows[k][i] === "0";
  }

  nearestFree(F, x, pz) {
    if (this.free(F, x, pz)) return [x, pz];
    for (let r = 0.5; r < 12; r += 0.5) {
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
        const tx = x + Math.cos(a) * r, tz = pz + Math.sin(a) * r;
        if (this.free(F, tx, tz)) return [tx, tz];
      }
    }
    return [x, pz];
  }

  /** How much room there is around a spot: the nearest wall or furniture, looking 8 ways (feet, to 3). */
  clearance(F, x, pz) {
    let c = 3;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2, dx = Math.cos(a), dz = Math.sin(a);
      let d = 0.25;
      while (d < c && this.free(F, x + dx * d, pz + dz * d)) d += 0.25;
      c = Math.min(c, d);
    }
    return c;
  }

  /** A free spot near (x, pz) that you can stand in comfortably — not a step from a wall. */
  roomySpot(F, x, pz) {
    const [fx, fz] = this.nearestFree(F, x, pz);
    let best = { x: fx, pz: fz, s: this.clearance(F, fx, fz) * 2 };
    if (best.s >= 4) return [fx, fz];
    for (let r = 0.5; r <= 3; r += 0.5) {
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
        const tx = fx + Math.cos(a) * r, tz = fz + Math.sin(a) * r;
        if (!this.free(F, tx, tz)) continue;
        const sc = this.clearance(F, tx, tz) * 2 - r * 0.6;   // room around you, a little less for going further
        if (sc > best.s) best = { x: tx, pz: tz, s: sc };
      }
    }
    return [best.x, best.pz];
  }

  /** Stand in a room, looking along the longest open line of sight (often through a doorway). */
  enter(floor, room, eye) {
    this.floor = floor;
    this.eye = eye;
    this.onStair = null;
    this.guide = null;
    this.auto = null;
    const spot = room.w * room.d > 2 ? this.bestSpot(floor.F, room) : null;
    const [x, pz] = spot ? [spot.x, spot.pz] : this.nearestFree(floor.F, room.x + room.w / 2, room.z + room.d / 2);
    this.y = floor.F.base;
    this.camera.position.set(x, this.y + eye, -pz);
    this.yaw = spot ? spot.yaw : this.bestView(floor.F, x, pz);
    this.pitch = room.w * room.d < 60 ? -0.3 : -0.08;            // in a small room, look down at what is in it
    this.active = true;
    this._apply();
  }

  /** Is (x, pz) open to the eye (free floor, or furniture you can see over)? */
  seeThrough(F, x, pz) {
    const w = F.walk;
    const i = Math.floor(x / w.cell), k = Math.floor(pz / w.cell);
    if (i < 0 || k < 0 || i >= w.nx || k >= w.nz) return false;
    return w.rows[k][i] !== "1";
  }

  /** How far you can see along a heading (feet, to `max`): walls stop the eye, furniture doesn't. */
  sight(F, x, pz, yaw, max = 40) {
    const dx = -Math.sin(yaw), dz = Math.cos(yaw);
    let d = 0;
    while (d < max && this.seeThrough(F, x + dx * d, pz + dz * d)) d += 0.25;
    return d;
  }

  /**
   * Where to stand in a room and which way to face: the free spot and heading
   * that show the most of the room and beyond — usually just inside a doorway,
   * looking across. Never the middle of the furniture, nose to a wall.
   */
  bestSpot(F, room) {
    let best = null;
    const step = Math.max(1, Math.min(room.w, room.d) / 7);
    // what is worth seeing from in here: the furniture and the windows. A doorway close by is not
    const see = [], WORTH = { bed: 9, sofa: 8, table: 7, counter: 6, tvunit: 5, basin: 9, desk: 5, mandir: 8, armchair: 3, coffee: 3, wardrobe: 1, wc: 5, plant: 1, shelf: 3, swing: 6 };
    const mine = F.items ? F.items.filter((p) => F.rooms[p.room] && F.rooms[p.room].x === room.x && F.rooms[p.room].z === room.z) : [];
    for (const p of mine) if (WORTH[p.k]) see.push([p.x, p.z, WORTH[p.k]]);
    const on = (at, lo, hi) => Math.abs(at - lo) < 0.5 || Math.abs(at - hi) < 0.5;
    for (const q of F.openings || []) {
      const m = (q.a + q.b) / 2, h = q.o === "h";
      if (h ? m > room.x && m < room.x + room.w && on(q.at, room.z, room.z + room.d) : m > room.z && m < room.z + room.d && on(q.at, room.x, room.x + room.w)) see.push([h ? m : q.at, h ? q.at : m, q.kind === "window" ? (room.w * room.d < 60 ? 2 : 7) : -14]);
    }
    const size = Math.max(room.w, room.d), reach = Math.min(13, size);
    for (let x = room.x + 1; x <= room.x + room.w - 1; x += step) {
      for (let pz = room.z + 1; pz <= room.z + room.d - 1; pz += step) {
        if (!this.free(F, x, pz)) continue;
        for (let k = 0; k < 16; k++) {
          const yaw = (k / 16) * Math.PI * 2;
          let s = 0;
          for (const o of [-0.4, 0, 0.4]) s += Math.min(see.length ? reach : 30, this.sight(F, x, pz, yaw + o, 30));
          // an open door leaf across the view
          for (const o of [-0.5, -0.25, 0, 0.25, 0.5]) { const d = this.toLeaf(F, x, pz, yaw + o); if (d < 7) s -= 7 - d; }
          for (const [ix, iz, w] of see) {
            const dx = ix - x, dz = iz - pz, d = Math.hypot(dx, dz) || 1e-3, c = (-Math.sin(yaw) * dx + Math.cos(yaw) * dz) / d;
            if (c > 0.8) s += w * (w < 0 ? 1 : Math.min(1, (d - 1) / Math.min(5, size * 0.55))) * (0.5 + 2.5 * (c - 0.8));
          }
          if (!best || s > best.s) best = { s, x, pz, yaw };
        }
      }
    }
    return best;
  }

  /** How far ahead an open door leaf stands across this heading (Infinity if none). */
  toLeaf(F, x, pz, yaw) {
    const dx = -Math.sin(yaw), dz = Math.cos(yaw);
    let best = Infinity;
    for (const [ax, az, bx, bz] of F.leaves || []) {
      const ex = bx - ax, ez = bz - az, det = dx * ez - dz * ex;
      if (Math.abs(det) < 1e-6) continue;
      const t = ((ax - x) * ez - (az - pz) * ex) / det, u = ((ax - x) * dz - (az - pz) * dx) / det;
      if (t > 0 && u > -0.05 && u < 1.05) best = Math.min(best, t);
    }
    return best;
  }

  /** The heading with the most room in front of you — a whole field of view, not one ray down a crack. */
  bestView(F, x, pz) {
    let best = 0, score = -1;
    for (let k = 0; k < 36; k++) {
      const yaw = (k / 36) * Math.PI * 2;
      let s = 0;
      for (const o of [-0.45, -0.22, 0, 0.22, 0.45]) s += Math.min(18, this.sight(F, x, pz, yaw + o));
      if (s > score + 0.5) { score = s; best = yaw; }
    }
    return best;
  }

  /**
   * A route over this level's walk grid from (x, pz) to (tx, tz): the shortest
   * path through the doors (8-way, never cutting a corner), pulled tight so you
   * walk straight lines from doorway to doorway. null if there is none.
   */
  route(F, from, to) {
    const w = F.walk;
    if (!w) return null;
    const c = w.cell, nx = w.nx, nz = w.nz;
    const ok = (i, k) => i >= 0 && k >= 0 && i < nx && k < nz && w.rows[k][i] === "0";
    const cellOf = ([x, z]) => [Math.floor(x / c), Math.floor(z / c)];
    const snap = (p) => { const q = this.nearestFree(F, p[0], p[1]); return cellOf(q); };
    const [si, sk] = snap(from), [ti, tk] = snap(to);
    if (!ok(si, sk) || !ok(ti, tk)) return null;
    const idx = (i, k) => k * nx + i;
    const prev = new Int32Array(nx * nz).fill(-1), dist = new Float32Array(nx * nz).fill(Infinity);
    dist[idx(si, sk)] = 0;
    // Dijkstra on a small grid with a bucketed frontier (good enough: < 10k cells)
    let open = [[si, sk]];
    const steps = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
    while (open.length) {
      open.sort((a, b) => dist[idx(b[0], b[1])] - dist[idx(a[0], a[1])]);
      const [i, k] = open.pop();
      if (i === ti && k === tk) break;
      const d0 = dist[idx(i, k)];
      for (const [di, dk, cost] of steps) {
        const ni = i + di, nk = k + dk;
        if (!ok(ni, nk) || (di && dk && (!ok(i + di, k) || !ok(i, k + dk)))) continue;
        const nd = d0 + cost;
        if (nd < dist[idx(ni, nk)]) { dist[idx(ni, nk)] = nd; prev[idx(ni, nk)] = idx(i, k); open.push([ni, nk]); }
      }
    }
    if (!isFinite(dist[idx(ti, tk)])) return null;
    const cells = [];
    for (let p = idx(ti, tk); p !== -1; p = prev[p]) cells.push([((p % nx) + 0.5) * c, (Math.floor(p / nx) + 0.5) * c]);
    cells.reverse();
    cells[0] = from.slice();
    // pull the string: keep a point only where the straight line to the next one is blocked
    const clear = (a, b) => {
      const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (c * 0.4));
      for (let s = 1; s < n; s++) { const t = s / n; if (!this.free(F, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)) return false; }
      return true;
    };
    const out = [cells[0]];
    let i = 0;
    while (i < cells.length - 1) {
      let j = cells.length - 1;
      while (j > i + 1 && !clear(cells[i], cells[j])) j--;
      out.push(cells[j]);
      i = j;
    }
    return out;
  }

  /** Walk yourself along a route (tap-to-go, "Go to the kitchen"); any touch of the stick takes over again. */
  goTo(points, then = null) {
    if (!points || points.length < 2) { if (then) then(); return false; }
    this.auto = { route: points, seg: 0, k: 0, then };
    return true;
  }

  get walking() { return !!this.auto; }
  /** Where a tap-to-walk is heading, in plan feet — for the ring on the floor. */
  get destination() { return this.auto ? this.auto.route[this.auto.route.length - 1] : null; }
  /** Stop any walk you didn't steer yourself: your finger on the screen always wins. */
  stopAuto() { this.auto = null; this.turn = null; }

  _auto(dt) {
    const A = this.auto;
    let left = 5 * dt;               // a brisk indoor walk, feet per second
    while (left > 0 && A.seg < A.route.length - 1) {
      const a = A.route[A.seg], b = A.route[A.seg + 1];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
      const take = Math.min(left, len * (1 - A.k));
      A.k += take / len; left -= take;
      if (A.k >= 1 - 1e-6) { A.seg++; A.k = 0; }
    }
    const done = A.seg >= A.route.length - 1;
    const a = A.route[Math.min(A.seg, A.route.length - 2)], b = A.route[Math.min(A.seg + 1, A.route.length - 1)];
    const k = done ? 1 : A.k;
    const x = a[0] + (b[0] - a[0]) * k, pz = a[1] + (b[1] - a[1]) * k;
    this.y = this.floor.F.base;
    this._place(x, pz);
    const ahead = this._pointAhead({ route: A.route, seg: A.seg }, x, pz, 3);
    if (Math.hypot(ahead[0] - x, ahead[1] - pz) > 0.3) {
      const want = Math.atan2(-(ahead[0] - x), (ahead[1] - pz));
      let dy = want - this.yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      this.yaw += dy * Math.min(1, dt * 5);
    }
    this.pitch += (-0.06 - this.pitch) * Math.min(1, dt * 3);
    this._apply();
    if (done) { this.auto = null; if (A.then) A.then(); }
  }

  /** The stair that starts on this level, and the one that arrives on it. */
  stairUp(level = this.floor) { return level?.F.stair || null; }
  stairDown(level = this.floor) {
    const i = this.levels().indexOf(level);
    return i > 0 ? this.levels()[i - 1].F.stair : null;
  }
  levelAt(i) { return this.levels()[i] || null; }

  /** Where you are, in words: the room, or the stair. */
  roomHere() {
    if (this.onStair) return { name: "Staircase", type: "stairs" };
    if (!this.floor) return null;
    const x = this.camera.position.x, pz = -this.camera.position.z;
    return this.floor.F.rooms.find((r) => x >= r.x && x <= r.x + r.w && pz >= r.z && pz <= r.z + r.d) || null;
  }

  /** Near enough to the foot (or the head) of a stair to offer the climb. */
  nearStair() {
    if (!this.floor || this.guide) return { up: false, down: false };
    const x = this.camera.position.x, pz = -this.camera.position.z;
    const near = (S, end) => {
      if (!S) return false;
      const p = end === "foot" ? S.foot : S.head;
      return Math.hypot(x - p[0], pz - p[1]) < 9;
    };
    if (this.onStair) return { up: true, down: true };
    return { up: near(this.stairUp(), "foot"), down: near(this.stairDown(), "head") };
  }

  update(dt) {
    if (!this.active || !this.floor) return;
    if (this.guide) return this._guided(dt);
    const { x: mx, y: my } = this.move;
    if (this.auto && Math.abs(mx) + Math.abs(my) > 0.05) this.auto = null;   // your thumb wins
    if (this.auto) return this._auto(dt);
    // arrived somewhere: ease round to face into the room (any look-drag or step cancels it)
    if (this.turn != null) {
      let dy = this.turn - this.yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      this.yaw += dy * Math.min(1, dt * 3.5);
      if (Math.abs(dy) < 0.01 || Math.abs(mx) + Math.abs(my) > 0.05) this.turn = null;
    }
    if (Math.abs(mx) + Math.abs(my) > 0.05) {
      const fwd = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const step = fwd.multiplyScalar(-my).add(right.multiplyScalar(mx)).multiplyScalar(this.speed * dt);
      const p = this.camera.position;
      // try the full step, then slide along whichever axis is clear
      let moved = false;
      for (const [dx, dz] of [[step.x, step.z], [step.x, 0], [0, step.z]]) {
        if (this._tryMove(p.x, -p.z, p.x + dx, -(p.z + dz))) { moved = true; break; }
      }
      // brushing a door jamb: slip sideways toward the opening instead of sticking on the corner
      if (!moved && !this.onStair) {
        const len = Math.hypot(step.x, step.z) || 1;
        const sx = -step.z / len, sz = step.x / len;      // perpendicular to where you're going
        for (const side of [0.25, -0.25, 0.5, -0.5]) {
          if (this._tryMove(p.x, -p.z, p.x + step.x * 0.5 + sx * side, -(p.z + step.z * 0.5 + sz * side))) break;
        }
      }
    }
    this._apply();
  }

  /** One move from (x, pz) to (tx, tz) in plan; true if it happened. */
  _tryMove(x, pz, tx, tz) {
    const at = [x, pz], to = [tx, tz];
    if (this.onStair) {
      const S = this.onStair.S;
      const m = stairMove(S, "stair", at, to);
      if (!m || m.blocked) return false;
      if (m.level === "below") { this.floor = this.onStair.from; this.onStair = null; }
      else if (m.level === "above") { this.floor = this.onStair.to; this.onStair = null; }
      this.y = m.y;
      this._place(tx, tz);
      return true;
    }
    // on a floor: up the stair that starts here, down the one that arrives here, else the grid
    const up = this.stairUp(), down = this.stairDown();
    const i = this.levels().indexOf(this.floor);
    if (up) {
      const m = stairMove(up, "below", at, to);
      if (m && !m.blocked) { this.onStair = { S: up, from: this.floor, to: this.levelAt(i + 1) }; this.y = m.y; this._place(tx, tz); return true; }
    }
    if (down) {
      const m = stairMove(down, "above", at, to);
      if (m && !m.blocked) { this.onStair = { S: down, from: this.levelAt(i - 1), to: this.floor }; this.floor = this.levelAt(i - 1); this.y = m.y; this._place(tx, tz); return true; }
    }
    if (this.free(this.floor.F, tx, tz)) { this.y = this.floor.F.base; this._place(tx, tz); return true; }
    return false;
  }

  _place(x, pz) {
    this.camera.position.x = x;
    this.camera.position.z = -pz;
    this.camera.position.y = this.y + this.eye;
  }

  /**
   * Walk the stair for you: to the foot, up the first flight, round on the
   * landing, up the second, and off onto the floor above (or the reverse).
   */
  climb(up) {
    const from = this.floor, i = this.levels().indexOf(from);
    const S = up ? this.stairUp() : this.stairDown();
    if (!S) return false;
    const pts = climbPath(S, up).map(([u, v]) => toPlan(S, u, v));
    const start = [this.camera.position.x, -this.camera.position.z];
    // walk over to the start of the stair first, on the floor
    const route = [start, ...pts];
    // the stair's lower and upper levels, and where this walk starts and ends
    const below = up ? from : this.levelAt(i - 1), above = up ? this.levelAt(i + 1) : from;
    this.guide = { S, up, route, seg: 0, k: 0, start: up ? below : above, end: up ? above : below, reached: false };
    this.onStair = null;
    return true;
  }

  _guided(dt) {
    const G = this.guide;
    const speed = 2.6;   // a careful pace on stairs
    let left = speed * dt;
    while (left > 0 && G.seg < G.route.length - 1) {
      const a = G.route[G.seg], b = G.route[G.seg + 1];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
      const take = Math.min(left, len * (1 - G.k));
      G.k += take / len;
      left -= take;
      if (G.k >= 1 - 1e-6) { G.seg++; G.k = 0; }
    }
    const done = G.seg >= G.route.length - 1;
    const a = G.route[Math.min(G.seg, G.route.length - 2)], b = G.route[Math.min(G.seg + 1, G.route.length - 1)];
    const k = done ? 1 : G.k;
    const x = a[0] + (b[0] - a[0]) * k, pz = a[1] + (b[1] - a[1]) * k;
    // height: on the stair by its own ramp; before it and after it, the floors
    const { u, v } = toLocal(G.S, x, pz);
    const part = G.seg >= 1 ? stairPart(G.S, u, v) : null;
    if (part) { G.reached = true; this.y = heightOn(G.S, part, v); }
    else this.y = (G.reached ? G.end : G.start).F.base;    // on a floor: before the stair, or after it
    this._place(x, pz);
    // face where you are going, easing round the landing; look up the flight going up, down it coming down
    // look ahead ~3' along the route, so you turn onto the next flight instead of staring at the landing wall
    const ahead = this._pointAhead(G, x, pz, 3);
    const want = Math.atan2(-(ahead[0] - x), (ahead[1] - pz));
    let dy = want - this.yaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    this.yaw += dy * Math.min(1, dt * 4);
    // up a flight you look up it, down a flight you watch your step; on the landing and floors, level
    const pitchWant = part === "F1" || part === "F2" ? (G.up ? 0.16 : -0.32) : -0.04;
    this.pitch += (pitchWant - this.pitch) * Math.min(1, dt * 3);
    this._apply();
    if (done) {
      this.floor = G.end;
      this.y = G.end.F.base;
      this._place(x, pz);
      this.guide = null;
      this.onStair = null;
    }
  }

  /** The point `dist` feet further along the guided route from where you are. */
  _pointAhead(G, x, pz, dist) {
    let px = x, pzz = pz, left = dist;
    for (let i = G.seg + 1; i < G.route.length; i++) {
      const [qx, qz] = G.route[i];
      const len = Math.hypot(qx - px, qz - pzz);
      if (len >= left) return [px + ((qx - px) * left) / len, pzz + ((qz - pzz) * left) / len];
      left -= len; px = qx; pzz = qz;
    }
    // past the end: keep looking the way the last leg went
    const n = G.route.length, a = G.route[n - 2], b = G.route[n - 1];
    return [b[0] + (b[0] - a[0]), b[1] + (b[1] - a[1])];
  }

  get guiding() { return !!this.guide; }

  _apply() {
    const e = new THREE.Euler(this.pitch, this.yaw, 0, "YXZ");
    this.camera.quaternion.setFromEuler(e);
  }

  _look(dom) {
    let last = null;
    dom.addEventListener("pointerdown", (e) => {
      if (!this.active) return;
      // touching the house stops a walk that was taking you somewhere — you are in control
      // (a quick tap then starts a new one, to where you tapped)
      if (!this.guide) this.stopAuto();
      last = [e.clientX, e.clientY, e.pointerId, e.clientX, e.clientY];
    });
    dom.addEventListener("pointermove", (e) => {
      if (!this.active || !last || e.pointerId !== last[2] || this.guide) return;
      // a real drag (not a tap) looks around
      if (Math.hypot(e.clientX - last[3], e.clientY - last[4]) < 6) { last[0] = e.clientX; last[1] = e.clientY; return; }
      // touch-style, like Street View: you drag the room, so it follows your finger
      // (the old mouse-style turn went the other way, and felt like no control at all)
      const w = Math.max(320, dom.clientWidth || 360);
      const k = 3.0 / w;   // a full swipe across the screen turns about 170°
      this.yaw += (e.clientX - last[0]) * k;
      this.pitch = Math.max(-0.85, Math.min(0.85, this.pitch + (e.clientY - last[1]) * k * 0.8));
      last = [e.clientX, e.clientY, e.pointerId, last[3], last[4]];
    });
    const end = () => { last = null; };
    dom.addEventListener("pointerup", end);
    dom.addEventListener("pointercancel", end);
    dom.addEventListener("pointerleave", end);
  }

  _stick(el) {
    if (!el) return;
    const knob = el.querySelector(".knob");
    let id = null, c = null;
    const set = (e) => {
      const r = el.getBoundingClientRect();
      c = c || [r.left + r.width / 2, r.top + r.height / 2];
      let dx = e.clientX - c[0], dy = e.clientY - c[1];
      const max = r.width / 2 - 14, len = Math.hypot(dx, dy);
      if (len > max) { dx *= max / len; dy *= max / len; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      // a small dead zone: resting a thumb on the stick doesn't creep you forward
      const m = Math.hypot(dx, dy) / max;
      this.move = m < 0.12 ? { x: 0, y: 0 } : { x: dx / max, y: dy / max };
    };
    el.addEventListener("pointerdown", (e) => { id = e.pointerId; c = null; try { el.setPointerCapture(id); } catch (_) {} this.stopAuto(); set(e); e.stopPropagation(); });
    el.addEventListener("pointermove", (e) => { if (e.pointerId === id) set(e); });
    // let go of the stick → you stop. Every way a phone can lose the thumb counts, or you'd keep
    // walking on your own: lifted, cancelled by the system, capture lost, app sent to the back.
    const release = () => { id = null; knob.style.transform = ""; this.move = { x: 0, y: 0 }; };
    const stop = (e) => { if (e.pointerId === id) release(); };
    el.addEventListener("pointerup", stop);
    el.addEventListener("pointercancel", stop);
    el.addEventListener("lostpointercapture", stop);
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", () => { if (document.hidden) release(); });
  }
}
