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
  };
  // the same glass material, emissive at dusk, lights the windows from inside
  return M;
}

export function applyPalette(M, p) {
  M.ext.color.set(p.wall);
  M.coping.color.set(p.trim);
  M.plinth.color.set(p.plinth);
  // floor bands: the wall colour, a shade deeper, so each level reads without shouting
  M.band.color.set(p.wall).offsetHSL(0, 0.02, -0.12);
}
