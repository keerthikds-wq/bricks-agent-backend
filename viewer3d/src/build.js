// Scene description (Utils/dollhouse.js, feet) → three.js groups.
//
// Frame: the server's X (left → right seen from the road), Y up, Z away from
// the road. three.js is right-handed with the camera looking down −Z, so Z is
// negated here: the road side sits at z = 0, the house runs into −z, and a
// camera on +z looks at its front with left and right where they should be.
import * as THREE from "three";
import { baked } from "./light.js";
import { Pour } from "./kit.js";
import { furnish } from "./furniture.js";
import { dress, fanBlades } from "./dress.js";

/** Many boxes → one BufferGeometry, UVs in world feet (textures repeat true to size). */
function boxesGeometry(boxes, { originY = 0, colors = false, caps = false, place = null } = {}) {
  const n = boxes.length;
  const pos = new Float32Array(n * 24 * 3), nor = new Float32Array(n * 24 * 3), uv = new Float32Array(n * 24 * 2);
  const col = colors ? new Float32Array(n * 24 * 3) : null;
  const idx = new Uint32Array(n * 36);
  // with caps: every box's top face goes last, as its own group — the wall tops drawn dark in the dollhouse
  const topIdx = caps ? [] : null;
  const c = new THREE.Color();
  // where each face's light is on the light map (light.js); [1, 1] is a dark corner of it
  const lm = place ? new Float32Array(n * 24 * 2).fill(0.5) : null;
  let v = 0, t = 0;
  for (const b of boxes) {
    const x0 = b[0], x1 = b[3], y0 = b[1] - originY, y1 = b[4] - originY, z0 = -b[5], z1 = -b[2];
    if (colors) c.set(String(b[6]).slice(2)).convertSRGBToLinear();
    // 6 faces: [normal, 4 corners] with a UV plane per axis
    const faces = [
      [[1, 0, 0], [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], "zy"],
      [[-1, 0, 0], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], "zy"],
      [[0, 1, 0], [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], "xz"],
      [[0, -1, 0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], "xz"],
      [[0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], "xy"],
      [[0, 0, -1], [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], "xy"],
    ];
    const charts = place ? place.get(b) : null;
    faces.forEach(([nrm, corners, plane], fi) => {
      const ch = charts && charts[fi];
      for (const p of corners) {
        pos.set(p, v * 3); nor.set(nrm, v * 3);
        const u = plane === "zy" ? p[2] : p[0], w = plane === "xz" ? p[2] : p[1] + originY;
        uv[v * 2] = u; uv[v * 2 + 1] = w;
        if (colors) col.set([c.r, c.g, c.b], v * 3);
        if (ch) {
          const a = plane === "zy" ? (p[2] - z0) / (z1 - z0) : (p[0] - x0) / (x1 - x0), e = plane === "xz" ? (p[2] - z0) / (z1 - z0) : (p[1] - y0) / (y1 - y0);
          lm[v * 2] = ch.x + 0.5 + a * (ch.nu - 1); lm[v * 2 + 1] = ch.y + 0.5 + e * (ch.nv - 1);
        }
        v++;
      }
      const s = v - 4;
      if (topIdx && nrm[1] === 1) topIdx.push(s, s + 1, s + 2, s, s + 2, s + 3);
      else { idx.set([s, s + 1, s + 2, s, s + 2, s + 3], t); t += 6; }
    });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  if (colors) g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  if (lm) g.setAttribute("aLm", new THREE.BufferAttribute(lm, 2));
  if (topIdx) {
    idx.set(topIdx, t);
    g.addGroup(0, t, 0);
    g.addGroup(t, topIdx.length, 1);
  }
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  return g;
}

/** Casts a shadow and is never seen. */
const SHEET = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, shadowSide: THREE.DoubleSide });
/** Boxes grouped by material → meshes in a group (positioned at originY). */
function meshGroup(boxes, M, { originY = 0, shadows = true, name = "", place = null } = {}) {
  const group = new THREE.Group();
  group.name = name;
  group.position.y = originY;
  const by = new Map();
  for (const b of boxes) {
    const key = String(b[6]).startsWith("f:") ? "furniture" : b[6];
    if (!by.has(key)) by.set(key, []);
    by.get(key).push(b);
  }
  for (const [key, list] of by) {
    const lit = place && place.get(list[0]);
    const own = M[key] || M.int, mat = lit ? baked(own, "map") : own;
    const cap = key === "ext" ? M.capExt : key === "int" || key === "rail" ? M.capInt : null;
    const mesh = new THREE.Mesh(boxesGeometry(list, { originY, colors: key === "furniture", caps: !!cap, place: lit ? place : null }), cap ? [mat, cap] : mat);
    // thin detail (frames, glass, the door) gets no shadow maps: at 3" they only shimmer
    const fine = key === "glass" || key === "glassrail" || key === "skirt";
    mesh.castShadow = shadows && !fine;
    mesh.receiveShadow = shadows && !key.startsWith("glass");
    mesh.userData.material = key;
    group.add(mesh);
    if (key === "slab" && shadows) {
      // a slab casts from its underside, just where the walls stop, and a line of sun got in along the top of
      // the wall: a sheet inside its thickness, never drawn, casts from above that line
      const mid = list.filter((b) => b[4] - b[1] > 0.4).map((b) => [b[0], b[4] - 0.32, b[2], b[3], b[4] - 0.3, b[5], "slab"]);
      if (mid.length) { const sheet = new THREE.Mesh(boxesGeometry(mid, { originY }), SHEET); sheet.castShadow = true; sheet.userData.material = "sheet"; group.add(sheet); }
    }
  }
  return group;
}

/** A hexahedron from 8 corners (server order: bottom/top × u0/u1 at each of two sections) — waist slabs, handrails. */
function hexGeometry(p) {
  // corners: [s][y][u] → index s*4 + y*2 + u ; z negated into three.js space
  const P = p.map(([x, y, z]) => new THREE.Vector3(x, y, -z));
  const faces = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];
  const pos = [], nor = [], uv = [];
  const c = P.reduce((a, v) => a.add(v), new THREE.Vector3()).multiplyScalar(1 / 8);
  for (const f of faces) {
    let [a, b, cc, d] = f.map((i) => P[i]);
    let n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(d, a)).normalize();
    // face outward whatever the corner order
    if (n.dot(new THREE.Vector3().subVectors(a, c)) < 0) { [b, d] = [d, b]; n.negate(); }
    for (const v of [a, b, cc, a, cc, d]) { pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z); uv.push(v.x + v.z, v.y); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

/**
 * Flat triangles (sloped roofs, gables, pediments, arches) merged into one mesh
 * per material — a Kerala roof or a row of arches is a handful of draw calls,
 * not hundreds. Texture runs along each shape's `u` (the eave), so tiles
 * follow the slope.
 */
function trianglesMeshes(shapes, M) {
  const by = new Map();
  for (const s of shapes) { if (!by.has(s.m)) by.set(s.m, []); by.get(s.m).push(s); }
  const out = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  for (const [m, list] of by) {
    const pos = [], nor = [], uv = [];
    for (const s of list) {
      const P = s.p.map(([x, y, z]) => new THREE.Vector3(x, y, -z));
      for (let i = 0; i + 2 < P.length; i += 3) {
        a.copy(P[i]); b.copy(P[i + 1]); c.copy(P[i + 2]);
        n.subVectors(b, a).cross(e1.subVectors(c, a));
        if (n.lengthSq() < 1e-10) continue;
        n.normalize();
        // the texture's axes in this face: along the eave (u), and up the slope
        if (s.u) e1.set(s.u[0], s.u[1], -s.u[2]); else e1.subVectors(b, a);
        e1.addScaledVector(n, -e1.dot(n)).normalize();
        e2.crossVectors(n, e1);
        for (const v of [a, b, c]) { pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z); uv.push(v.dot(e1), v.dot(e2)); }
      }
    }
    if (!pos.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, M[m + ":2"] || M[m] || M.int);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData.material = m;
    out.push(mesh);
  }
  return out;
}

function shapesGroup(shapes, M) {
  const g = new THREE.Group();
  for (const t of trianglesMeshes(shapes.filter((s) => s.t === "tri"), M)) g.add(t);
  for (const s of shapes) {
    let mesh;
    if (s.t === "dome") {
      mesh = new THREE.Mesh(new THREE.SphereGeometry(s.r, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), M[s.m] || M.int);
      mesh.position.set(s.x, s.y, -s.z);
    } else if (s.t === "hex") {
      mesh = new THREE.Mesh(hexGeometry(s.p), M[s.m] || M.int);
    } else if (s.t === "cyl") {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(s.r, s.r, s.y1 - s.y0, 20), M[s.m]);
      mesh.position.set(s.x, (s.y0 + s.y1) / 2, -s.z);
    } else if (s.t === "sph") {
      mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(s.r, 1), M[s.m]);
      mesh.position.set(s.x, s.y, -s.z);
      mesh.scale.y = 0.85;
    }
    if (!mesh) continue;
    mesh.castShadow = mesh.receiveShadow = true;
    g.add(mesh);
  }
  return g;
}

/** The whole scene description → groups the viewer animates. */
export function buildScene(S, M, { place = null, points = null } = {}) {
  const box = (list, o) => meshGroup(list, M, { ...o, place });
  const root = new THREE.Group();
  const site = new THREE.Group();
  const ground = box(S.site.boxes, { name: "site" });
  // the road before the house and the road beyond it are one road, in one light
  for (const m of ground.children) if (m.userData.material === "road") m.material = M.road;
  site.add(ground);
  site.add(shapesGroup(S.site.shapes.filter((s) => s.m !== "trunk" && s.m !== "leaf"), M));   // the garden grows its own trees (outdoors.js)
  root.add(site);

  const floors = S.floors.map((F) => {
    const group = new THREE.Group();
    group.name = `floor-${F.index}`;
    const content = new THREE.Group();   // everything but the deck, so a floor can be lifted as one
    group.add(content);
    if (F.slab.length) content.add(box(F.slab, { name: "slab" }));
    content.add(box(F.floors, { name: "floors", shadows: true }));
    // a railing's cap indoors is timber, whatever colour the house is outside
    const interior = box([...F.walls.inside, ...F.detail, ...F.stairs], { name: "interior" });
    // and the lining of an inside door is timber
    const own = { coping: M.handrail, frame: M.lining };
    for (const m of interior.children) { const t = own[m.userData.material]; if (t) m.material = place ? baked(t, "map") : t; }
    const ceil = box(F.ceil || [], { name: "ceilings" });
    content.add(ceil);
    content.add(interior);
    // the furniture and everything that dresses the rooms (older scenes only have the solids)
    let furniture;
    if (F.items && points) {
      furniture = new THREE.Group(); furniture.name = "furniture";
      const room = (i) => points.room(F, i), K = new Pour(), hang = new Pour();
      furnish(K, F, room);
      dress(hang, S, F, room);
      for (const [pour, high] of [[K, false], [hang, true]]) for (const { slot, geometry, ranges, rooms } of pour.meshes(true, true)) {
        const own = slot === "cove" ? M.f.cove : baked(M.f[slot] || M.f.matt, "point");
        // the whole floor's worth for seeing it from outside, and each room's share for walking:
        // from inside you draw the rooms you can see, not the house
        const put = (g, room) => {
          const mesh = new THREE.Mesh(g, own);
          mesh.name = slot; mesh.castShadow = !["glass", "pane", "glow", "shade", "sheer", "cove"].includes(slot); mesh.receiveShadow = !["glow", "screen", "mirror", "cove"].includes(slot);
          mesh.userData.hang = high; mesh.userData.room = room;
          if (slot === "cove") mesh.renderOrder = 2;
          furniture.add(mesh);
          return mesh;
        };
        const mesh = put(geometry, null);
        if (slot !== "cove") points.add(mesh, ranges);
        for (const q of rooms) put(q.geometry, F.rooms.indexOf(q.room.r)).visible = false;
      }
      F.fans.forEach((f, i) => {
        const P = new Pour(); P.in(room(f.room)).at(0, 0, 0); fanBlades(P);
        const { geometry, ranges } = P.meshes()[0], mesh = new THREE.Mesh(geometry, baked(M.f.wood, "point"));
        mesh.position.set(f.x, f.y, f.z); mesh.rotation.y = i * 1.3; mesh.receiveShadow = true;
        Object.assign(mesh.userData, { hang: true, fan: true, room: f.room });
        points.add(mesh, ranges.map((q) => ({ ...q, off: [f.x, f.y, f.z] })));
        furniture.add(mesh);
      });
    } else furniture = box(F.furniture, { name: "furniture" });
    content.add(furniture);
    // the staircase's inclined parts: waist slabs and handrails
    if (F.shapes && F.shapes.length) {
      const sg = shapesGroup(F.shapes, M);
      if (points) for (const m of sg.children) {
        if (!m.isMesh || m.position.lengthSq() > 1e-6) continue;
        const g = m.geometry; g.computeBoundingBox();
        const c = g.boundingBox.getCenter(new THREE.Vector3()), ri = F.rooms.findIndex((r) => c.x > r.x && c.x < r.x + r.w && -c.z > r.z && -c.z < r.z + r.d);
        if (ri < 0) continue;
        const n = g.attributes.position.count;
        g.setAttribute("aDay", new THREE.Float32BufferAttribute(new Float32Array(n * 3).fill(0.5), 3)); g.setAttribute("aLamp", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
        m.material = baked(m.material, "point");
        points.add(m, [{ start: 0, count: n, room: points.room(F, ri) }]);
      }
      content.add(sg);
    }
    // each outside face its own group, scaled down from its floor for the cutaway
    const facades = {};
    for (const side of ["front", "back", "left", "right"]) {
      facades[side] = box(F.walls[side], { originY: F.base, name: `facade-${side}` });
      // the style's sloped hoods, arches, columns and domes on this face drop with it in the cutaway
      const extra = F.facadeShapes && F.facadeShapes[side];
      if (extra && extra.length) { const sg = shapesGroup(extra, M); sg.position.y = -F.base; facades[side].add(sg); }
      content.add(facades[side]);
    }
    // invisible tap targets, one per room
    const pick = F.rooms.map((r) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(r.w, r.d), new THREE.MeshBasicMaterial({ visible: false }));
      m.rotation.x = -Math.PI / 2;
      m.position.set(r.x + r.w / 2, F.base + 0.05, -(r.z + r.d / 2));
      m.userData.room = { ...r, floor: F.index };
      content.add(m);
      return m;
    });
    root.add(group);
    return { F, group, content, facades, interior, furniture, ceil, pick };
  });

  const roof = new THREE.Group();
  roof.add(box(S.roof.boxes, { name: "roof" }));
  roof.add(shapesGroup(S.roof.shapes, M));
  root.add(roof);

  return { root, site, floors, roof };
}

/**
 * The floor as an architect draws it: everything cut at sill height (the
 * viewer clips there), the cut walls filled dark (poché), windows as a glass
 * line in the gap, each door's swing as an arc. Built once per floor, on demand.
 */
export function buildPlan(F, M, cut = 4) {
  const g = new THREE.Group();
  g.name = `plan-${F.index}`;
  const yc = F.base + cut - 0.02;
  const all = [...F.walls.inside, ...F.detail, ...F.walls.front, ...F.walls.back, ...F.walls.left, ...F.walls.right];
  const spans = (b) => b[1] <= F.base + cut && b[4] > F.base + cut;
  const fill = (list) => {
    const pos = [], idx = [];
    for (const b of list) {
      const v = pos.length / 3;
      pos.push(b[0], yc, -b[2], b[3], yc, -b[2], b[3], yc, -b[5], b[0], yc, -b[5]);
      idx.push(v, v + 2, v + 1, v, v + 3, v + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    return geo;
  };
  const SOLID = new Set(["ext", "int", "rail", "frame", "stone", "brick", "wood", "laterite", "acp", "accent", "trim", "column", "coping"]);
  g.add(new THREE.Mesh(fill(all.filter((b) => spans(b) && SOLID.has(b[6]))), M.poche));
  const glass = new THREE.Mesh(fill(all.filter((b) => spans(b) && b[6] === "glass").map((b) => {
    // the glass line a touch thicker than the pane, so it reads at phone scale
    const wide = b[3] - b[0] > b[5] - b[2];
    return wide ? [b[0], b[1], b[2] - 0.08, b[3], b[4], b[5] + 0.08] : [b[0] - 0.08, b[1], b[2], b[3] + 0.08, b[4], b[5]];
  })), M.planGlass);
  glass.position.y = 0.005;
  g.add(glass);
  // door swings: the leaf and its quarter circle, as thin ribbons on the floor
  const pos = [], idx = [];
  const yd = F.base + 0.07, half = 0.045;
  const ribbon = (pts) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1, nx = (-dz / L) * half, nz = (dx / L) * half;
      const v = pos.length / 3;
      pos.push(ax + nx, yd, -(az + nz), bx + nx, yd, -(bz + nz), bx - nx, yd, -(bz - nz), ax - nx, yd, -(az - nz));
      idx.push(v, v + 1, v + 2, v, v + 2, v + 3);
    }
  };
  const Wd = Math.max(...F.rooms.map((r) => r.x + r.w)), Dd = Math.max(...F.rooms.map((r) => r.z + r.d));
  for (const o of F.openings || []) {
    if (o.kind !== "door") continue;
    const w = o.b - o.a;
    if (w < 1.5 || w > 4.5) continue;
    // a door swings into the house: in from the road and the back, and the far way on an inside wall
    const s = o.o === "h" ? (o.at > Dd - 0.5 ? -1 : 1) : (o.at > Wd - 0.5 ? -1 : 1);
    const P = (u, v) => (o.o === "h" ? [u, v] : [v, u]);      // u along the wall, v across it
    ribbon([P(o.a, o.at), P(o.a, o.at + s * w)]);
    const arc = [];
    for (let k = 0; k <= 14; k++) { const t = (k / 14) * (Math.PI / 2); arc.push(P(o.a + Math.cos(t) * w, o.at + s * Math.sin(t) * w)); }
    ribbon(arc);
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  dg.setIndex(idx);
  g.add(new THREE.Mesh(dg, M.planLine));
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 3; });
  return g;
}

/** Outward direction of each facade in three.js space (road side = front = +z). */
export const FACADE_NORMAL = {
  front: new THREE.Vector3(0, 0, 1),
  back: new THREE.Vector3(0, 0, -1),
  left: new THREE.Vector3(-1, 0, 0),
  right: new THREE.Vector3(1, 0, 0),
};
