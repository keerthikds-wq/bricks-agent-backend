// Scene description (Utils/dollhouse.js, feet) → three.js groups.
//
// Frame: the server's X (left → right seen from the road), Y up, Z away from
// the road. three.js is right-handed with the camera looking down −Z, so Z is
// negated here: the road side sits at z = 0, the house runs into −z, and a
// camera on +z looks at its front with left and right where they should be.
import * as THREE from "three";

/** Many boxes → one BufferGeometry, UVs in world feet (textures repeat true to size). */
function boxesGeometry(boxes, { originY = 0, colors = false, caps = false } = {}) {
  const n = boxes.length;
  const pos = new Float32Array(n * 24 * 3), nor = new Float32Array(n * 24 * 3), uv = new Float32Array(n * 24 * 2);
  const col = colors ? new Float32Array(n * 24 * 3) : null;
  const idx = new Uint32Array(n * 36);
  // with caps: every box's top face goes last, as its own group — the wall tops drawn dark in the dollhouse
  const topIdx = caps ? [] : null;
  const c = new THREE.Color();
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
    for (const [nrm, corners, plane] of faces) {
      for (const p of corners) {
        pos.set(p, v * 3); nor.set(nrm, v * 3);
        const u = plane === "zy" ? p[2] : p[0], w = plane === "xz" ? p[2] : p[1] + originY;
        uv[v * 2] = u; uv[v * 2 + 1] = w;
        if (colors) col.set([c.r, c.g, c.b], v * 3);
        v++;
      }
      const s = v - 4;
      if (topIdx && nrm[1] === 1) topIdx.push(s, s + 1, s + 2, s, s + 2, s + 3);
      else { idx.set([s, s + 1, s + 2, s, s + 2, s + 3], t); t += 6; }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  if (colors) g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  if (topIdx) {
    idx.set(topIdx, t);
    g.addGroup(0, t, 0);
    g.addGroup(t, topIdx.length, 1);
  }
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  return g;
}

/** Boxes grouped by material → meshes in a group (positioned at originY). */
function meshGroup(boxes, M, { originY = 0, shadows = true, name = "" } = {}) {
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
    const mat = M[key] || M.int;
    const cap = key === "ext" ? M.capExt : key === "int" || key === "rail" ? M.capInt : null;
    const mesh = new THREE.Mesh(boxesGeometry(list, { originY, colors: key === "furniture", caps: !!cap }), cap ? [mat, cap] : mat);
    // thin detail (frames, glass, the door) gets no shadow maps: at 3" they only shimmer
    const fine = key === "glass" || key === "frame" || key === "teak" || key === "rail";
    mesh.castShadow = shadows && !fine;
    mesh.receiveShadow = shadows && !fine;
    mesh.userData.material = key;
    group.add(mesh);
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
export function buildScene(S, M) {
  const root = new THREE.Group();
  const site = new THREE.Group();
  site.add(meshGroup(S.site.boxes, M, { name: "site" }));
  site.add(shapesGroup(S.site.shapes, M));
  root.add(site);

  const floors = S.floors.map((F) => {
    const group = new THREE.Group();
    group.name = `floor-${F.index}`;
    const content = new THREE.Group();   // everything but the deck, so a floor can be lifted as one
    group.add(content);
    if (F.slab.length) content.add(meshGroup(F.slab, M, { name: "slab" }));
    content.add(meshGroup(F.floors, M, { name: "floors", shadows: true }));
    const interior = meshGroup([...F.walls.inside, ...F.detail, ...F.stairs], M, { name: "interior" });
    content.add(interior);
    const furniture = meshGroup(F.furniture, M, { name: "furniture" });
    content.add(furniture);
    // the staircase's inclined parts: waist slabs and handrails
    if (F.shapes && F.shapes.length) content.add(shapesGroup(F.shapes, M));
    // each outside face its own group, scaled down from its floor for the cutaway
    const facades = {};
    for (const side of ["front", "back", "left", "right"]) {
      facades[side] = meshGroup(F.walls[side], M, { originY: F.base, name: `facade-${side}` });
      // the style's sloped hoods, arches, columns and domes on this face drop with it in the cutaway
      const extra = F.facadeShapes && F.facadeShapes[side];
      if (extra && extra.length) { const sg = shapesGroup(extra, M); sg.position.y = -F.base; facades[side].add(sg); }
      content.add(facades[side]);
    }
    content.add(contactShadows(F, M));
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
    return { F, group, content, facades, interior, furniture, pick };
  });

  const roof = new THREE.Group();
  roof.add(meshGroup(S.roof.boxes, M, { name: "roof" }));
  roof.add(shapesGroup(S.roof.shapes, M));
  root.add(roof);

  // one warm lamp per storey for dusk (cheap: no shadows)
  for (const f of floors) {
    const lamp = new THREE.PointLight("#FFC98A", 0, S.footprint.width * 1.6, 1.6);
    lamp.position.set(S.footprint.width / 2, f.F.base + 7.5, -S.footprint.depth / 2);
    f.content.add(lamp);
    f.lamp = lamp;
  }
  return { root, site, floors, roof };
}

/**
 * Soft shadow along the foot of every wall, inside every room — the cue that
 * makes a room read as a room from above (what ambient occlusion would give, for
 * the cost of a few flat strips). Only where a wall really stands: an open-plan
 * edge between living and dining gets none.
 */
function contactShadows(F, M) {
  const walls = [...F.walls.inside, ...F.walls.front, ...F.walls.back, ...F.walls.left, ...F.walls.right]
    .filter((b) => (b[6] === "int" || b[6] === "ext" || b[6] === "rail") && b[4] - b[1] > 1.5);
  const pos = [], uv = [], idx = [];
  const y = F.base + 0.045, w = 1.1;
  // the stretches of a room edge a wall stands along: h edges at plan z = at over x, v edges at x = at over z
  const covered = (o, at, a0, a1) => {
    const segs = [];
    for (const b of walls) {
      const near = o === "h" ? b[2] - 0.05 <= at && at <= b[5] + 0.05 : b[0] - 0.05 <= at && at <= b[3] + 0.05;
      if (!near) continue;
      const s0 = Math.max(a0, o === "h" ? b[0] : b[2]), s1 = Math.min(a1, o === "h" ? b[3] : b[5]);
      if (s1 - s0 > 0.3) segs.push([s0, s1]);
    }
    return segs;
  };
  const quad = (p0, p1, p2, p3) => {
    const v = pos.length / 3;
    for (const p of [p0, p1, p2, p3]) pos.push(p[0], y, -p[1]);
    uv.push(0, 0, 0, 0, 1, 0, 1, 0);       // u = 0 at the wall, 1 a foot into the room
    idx.push(v, v + 2, v + 1, v, v + 3, v + 2);
  };
  for (const r of F.rooms) {
    const x0 = r.x + 0.36, x1 = r.x + r.w - 0.36, z0 = r.z + 0.36, z1 = r.z + r.d - 0.36;
    if (x1 - x0 < 2 || z1 - z0 < 2) continue;
    for (const [s0, s1] of covered("h", r.z, x0, x1)) quad([s0, z0], [s1, z0], [s1, z0 + w], [s0, z0 + w]);
    for (const [s0, s1] of covered("h", r.z + r.d, x0, x1)) quad([s0, z1], [s1, z1], [s1, z1 - w], [s0, z1 - w]);
    for (const [s0, s1] of covered("v", r.x, z0, z1)) quad([x0, s0], [x0, s1], [x0 + w, s1], [x0 + w, s0]);
    for (const [s0, s1] of covered("v", r.x + r.w, z0, z1)) quad([x1, s0], [x1, s1], [x1 - w, s1], [x1 - w, s0]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const mesh = new THREE.Mesh(g, M.contact);
  mesh.renderOrder = 1;
  mesh.name = "contact-shadows";
  return mesh;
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
