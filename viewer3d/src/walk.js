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

  /** Stand in a room, looking along the longest open line of sight (often through a doorway). */
  enter(floor, room, eye) {
    this.floor = floor;
    this.eye = eye;
    this.onStair = null;
    this.guide = null;
    const [x, pz] = this.nearestFree(floor.F, room.x + room.w / 2, room.z + room.d / 2);
    this.y = floor.F.base;
    this.camera.position.set(x, this.y + eye, -pz);
    this.yaw = this.bestView(floor.F, x, pz);
    this.pitch = -0.08;
    this.active = true;
    this._apply();
  }

  bestView(F, x, pz) {
    let best = 0, far = -1;
    for (let k = 0; k < 24; k++) {
      const yaw = (k / 24) * Math.PI * 2;
      const dx = -Math.sin(yaw), dz = Math.cos(yaw);
      let d = 0;
      while (d < 60 && this.free(F, x + dx * d, pz + dz * d)) d += 0.25;
      if (d > far + 0.5) { far = d; best = yaw; }
    }
    return best;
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
    if (Math.abs(mx) + Math.abs(my) > 0.05) {
      const fwd = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const step = fwd.multiplyScalar(-my).add(right.multiplyScalar(mx)).multiplyScalar(this.speed * dt);
      const p = this.camera.position;
      // try the full step, then slide along whichever axis is clear
      for (const [dx, dz] of [[step.x, step.z], [step.x, 0], [0, step.z]]) {
        if (this._tryMove(p.x, -p.z, p.x + dx, -(p.z + dz))) break;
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
    dom.addEventListener("pointerdown", (e) => { if (this.active) last = [e.clientX, e.clientY, e.pointerId]; });
    dom.addEventListener("pointermove", (e) => {
      if (!this.active || !last || e.pointerId !== last[2] || this.guide) return;
      this.yaw -= (e.clientX - last[0]) * 0.006;
      this.pitch = Math.max(-1.1, Math.min(1.1, this.pitch - (e.clientY - last[1]) * 0.005));
      last = [e.clientX, e.clientY, e.pointerId];
    });
    const end = () => { last = null; };
    dom.addEventListener("pointerup", end);
    dom.addEventListener("pointercancel", end);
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
      this.move = { x: dx / max, y: dy / max };
    };
    el.addEventListener("pointerdown", (e) => { id = e.pointerId; c = null; el.setPointerCapture(id); set(e); e.stopPropagation(); });
    el.addEventListener("pointermove", (e) => { if (e.pointerId === id) set(e); });
    const stop = (e) => { if (e.pointerId !== id) return; id = null; knob.style.transform = ""; this.move = { x: 0, y: 0 }; };
    el.addEventListener("pointerup", stop);
    el.addEventListener("pointercancel", stop);
  }
}
