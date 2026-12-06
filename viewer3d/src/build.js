// Scene description (Utils/dollhouse.js, feet) → three.js groups.
//
// Frame: the server's X (left → right seen from the road), Y up, Z away from
// the road. three.js is right-handed with the camera looking down −Z, so Z is
// negated here: the road side sits at z = 0, the house runs into −z, and a
// camera on +z looks at its front with left and right where they should be.
import * as THREE from "three";

/** Many boxes → one BufferGeometry, UVs in world feet (textures repeat true to size). */
function boxesGeometry(boxes, { originY = 0, colors = false } = {}) {
  const n = boxes.length;
  const pos = new Float32Array(n * 24 * 3), nor = new Float32Array(n * 24 * 3), uv = new Float32Array(n * 24 * 2);
  const col = colors ? new Float32Array(n * 24 * 3) : null;
  const idx = new Uint32Array(n * 36);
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
      idx.set([s, s + 1, s + 2, s, s + 2, s + 3], t); t += 6;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  if (colors) g.setAttribute("color", new THREE.BufferAttribute(col, 3));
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
    const mesh = new THREE.Mesh(boxesGeometry(list, { originY, colors: key === "furniture" }), mat);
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

function shapesGroup(shapes, M) {
  const g = new THREE.Group();
  for (const s of shapes) {
    let mesh;
    if (s.t === "hex") {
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

/** Outward direction of each facade in three.js space (road side = front = +z). */
export const FACADE_NORMAL = {
  front: new THREE.Vector3(0, 0, 1),
  back: new THREE.Vector3(0, 0, -1),
  left: new THREE.Vector3(-1, 0, 0),
  right: new THREE.Vector3(1, 0, 0),
};
