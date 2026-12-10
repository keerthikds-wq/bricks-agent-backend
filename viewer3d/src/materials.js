// Finishes for the dollhouse: every texture is painted in code (no image
// downloads), sized in real feet so tiles and planks read true to scale.
import * as THREE from "three";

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

const noise = (ctx, s, amt, alpha) => {
  for (let i = 0; i < amt; i++) {
    const v = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${alpha * Math.random()})`;
    ctx.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
};

const tiles = (base, grout, n, ft, jitter = 6) => canvasTex(512, (ctx, s) => {
  ctx.fillStyle = grout; ctx.fillRect(0, 0, s, s);
  const g = s / n, gap = Math.max(2, s / 256);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const c = new THREE.Color(base).offsetHSL(0, 0, (Math.random() - 0.5) * jitter / 100);
    ctx.fillStyle = `#${c.getHexString()}`;
    ctx.fillRect(i * g + gap / 2, j * g + gap / 2, g - gap, g - gap);
  }
  noise(ctx, s, 2500, 0.05);
}, ft);

const planks = (base, ft) => canvasTex(512, (ctx, s) => {
  const rows = 8, h = s / rows;
  for (let r = 0; r < rows; r++) {
    let x = -(r * 97) % 180;
    while (x < s) {
      const len = 160 + Math.random() * 140;
      const c = new THREE.Color(base).offsetHSL((Math.random() - 0.5) * 0.02, 0, (Math.random() - 0.5) * 0.08);
      ctx.fillStyle = `#${c.getHexString()}`;
      ctx.fillRect(x, r * h, len - 2, h - 2);
      ctx.strokeStyle = "rgba(60,35,15,0.10)";
      for (let k = 0; k < 5; k++) { ctx.beginPath(); const y = r * h + 4 + Math.random() * (h - 8); ctx.moveTo(x, y); ctx.bezierCurveTo(x + len / 3, y + 3, x + 2 * len / 3, y - 3, x + len, y); ctx.stroke(); }
      x += len;
    }
  }
}, ft);

// a fine, soft grain: reads as plaster from across the plot and stays clean up close
const plaster = (ft) => canvasTex(512, (ctx, s) => {
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, s, s);
  noise(ctx, s, 14000, 0.022);
}, ft);

const grass = () => canvasTex(256, (ctx, s) => {
  ctx.fillStyle = "#7FA05A"; ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 5000; i++) {
    const c = new THREE.Color("#7FA05A").offsetHSL((Math.random() - 0.5) * 0.04, 0, (Math.random() - 0.5) * 0.18);
    ctx.fillStyle = `#${c.getHexString()}`; ctx.fillRect(Math.random() * s, Math.random() * s, 2, 3);
  }
}, 8);

// black galaxy–style granite: dark, flecked with gold and grey
const granite = () => canvasTex(256, (ctx, s) => {
  ctx.fillStyle = "#2B2A2C"; ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 2600; i++) {
    const g = Math.random();
    ctx.fillStyle = g > 0.93 ? "rgba(214,178,110,0.9)" : g > 0.6 ? "rgba(120,118,122,0.55)" : "rgba(10,10,12,0.6)";
    ctx.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
}, 2);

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

// the soft shadow at the foot of a wall: dark at the wall, gone a foot into the room
const contactTex = () => {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 4;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0, "rgba(20,14,8,0.42)"); g.addColorStop(0.35, "rgba(20,14,8,0.16)"); g.addColorStop(1, "rgba(20,14,8,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const asphalt = () => canvasTex(256, (ctx, s) => {
  ctx.fillStyle = "#5B5F66"; ctx.fillRect(0, 0, s, s); noise(ctx, s, 9000, 0.12);
}, 6);

/**
 * Materials keyed like the scene's boxes. Plaster colours are set from the
 * palette at runtime (setPalette) without rebuilding anything.
 */
export function makeMaterials() {
  const plasterTex = plaster(6);
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o });
  const M = {
    ext: std({ color: PALETTES[0].wall, map: plasterTex, roughness: 0.92 }),
    int: std({ color: "#F6F2EA", map: plasterTex, roughness: 0.95 }),
    rail: std({ color: "#F1ECE3", map: plasterTex }),
    coping: std({ color: PALETTES[0].trim, roughness: 0.7 }),
    band: std({ color: PALETTES[0].wall, map: plasterTex, roughness: 0.9 }),
    shade: std({ color: "#E9E4DA", map: plasterTex }),
    slab: std({ color: "#E7E2D9", roughness: 0.95 }),
    plinth: std({ color: PALETTES[0].plinth, roughness: 0.9 }),
    frame: std({ color: "#3B4652", roughness: 0.55 }),
    teak: std({ color: "#6B4023", roughness: 0.45 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#A9C6D6", roughness: 0.08, metalness: 0, transmission: 0, transparent: true, opacity: 0.55, emissive: "#FFC56E", emissiveIntensity: 0 }),
    // the staircase: polished granite treads, plastered risers and soffit, an enamelled MS railing
    tread: std({ map: granite(), roughness: 0.28, metalness: 0.05 }),
    riser: std({ color: "#F1ECE3", map: plasterTex, roughness: 0.92 }),
    waist: std({ color: "#ECE6DC", map: plasterTex, roughness: 0.95 }),
    steel: std({ color: "#2E353D", roughness: 0.4, metalness: 0.6 }),
    handrail: std({ color: "#3A2A1E", roughness: 0.35, metalness: 0.2 }),
    "floor:tile": std({ map: tiles("#ECE6DA", "#CFC6B6", 2, 4) }),
    "floor:kitchen": std({ map: tiles("#E3D9C8", "#BFB3A0", 4, 4) }),
    "floor:wood": std({ map: planks("#B88A5A", 8), roughness: 0.6 }),
    "floor:wet": std({ map: tiles("#CFE0DE", "#9FB6B3", 8, 4), roughness: 0.7 }),
    "floor:terrace": std({ map: tiles("#C47A52", "#9E5D3D", 4, 4), roughness: 0.9 }),
    "floor:paver": std({ map: tiles("#A8A39B", "#857F77", 6, 4), roughness: 0.95 }),
    "floor:granite": std({ color: "#7E7469", roughness: 0.35 }),
    "floor:marble": std({ map: tiles("#F4EFE6", "#DDD5C8", 2, 4), roughness: 0.3 }),
    grass: std({ map: grass(), roughness: 1 }),
    road: std({ map: asphalt(), roughness: 1 }),
    paver: std({ map: tiles("#B9AFA2", "#92897D", 4, 3), roughness: 0.95 }),
    compound: std({ color: "#E8E1D4", map: plasterTex }),
    trunk: std({ color: "#6B4A2F" }),
    leaf: std({ color: "#5E8C4A", roughness: 0.9, flatShading: true }),
    tank: std({ color: "#25282C", roughness: 0.6 }),
    furniture: std({ vertexColors: true, roughness: 0.75 }),

    // ── elevation parts (Utils/elevation) ──
    trim: std({ color: PALETTES[0].trim, map: plasterTex, roughness: 0.8 }),
    accent: std({ color: PALETTES[0].trim, map: plasterTex, roughness: 0.75 }),
    accentSoft: std({ color: "#EADFCF", roughness: 0.9, side: THREE.DoubleSide }),
    column: std({ color: "#F6F1E7", map: plasterTex, roughness: 0.7 }),
    roofTile: std({ color: "#B4532A", map: roofTiles(), roughness: 0.75, side: THREE.DoubleSide }),
    roofRidge: std({ color: "#7A2E17", roughness: 0.7 }),
    fascia: std({ color: "#4E3020", roughness: 0.6, side: THREE.DoubleSide }),
    stone: std({ map: stoneTex(), roughness: 0.95 }),
    brick: std({ map: brickTex(), roughness: 0.9 }),
    laterite: std({ map: lateriteTex(), roughness: 0.95 }),
    wood: std({ map: boards("#8A5A35"), roughness: 0.55 }),
    acp: std({ color: "#3A3F46", roughness: 0.35, metalness: 0.45 }),
    jaali: std({ color: "#C46A43", alphaMap: jaaliTex(), transparent: false, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.85 }),
    shutter: std({ color: "#2F5B45", map: shutterTex(), roughness: 0.6 }),
    glassrail: new THREE.MeshPhysicalMaterial({ color: "#BFDCE3", roughness: 0.05, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }),

    // ── reading the house from above ──
    // wall tops: plaster outside, dark (poché) in the dollhouse so every room's outline reads
    capExt: std({ color: PALETTES[0].wall, roughness: 0.92 }),
    capInt: std({ color: "#F6F2EA", roughness: 0.95 }),
    contact: new THREE.MeshBasicMaterial({ map: contactTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide }),
    poche: new THREE.MeshBasicMaterial({ color: "#2A2623", side: THREE.DoubleSide }),
    planGlass: new THREE.MeshBasicMaterial({ color: "#4FA3D1", side: THREE.DoubleSide }),
    planLine: new THREE.MeshBasicMaterial({ color: "#5C544C", side: THREE.DoubleSide }),
  };
  // the same glass material, emissive at dusk, lights the windows from inside
  return M;
}

export function applyPalette(M, p) {
  M.ext.color.set(p.wall);
  M.coping.color.set(p.trim);
  M.plinth.color.set(p.plinth);
  M.trim.color.set(p.trim);
  M.accent.color.set(p.accent || p.trim);
  M.acp.color.set(p.accent || "#3A3F46");
  M.accentSoft.color.set(p.wall).offsetHSL(0, 0, -0.06);
  if (p.roofColor) { M.roofTile.color.set(p.roofColor); M.roofRidge.color.set(p.roofColor).offsetHSL(0, 0, -0.12); }
  if (!M.capExt.userData.dark) M.capExt.color.set(p.wall);
  // floor bands: the wall colour, a shade deeper, so each level reads without shouting
  M.band.color.set(p.wall).offsetHSL(0, 0.02, -0.12);
}
