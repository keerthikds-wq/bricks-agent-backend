/**
 * Front elevations: the outside of the house in a recognisable Indian style,
 * built on the real plan — around its real windows and main door, over its
 * real floors — never a picture pasted on.
 *
 * A style is a set of PARTS (Utils/elevation STYLES), each a small rule that
 * adds boxes or sloped faces to the dollhouse scene (Utils/dollhouse):
 *   roof      flat parapet | hip | gable (to the road) | kerala (hip + gablets)
 *   parapet   plain | glass | ms (grill) | jaali | merlon (Rajasthani) | balustrade
 *   windows   chajja | box (projecting frames) | slim | tile (sloped tiled hood)
 *             | arch | shutter (colonial) | jharokha (Rajasthani bay)
 *   frame     a projecting box frame around the upper floors
 *   fins      vertical louvers screening the top floor's biggest front window
 *   clad      stone / brick / wood / laterite / acp on piers, strips, the ground floor
 *   jaali     a perforated double-skin screen
 *   portico   colonial (columns + pediment) | kerala (posts + tiled gable) | modern (cantilever)
 *   verandah  kerala | chettinad | thinnai — a colonnade across the ground floor
 *   belt      a sloped tiled skirt at every floor band (Kerala, Mangalore)
 *   cornice   a deep moulded band at the roof
 * Everything sits OUTSIDE the walls (the plan, the walk and the stairs are
 * untouched) and on the facade it belongs to, so the dollhouse cutaway lowers
 * it with its wall.
 *
 * Frame (same as Utils/dollhouse): x across the front (0..W), plan z from the
 * road (0) back to D, y up, feet. The front face of the outside wall is z = −T/2.
 */
const { T, WALL_H, FLOOR_H } = require("./dollhouse");
const { compose } = require("./facade");
const { withWindows } = require("./planWindows");

const SLAB = FLOOR_H - WALL_H, PARAPET = 3.5;
const r2 = (n) => Math.round(n * 100) / 100;
const box = (x0, y0, z0, x1, y1, z1, m) => [r2(Math.min(x0, x1)), r2(Math.min(y0, y1)), r2(Math.min(z0, z1)), r2(Math.max(x0, x1)), r2(Math.max(y0, y1)), r2(Math.max(z0, z1)), m];

/* ───────────────────────────── the catalogue ───────────────────────────── */

const STYLES = [
    {
        id: "simple", name: "Simple Indian", region: "Everywhere",
        blurb: "Plastered walls, a sunshade over every window, a plain parapet — the honest standard.",
        keywords: ["simple", "basic", "standard", "budget", "plain", "normal", "cheap", "low cost"],
        palette: { wall: "#EFE5D3", trim: "#B4532A", accent: "#B4532A", plinth: "#6F5F52" },
        roof: "flat", parapet: "plain", windows: "chajja", rail: "ms",
        front: { wall: "accent", canopy: "ext", slab: "ext" },
    },
    {
        id: "contemporary", name: "Contemporary box", region: "Bengaluru · Hyderabad · Pune",
        blurb: "A deep framed bay, a stone wall climbing past the roof, one long canopy to the door, glass railings.",
        keywords: ["contemporary", "modern", "box", "frame", "acp", "louver", "louvre", "fins", "trendy", "latest", "stylish"],
        palette: { wall: "#F2F1EE", trim: "#3B3F44", accent: "#3B3F44", plinth: "#4A4C50" },
        roof: "flat", parapet: "front-glass", windows: "slim", rail: "glass",
        front: { bay: { m: "accent", line: "wood" }, wall: "stone", canopy: "accent", soffit: "wood", screen: "wood", slab: "accent", pergola: "accent" },
    },
    {
        id: "minimal", name: "Modern minimal", region: "Metros",
        blurb: "White planes, one white bay, thin black windows, a glass parapet — nothing extra.",
        keywords: ["minimal", "minimalist", "white", "clean", "simple modern", "sleek"],
        palette: { wall: "#F7F6F3", trim: "#1F2226", accent: "#1F2226", plinth: "#8D8F92" },
        roof: "flat", parapet: "front-glass", windows: "slim", rail: "glass",
        front: { bay: { m: "ext", line: null }, wall: "concrete", canopy: "ext", soffit: "wood", screen: "accent", slab: "ext", pergola: "ext" },
    },
    {
        id: "tropical", name: "Tropical modern", region: "Kerala · Goa · Karnataka coast",
        blurb: "A low sloped tiled roof with deep eaves, timber louvers, stone and plaster.",
        keywords: ["tropical", "sloped modern", "resort", "eaves", "goa", "villa"],
        palette: { wall: "#F1ECE2", trim: "#5B4636", accent: "#7A5A3E", plinth: "#6E6A64", roofColor: "#5E5B57" },
        roof: "hip", pitch: 22, parapet: "none", windows: "slim", rail: "slats",
        front: { bay: { m: "ext", line: "wood" }, wall: "stone", canopy: "accent", soffit: "wood", screen: "wood", slab: "accent", pergola: "wood" },
    },
    {
        id: "kerala", name: "Kerala traditional", region: "Kerala",
        blurb: "A steep tiled roof with carved gablets, a tiled skirt at every floor, a pillared verandah.",
        keywords: ["kerala", "nalukettu", "traditional", "sloped", "tiled roof", "mangalore tiles", "temple", "malayali"],
        palette: { wall: "#F4ECDB", trim: "#8A3B1F", accent: "#6B4023", plinth: "#8A3B1F", roofColor: "#A4492A" },
        roof: "kerala", pitch: 34, parapet: "none", windows: "tile", belt: "tile", verandah: "kerala", rail: "ms",
    },
    {
        id: "kerala-contemporary", name: "Kerala contemporary", region: "Kerala",
        blurb: "Grey tiled slopes over a white box, stone cladding, slim modern windows.",
        keywords: ["kerala contemporary", "kerala modern", "mixed roof", "grey roof", "slope"],
        palette: { wall: "#F3F3F1", trim: "#3F4246", accent: "#3F4246", plinth: "#4A4C50", roofColor: "#4F5257" },
        roof: "hip", pitch: 28, parapet: "none", windows: "slim", rail: "slats",
        front: { bay: { m: "accent", line: "wood" }, wall: "stone", canopy: "accent", soffit: "wood", screen: "accent", slab: "accent" },
    },
    {
        id: "chettinad", name: "Chettinad", region: "Karaikudi · Tamil Nadu",
        blurb: "A colonnade of columns, a balustraded terrace, arched windows, egg-yolk walls and red oxide.",
        keywords: ["chettinad", "karaikudi", "athangudi", "tamil", "pillars", "colonnade", "heritage"],
        palette: { wall: "#F1DFA9", trim: "#8C2F1E", accent: "#2F5D50", plinth: "#8C2F1E" },
        roof: "flat", parapet: "balustrade", cornice: true, windows: "arch", verandah: "chettinad", rail: "balustrade",
    },
    {
        id: "colonial", name: "Colonial bungalow", region: "Kolkata · Chennai · Bengaluru cantonment",
        blurb: "A pedimented portico on columns, louvered shutters, a cornice and balustrade.",
        keywords: ["colonial", "british", "bungalow", "victorian", "pediment", "portico", "shutters", "cantonment"],
        palette: { wall: "#F5F0E4", trim: "#2E4A3A", accent: "#2E4A3A", plinth: "#7B7266" },
        roof: "flat", parapet: "balustrade", cornice: true, windows: "shutter", portico: "colonial", rail: "balustrade",
    },
    {
        id: "mediterranean", name: "Mediterranean", region: "Goa · Bengaluru villas",
        blurb: "Warm stucco, terracotta tiled hip roof, arched openings.",
        keywords: ["mediterranean", "spanish", "italian", "arch", "arches", "terracotta", "stucco", "villa"],
        palette: { wall: "#EBD8BD", trim: "#A4492A", accent: "#A4492A", plinth: "#7A5C47", roofColor: "#B4532A" },
        roof: "hip", pitch: 22, parapet: "none", windows: "arch", rail: "ms",
    },
    {
        id: "haveli", name: "Rajasthani haveli", region: "Jaipur · Jodhpur · Jaisalmer",
        blurb: "Sandstone walls, jharokha bay windows with domes, a crenellated parapet with chhatris.",
        keywords: ["rajasthani", "haveli", "jharokha", "jaipur", "jodhpur", "sandstone", "rajput", "royal", "chhatri"],
        palette: { wall: "#D9A86C", trim: "#8B4A2B", accent: "#8B4A2B", plinth: "#7E5233" },
        roof: "flat", parapet: "merlon", cornice: true, windows: "jharokha", rail: "jaali",
    },
    {
        id: "jaali", name: "Jaali screen modern", region: "Ahmedabad · Delhi",
        blurb: "A perforated terracotta jaali skin over the upper floors — shade, air, privacy.",
        keywords: ["jaali", "jali", "screen", "perforated", "terracotta screen", "double skin", "privacy"],
        palette: { wall: "#F4F1EC", trim: "#A4492A", accent: "#A4492A", plinth: "#6F5F52" },
        roof: "flat", parapet: "plain", windows: "slim", rail: "jaali",
        front: { bay: { m: "ext", line: "jaali" }, wall: "accent", canopy: "ext", soffit: "wood", screen: "jaali", slab: "ext", pergola: "accent" },
    },
    {
        id: "mangalorean", name: "Mangalorean tiled", region: "Mangaluru · Udupi · Konkan",
        blurb: "A gable of Mangalore tiles facing the road, laterite stone, a tiled skirt.",
        keywords: ["mangalore", "mangalorean", "konkan", "udupi", "laterite", "gable", "coastal karnataka"],
        palette: { wall: "#F2E7D6", trim: "#7B3A22", accent: "#7B3A22", plinth: "#9C4A2C", roofColor: "#A84B2B" },
        roof: "gable", pitch: 30, parapet: "none", windows: "tile", belt: "tile", rail: "ms", clad: [{ material: "laterite", where: "ground" }],
    },
    {
        id: "brick", name: "Exposed brick", region: "Kerala · Auroville (Laurie Baker)",
        blurb: "Wire-cut brick on every pier, a brick jaali, a terracotta parapet.",
        keywords: ["brick", "exposed brick", "laurie baker", "baker", "eco", "auroville", "red brick"],
        palette: { wall: "#EFE4D4", trim: "#8E3F22", accent: "#8E3F22", plinth: "#6E3A24" },
        roof: "flat", parapet: "jaali", windows: "slim", rail: "jaali", clad: [{ material: "brick", where: "all" }],
        front: { canopy: "concrete", soffit: null, slab: "concrete", pergola: "wood" },
    },
    {
        id: "stone-wood", name: "Stone & wood", region: "Bengaluru · Chennai",
        blurb: "A full-height stone strip, a wooden box frame, timber louvers.",
        keywords: ["stone", "wood", "wooden", "natural", "earthy", "timber", "cladding"],
        palette: { wall: "#F0EDE7", trim: "#5B4636", accent: "#5B4636", plinth: "#5C5A56" },
        roof: "flat", parapet: "front-slats", windows: "slim", rail: "slats",
        front: { bay: { m: "ext", line: "wood", all: true }, wall: "stone", canopy: "wood", soffit: "wood", screen: "wood", slab: "ext", pergola: "wood" },
    },
    {
        id: "glass", name: "Glass & steel", region: "Premium city villas",
        blurb: "Charcoal frames, aluminium fins, glass railings — sharp and premium.",
        keywords: ["glass", "steel", "premium", "luxury", "aluminium", "charcoal", "black", "dark"],
        palette: { wall: "#E9EAEB", trim: "#24272B", accent: "#2C3036", plinth: "#2C3036" },
        roof: "flat", parapet: "front-glass", windows: "slim", rail: "glass",
        front: { bay: { m: "acp", line: "acp", all: true }, wall: "acp", canopy: "acp", soffit: "wood", screen: "acp", slab: "acp", pergola: "acp" },
    },
    {
        id: "thinnai", name: "Tamil agraharam", region: "Tamil Nadu",
        blurb: "A raised thinnai verandah on slim pillars under a tiled lean-to, whitewash and red oxide.",
        keywords: ["thinnai", "agraharam", "tamil traditional", "madras", "tiled verandah", "village"],
        palette: { wall: "#F6F2E9", trim: "#9B3A26", accent: "#9B3A26", plinth: "#9B3A26", roofColor: "#A84B2B" },
        roof: "flat", parapet: "plain", cornice: true, windows: "shutter", verandah: "thinnai", rail: "ms",
    },
];
const byId = new Map(STYLES.map((s) => [s.id, s]));

/** The front a house gets until someone picks one. */
const DEFAULT_STYLE = "contemporary";

/** What the picker shows: names, regions, one line, three colours. */
function catalogue() {
    return STYLES.map((s) => ({ id: s.id, name: s.name, region: s.region, blurb: s.blurb, colors: [s.palette.wall, s.palette.trim, s.palette.accent] }));
}

/* ─────────────────────────── choices, made safe ─────────────────────────── */

const ENUM = {
    roof: ["flat", "hip", "gable", "kerala"],
    parapet: ["plain", "glass", "ms", "jaali", "merlon", "balustrade", "none"],     // and "front-…": that railing on the road side, plain walls on the rest
    windows: ["chajja", "box", "slim", "tile", "arch", "shutter", "jharokha"],
    portico: ["colonial", "kerala", "modern"],
    verandah: ["kerala", "chettinad", "thinnai"],
    cladMaterial: ["stone", "brick", "wood", "laterite", "acp"],
    cladWhere: ["ground", "strip-left", "strip-right", "all"],
    finMaterial: ["wood", "acp", "accent"],
    frameMaterial: ["accent", "acp", "wood"],
    rail: ["glass", "ms", "slats", "jaali", "balustrade", "solid"],
    frontWall: ["stone", "brick", "concrete", "wood", "laterite", "accent"],
    screen: ["wood", "acp", "accent", "jaali"],
};
const HEX = /^#[0-9a-fA-F]{6}$/;

/**
 * A style id plus overrides (from a description, a photo or the picker) → a
 * complete style. Anything outside the allowed choices is dropped, so no input
 * can put something unbuildable into the scene.
 */
function resolve(input = {}) {
    const base = byId.get(String(input.style || "")) || byId.get(DEFAULT_STYLE);
    const o = input.overrides || {};
    const s = JSON.parse(JSON.stringify(base));
    if (o.palette && typeof o.palette === "object") for (const k of ["wall", "trim", "accent", "plinth", "roofColor"]) if (HEX.test(o.palette[k] || "")) s.palette[k] = o.palette[k];
    for (const k of ["roof", "parapet", "windows"]) if (ENUM[k].includes(o[k])) s[k] = o[k];
    for (const k of ["portico", "verandah"]) if (o[k] === null || o[k] === "none") delete s[k]; else if (ENUM[k].includes(o[k])) s[k] = o[k];
    if (o.cornice === true || o.cornice === false) s.cornice = o.cornice;
    if (o.belt === "tile" || o.belt === null) s.belt = o.belt || undefined;
    if (o.frame === null || o.frame === false) delete s.frame; else if (o.frame && ENUM.frameMaterial.includes(o.frame.material)) s.frame = { material: o.frame.material };
    if (o.fins === null || o.fins === false) delete s.fins; else if (o.fins && ENUM.finMaterial.includes(o.fins.material)) s.fins = { material: o.fins.material };
    if (o.jaali === null || o.jaali === false) delete s.jaali; else if (o.jaali) s.jaali = { zone: "upper" };
    if (Array.isArray(o.clad)) s.clad = o.clad.filter((c) => c && ENUM.cladMaterial.includes(c.material) && ENUM.cladWhere.includes(c.where)).slice(0, 3);
    // railings: every balcony, and the road side of the terrace where the style has one there
    if (ENUM.rail.includes(o.rail)) { s.rail = o.rail; if (/^front-/.test(s.parapet) && !o.parapet) s.parapet = o.rail === "solid" ? "plain" : `front-${o.rail}`; }
    // the wall by the door and the screens belong to the composed (modern) fronts
    if (s.front) {
        if (ENUM.frontWall.includes(o.frontWall)) s.front.wall = o.frontWall; else if (o.frontWall === null) delete s.front.wall;
        if (ENUM.screen.includes(o.screen)) s.front.screen = o.screen; else if (o.screen === null) delete s.front.screen;
        if (o.bay === null) delete s.front.bay;
    }
    if (Number.isFinite(o.pitch)) s.pitch = Math.max(15, Math.min(40, o.pitch));
    // a sloped roof has no parapet; a flat one needs one
    if (s.roof !== "flat") s.parapet = "none";
    else if (s.parapet === "none") s.parapet = "plain";
    if (!s.palette.roofColor) s.palette.roofColor = "#A84B2B";
    s.overrides = Object.keys(o).length ? o : undefined;
    return s;
}

/* ─────────────────────────── geometry helpers ─────────────────────────── */

/**
 * A facade's frame: along it (a), up (y), and out from its face (d > 0).
 *   front: a = x, out = −z     back: a = x, out = +z
 *   left:  a = z, out = −x     right: a = z, out = +x
 */
function facadeFrame(side, W, D) {
    const h = T / 2;
    if (side === "front") return { box: (a0, a1, y0, y1, d0, d1, m) => box(a0, y0, -h - d1, a1, y1, -h - d0, m), pt: (a, y, d) => [r2(a), r2(y), r2(-h - d)], len: W };
    if (side === "back") return { box: (a0, a1, y0, y1, d0, d1, m) => box(a0, y0, D + h + d0, a1, y1, D + h + d1, m), pt: (a, y, d) => [r2(a), r2(y), r2(D + h + d)], len: W };
    if (side === "left") return { box: (a0, a1, y0, y1, d0, d1, m) => box(-h - d1, y0, a0, -h - d0, y1, a1, m), pt: (a, y, d) => [r2(-h - d), r2(y), r2(a)], len: D };
    return { box: (a0, a1, y0, y1, d0, d1, m) => box(W + h + d0, y0, a0, W + h + d1, y1, a1, m), pt: (a, y, d) => [r2(W + h + d), r2(y), r2(a)], len: D };
}
const SIDES = ["front", "back", "left", "right"];
const along = (side) => (side === "front" || side === "back" ? "x" : "z");

/** The windows on a facade, read from its glass: [{a0, a1, sill, head}]. */
function facadeWindows(boxes, side) {
    const ax = along(side);
    return boxes.filter((b) => b[6] === "glass").map((b) => ({ a0: ax === "x" ? b[0] : b[2], a1: ax === "x" ? b[3] : b[5], sill: b[1], head: b[4] }));
}
const isSunshade = (b) => b[6] === "shade";

/** Flat triangles as one shape: a quad is [p0, p1, p2, p3] → two triangles. `u` sets the texture's direction. */
const quad = (p0, p1, p2, p3, m, u) => ({ t: "tri", p: [p0, p1, p2, p0, p2, p3], m, ...(u ? { u } : {}) });
const tri = (p0, p1, p2, m, u) => ({ t: "tri", p: [p0, p1, p2], m, ...(u ? { u } : {}) });

/** An arch band over an opening: a half ring of `n` segments, as flat quads in the facade plane (just proud of it). */
function archRing(f, a0, a1, y, d, m, n = 10) {
    const c = (a0 + a1) / 2, r = (a1 - a0) / 2 + 0.25, w = 0.45;
    const out = [];
    for (let i = 0; i < n; i++) {
        const t0 = Math.PI * (i / n), t1 = Math.PI * ((i + 1) / n);
        const p = (t, rr) => f.pt(c - Math.cos(t) * rr, y + Math.sin(t) * rr * 0.75, d);
        out.push(quad(p(t0, r), p(t1, r), p(t1, r + w), p(t0, r + w), m));
    }
    // the tympanum: the half-moon filled, slightly behind the ring, so it reads as an arched opening
    for (let i = 0; i < n; i++) {
        const t0 = Math.PI * (i / n), t1 = Math.PI * ((i + 1) / n);
        out.push(tri(f.pt(c, y, d - 0.02), f.pt(c - Math.cos(t0) * r, y + Math.sin(t0) * r * 0.75, d - 0.02), f.pt(c - Math.cos(t1) * r, y + Math.sin(t1) * r * 0.75, d - 0.02), "accentSoft"));
    }
    return out;
}

/* ─────────────────────────────── the parts ─────────────────────────────── */

/** Every window on every facade, in the style's treatment. */
function windowsPart(scene, st) {
    const { width: W, depth: D } = scene.footprint;
    scene.floors.forEach((F, fi) => {
        for (const side of SIDES) {
            const f = facadeFrame(side, W, D), list = F.walls[side];
            const wins = facadeWindows(list, side);
            if (!wins.length || st.windows === "chajja") continue;
            // the style's own head replaces the plain sunshade
            if (st.windows !== "shutter") F.walls[side] = list.filter((b) => !isSunshade(b));
            const add = (b) => F.walls[side].push(b);
            const shapes = (F.facadeShapes ||= {})[side] ||= [];
            for (const w of wins) {
                const { a0, a1, sill, head } = w;
                if (a1 - a0 < 0.8) continue;
                if (st.windows === "box") {
                    const m = "accent", e = 0.55, dd = 1.5;
                    add(f.box(a0 - e, a1 + e, head, head + 0.5, 0, dd, m));
                    add(f.box(a0 - e, a1 + e, sill - 0.45, sill, 0, dd, m));
                    add(f.box(a0 - e, a0 - 0.05, sill - 0.45, head + 0.5, 0, dd, m));
                    add(f.box(a1 + 0.05, a1 + e, sill - 0.45, head + 0.5, 0, dd, m));
                } else if (st.windows === "slim") {
                    // a slim powder-coated frame, and over it the thin RCC sunshade every window here needs
                    const m = "frame", e = 0.14, dd = 0.12;
                    add(f.box(a0 - e, a1 + e, head, head + e, 0, dd, m));
                    add(f.box(a0 - e, a1 + e, sill - e, sill, 0, dd, m));
                    add(f.box(a0 - e, a0, sill - e, head + e, 0, dd, m));
                    add(f.box(a1, a1 + e, sill - e, head + e, 0, dd, m));
                    add(f.box(a0 - 0.45, a1 + 0.45, head + 0.35, head + 0.63, 0, side === "front" ? 1.8 : 1.4, "shade"));
                } else if (st.windows === "tile") {
                    // a sloped hood of Mangalore tiles on two timber brackets
                    const yTop = head + 1.25, yLow = head + 0.45, out = 2.1;
                    shapes.push(quad(f.pt(a0 - 0.9, yTop, 0), f.pt(a1 + 0.9, yTop, 0), f.pt(a1 + 0.9, yLow, out), f.pt(a0 - 0.9, yLow, out), "roofTile", along(side) === "x" ? [1, 0, 0] : [0, 0, 1]));
                    add(f.box(a0 - 0.9, a1 + 0.9, yLow - 0.25, yLow, out - 0.12, out + 0.02, "fascia"));
                    for (const a of [a0 - 0.6, a1 + 0.45]) add(f.box(a, a + 0.15, head + 0.1, yTop - 0.1, 0, out * 0.7, "fascia"));
                } else if (st.windows === "arch") {
                    shapes.push(...archRing(f, a0, a1, head + 0.05, 0.08, "trim"));
                    add(f.box(a0 - 0.35, a1 + 0.35, sill - 0.35, sill, 0, 0.5, "trim"));
                } else if (st.windows === "shutter") {
                    // louvered timber shutters folded open either side, and a moulded hood
                    const half = (a1 - a0) / 2;
                    add(f.box(a0 - half, a0 - 0.05, sill, head, 0.02, 0.12, "shutter"));
                    add(f.box(a1 + 0.05, a1 + half, sill, head, 0.02, 0.12, "shutter"));
                    add(f.box(a0 - 0.35, a1 + 0.35, sill - 0.3, sill, 0, 0.45, "trim"));
                } else if (st.windows === "jharokha") {
                    if (fi === 0 || side !== "front") {
                        // the ground floor and the sides: an arch over each window
                        shapes.push(...archRing(f, a0, a1, head + 0.05, 0.08, "trim"));
                        continue;
                    }
                    // a projecting bay window: a corbelled base, slim posts, jaali below, a curved roof with a dome
                    const out = 2.2, b0 = a0 - 0.4, b1 = a1 + 0.4;
                    add(f.box(b0, b1, sill - 0.9, sill - 0.2, 0, out, "trim"));
                    add(f.box(b0 + 0.2, b1 - 0.2, sill - 1.4, sill - 0.9, 0, out - 0.6, "trim"));
                    add(f.box(b0, b1, sill - 0.2, sill + 1.1, out - 0.12, out, "jaali"));
                    for (const a of [b0, b1 - 0.3]) add(f.box(a, a + 0.3, sill - 0.2, head + 0.4, out - 0.3, out, "trim"));
                    add(f.box(b0 - 0.2, b1 + 0.2, head + 0.4, head + 0.85, -0.05, out + 0.25, "trim"));
                    const c = f.pt((b0 + b1) / 2, head + 1.6, out / 2);
                    (F.facadeShapes[side]).push({ t: "dome", x: c[0], y: c[1], z: c[2], r: Math.min(1.3, (b1 - b0) / 2.4), m: "trim" });
                }
            }
        }
    });
}

/** Solid stretches of a facade on one floor — between its openings — as [a0, a1]. */
function solidRuns(list, side, len, pad = 0.35, open = []) {
    const ax = along(side);
    const holes = list.filter((b) => b[6] === "glass" || b[6] === "teak" || (b[6] === "frame" && b[4] - b[1] > 4))
        .map((b) => (ax === "x" ? [b[0] - pad, b[3] + pad] : [b[2] - pad, b[5] + pad])).concat(open).sort((p, q) => p[0] - q[0]);
    const runs = [];
    let cur = -T / 2;
    for (const [h0, h1] of holes) {
        if (h0 > cur + 0.6) runs.push([cur, h0]);
        cur = Math.max(cur, h1);
    }
    if (len + T / 2 > cur + 0.6) runs.push([cur, len + T / 2]);
    return runs;
}

/** Where a balcony, a terrace or the porch stands open on a facade: nothing to clad there. */
function openSides(F, side, W, D) {
    const x = side === "front" || side === "back", at = { front: 0, back: D, left: 0, right: W }[side];
    return F.rooms.filter((r) => (r.type === "balcony" || r.type === "sitout" || r.type === "parking") && Math.abs((side === "front" ? r.z : side === "back" ? r.z + r.d : side === "left" ? r.x : r.x + r.w) - at) < 0.1)
        .map((r) => (x ? [r.x - 0.05, r.x + r.w + 0.05] : [r.z - 0.05, r.z + r.d + 0.05]));
}

/** Stone, brick, wood, laterite or ACP — only where the wall is solid, never over a window. */
function cladPart(scene, st) {
    const { width: W, depth: D } = scene.footprint;
    const n = scene.floors.length, top = scene.roof.base;
    for (const c of st.clad || []) {
        const m = c.material;
        if (c.where === "ground" || c.where === "all") {
            const floors = c.where === "ground" ? [scene.floors[0]] : scene.floors;
            for (const F of floors) {
                for (const side of c.where === "ground" ? ["front"] : SIDES) {
                    const f = facadeFrame(side, W, D);
                    for (const [a0, a1] of solidRuns(F.walls[side], side, f.len, 0.35, openSides(F, side, W, D))) F.walls[side].push(f.box(a0, a1, F.base, F.base + 10, 0.02, 0.14, m));
                }
            }
        } else {
            // a vertical strip at one end of the front, as wide as the wall is solid there on every floor (≤ 3.5')
            const f = facadeFrame("front", W, D);
            const left = c.where === "strip-left";
            let width = 3.5;
            for (const F of scene.floors) {
                const runs = solidRuns(F.walls.front, "front", f.len, 0.35, openSides(F, "front", W, D));
                const end = left ? runs.find((r) => r[0] <= -T / 2 + 0.01) : runs.find((r) => r[1] >= W + T / 2 - 0.01);
                width = Math.min(width, end ? end[1] - end[0] : 0);
            }
            if (width < 1.2) continue;
            const a0 = left ? -T / 2 : W + T / 2 - width, a1 = left ? -T / 2 + width : W + T / 2;
            scene.floors[0].walls.front.push(f.box(a0, a1, scene.heights.plinth, top + (st.roof === "flat" ? PARAPET : 0), 0.02, 0.16, m));
            if (n > 1) scene.floors[0].walls.front.push(f.box(a0 - 0.1, a1 + 0.1, top + (st.roof === "flat" ? PARAPET : 0), top + (st.roof === "flat" ? PARAPET + 0.2 : 0.2), -0.05, 0.3, "coping"));
        }
    }
}

/** A box frame standing out from the upper floors (the whole front of a single-storey house). */
function framePart(scene, st) {
    if (!st.frame) return;
    const { width: W, depth: D } = scene.footprint;
    const f = facadeFrame("front", W, D), m = st.frame.material, n = scene.floors.length, top = scene.roof.base;
    const yBot = n > 1 ? scene.floors[1].base - SLAB - 0.45 : scene.heights.plinth + 0.2, yTop = top + (st.roof === "flat" ? PARAPET + 0.4 : 0.6);
    const out = 2.0, t = 0.85;
    const F = scene.floors[n > 1 ? 1 : 0];
    F.walls.front.push(f.box(-T / 2 - t, W + T / 2 + t, yTop - t, yTop, 0, out, m));          // head
    F.walls.front.push(f.box(-T / 2 - t, W + T / 2 + t, yBot, yBot + t * 0.7, 0, out, m));     // sill
    F.walls.front.push(f.box(-T / 2 - t, -T / 2, yBot, yTop, 0, out, m));                      // left post, clear of the corner
    F.walls.front.push(f.box(W + T / 2, W + T / 2 + t, yBot, yTop, 0, out, m));                // right post
}

/** Vertical louvers in front of the top floor's biggest front window. */
function finsPart(scene, st) {
    if (!st.fins) return;
    const { width: W, depth: D } = scene.footprint;
    const f = facadeFrame("front", W, D);
    const F = scene.floors[scene.floors.length - 1];
    const wins = facadeWindows(F.walls.front, "front").sort((p, q) => (q.a1 - q.a0) - (p.a1 - p.a0));
    const w = wins[0];
    const [a0, a1] = w ? [w.a0 - 0.6, w.a1 + 0.6] : [W - 5, W - 0.5];
    const y0 = w ? w.sill - 0.6 : F.base + 1, y1 = w ? w.head + 1.2 : F.base + WALL_H;
    for (let a = a0; a <= a1 - 0.2; a += 0.7) F.walls.front.push(f.box(a, a + 0.2, y0, y1, 0.45, 1.55, st.fins.material));
    F.walls.front.push(f.box(a0 - 0.1, a1 + 0.1, y1, y1 + 0.3, 0.35, 1.65, st.fins.material));
}

/** A perforated double skin over the upper floors, on its own slim frame. */
function jaaliPart(scene, st) {
    if (!st.jaali) return;
    const { width: W, depth: D } = scene.footprint;
    const f = facadeFrame("front", W, D), n = scene.floors.length, top = scene.roof.base;
    const y0 = n > 1 ? scene.floors[1].base - SLAB : scene.heights.plinth + 1, y1 = top + PARAPET;
    const a1 = W + T / 2 - 0.2, out = 1.6;
    // its inner post stands beside the windows, never in front of one
    const wins = scene.floors.slice(n > 1 ? 1 : 0).flatMap((F) => facadeWindows(F.walls.front, "front"));
    const clear = (a) => wins.every((w) => a + 0.05 <= w.a0 || a - 0.35 >= w.a1);
    let a0 = W * 0.42;
    for (let d = 0; d <= W * 0.3; d += 0.25) { const at = [a0 - d, a0 + d].find((a) => a > 1 && a < W - 4 && clear(a)); if (at != null) { a0 = at; break; } }
    const F = scene.floors[n > 1 ? 1 : 0];
    F.walls.front.push(f.box(a0, a1, y0, y1, out - 0.12, out, "jaali"));
    for (const a of [a0 - 0.3, a1]) F.walls.front.push(f.box(a, a + 0.3, y0, y1 + 0.3, 0, out + 0.1, "accent"));
    F.walls.front.push(f.box(a0 - 0.3, a1 + 0.3, y1, y1 + 0.3, 0, out + 0.1, "accent"));
    F.walls.front.push(f.box(a0 - 0.3, a1 + 0.3, y0 - 0.3, y0, 0, out + 0.1, "accent"));
}

/** The roof edge: parapet variants on a flat roof, and a cornice. */
function parapetPart(scene, st) {
    const R = scene.roof, top = R.base, { width: W, depth: D } = scene.footprint;
    if (st.roof !== "flat") return;
    if (st.parapet !== "plain") {
        if (st.parapet === "merlon") {
            // chhatris at the two front corners: four posts, a slab, a dome
            const z0 = R.main ? R.main.y : 0;
            for (const cx of [0.6, W - 0.6]) {
                for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) R.boxes.push(box(cx + dx * 1.1 - 0.15, top + 2.8, z0 + 0.6 + dz * 1.1 - 0.15, cx + dx * 1.1 + 0.15, top + 6, z0 + 0.6 + dz * 1.1 + 0.15, "trim"));
                R.boxes.push(box(cx - 1.6, top + 6, z0 - 1, cx + 1.6, top + 6.35, z0 + 2.2, "trim"));
                R.shapes.push({ t: "dome", x: cx, y: top + 6.35, z: z0 + 0.6, r: 1.25, m: "ext" });
            }
        }
    }
    if (st.cornice) {
        const y = top - SLAB - 0.35;
        // a moulding round the outside only: it must not run through the rooms
        const q = R.main || { x: 0, y: 0, w: W, d: D };
        for (const [o, y0, y1] of [[0.9, y, y + 0.35], [0.5, y - 0.3, y]]) {
            const x0 = q.x - T / 2, x1 = q.x + q.w + T / 2, z0 = q.y - T / 2, z1 = q.y + q.d + T / 2;
            R.boxes.push(box(x0 - o, y0, z0 - o, x1 + o, y1, z0, "trim"), box(x0 - o, y0, z1, x1 + o, y1, z1 + o, "trim"), box(x0 - o, y0, z0, x0, y1, z1, "trim"), box(x1, y0, z0, x1 + o, y1, z1, "trim"));
        }
    }
}

/** A sloped roof over the top slab: hip, gable to the road, or Kerala (hip with carved gablets). */
function roofPart(scene, st) {
    if (st.roof === "flat") return;
    const R = scene.roof, top = R.base, Q = R.main || { x: 0, y: 0, w: scene.footprint.width, d: scene.footprint.depth };
    const X0 = Q.x - T / 2, X1 = Q.x + Q.w + T / 2, Z0 = Q.y - T / 2, Z1 = Q.y + Q.d + T / 2;      // the built part of the top floor
    const oh = st.roof === "gable" ? 2 : 2.5, e = top + 0.35;                 // eave line just above the slab
    const x0 = X0 - oh, x1 = X1 + oh, z0 = Z0 - oh, z1 = Z1 + oh;
    const tan = Math.tan(((st.pitch || 28) * Math.PI) / 180);
    const P = (x, y, z) => [r2(x), r2(y), r2(z)];
    const m = "roofTile";
    if (st.roof === "gable") {
        // the ridge runs from the road back: the gable — the face of the house — looks at the street
        const xm = (x0 + x1) / 2, h = ((x1 - x0) / 2) * tan, yr = e + h;
        R.shapes.push(quad(P(x0, e, z0), P(xm, yr, z0), P(xm, yr, z1), P(x0, e, z1), m, [0, 0, 1]));
        R.shapes.push(quad(P(xm, yr, z0), P(x1, e, z0), P(x1, e, z1), P(xm, yr, z1), m, [0, 0, 1]));
        // gable walls, set back from the eave, with a timber barge board along the slopes
        const gw = (z) => tri(P(X0, top, z), P(X1, top, z), P(xm, top + ((X1 - X0) / 2) * tan, z), "ext");
        R.shapes.push(gw(Z0), gw(Z1));
        R.boxes.push(box(X0, top - 0.05, Z0, X1, top + 0.35, Z1, "ext"));
        const barge = (xa, xb) => ({ t: "tri", m: "fascia", p: [P(xa, e - 0.05, z0 - 0.05), P(xb, yr - 0.05, z0 - 0.05), P(xb, yr + 0.35, z0 - 0.05), P(xa, e - 0.05, z0 - 0.05), P(xb, yr + 0.35, z0 - 0.05), P(xa, e + 0.35, z0 - 0.05)] });
        R.shapes.push(barge(x0, xm), barge(x1, xm));
        R.boxes.push(box(xm - 0.25, yr - 0.1, z0, xm + 0.25, yr + 0.3, z1, "roofRidge"));
        // the attic breathes through a timber louvre in the gable, over a timber band at its foot
        const rise = ((X1 - X0) / 2) * tan, lh = Math.min(3.4, rise * 0.4), lw = Math.min(7, (X1 - X0) * 0.24), y0 = top + 1.1;
        R.boxes.push(box(X0 - 0.05, top - 0.1, Z0 - 0.16, X1 + 0.05, top + 0.4, Z0, "fascia"));
        if (lh > 1.6) {
            R.boxes.push(box(xm - lw / 2 - 0.3, y0 - 0.3, Z0 - 0.14, xm + lw / 2 + 0.3, y0 + lh + 0.3, Z0, "fascia"));
            const n = Math.round(lh / 0.42); for (let i = 0; i < n; i++) R.boxes.push(box(xm - lw / 2, y0 + (lh * i) / n + 0.05, Z0 - 0.3, xm + lw / 2, y0 + (lh * (i + 1)) / n - 0.09, Z0 - 0.14, "wood"));
            for (const x of [xm - lw / 6, xm + lw / 6]) R.boxes.push(box(x - 0.1, y0, Z0 - 0.34, x + 0.1, y0 + lh, Z0 - 0.14, "fascia"));
        }
        return;
    }
    // hip (and Kerala): four slopes meeting at a ridge along the longer side
    const L = x1 - x0, Dd = z1 - z0, h = (Math.min(L, Dd) / 2) * tan, yr = e + h;
    const along = L >= Dd;
    const cz = (z0 + z1) / 2, cx = (x0 + x1) / 2;
    if (along) {
        const ra = x0 + Dd / 2, rb = x1 - Dd / 2;
        R.shapes.push(quad(P(x0, e, z0), P(x1, e, z0), P(rb, yr, cz), P(ra, yr, cz), m, [1, 0, 0]));
        R.shapes.push(quad(P(x1, e, z1), P(x0, e, z1), P(ra, yr, cz), P(rb, yr, cz), m, [1, 0, 0]));
        R.shapes.push(tri(P(x0, e, z1), P(x0, e, z0), P(ra, yr, cz), m, [0, 0, 1]), tri(P(x1, e, z0), P(x1, e, z1), P(rb, yr, cz), m, [0, 0, 1]));
        R.boxes.push(box(ra, yr - 0.1, cz - 0.25, rb, yr + 0.3, cz + 0.25, "roofRidge"));
        if (st.roof === "kerala") for (const [rx, dir] of [[ra, 1], [rb, -1]]) keralaGablet(R, P, rx, yr, cz, dir, "x", h);
    } else {
        const ra = z0 + L / 2, rb = z1 - L / 2;
        R.shapes.push(quad(P(x0, e, z1), P(x0, e, z0), P(cx, yr, ra), P(cx, yr, rb), m, [0, 0, 1]));
        R.shapes.push(quad(P(x1, e, z0), P(x1, e, z1), P(cx, yr, rb), P(cx, yr, ra), m, [0, 0, 1]));
        R.shapes.push(tri(P(x0, e, z0), P(x1, e, z0), P(cx, yr, ra), m, [1, 0, 0]), tri(P(x1, e, z1), P(x0, e, z1), P(cx, yr, rb), m, [1, 0, 0]));
        R.boxes.push(box(cx - 0.25, yr - 0.1, ra, cx + 0.25, yr + 0.3, rb, "roofRidge"));
        if (st.roof === "kerala") for (const [rz, dir] of [[ra, 1], [rb, -1]]) keralaGablet(R, P, rz, yr, cx, dir, "z", h);
    }
    // a timber fascia all round the eave, and the slab edge hidden under the roof
    R.boxes.push(box(x0, e - 0.4, z0, x1, e, z0 + 0.12, "fascia"), box(x0, e - 0.4, z1 - 0.12, x1, e, z1, "fascia"));
    R.boxes.push(box(x0, e - 0.4, z0, x0 + 0.12, e, z1, "fascia"), box(x1 - 0.12, e - 0.4, z0, x1, e, z1, "fascia"));
    R.boxes.push(box(X0, top - 0.05, Z0, X1, top + 0.35, Z1, "ext"));
}

/** The Kerala gablet (mukhappu): a small timber gable at each end of the ridge, with a crossed finial. */
function keralaGablet(R, P, at, yr, c, dir, ax, h) {
    const gh = Math.min(3.2, h * 0.45), gw = gh * 1.1, inset = gh * 0.9 * dir;
    const pt = (u, y, v) => (ax === "x" ? P(at + inset + u, y, c + v) : P(c + v, y, at + inset + u));
    R.shapes.push({ t: "tri", m: "fascia", p: [pt(0, yr - gh, -gw), pt(0, yr - gh, gw), pt(0, yr + 0.25, 0)] });
    // the two crossed horns at the apex
    for (const s of [-1, 1]) R.shapes.push({ t: "tri", m: "fascia", p: [pt(0, yr + 0.1, 0), pt(0, yr + 1.3, s * 0.55), pt(0, yr + 1.2, s * 0.25)] });
}

/** A sloped tiled skirt round the house at every floor band (Kerala, Mangalore). */
function beltPart(scene, st) {
    if (st.belt !== "tile") return;
    const { width: W, depth: D } = scene.footprint;
    scene.floors.forEach((F, fi) => {
        if (fi === 0) return;
        const yHi = F.base - SLAB + 0.6, yLo = yHi - 1.05, out = 2.4;
        for (const side of SIDES) {
            const f = facadeFrame(side, W, D), L = f.len;
            const shapes = ((F.facadeShapes ||= {})[side] ||= []);
            shapes.push(quad(f.pt(-T / 2 - out, yHi, 0), f.pt(L + T / 2 + out, yHi, 0), f.pt(L + T / 2 + out, yLo, out), f.pt(-T / 2 - out, yLo, out), "roofTile", along(side) === "x" ? [1, 0, 0] : [0, 0, 1]));
            F.walls[side].push(f.box(-T / 2 - out, L + T / 2 + out, yLo - 0.3, yLo, out - 0.12, out, "fascia"));
        }
    });
}

/** A porch at the main door: columns and a pediment, timber posts under a tiled gable, or a cantilever. */
function porticoPart(scene, st, opts) {
    if (!st.portico || st.verandah) return;
    const { width: W, depth: D } = scene.footprint;
    const F0 = scene.floors[0], f = facadeFrame("front", W, D);
    const door = F0.walls.front.find((b) => b[6] === "teak");
    if (!door) return;
    const a0 = door[0], a1 = door[3], base = F0.base;
    const setback = opts.setbacks?.front ?? 6;
    const depth = Math.max(3, Math.min(7, setback - 1.5));
    const p0 = a0 - 2.2, p1 = a1 + 2.2, yTop = base + 8.6;
    const shapes = ((F0.facadeShapes ||= {}).front ||= []);
    if (st.portico === "modern") {
        F0.walls.front.push(f.box(p0 - 1, p1 + 1, yTop, yTop + 0.5, 0, depth + 0.5, "accent"));
        return;
    }
    // the porch floor, up from the ground, and steps down to the drive
    porchFloor(F0, f, p0, p1, (a0 + a1) / 2, depth, base, setback);
    const col = st.portico === "colonial" ? "column" : "wood";
    for (const a of [p0 + 0.5, p1 - 0.5]) {
        const c = f.pt(a, 0, depth - 0.6);
        if (st.portico === "colonial") {
            shapes.push({ t: "cyl", x: c[0], z: c[2], r: 0.42, y0: base + 0.5, y1: yTop - 0.4, m: col });
            F0.walls.front.push(f.box(a - 0.6, a + 0.6, base, base + 0.5, depth - 1.2, depth, "column"), f.box(a - 0.6, a + 0.6, yTop - 0.4, yTop, depth - 1.2, depth, "column"));
        } else {
            F0.walls.front.push(f.box(a - 0.6, a + 0.6, base, base + 1.4, depth - 1.2, depth, "laterite"), f.box(a - 0.3, a + 0.3, base + 1.4, yTop, depth - 0.9, depth - 0.3, col));
        }
    }
    F0.walls.front.push(f.box(p0 - 0.4, p1 + 0.4, yTop, yTop + 0.6, 0, depth + 0.4, st.portico === "colonial" ? "trim" : "fascia"));
    const cx = (p0 + p1) / 2, half = (p1 - p0) / 2 + 0.6;
    if (st.portico === "colonial") {
        // the pediment: a triangle in the front plane, moulded edges
        shapes.push(tri(f.pt(cx - half, yTop + 0.6, depth + 0.35), f.pt(cx + half, yTop + 0.6, depth + 0.35), f.pt(cx, yTop + 0.6 + half * 0.42, depth + 0.35), "column"));
        F0.walls.front.push(f.box(p0 - 0.4, p1 + 0.4, yTop + 0.6, yTop + 0.8, 0, depth + 0.5, "trim"));
    } else {
        // a small tiled gable over the porch
        const yr = yTop + 0.6 + half * 0.55;
        shapes.push(quad(f.pt(cx - half, yTop + 0.6, depth + 0.9), f.pt(cx, yr, depth + 0.9), f.pt(cx, yr, 0), f.pt(cx - half, yTop + 0.6, 0), "roofTile", [0, 0, 1]));
        shapes.push(quad(f.pt(cx, yr, depth + 0.9), f.pt(cx + half, yTop + 0.6, depth + 0.9), f.pt(cx + half, yTop + 0.6, 0), f.pt(cx, yr, 0), "roofTile", [0, 0, 1]));
        shapes.push(tri(f.pt(cx - half + 0.4, yTop + 0.65, depth + 0.7), f.pt(cx + half - 0.4, yTop + 0.65, depth + 0.7), f.pt(cx, yr - 0.3, depth + 0.7), "fascia"));
    }
}

/**
 * A porch or verandah floor and the way up to it. Where the front yard is too short for steps in
 * front of it, they are cut into the floor, so nobody steps down onto the road.
 */
function porchFloor(F0, f, a, b, c, depth, base, setback) {
    if (depth + 3 <= setback - 0.9) { F0.walls.front.push(f.box(a, b, 0.02, base, 0, depth, "plinth")); return steps(F0, f, c, depth, base); }
    const out = Math.min(depth + 0.6, setback - 0.9), run = 0.8, s0 = Math.max(a, c - 2.1), s1 = Math.min(b, c + 2.1), land = Math.max(1.2, out - run * 3);
    if (s0 - a > 0.05) F0.walls.front.push(f.box(a, s0, 0.02, base, 0, depth, "plinth"));
    if (b - s1 > 0.05) F0.walls.front.push(f.box(s1, b, 0.02, base, 0, depth, "plinth"));
    F0.walls.front.push(f.box(s0, s1, 0.02, base, 0, land, "plinth"));
    for (let k = 1; k <= 3; k++) F0.walls.front.push(f.box(s0, s1, 0.02, base * (1 - k / 4), land + (k - 1) * run, land + k * run, "plinth"));
}

/** Three steps from the drive up to a porch or verandah floor at `base`, centred on `c`. */
function steps(F0, f, c, depth, base) {
    for (let k = 1; k <= 3; k++) F0.walls.front.push(f.box(c - 2 - k * 0.25, c + 2 + k * 0.25, 0.02, base * (1 - k / 4), depth + (k - 1), depth + k, "plinth"));
}

/** The front of the ground floor beside the car porch: the longer stretch, corner to corner. */
function clearOfCars(F0, W) {
    const p = F0.rooms.find((r) => r.type === "parking" && r.z < 0.1), lo = -T / 2, hi = W + T / 2;
    if (!p) return [lo, hi];
    return p.x - lo > hi - (p.x + p.w) ? [lo, p.x + T / 2] : [p.x + p.w - T / 2, hi];
}

/** A colonnade across the ground floor: Kerala (timber, tiled lean-to), Chettinad (columns, balustraded terrace), thinnai (raised platform). */
function verandahPart(scene, st, opts) {
    if (!st.verandah) return;
    const { width: W, depth: D } = scene.footprint;
    const F0 = scene.floors[0], f = facadeFrame("front", W, D), base = F0.base;
    const setback = opts.setbacks?.front ?? 7;
    const depth = Math.max(3.5, Math.min(7, setback - 1.5));
    const shapes = ((F0.facadeShapes ||= {}).front ||= []);
    const [V0, V1] = clearOfCars(F0, W), VW = V1 - V0, n = Math.max(2, Math.round(VW / 7) + 1), step = VW / (n - 1);
    const yTop = base + (st.verandah === "chettinad" ? 9.2 : 8.4);
    // the verandah floor (the thinnai raised to sit on)
    const way = F0.walls.front.find((b) => b[6] === "teak");
    porchFloor(F0, f, V0, V1, way ? (way[0] + way[3]) / 2 : (V0 + V1) / 2, depth, base, setback);
    if (st.verandah === "thinnai") {
        // the thinnai: raised seats either side of the entrance, the way into the house kept low
        const door = F0.walls.front.find((b) => b[6] === "teak");
        const dc = door ? (door[0] + door[3]) / 2 : (V0 + V1) / 2;
        F0.walls.front.push(f.box(V0, dc - 2.2, base, base + 1.4, 0, depth - 0.6, "trim"), f.box(dc + 2.2, V1, base, base + 1.4, 0, depth - 0.6, "trim"));
    }
    for (let i = 0; i < n; i++) {
        const a = Math.min(V1 - 0.4, Math.max(V0 + 0.4, V0 + i * step));
        const c = f.pt(a, 0, depth - 0.5);
        if (st.verandah === "chettinad") {
            shapes.push({ t: "cyl", x: c[0], z: c[2], r: 0.4, y0: base + 1.2, y1: yTop - 0.5, m: "column" });
            F0.walls.front.push(f.box(a - 0.55, a + 0.55, base, base + 1.2, depth - 1.05, depth + 0.05, "trim"), f.box(a - 0.55, a + 0.55, yTop - 0.5, yTop, depth - 1.05, depth + 0.05, "column"));
        } else {
            const yb = base;
            F0.walls.front.push(f.box(a - 0.45, a + 0.45, yb, yb + 0.9, depth - 0.95, depth - 0.05, "laterite"), f.box(a - 0.22, a + 0.22, yb + 0.9, yTop, depth - 0.72, depth - 0.28, "wood"));
        }
    }
    if (st.verandah === "chettinad") {
        // a flat roof with a balustrade: the verandah's top is a sit-out
        F0.walls.front.push(f.box(V0 - 0.3, V1 + 0.3, yTop, yTop + 0.6, 0, depth + 0.3, "trim"));
        F0.walls.front.push(f.box(V0 - 0.3, V1 + 0.3, yTop + 0.6, yTop + 1.2, depth - 0.1, depth + 0.3, "ext"));
        for (let a = V0 + 0.3; a < V1 - 0.2; a += 0.55) F0.walls.front.push(f.box(a, a + 0.24, yTop + 1.2, yTop + 3, depth, depth + 0.24, "column"));
        F0.walls.front.push(f.box(V0 - 0.3, V1 + 0.3, yTop + 3, yTop + 3.3, depth - 0.05, depth + 0.35, "trim"));
    } else {
        // a tiled lean-to from the wall down over the posts, timber fascia at the eave
        const yHi = Math.max(yTop + 1.6, base + WALL_H - 0.2), yLo = yTop + 0.2;
        F0.walls.front.push(f.box(V0 - 0.4, V1 + 0.4, yTop - 0.15, yTop + 0.25, 0, depth + 0.1, "fascia"));
        shapes.push(quad(f.pt(V0 - 0.8, yHi, 0), f.pt(V1 + 0.8, yHi, 0), f.pt(V1 + 0.8, yLo, depth + 1.4), f.pt(V0 - 0.8, yLo, depth + 1.4), "roofTile", [1, 0, 0]));
        F0.walls.front.push(f.box(V0 - 0.8, V1 + 0.8, yLo - 0.35, yLo, depth + 1.25, depth + 1.4, "fascia"));
    }
}

/**
 * Dress a dollhouse scene in a style. The scene must have been built with
 * `terrace: style.roof === "flat"` (see sceneFor) so a sloped roof has no
 * flight up to a terrace that isn't there.
 */
function applyElevation(scene, style, opts = {}) {
    if (!scene || scene.flat) return scene;
    const st = style && style.id ? style : resolve(style || {});
    // the modern fronts mark their floors with slabs and frames, not with a painted band
    if (st.front) for (const F of scene.floors) for (const side of SIDES) F.walls[side] = F.walls[side].filter((b) => b[6] !== "band");
    windowsPart(scene, st);
    cladPart(scene, st);
    if (st.front && !st.verandah) compose(scene, st.portico ? { ...st.front, canopy: null } : st.front, opts, facadeFrame("front", scene.footprint.width, scene.footprint.depth));
    framePart(scene, st);
    finsPart(scene, st);
    jaaliPart(scene, st);
    beltPart(scene, st);
    porticoPart(scene, st, opts);
    verandahPart(scene, st, opts);
    parapetPart(scene, st);
    roofPart(scene, st);
    scene.elevation = { id: st.id, name: st.name, region: st.region, blurb: st.blurb, palette: st.palette, roof: st.roof, overrides: st.overrides, styles: catalogue(),
        // how each part stands now, for the pickers
        now: { roof: st.roof, windows: st.windows, rail: st.rail || "glass", frontWall: st.front ? st.front.wall || "" : null, screen: st.front ? st.front.screen || "" : null, bay: st.front ? !!st.front.bay : null } };
    return scene;
}

/** The dollhouse for a plan, in its style — the one call the controller makes. */
function sceneFor(floors, opts = {}, choice = {}) {
    const { dollhouse } = require("./dollhouse");
    const D = require("./decor");
    const st = resolve(choice), decor = D.clean(choice.decor);
    // floor-length glass belongs to the modern fronts; the traditional ones keep a sill you can lean on
    const old = (g) => (st.front ? g : { ...g, windows: g.windows.map((w) => (w.stair || w.inner ? w : { ...w, sill: Math.max(w.sill, 2.5), head: Math.min(w.head, 7.5) })) });
    const scene = dollhouse(floors.map((f) => ({ ...f, geometry: old(withWindows(f.geometry)) })), { ...opts, decor, terrace: st.roof === "flat", rail: st.rail || "glass", parapet: st.parapet, steps: !(st.verandah || (st.portico && st.portico !== "modern")) });
    // what the builder painted, laid and moved inside, and what there is to choose from
    if (decor) scene.decor = decor;
    scene.diy = D.choices();
    return applyElevation(scene, st, opts);
}

/* ───────────────────── from a description, without AI ───────────────────── */

const COLOURS = {
    white: "#F5F4F0", "off white": "#EFEAE0", cream: "#F1E6CF", ivory: "#EFE5D3", beige: "#E6D5B8", sand: "#E3CBA2",
    grey: "#9A9DA1", gray: "#9A9DA1", "light grey": "#D8DADC", "dark grey": "#4A4D52", charcoal: "#2E3136", black: "#1F2226",
    yellow: "#F0D27A", ochre: "#D9A441", mustard: "#D1A22F", orange: "#E08A3C", terracotta: "#B4532A", red: "#A5352A", maroon: "#6E2222",
    brown: "#6B4A33", wood: "#8A5A35", teak: "#7A4A26", green: "#5E7D5A", sage: "#A9B89A", olive: "#6C7140", teal: "#2F6B6B",
    blue: "#3E6A8A", navy: "#26364F", "sky blue": "#A9CBE0", pink: "#E3A9A0", peach: "#F0C3A0", lavender: "#C3B6D6",
};

/**
 * A description → a style and its overrides, by keywords. Good enough on its own,
 * and the floor the AI's answer is checked against.
 */
function fromWords(text) {
    const t = ` ${String(text || "").toLowerCase()} `;
    let best = null;
    for (const s of STYLES) {
        let score = 0;
        for (const k of s.keywords) if (t.includes(` ${k}`) || t.includes(`${k} `)) score += k.split(" ").length + 1;
        if (t.includes(s.id)) score += 3;
        if (!best || score > best.score) best = { id: s.id, score };
    }
    const style = best && best.score > 0 ? best.id : "contemporary";
    const o = {};
    // colours named in order: the first is the walls, the second the trim/accent
    const found = [];
    for (const [name, hex] of Object.entries(COLOURS).sort((a, b) => b[0].length - a[0].length)) {
        const i = t.indexOf(` ${name}`);
        if (i >= 0 && !found.some((f) => f.i <= i && i < f.i + f.len)) found.push({ i, len: name.length + 1, hex });
    }
    found.sort((a, b) => a.i - b.i);
    if (found.length) o.palette = { wall: found[0].hex, ...(found[1] ? { trim: found[1].hex, accent: found[1].hex } : {}) };
    if (/louv|fins?\b/.test(t)) o.fins = { material: /wood|timber|teak/.test(t) ? "wood" : /alumin|metal|acp/.test(t) ? "acp" : "accent" };
    if (/glass (rail|railing|parapet|balcon)/.test(t)) o.parapet = "glass";
    if (/\bjaa?li\b|perforat/.test(t)) o.jaali = { zone: "upper" };
    if (/stone/.test(t)) o.clad = [{ material: "stone", where: /full|strip|vertical/.test(t) ? "strip-left" : "ground" }];
    if (/exposed brick|brick wall|red brick/.test(t)) o.clad = [{ material: "brick", where: "all" }];
    if (/sloped|slope|tiled roof|tile roof|pitched/.test(t) && !/flat roof/.test(t)) o.roof = /gable/.test(t) ? "gable" : /kerala/.test(t) ? "kerala" : "hip";
    if (/flat roof|terrace/.test(t)) o.roof = "flat";
    if (/portico|porch/.test(t)) o.portico = /column|colonial|pillar/.test(t) ? "colonial" : "modern";
    if (/verandah|veranda|colonnade|thinnai/.test(t)) o.verandah = /chettinad|column/.test(t) ? "chettinad" : /thinnai/.test(t) ? "thinnai" : "kerala";
    if (/\barch(es|ed)?\b/.test(t)) o.windows = "arch";
    return { style, overrides: o };
}

module.exports = { DEFAULT_STYLE, STYLES, catalogue, resolve, applyElevation, sceneFor, fromWords, ENUM };
