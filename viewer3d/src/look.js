// What the builder chose for the inside (Utils/decor on the server): paint on the walls, one
// feature wall, the floor, and the colours of the furniture. Laid over the house as it was
// designed, so a change is a change of colours, not a new house.
import * as THREE from "three";

/** A theme's floor and feature wall are for the rooms you live in; baths, stairs and porches keep their own. */
const DRY = new Set(["living", "dining", "bedroom", "master_bedroom", "study", "passage", "pooja", "dress"]);
const SHOW = new Set(["living", "dining", "bedroom", "master_bedroom", "study"]);
export const keyOf = (F, r) => `${F.index}|${String(r.name || r.type || "").slice(0, 60)}`;

/** A whole theme put on one room: only what that kind of room wears. */
export function forRoom(look, type) { const L = { ...look }; if (!SHOW.has(type)) delete L.feature; if (!DRY.has(type)) delete L.floor; return L; }
/** Which wall is behind the bed, the sofa or the television: 0 far side, 1 right, 2 road side, 3 left. */
export function backWall(F, ri) {
  const at = (k) => F.items && F.items.find((p) => p.room === ri && p.k === k);
  const p = at("bed") || at("sofa") || at("tvunit") || at("table") || at("desk");
  if (p && p.k !== "table") return { 0: 0, 270: 1, 180: 2, 90: 3 }[p.r] ?? 0;
  const r = F.rooms[ri]; return r.w >= r.d ? 0 : 1;
}
/** Everything chosen for a room: the whole house's look, then the room's own. */
export function lookOf(decor, F, ri) {
  const r = F.rooms[ri], all = (decor && decor.all) || {}, own = (decor && decor.rooms && decor.rooms[keyOf(F, r)]) || {}, L = { ...all, ...own };
  if (!own.feature && !SHOW.has(r.type)) delete L.feature;
  if (!own.floor && !DRY.has(r.type)) delete L.floor;
  if (own.feature === "") delete L.feature;
  if (L.feature && own.side == null) L.side = backWall(F, ri);
  return L;
}

/* ── furniture: each part keeps its own shade of the colour you pick ── */
const REF = { wood: "#8a5a38", bed: "#ece5d8", sofa: "#d9d0c1", curtain: "#b79f80", rug: "#d6c4a8", kitchen: "#cbbfa9", wall: "#f3ede1", door: "#c9b99f" };
const WHITE = "#f4f2ec", STEM = new Set(["#5b6b3a", "#6b5436"]), CUSHION = new Set(["#7d7a52", "#b0683f", "#c2a684"]);
const C = new THREE.Color(), lum = (h) => { C.set(h); return 0.2126 * C.r + 0.7152 * C.g + 0.0722 * C.b; };
const shade = new Map();
const ratio = (hex, ref) => { const k = hex + ref; let v = shade.get(k); if (v == null) shade.set(k, v = Math.max(0.3, Math.min(1.3, lum(hex) / lum(REF[ref])))); return v; };
/** The part's colour under this look: a THREE.Color, or null to leave it as it was modelled. */
export function tint(L, tag, slot, hex) {
  const to = (role, c = L[role]) => (c ? new THREE.Color(c).multiplyScalar(ratio(hex, role)) : null);
  if (slot === "drape") return to("curtain");
  if (slot === "rug") return to("rug");
  if (slot === "wood") return STEM.has(hex) ? null : to("wood");
  if (tag === "room") return slot === "matt" && hex === "#f3ede1" ? to("wall") : null;
  if (tag === "bed") return (slot === "fabric" || slot === "cloth") && hex !== WHITE ? (hex === "#b0683f" && L.curtain ? new THREE.Color(L.curtain) : to("bed")) : null;
  if (slot === "fabric" || slot === "leather") return CUSHION.has(hex) ? (L.curtain && L.sofa ? new THREE.Color(L.curtain) : null) : tag === "table" ? null : slot === "leather" ? (L.sofa ? new THREE.Color(L.sofa).lerp(new THREE.Color("#7d4a2c"), 0.6).multiplyScalar(0.85) : null) : to("sofa");
  if (slot === "gloss" && (tag === "counter" || tag === "uppers")) return to("kitchen");
  // wardrobe shutters: laminate a little deeper than the walls
  if (slot === "gloss" && tag === "wardrobe" && L.wood) return new THREE.Color(L.wall || "#efe6d8").lerp(new THREE.Color(L.wood), 0.22);
  return null;
}

/* ── the walls ── */
const CELL = 0.5, blank = (rgba, w, h, d) => { const t = new THREE.DataTexture(d, w, h, rgba ? THREE.RGBAFormat : THREE.RedFormat, rgba ? THREE.FloatType : THREE.UnsignedByteType); t.minFilter = t.magFilter = THREE.NearestFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
/** Read by the inside walls' shader (light.js): which room a spot of wall faces, and that room's four colours. */
export const PAINT = { pRoom: { value: blank(false, 1, 1, new Uint8Array([255])) }, pCol: { value: blank(true, 1, 1, new Float32Array(4)) }, pGrid: { value: new THREE.Vector4(1, 1, 1, 1) }, pRise: { value: new THREE.Vector2(0, 10) } };
/** A new house: the plan of its rooms, floor over floor. */
export function planPaint(S) {
  const W = Math.ceil(S.footprint.width / CELL) + 4, D = Math.ceil(S.footprint.depth / CELL) + 4, n = S.floors.length, id = new Uint8Array(W * D * n).fill(255);
  let k = 0;
  S.floors.forEach((F, fi) => F.rooms.forEach((r) => {
    const v = k++; if (v > 250) return;
    // a cell belongs to the room its middle is in; the outer skin of the house belongs to the room behind it
    for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) { const x = (i - 1.5) * CELL, z = (j - 1.5) * CELL, o = (fi * D + j) * W + i, inn = x >= r.x && x < r.x + r.w && z >= r.z && z < r.z + r.d; if (inn || (id[o] === 255 && x > r.x - 0.8 && x < r.x + r.w + 0.8 && z > r.z - 0.8 && z < r.z + r.d + 0.8)) id[o] = v; }
  }));
  PAINT.pRoom.value.dispose(); PAINT.pRoom.value = blank(false, W, D * n, id);
  PAINT.pGrid.value.set(W, D, n, k); PAINT.pRise.value.set(S.floors[0].base - 0.4, S.heights.floor);
}
export function paintWalls(S, decor) {
  const n = PAINT.pGrid.value.w, d = new Float32Array(n * 16), c = new THREE.Color();
  let k = 0;
  for (const F of S.floors) F.rooms.forEach((r, ri) => { const L = lookOf(decor, F, ri); for (let s = 0; s < 4; s++) { const hex = L.feature && L.side === s ? L.feature : L.wall; if (hex) { c.set(hex); d.set([c.r, c.g, c.b, 1], (k * 4 + s) * 4); } } k++; });
  PAINT.pCol.value.dispose(); PAINT.pCol.value = blank(true, 4, n, d);
}
export const PAINT_VS = { pars: "varying vec3 vPw, vPn;", main: "vPw = vec3(position.x, uv.y, -position.z); vPn = vec3(normal.x, normal.y, -normal.z);" };
export const PAINT_FS = {
  pars: "varying vec3 vPw, vPn; uniform sampler2D pRoom, pCol; uniform vec4 pGrid; uniform vec2 pRise;",
  main: `if (abs(vPn.y) < 0.5) {
      vec2 pq = (vPw.xz + vPn.xz * 0.55) / ${CELL.toFixed(1)} + 2.0; float pf = clamp(floor((vPw.y - pRise.x) / pRise.y), 0.0, pGrid.z - 1.0);
      float pr = floor(texture2D(pRoom, vec2(clamp(pq.x, 0.5, pGrid.x - 0.5) / pGrid.x, (clamp(pq.y, 0.5, pGrid.y - 0.5) + pf * pGrid.y) / (pGrid.y * pGrid.z))).r * 255.0 + 0.5);
      if (pr < 254.0) {
        // the wall on the far side faces the road, and so on round
        float ps = vPn.z < -0.5 ? 0.5 : vPn.x < -0.5 ? 1.5 : vPn.z > 0.5 ? 2.5 : 3.5;
        vec4 pc = texture2D(pCol, vec2(ps / 4.0, (pr + 0.5) / pGrid.w));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb / max(diffuse, vec3(0.02)) * pc.rgb, pc.a);
      }
    }`,
};

/* ── the floors ── */
const born = new WeakMap();
/** Give every room's floor its finish; says which floors changed. */
export function layFloors(S, decor) {
  const changed = new Set();
  for (const F of S.floors) for (const b of F.floors) {
    if (!born.has(b)) born.set(b, b[6]);
    const x = (b[0] + b[3]) / 2, z = (b[2] + b[5]) / 2, ri = F.rooms.findIndex((r) => x > r.x && x < r.x + r.w && z > r.z && z < r.z + r.d), was = b[6];
    const L = ri < 0 || born.get(b) === "floor:paver" ? {} : lookOf(decor, F, ri);
    b[6] = L.floor ? `floor:${L.floor}` : born.get(b);
    if (b[6] !== was) changed.add(F.index);
  }
  return changed;
}
