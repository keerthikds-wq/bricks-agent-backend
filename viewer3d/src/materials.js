// Finishes for the dollhouse: every texture is painted in code (no image
// downloads), sized in real feet so tiles and planks read true to scale.
import * as THREE from "three";
import { paint, relief } from "./surfaces.js";

/** Outside colour schemes common on Indian houses: wall, band/coping, plinth. */
export const PALETTES = [
  { id: "ivory", name: "Ivory & terracotta", wall: "#EFE5D3", trim: "#B4532A", plinth: "#6F5F52" },
  { id: "sage", name: "Sage & teak", wall: "#D9E1CF", trim: "#6E5135", plinth: "#5D6359" },
  { id: "monsoon", name: "Monsoon grey", wall: "#D6DADD", trim: "#3E5568", plinth: "#4E5862" },
  { id: "sandstone", name: "Sandstone", wall: "#E6C9A0", trim: "#7E4B2B", plinth: "#6B5848" },
  { id: "coastal", name: "Coastal blue", wall: "#D3E3EC", trim: "#245A7A", plinth: "#51606B" },
  { id: "marigold", name: "Marigold", wall: "#F1D79B", trim: "#9C3D22", plinth: "#6C5A45" },
];

function canvasTex(size, paint, repeatFt) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  paint(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  // geometry UVs are in feet; one copy of the texture covers `repeatFt` feet
  t.repeat.set(1 / repeatFt, 1 / repeatFt);
  return t;
}

/** Athangudi tiles: handmade cement squares, a star of petals in a green field, ten inches across. */
const athangudiTex = () => canvasTex(512, (g, s) => {
  const t = s / 2;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    g.save(); g.translate((i + 0.5) * t, (j + 0.5) * t);
    const k = 1 + ((i * 7 + j * 3) % 5 - 2) * 0.012;
    g.fillStyle = `rgb(${47 * k},${101 * k},${88 * k})`; g.fillRect(-t / 2, -t / 2, t, t);
    g.fillStyle = "#e6d5ab"; for (let c = 0; c < 4; c++) { g.save(); g.rotate((c * Math.PI) / 2); g.beginPath(); g.arc(-t / 2, -t / 2, t * 0.2, 0, Math.PI / 2); g.lineTo(-t / 2, -t / 2); g.fill(); g.fillStyle = "#a33d28"; g.beginPath(); g.arc(-t / 2, -t / 2, t * 0.11, 0, Math.PI / 2); g.lineTo(-t / 2, -t / 2); g.fill(); g.fillStyle = "#e6d5ab"; g.restore(); }
    for (let c = 0; c < 8; c++) { g.save(); g.rotate((c * Math.PI) / 4); g.fillStyle = c % 2 ? "#c98a2c" : "#e6d5ab"; g.beginPath(); g.ellipse(0, -t * 0.2, t * 0.062, t * 0.15, 0, 0, 7); g.fill(); g.restore(); }
    g.fillStyle = "#a33d28"; g.beginPath(); g.arc(0, 0, t * 0.065, 0, 7); g.fill();
    g.strokeStyle = "rgba(20,30,25,.45)"; g.lineWidth = 1.5; g.strokeRect(-t / 2, -t / 2, t, t); g.restore();
  }
}, 1.67);
const noise = (ctx, s, amt, alpha) => {
  for (let i = 0; i < amt; i++) {
    const v = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${alpha * Math.random()})`;
    ctx.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
};

// Mangalore tiles: rows of curved clay tiles, each with a lit crown and a shadowed trough
const roofTiles = () => canvasTex(512, (ctx, s) => {
  const rows = 8, cols = 8, h = s / rows, w = s / cols;
  ctx.fillStyle = "#4a4a4a"; ctx.fillRect(0, 0, s, s);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = c * w + (r % 2 ? w / 2 : 0), y = r * h;
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    const tone = 0.92 + Math.random() * 0.16;
    g.addColorStop(0, "rgb(120,120,120)"); g.addColorStop(0.5, `rgb(${Math.round(250 * tone)},${Math.round(250 * tone)},${Math.round(250 * tone)})`); g.addColorStop(1, "rgb(120,120,120)");
    ctx.fillStyle = g;
    ctx.fillRect(x - s, y, w - 3, h - 4); ctx.fillRect(x, y, w - 3, h - 4);
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(x, y + h - 5, w - 3, 4);
  }
  noise(ctx, s, 3000, 0.05);
}, 3);

// random-coursed stone cladding: irregular slabs in warm greys, dark joints
const stoneTex = () => canvasTex(512, (ctx, s) => {
  ctx.fillStyle = "#4a4540"; ctx.fillRect(0, 0, s, s);
  let y = 0;
  while (y < s) {
    const h = 28 + Math.random() * 34;
    let x = -Math.random() * 60;
    while (x < s) {
      const w = 50 + Math.random() * 90;
      const c = new THREE.Color("#A39A8E").offsetHSL((Math.random() - 0.5) * 0.04, (Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.22);
      ctx.fillStyle = `#${c.getHexString()}`; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fillRect(x + 2, y + 2, w - 4, 3);
      x += w;
    }
    y += h;
  }
  noise(ctx, s, 9000, 0.08);
}, 4);

// wire-cut brick in running bond: 9" × 3" with a 3/8" joint (a 4 ft tile)
const brickTex = (base = "#A44A2C", joint = "#D8CDBF") => canvasTex(512, (ctx, s) => {
  ctx.fillStyle = joint; ctx.fillRect(0, 0, s, s);
  const rows = 16, bh = s / rows, bw = bh * 3;
  for (let r = 0; r < rows; r++) for (let x = (r % 2 ? -bw / 2 : 0); x < s; x += bw) {
    const c = new THREE.Color(base).offsetHSL((Math.random() - 0.5) * 0.03, 0, (Math.random() - 0.5) * 0.14);
    ctx.fillStyle = `#${c.getHexString()}`; ctx.fillRect(x + 2, r * bh + 2, bw - 4, bh - 4);
  }
  noise(ctx, s, 6000, 0.06);
}, 4);

// laterite: porous red stone blocks, pitted
const lateriteTex = () => canvasTex(512, (ctx, s) => {
  ctx.fillStyle = "#6e2a15"; ctx.fillRect(0, 0, s, s);
  const rows = 6, bh = s / rows, bw = bh * 2.2;
  for (let r = 0; r < rows; r++) for (let x = (r % 2 ? -bw / 2 : 0); x < s; x += bw) {
    const c = new THREE.Color("#A8492A").offsetHSL((Math.random() - 0.5) * 0.03, 0, (Math.random() - 0.5) * 0.12);
    ctx.fillStyle = `#${c.getHexString()}`; ctx.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6);
  }
  for (let i = 0; i < 2600; i++) { ctx.fillStyle = `rgba(50,15,5,${0.25 + Math.random() * 0.4})`; ctx.beginPath(); ctx.arc(Math.random() * s, Math.random() * s, 1 + Math.random() * 2.5, 0, 6.3); ctx.fill(); }
}, 4);

// vertical timber / WPC boards
const boards = (base) => canvasTex(512, (ctx, s) => {
  const n = 10, w = s / n;
  for (let i = 0; i < n; i++) {
    const c = new THREE.Color(base).offsetHSL((Math.random() - 0.5) * 0.02, 0, (Math.random() - 0.5) * 0.1);
    ctx.fillStyle = `#${c.getHexString()}`; ctx.fillRect(i * w, 0, w - 3, s);
    ctx.strokeStyle = "rgba(40,22,10,0.12)";
    for (let k = 0; k < 6; k++) { ctx.beginPath(); const x = i * w + 4 + Math.random() * (w - 8); ctx.moveTo(x, 0); ctx.bezierCurveTo(x + 3, s / 3, x - 3, (2 * s) / 3, x, s); ctx.stroke(); }
  }
}, 4);

// a jaali: a stone/terracotta screen pierced in a lattice (alpha cut-out)
const jaaliTex = () => {
  const t = canvasTex(256, (ctx, s) => {
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, s, s);
    ctx.globalCompositeOperation = "destination-out";
    const n = 4, c = s / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const cx = i * c + c / 2, cy = j * c + c / 2;
      ctx.beginPath();
      // a four-petal opening in each cell
      for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; ctx.ellipse(cx + Math.cos(a) * c * 0.2, cy + Math.sin(a) * c * 0.2, c * 0.17, c * 0.09, a, 0, Math.PI * 2); }
      ctx.fill();
    }
  }, 1.5);
  return t;
};

// louvered timber shutters: horizontal slats with a shadow under each
const shutterTex = () => canvasTex(256, (ctx, s) => {
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, s, s);
  const n = 16, h = s / n;
  for (let i = 0; i < n; i++) { ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(0, i * h + h * 0.7, s, h * 0.3); }
}, 1.2);

/** Three paintings for the living-room and bedroom walls: hills at dusk, and quiet blocks of colour. */
const artTex = () => {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 320;
  const x = c.getContext("2d");
  const wash = (x0, w, fill) => { x.save(); x.beginPath(); x.rect(x0, 0, w, 320); x.clip(); fill(x0, w); x.restore(); };
  wash(0, 512, (o, w) => {
    x.fillStyle = "#dccdb4"; x.fillRect(o, 0, w, 320);
    x.fillStyle = "#c98a2c"; x.beginPath(); x.arc(o + 350, 105, 52, 0, 7); x.fill();
    [["#c9a878", 150, 24], ["#a9683a", 190, 30], ["#6f4a30", 225, 26], ["#4c5238", 262, 20], ["#2c2f27", 292, 14]].forEach(([col, y, amp], i) => { x.fillStyle = col; x.beginPath(); x.moveTo(o, 320); for (let q = 0; q <= w; q += 4) x.lineTo(o + q, y + amp * Math.sin(q * 0.011 * (1 + i * 0.35) + i * 2) + 5 * Math.sin(q * 0.09 + i) + 3 * Math.sin(q * 0.31)); x.lineTo(o + w, 320); x.fill(); });
  });
  wash(512, 512, (o, w) => {
    x.fillStyle = "#e6dccb"; x.fillRect(o, 0, w, 320);
    for (const [px, py, pw, ph, col] of [[60, 40, 170, 230, "#b9744a"], [190, 90, 150, 190, "#54604c"], [310, 50, 130, 170, "#d3b07a"], [260, 190, 190, 90, "#3b3430"]]) { x.globalAlpha = 0.9; x.fillStyle = col; x.beginPath(); x.roundRect ? x.roundRect(o + px, py, pw, ph, 60) : x.rect(o + px, py, pw, ph); x.fill(); }
    x.globalAlpha = 1;
  });
  for (let i = 0; i < 26000; i++) { const v = Math.random() > 0.5 ? 255 : 0; x.fillStyle = `rgba(${v},${v},${v},${0.07 * Math.random()})`; x.fillRect(Math.random() * 1024, Math.random() * 320, 1 + Math.random() * 7, 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
};

/**
 * Materials keyed like the scene's boxes, and `f` for the furniture's. Plaster colours
 * are set from the palette at runtime (setPalette) without rebuilding anything.
 */
export function makeMaterials(renderer, { quick = false } = {}) {
  const big = quick ? 512 : 1024, sm = quick ? 256 : 512;
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o });
  const P = (name, o) => paint(renderer, name, { size: sm, ...o });
  const n2 = (k) => new THREE.Vector2(k, k);
  const wall = P("wall", { base: "#ffffff", ft: 5, bump: 1.6, maps: 3 }), render = P("render", { base: "#ffffff", ft: 6, bump: 3, maps: 3 });
  const plain = { map: wall.map, normalMap: wall.normalMap, normalScale: n2(0.5) }, sand = { map: render.map, normalMap: render.normalMap, normalScale: n2(0.14) };
  const drawn = (t, bump, o = {}) => std({ map: t, normalMap: relief(renderer, t, sm, bump), ...o });
  const floor = (name, o, m = {}) => std({ ...P(name, { size: big, ...o }), roughness: 1, normalScale: n2(0.6), ...m });
  const grain = P("timber", { base: "#ffffff", base2: "#a8917c", ft: 2.2, bump: 0.7, size: big }), linen = P("weave", { base: "#ffffff", base2: "#cfc6ba", ft: 0.8, bump: 1.3, opt: [quick ? 40 : 56, 1, 0], maps: 3 });
  const marble = { base: "#e9dfcf", base2: "#b79f80", ft: 8, bump: 1.6 };
  const M = {
    ext: std({ color: PALETTES[0].wall, ...sand, roughness: 0.93 }),
    int: std({ color: "#efe6d8", ...plain, roughness: 0.9 }),
    ceil: std({ color: "#f7f3ea", ...plain, roughness: 0.95 }),
    skirt: std({ color: "#d9cbb4", roughness: 0.4 }),
    rail: std({ color: "#eee5d7", ...plain }),
    coping: std({ color: PALETTES[0].trim, ...sand, roughness: 0.7 }),
    band: std({ color: PALETTES[0].wall, ...sand, roughness: 0.9 }),
    shade: std({ color: "#E9E4DA", ...sand }),
    slab: std({ color: "#E7E2D9", ...sand, roughness: 0.95 }),
    plinth: std({ color: PALETTES[0].plinth, ...sand, roughness: 0.9 }),
    frame: std({ color: "#2f2a26", roughness: 0.42, metalness: 0.35 }),
    teak: std({ color: "#7a4726", ...grain, roughness: 0.9 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#c9dbe0", roughness: 0.03, metalness: 0, transparent: true, opacity: 0.2, emissive: "#FFC56E", emissiveIntensity: 0, specularIntensity: 1, envMapIntensity: 1.6, depthWrite: false }),
    // the staircase: polished granite treads, plastered risers and soffit, an enamelled MS railing
    tread: std({ ...P("granite", { base: "#262426", base2: "#77736f", ft: 2, maps: 5 }), roughness: 1 }),
    steel: std({ color: "#23211f", roughness: 0.42, metalness: 0.6 }),
    handrail: std({ color: "#7a4d2e", ...grain, roughness: 0.75 }),
    lining: std({ color: "#7a5236", ...grain, roughness: 0.85 }),
    "floor:tile": floor("marble", { ...marble, opt: [4, 0.8, 0.14] }),
    "floor:kitchen": floor("marble", { base: "#dfd3c0", base2: "#a48c70", ft: 8, bump: 1.6, opt: [4, 0.4, 0.26] }),
    "floor:wood": floor("planks", { base: "#a8744a", base2: "#5f3a22", ft: 8, bump: 2 }),
    "floor:wet": floor("marble", { base: "#c9c4b8", base2: "#8b8375", ft: 8, bump: 2.2, opt: [8, 0.7, 0.3], size: sm }),
    "floor:terrace": floor("paving", { base: "#b9694a", base2: "#9a5236", ft: 8, bump: 2.4, opt: [8, 0, 0.7], size: sm }),
    "floor:paver": floor("paving", { base: "#a39c90", base2: "#8a8378", ft: 6, bump: 3, opt: [8, 1, 0.85], size: sm }),
    "floor:granite": floor("granite", { base: "#6e655c", base2: "#a79c8f", ft: 3, size: sm, maps: 5 }),
    "floor:marble": floor("marble", { base: "#f2ece2", base2: "#b9b0a4", ft: 8, bump: 1.2, opt: [4, 1, 0.1] }),
    grass: std({ ...P("lawn", { base: "#8d9c60", base2: "#4d5a38", ft: 7, bump: 3.4, size: big, maps: 3 }), roughness: 1 }),
    road: std({ ...P("asphalt", { base: "#6a696a", ft: 5, bump: 2.2, maps: 3 }), roughness: 0.95, normalScale: n2(0.35) }),
    paver: std({ ...P("paving", { base: "#c9beac", base2: "#a99d8a", ft: 6, bump: 2.6, opt: [4, 0, 0.8] }), roughness: 1 }),
    compound: std({ color: "#E8E1D4", ...sand }),
    trunk: std({ color: "#6B4A2F" }),
    leaf: std({ color: "#5E8C4A", roughness: 0.9, flatShading: true }),
    // the gate and the front wall: piers in the house's own plaster, powder-coated slats, a warm lamp
    gatepier: std({ color: PALETTES[0].trim, ...sand, roughness: 0.75 }),
    slat: std({ color: "#8a5a36", ...grain, roughness: 0.6 }),
    lamp: std({ color: "#fff3dd", emissive: "#ffc98a", emissiveIntensity: 0.3, roughness: 0.5 }),
    concrete: std({ ...P("render", { base: "#a9a49c", ft: 8, bump: 1.6, size: sm }), roughness: 0.88, normalScale: n2(0.2) }),
    furniture: std({ vertexColors: true, roughness: 0.75 }),

    // ── elevation parts (Utils/elevation) ──
    trim: std({ color: PALETTES[0].trim, ...sand, roughness: 0.8 }),
    accent: std({ color: PALETTES[0].trim, ...sand, roughness: 0.75 }),
    accentSoft: std({ color: "#EADFCF", roughness: 0.9, side: THREE.DoubleSide }),
    column: std({ color: "#F6F1E7", ...sand, roughness: 0.7 }),
    roofTile: drawn(roofTiles(), 5, { color: "#B4532A", roughness: 0.78, side: THREE.DoubleSide }),
    roofRidge: std({ color: "#7A2E17", roughness: 0.7 }),
    fascia: std({ color: "#4E3020", roughness: 0.6, side: THREE.DoubleSide }),
    stone: drawn(stoneTex(), 5, { roughness: 0.92 }),
    brick: drawn(brickTex(), 4, { roughness: 0.9 }),
    laterite: drawn(lateriteTex(), 5, { roughness: 0.95 }),
    wood: drawn(boards("#8A5A35"), 4, { roughness: 0.55 }),
    acp: std({ color: "#3A3F46", roughness: 0.35, metalness: 0.45 }),
    jaali: std({ color: "#C46A43", alphaMap: jaaliTex(), transparent: false, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.85 }),
    shutter: std({ color: "#2F5B45", map: shutterTex(), roughness: 0.6 }),
    glassrail: new THREE.MeshPhysicalMaterial({ color: "#BFDCE3", roughness: 0.03, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.5 }),

    // ── reading the house from above ──
    // wall tops: plaster outside, dark (poché) in the dollhouse so every room's outline reads
    capExt: std({ color: PALETTES[0].wall, roughness: 0.92 }),
    capInt: std({ color: "#F6F2EA", roughness: 0.95 }),
  };
  M.int.userData.paint = true;             // each room's own colour (look.js)
  // floors a builder can lay by hand; painted the first time one is used
  const later = {
    "floor:kota": () => floor("paving", { base: "#8b9384", base2: "#7b8475", ft: 8, bump: 1.4, opt: [4, 0, 0.3], size: sm }),
    "floor:oak": () => floor("planks", { base: "#c49a6c", base2: "#93683e", ft: 8, bump: 1.8 }),
    "floor:oxide": () => floor("marble", { base: "#8e3527", base2: "#6d2419", ft: 14, bump: 0.6, opt: [1, 0.25, 0.16], size: sm }),
    "floor:athangudi": () => std({ map: athangudiTex(), roughness: 0.3 }),
  };
  for (const k in later) { let made; Object.defineProperty(M, k, { get: () => made || (made = later[k]()) }); }
  for (const m of [M.wood, M.stone]) { m.emissive.set("#ffb676"); m.emissiveMap = m.map; m.emissiveIntensity = 0; }
  // ── what the furniture is made of; each part brings its own colour ──
  const v = (o) => std({ vertexColors: true, ...o }), both = { side: THREE.DoubleSide };
  M.f = {
    wood: v({ ...grain, roughness: 0.95, normalScale: n2(0.5), ...both }),
    fabric: v({ ...linen, roughness: 0.96, normalScale: n2(0.8), ...both }),
    cloth: v({ ...linen, roughness: 0.92, normalScale: n2(0.25), ...both }),
    leather: v({ ...P("leather", { base: "#ffffff", base2: "#8a6a58", ft: 1.6, bump: 1.8 }), roughness: 1, normalScale: n2(0.6) }),
    rug: v({ ...P("rug", { base: "#ffffff", base2: "#94836d", ft: 2.6, bump: 4, maps: 3 }), roughness: 1 }),
    metal: v({ roughness: 0.28, metalness: 0.92 }), steel: v({ roughness: 0.36, metalness: 0.75 }), dark: v({ roughness: 0.5 }),
    ceramic: v({ roughness: 0.12, ...both }), stone: v({ ...P("marble", { base: "#ffffff", base2: "#cdbda6", ft: 5, bump: 0, opt: [1, 0.8, 0.2], maps: 5, size: sm }), roughness: 1 }),
    granite: v({ map: null, ...P("granite", { base: "#2b2a2c", base2: "#8b8782", ft: 2, maps: 5 }), roughness: 1 }),
    tile: v({ ...P("paving", { base: "#f1eadd", base2: "#ddd2bf", ft: 2, bump: 1.6, opt: [8, 1, 0.16] }), roughness: 1 }),
    gloss: v({ roughness: 0.32 }), matt: v({ roughness: 0.9 }), clay: v({ roughness: 0.82, ...both }), paint: v({ roughness: 0.25, metalness: 0.15, envMapIntensity: 1.4, ...both }),
    leaf: v({ roughness: 0.5, ...both }), screen: v({ roughness: 0.08 }), mirror: v({ roughness: 0.03, metalness: 1 }),
    glass: new THREE.MeshStandardMaterial({ color: "#eef6f6", roughness: 0.04, transparent: true, opacity: 0.22, depthWrite: false, ...both }), pane: new THREE.MeshStandardMaterial({ color: "#dff0ee", roughness: 0.04, transparent: true, opacity: 0.16, depthWrite: false, ...both }),
    art: v({ map: artTex(), roughness: 0.8 }),
    drape: Object.assign(v({ ...linen, roughness: 0.96, normalScale: n2(0.6), ...both }), { userData: { sway: 0.022 } }), sheer: Object.assign(new THREE.MeshStandardMaterial({ color: "#fffaf0", map: linen.map, roughness: 1, transparent: true, opacity: 0.5, depthWrite: false, ...both }), { userData: { sway: 0.05 } }),
    // the wash of a hidden light strip over a ceiling or a wall: light added, nothing drawn
    cove: new THREE.MeshBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, ...both }),
    // lit things: a shade glows softly by day where it catches the light, and warmly at night
    shade: v({ roughness: 0.9, emissive: "#ffc98a", emissiveIntensity: 0.25, ...both }), glow: v({ roughness: 0.6, emissive: "#ffd7a0", emissiveIntensity: 1.2, ...both }),
  };
  return M;
}

export function applyPalette(M, p) {
  M.ext.color.set(p.wall);
  // paint that has stood in the sun: the picked colour, a little quieter than the card in the shop
  const aged = (c) => { const l = 0.3 * c.r + 0.6 * c.g + 0.1 * c.b; return c.lerp(new THREE.Color(l, l, l), 0.2).multiplyScalar(0.92); };
  aged(M.coping.color.set(p.trim));
  M.plinth.color.set(p.plinth);
  aged(M.trim.color.set(p.trim));
  aged(M.accent.color.set(p.accent || p.trim)); M.gatepier.color.copy(M.accent.color);
  M.acp.color.set(p.accent || "#3A3F46");
  M.accentSoft.color.set(p.wall).offsetHSL(0, 0, -0.06);
  if (p.roofColor) { M.roofTile.color.set(p.roofColor); M.roofRidge.color.set(p.roofColor).offsetHSL(0, 0, -0.12); }
  if (!M.capExt.userData.dark) M.capExt.color.set(p.wall);
  // floor bands: the wall colour, a shade deeper, so each level reads without shouting
  M.band.color.set(p.wall).offsetHSL(0, 0.02, -0.12);
}
