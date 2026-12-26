// Walking inside: look by dragging, move with a thumb joystick, never through
// walls or furniture (the server's per-floor walk grid) — and up and down the
// real staircase, step by step (stairWalk.mjs: the same rules the tests check).
//
// Nothing here jumps. You gather speed and lose it over a step, a flick of the finger
// carries your look on a little, corners are taken in a curve and every turn starts and
// ends softly (nav.mjs) — the same at 30 frames a second as at 120.
import * as THREE from "three";
import { stairMove, stairPart, heightOn, toLocal, toPlan, climbPath } from "./stairWalk.mjs";
import { glide, turnBy, step, route, smooth, reachable } from "./nav.mjs";

const PITCH = 0.9, clampPitch = (v) => Math.max(-PITCH, Math.min(PITCH, v));
const STILL = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** A line of points you can be a certain distance along. */
class Trail {
  constructor(pts) { this.pts = pts; this.at = [0]; for (let i = 1; i < pts.length; i++) this.at.push(this.at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); this.length = this.at[this.at.length - 1]; }
  point(s) {
    const { pts, at } = this, n = pts.length;
    if (s >= this.length) { const a = pts[n - 2], b = pts[n - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = s - this.length; return [b[0] + ((b[0] - a[0]) / L) * e, b[1] + ((b[1] - a[1]) / L) * e]; }
    let i = 1; while (i < n - 1 && at[i] < s) i++;
    const k = Math.max(0, Math.min(1, (s - at[i - 1]) / (at[i] - at[i - 1] || 1e-6)));
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k];
  }
}

export class Walker {
  /**
   * @param levels  () => [{ F, group }] — every walkable level, ground first, the terrace last
   */
  constructor(camera, dom, joystick, levels) {
    this.camera = camera;
    this.dom = dom;
    this.levels = levels;
    this.active = false;
    this.look = { yaw: { at: 0, v: 0 }, pitch: { at: -0.05, v: 0 }, toYaw: 0, toPitch: -0.05, spin: 0, nod: 0, held: false };
    this.floor = null;     // the level { F, group } you stand on (or the one the stair starts from)
    this.onStair = null;   // the stair you are on, if any
    this.y = 0;            // walking surface height
    this.rise = { at: 0, v: 0 };   // the height your eyes follow it at
    this.move = { x: 0, y: 0 };
    this.vel = { x: 0, z: 0 };     // plan feet per second
    this.stride = 0; this.sway = 0;
    this.speed = 4.6;      // feet per second, an easy indoor stroll
    this.guide = null;     // a guided climb in progress
    this.auto = null;      // a walk to somewhere you tapped
    this.turn = null;      // a heading to ease round to on arrival
    this._look(dom);
    this._stick(joystick);
  }
  /** The way you face. Setting it faces you there at once; `toYaw` / `toPitch` ease you round. */
  get yaw() { return this.look.yaw.at; }
  set yaw(v) { this.look.yaw.at = this.look.toYaw = v; this.look.yaw.v = this.look.spin = 0; }
  get pitch() { return this.look.pitch.at; }
  set pitch(v) { this.look.pitch.at = this.look.toPitch = v; this.look.pitch.v = this.look.nod = 0; }
  /** Moving, turning, or about to: worth drawing at full pace. */
  get busy() { const L = this.look; return !!(this.auto || this.guide || this.turn != null || L.held || Math.abs(L.spin) + Math.abs(L.nod) > 0.01 || Math.abs(L.yaw.v) + Math.abs(L.pitch.v) > 0.003 || Math.hypot(this.vel.x, this.vel.z) > 0.02 || Math.abs(this.move.x) + Math.abs(this.move.y) > 0.02 || Math.abs(this.rise.at - this.y) > 0.004); }

  /** Is (x, planZ) somewhere a person can stand on this level? */
  free(F, x, pz) {
    const w = F.walk;
    if (!w) return false;
    const i = Math.floor(x / w.cell), k = Math.floor(pz / w.cell);
    if (i < 0 || k < 0 || i >= w.nx || k >= w.nz) return false;
    return w.rows[k][i] === "0";
  }

  /** The nearest floor you can walk to (never a pocket shut off by furniture). */
  nearestFree(F, x, pz) {
    if (!F.walk) return [x, pz];
    if (reachable(F.walk, x, pz)) return [x, pz];
    for (let r = 0.5; r < 12; r += 0.5) {
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
        const tx = x + Math.cos(a) * r, tz = pz + Math.sin(a) * r;
        if (reachable(F.walk, tx, tz)) return [tx, tz];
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
    this.auto = null; this.turn = null; this.vel = { x: 0, z: 0 };
    const spot = room.w * room.d > 2 ? this.bestSpot(floor.F, room) : null;
    const [x, pz] = spot ? [spot.x, spot.pz] : this.nearestFree(floor.F, room.x + room.w / 2, room.z + room.d / 2);
    this.y = floor.F.base; this.rise = { at: this.y, v: 0 };
    this.camera.position.set(x, this.y + eye, -pz);
    this.yaw = spot ? spot.yaw : this.bestView(floor.F, x, pz);
    this.pitch = this.tiltFor(room);            // in a small room, look down at what is in it
    this.active = true;
    this._apply();
  }

  /** How far to look down: in a small room, at what is in it; on a tall narrow screen a little more, or half the picture is ceiling. */
  tiltFor(room) { return (room && room.w * room.d < 60 ? -0.26 : -0.07) - (this.camera.aspect < 0.8 ? 0.09 : 0); }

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
    // the stairs are looked at from their foot, out in the hall, up the first flight
    if (room.type === "stairs" && F.stair) {
      const S = F.stair, up = toPlan(S, S.w / 2, S.frame.L * 0.55), foot = S.foot;
      let at = null;
      for (let r = 2; r <= 8; r += 0.5) for (let a = 0; a < 6.28; a += 0.26) {
        const x = foot[0] + Math.cos(a) * r, z = foot[1] + Math.sin(a) * r;
        if (!reachable(F.walk, x, z)) continue;
        // clear to the foot, near enough in line with the flight, neither on top of it nor far off
        if (this.sight(F, x, z, Math.atan2(-(foot[0] - x), foot[1] - z), r) < r - 1.2) continue;
        const u = [up[0] - foot[0], up[1] - foot[1]], v = [foot[0] - x, foot[1] - z], c = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * r || 1);
        // and no wall near you across the picture: the staircase should fill it, not the plaster beside it
        const yaw = Math.atan2(-(up[0] - x), up[1] - z), open = [-0.55, -0.3, 0.3, 0.55].reduce((n, o) => n + Math.min(1, this.sight(F, x, z, yaw + o, r) / r), 0);
        const s = c * 5 - Math.abs(r - 5.5) + Math.min(1.5, this.clearance(F, x, z)) + open * 2;
        if (!at || s > at.s) at = { x, pz: z, s };
      }
      if (at) return { x: at.x, pz: at.pz, yaw: Math.atan2(-(up[0] - at.x), up[1] - at.pz) };
    }
    let best = null;
    const step = Math.max(1, Math.min(room.w, room.d) / 7);
    // what is worth seeing from in here: the furniture and the windows. A doorway close by is not
    const see = [], WORTH = { bed: 16, sofa: 12, table: 10, counter: 9, tvunit: 5, basin: 9, desk: 7, mandir: 12, armchair: 3, coffee: 3, wardrobe: 1, wc: 5, plant: 1, shelf: 3, swing: 9, fridge: 2 };
    const mine = F.items ? F.items.filter((p) => F.rooms[p.room] && F.rooms[p.room].x === room.x && F.rooms[p.room].z === room.z) : [];
    // a bed is seen toward its headboard and a sofa toward its back: the way it is meant to be looked at
    const back = (p) => { const a = p.r % 360; return a === 180 ? [0, -1] : a === 0 ? [0, 1] : a === 90 ? [-1, 0] : [1, 0]; };
    for (const p of mine) if (WORTH[p.k]) { const b = back(p), q = p.k === "bed" ? p.d / 2 - 1.5 : 0; see.push({ x: p.x + b[0] * q, z: p.z + b[1] * q, w: WORTH[p.k], face: p.k === "bed" || p.k === "sofa" ? b : null }); }
    const on = (at, lo, hi) => Math.abs(at - lo) < 0.5 || Math.abs(at - hi) < 0.5;
    for (const q of F.openings || []) {
      const m = (q.a + q.b) / 2, h = q.o === "h";
      if (h ? m > room.x && m < room.x + room.w && on(q.at, room.z, room.z + room.d) : m > room.z && m < room.z + room.d && on(q.at, room.x, room.x + room.w)) see.push({ x: h ? m : q.at, z: h ? q.at : m, w: q.kind === "window" ? (room.w * room.d < 60 ? 2 : 5) : -14 });
    }
    // a lobby or a passage has nothing to look at but the way through: the longest view wins, doors and all
    if (!see.some((q) => q.w > 0)) see.length = 0;
    // what stands taller than your eye hides what is behind it; what is right in front of you fills the picture
    const rect = (p) => { const t = p.r % 180 !== 0, w = (t ? p.d : p.w) / 2, d = (t ? p.w : p.d) / 2; return [p.x - w, p.z - d, p.x + w, p.z + d]; };
    const tall = mine.filter((p) => p.h > 5).map(rect), low = mine.filter((p) => p.h > 1 && p.h <= 5).map(rect);
    const cuts = ([x0, z0, x1, z1], x, z, dx, dz, far) => { let a = 0, b = far; for (const [o, d, lo, hi] of [[x, dx, x0, x1], [z, dz, z0, z1]]) { if (Math.abs(d) < 1e-6) { if (o < lo || o > hi) return Infinity; continue; } const p = (lo - o) / d, q = (hi - o) / d; a = Math.max(a, Math.min(p, q)); b = Math.min(b, Math.max(p, q)); } return a < b ? a : Infinity; };
    // how wide this screen sees: a phone held upright takes in a narrow slice, so things must be nearly ahead
    const half = Math.atan(Math.tan(((this.camera.aspect < 0.8 ? 77 : 60) * Math.PI) / 360) * this.camera.aspect), wide = Math.cos(Math.min(1.1, half * 1.15));
    const size = Math.max(room.w, room.d), reach = Math.min(13, size);
    for (let x = room.x + 0.9; x <= room.x + room.w - 0.9; x += step) {
      for (let pz = room.z + 0.9; pz <= room.z + room.d - 0.9; pz += step) {
        if (!F.walk || !reachable(F.walk, x, pz)) continue;
        for (let k = 0; k < 24; k++) {
          const yaw = (k / 24) * Math.PI * 2, ux = -Math.sin(yaw), uz = Math.cos(yaw);
          let s = 0;
          for (const o of [-0.35, 0, 0.35]) {
            // the length of the room before you; what lies beyond its door counts for little
            const vx = -Math.sin(yaw + o), vz = Math.cos(yaw + o), edge = Math.min(vx > 0 ? (room.x + room.w - x) / vx : vx < 0 ? (room.x - x) / vx : 99, vz > 0 ? (room.z + room.d - pz) / vz : vz < 0 ? (room.z - pz) / vz : 99), d = this.sight(F, x, pz, yaw + o, 30);
            s += see.length ? 0.8 * Math.min(reach, d, edge) + 0.1 * Math.min(6, Math.max(0, d - edge)) : o ? Math.min(7, d) : 2.4 * Math.min(24, d);
          }
          // down the middle of a passage, not along its wall
          if (!see.length) s += 5 * Math.min(4, this.sight(F, x, pz, yaw + 0.5, 4), this.sight(F, x, pz, yaw - 0.5, 4));
          // an open door leaf across the view
          for (const o of [-0.5, -0.25, 0, 0.25, 0.5]) { const d = this.toLeaf(F, x, pz, yaw + o); if (d < 7) s -= 7 - d; }
          for (const r of low) { const d = cuts(r, x, pz, ux, uz, 4); if (d < 2.2) s -= (2.2 - d) * 3; }
          for (const r of tall) for (const o of [-0.25, 0, 0.25]) { const d = cuts(r, x, pz, -Math.sin(yaw + o), Math.cos(yaw + o), 6); if (d < 5) s -= (5 - d) * 2; }
          for (const q of see) {
            const dx = q.x - x, dz = q.z - pz, d = Math.hypot(dx, dz) || 1e-3, c = (ux * dx + uz * dz) / d;
            if (c < wide) continue;
            if (q.w > 0 && tall.some((r) => cuts(r, x, pz, dx / d, dz / d, d - 1.6) < Infinity)) continue;
            const mid = Math.min(1, 0.45 + (0.55 * (c - wide)) / (1 - wide) * 1.6);
            s += q.w * (q.w < 0 ? 1 : Math.min(1, Math.max(0, d - 1) / Math.min(7, size * 0.62)) * (q.face ? 0.35 + 0.65 * Math.max(-1, (q.face[0] * dx + q.face[1] * dz) / d) : 1)) * mid;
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

  /** A way over this level's floor from one spot to another, through the doors (nav.mjs). null if there is none. */
  route(F, from, to) {
    if (!F.walk) return null;
    return route(F.walk, this.nearestFree(F, from[0], from[1]), this.nearestFree(F, to[0], to[1]));
  }

  /** Walk yourself along a route (tap-to-go, "Go to the kitchen"). The stick takes over; a drag only looks about you as you go. */
  goTo(points, then = null) {
    if (!points || points.length < 2) { if (then) then(); return false; }
    const trail = new Trail(smooth(this.floor.F.walk, points));
    if (trail.length < 0.4) { if (then) then(); return false; }
    // changing your mind mid-stride keeps the stride
    this.auto = { trail, s: 0, v: Math.hypot(this.vel.x, this.vel.z), then, end: points[points.length - 1], look: false };
    this.turn = null;
    return true;
  }

  get walking() { return !!this.auto; }
  /** Where a tap-to-walk is heading, in plan feet — for the ring on the floor. */
  get destination() { return this.auto ? this.auto.end : null; }
  /** Stop any walk you didn't steer yourself. */
  stopAuto() { this.auto = null; this.turn = null; }

  /** One frame along a trail: off gently, slower while you still have to turn, and to a stop at the end. */
  _along(T, dt, pace, reach) {
    const left = T.trail.length - T.s, ahead = T.trail.point(T.s + reach), p = T.trail.point(T.s);
    const off = Math.hypot(ahead[0] - p[0], ahead[1] - p[1]) > 0.2 ? turnBy(this.yaw, Math.atan2(-(ahead[0] - p[0]), ahead[1] - p[1])) : 0;
    const turning = T.look ? 1 : Math.max(0.12, Math.min(1, 1.35 - Math.abs(off) / 1.5));
    const want = Math.min(pace * turning, Math.sqrt(2 * 5 * Math.max(0, left)) + 0.12);
    T.v += (want - T.v) * (1 - Math.exp(-dt * (want > T.v ? 3.2 : 9)));
    T.s = Math.min(T.trail.length, T.s + T.v * dt);
    if (!T.look) this.look.toYaw = this.yaw + off;
    return T.trail.length - T.s < 0.03;
  }

  _auto(dt) {
    const A = this.auto, done = this._along(A, dt, 5.2, 3.6), [x, pz] = A.trail.point(A.s), p = this.camera.position;
    this.vel = { x: (x - p.x) / Math.max(dt, 1e-3), z: (pz + p.z) / Math.max(dt, 1e-3) };
    this.y = this.floor.F.base;
    this._place(x, pz);
    if (!A.look) this.look.toPitch = this.tiltFor(null);
    if (done) { this.auto = null; this.vel = { x: 0, z: 0 }; if (A.then) A.then(); if (A.look) this.turn = null; }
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

  update(dt) {
    if (!this.active || !this.floor) return;
    const from = [this.camera.position.x, this.camera.position.z];
    // a long frame is walked as several short ones
    for (let left = Math.min(dt, 0.12); left > 1e-5; left -= 1 / 60) this._step(Math.min(left, 1 / 60));
    this._see(dt, Math.hypot(this.camera.position.x - from[0], this.camera.position.z - from[1]));
  }

  _step(dt) {
    if (this.guide) return this._guided(dt);
    const { x: mx, y: my } = this.move, push = Math.min(1.8, Math.hypot(mx, my));
    if (this.auto && push > 0.05) { this.auto = null; this.turn = null; }   // your thumb wins
    if (this.auto) return this._auto(dt);
    if (push > 0.05) this.turn = null;
    // the stick: gentle near the middle, a full stride at the rim
    const sp = push > 0.05 ? this.speed * (push <= 1 ? push ** 1.35 : push) : 0, k = push > 0.05 ? 1 / push : 0;
    const fx = -Math.sin(this.yaw), fz = Math.cos(this.yaw), rx = Math.cos(this.yaw), rz = Math.sin(this.yaw);
    const wx = (fx * -my + rx * mx) * k * sp, wz = (fz * -my + rz * mx) * k * sp, ease = 1 - Math.exp(-dt * (sp ? 7 : 10));
    this.vel.x += (wx - this.vel.x) * ease; this.vel.z += (wz - this.vel.z) * ease;
    if (!sp && Math.hypot(this.vel.x, this.vel.z) < 0.03) { this.vel.x = this.vel.z = 0; return; }
    const p = this.camera.position, x = p.x, pz = -p.z, dx = this.vel.x * dt, dz = this.vel.z * dt;
    let moved = this._stairs(x, pz, x + dx, pz + dz);
    if (!moved && !this.onStair) {
      const q = this.floor.F.walk ? step(this.floor.F.walk, x, pz, dx, dz) : [x, pz];
      moved = Math.hypot(q[0] - x, q[1] - pz) > Math.hypot(dx, dz) * 0.25;
      if (moved) { this.y = this.floor.F.base; this._place(q[0], q[1]); }
    }
    // along the side of a flight, or on to it at a slant
    if (!moved) for (const [ax, az] of [[dx, 0], [0, dz]]) if (this._stairs(x, pz, x + ax, pz + az)) { moved = true; break; }
    // a wall takes the speed you had into it
    const go = 1 - Math.exp(-dt * 14), vx = (p.x - x) / dt, vz = (-p.z - pz) / dt;
    this.vel.x += (vx - this.vel.x) * go; this.vel.z += (vz - this.vel.z) * go;
  }

  /** Turn the head, and let the eyes ride the stairs and the stride. */
  _see(dt, went) {
    const L = this.look;
    let time = 0.075;
    if (this.turn != null) { L.toYaw = this.yaw + turnBy(this.yaw, this.turn); time = 0.62; if (Math.abs(L.toYaw - this.yaw) < 0.004) this.turn = null; } else if ((this.auto && !this.auto.look) || (this.guide && !this.guide.look)) time = 0.42;
    else if (!L.held && (L.spin || L.nod)) {
      // a flick carries on, and dies away
      L.toYaw += L.spin * dt; L.toPitch = clampPitch(L.toPitch + L.nod * dt);
      const k = Math.exp(-dt * 4.4); L.spin *= k; L.nod *= k; if (Math.abs(L.spin) + Math.abs(L.nod) < 0.02) L.spin = L.nod = 0;
    }
    glide(L.yaw, L.toYaw, time, dt, time > 0.3 ? 2.5 : Infinity); glide(L.pitch, L.toPitch, Math.max(time, this.auto || this.guide ? 0.6 : 0), dt);
    glide(this.rise, this.y, 0.14, dt);
    // the faintest rise and fall of a step, about the width of a pencil
    const v = dt > 0 ? went / dt : 0;
    this.sway += (Math.min(1, v / 4) - this.sway) * (1 - Math.exp(-dt * 5)); this.stride += went * 2.35;
    this.camera.position.y = this.rise.at + this.eye + (STILL ? 0 : 0.022 * this.sway * Math.sin(this.stride));
    this._apply();
  }

  /** A move from (x, pz) to (tx, tz) that is the stair's business; true if it happened. */
  _stairs(x, pz, tx, tz) {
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
    // up the stair that starts here, down the one that arrives here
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
    return false;
  }

  _place(x, pz) {
    this.camera.position.x = x;
    this.camera.position.z = -pz;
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
    // walk over to the start of the stair first, on the floor; round the landing in a curve
    const pts2 = [start, ...pts], first = Math.hypot(pts[0][0] - start[0], pts[0][1] - start[1]);
    // the stair's lower and upper levels, and where this walk starts and ends
    const below = up ? from : this.levelAt(i - 1), above = up ? this.levelAt(i + 1) : from;
    this.guide = { S, up, trail: new Trail(smooth(null, pts2, 1.1)), s: 0, v: 0, first, start: up ? below : above, end: up ? above : below, reached: false, look: false };
    this.auto = null; this.turn = null; this.vel = { x: 0, z: 0 };
    this.onStair = null;
    return true;
  }

  _guided(dt) {
    const G = this.guide, done = this._along(G, dt, 3.1, 3), [x, pz] = G.trail.point(G.s);
    // height: on the stair by its own ramp; before it and after it, the floors
    const { u, v } = toLocal(G.S, x, pz);
    const part = G.s >= G.first - 0.3 ? stairPart(G.S, u, v) : null;
    if (part) { G.reached = true; this.y = heightOn(G.S, part, v); }
    else this.y = (G.reached ? G.end : G.start).F.base;    // on a floor: before the stair, or after it
    this._place(x, pz);
    // up a flight you look up it, down a flight you watch your step; on the landing and floors, level
    if (!G.look) this.look.toPitch = part === "F1" || part === "F2" ? (G.up ? 0.14 : -0.34) : -0.06;
    if (done) {
      this.floor = G.end;
      this.y = G.end.F.base;
      this.guide = null;
      this.onStair = null;
    }
  }

  get guiding() { return !!this.guide; }

  _apply() {
    const e = new THREE.Euler(this.pitch, this.yaw, 0, "YXZ");
    this.camera.quaternion.setFromEuler(e);
  }

  _look(dom) {
    let last = null;
    dom.addEventListener("pointerdown", (e) => {
      if (!this.active || last) return;                 // a second finger doesn't take the look over
      last = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), vx: 0, vy: 0, drag: false };
      this.look.spin = this.look.nod = 0;               // a touch catches a turning view
      try { dom.setPointerCapture(e.pointerId); } catch (_) { /* a synthetic touch */ }
    });
    dom.addEventListener("pointermove", (e) => {
      if (!this.active || !last || e.pointerId !== last.id) return;
      // a real drag (not a tap) looks around, from where it became one: no jump
      if (!last.drag) { if (Math.hypot(e.clientX - last.x0, e.clientY - last.y0) < 6) return; last.drag = true; last.x = e.clientX; last.y = e.clientY; last.t = performance.now(); this.look.held = true; this.turn = null; this.look.toYaw = this.yaw; if (this.auto) this.auto.look = true; if (this.guide) this.guide.look = true; return; }
      // touch-style, like Street View: you drag the room, so it follows your finger
      const w = Math.max(320, Math.min(900, dom.clientWidth || 360)), k = 2.7 / w;      // a full swipe turns you most of the way round
      const dx = (e.clientX - last.x) * k, dy = (e.clientY - last.y) * k * 0.8, t = performance.now(), dt = Math.max(1, t - last.t) / 1000;
      this.look.toYaw += dx; this.look.toPitch = clampPitch(this.look.toPitch + dy);
      const m = Math.min(1, dt * 22); last.vx += (dx / dt - last.vx) * m; last.vy += (dy / dt - last.vy) * m;
      last.x = e.clientX; last.y = e.clientY; last.t = t;
    });
    const end = (e) => {
      if (!last || (e && e.pointerId !== last.id)) return;
      // still moving when you let go: the look carries on
      if (last.drag && performance.now() - last.t < 60) { const c = (v, m) => Math.max(-m, Math.min(m, v)); this.look.spin = c(last.vx, 7); this.look.nod = c(last.vy, 2.5); }
      last = null; this.look.held = false;
    };
    for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) dom.addEventListener(n, end);
    window.addEventListener("blur", () => end());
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
    el.addEventListener("pointerdown", (e) => { id = e.pointerId; c = null; try { el.setPointerCapture(id); } catch (_) {} this.stopAuto(); this.look.toYaw = this.yaw; set(e); e.stopPropagation(); });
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
