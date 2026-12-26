/**
 * What a builder changes inside the house, by hand: paint, one feature wall, the floor,
 * curtains, the colour of the furniture, and the furniture itself.
 *
 * It is kept on the home beside its front (Project / SavedPlan `decor`) and laid over the
 * house each time it is drawn, so a shared link and the walk-through always show the same rooms:
 *
 *   { theme, all: Look, rooms: { "<floor>|<room name>": Look + { size:[w,d], items:[…] } } }
 *   Look = { wall, feature, side, floor, curtain, sofa, bed, wood, kitchen, rug }
 *
 * A room is known by its floor and its name, so a redrawn plan keeps its paint. Furniture moved
 * by hand belongs to a room of that very size: in a room that has changed, the planner's own
 * furnishing stands again. Everything that comes in goes through `clean`, so nothing can be
 * put in the scene that is not on these lists.
 */
const HEX = /^#[0-9a-fA-F]{6}$/;
const COLOURS = ["wall", "feature", "curtain", "sofa", "bed", "wood", "kitchen", "rug"];
const r2 = (v) => Math.round(v * 100) / 100;

/** Floors a site in India can really buy; `k` is the viewer's finish. */
const FLOORS = [
    { k: "tile", name: "Vitrified tile", colour: "#e9dfcf" },
    { k: "marble", name: "White marble", colour: "#f2ece2" },
    { k: "granite", name: "Granite", colour: "#6e655c" },
    { k: "kota", name: "Kota stone", colour: "#8b9384" },
    { k: "oak", name: "Light wood", colour: "#c49a6c" },
    { k: "wood", name: "Teak wood", colour: "#a8744a" },
    { k: "oxide", name: "Red oxide", colour: "#8e3527" },
    { k: "terrace", name: "Terracotta", colour: "#b9694a" },
    { k: "athangudi", name: "Athangudi tile", colour: "#2f6b5e" },
];

/** Whole-house looks: one tap, then change what you like. */
const THEMES = [
    { id: "white-oak", name: "White & oak", look: { wall: "#F4F1EA", feature: "#DDD2C0", floor: "oak", curtain: "#E9E2D3", sofa: "#E4DDD0", bed: "#EFE9DD", wood: "#C39A6B", kitchen: "#F1EEE6", rug: "#E3DACA" } },
    { id: "walnut", name: "Walnut & cream", look: { wall: "#F0E8DA", feature: "#B99B7C", floor: "marble", curtain: "#A98E6C", sofa: "#CDBFA9", bed: "#E6DBC8", wood: "#6F452B", kitchen: "#7A4E33", rug: "#CDB79A" } },
    { id: "sage", name: "Sage garden", look: { wall: "#EFF1E8", feature: "#93A489", floor: "tile", curtain: "#B2BFA6", sofa: "#C9CDBD", bed: "#DDE2D3", wood: "#A67C52", kitchen: "#94A58E", rug: "#D6D8C8" } },
    { id: "monsoon", name: "Monsoon blue", look: { wall: "#EEF1F2", feature: "#54707F", floor: "marble", curtain: "#9DB0BA", sofa: "#5D7686", bed: "#C4D0D6", wood: "#8A6242", kitchen: "#516B7A", rug: "#C9D2D6" } },
    { id: "terracotta", name: "Terracotta", look: { wall: "#F4E9DB", feature: "#AC7A64", floor: "terrace", curtain: "#C49A80", sofa: "#D8C3A5", bed: "#EBD8C0", wood: "#7A4A2C", kitchen: "#C07A55", rug: "#DDB892" } },
    { id: "chettinad", name: "Chettinad", look: { wall: "#F5EACB", feature: "#3A6A5C", floor: "athangudi", curtain: "#D9A441", sofa: "#97432F", bed: "#E9D8A8", wood: "#4A2A1A", kitchen: "#2F5D50", rug: "#D2B27C" } },
    { id: "kerala", name: "Kerala oxide", look: { wall: "#F7F3EA", feature: "#E7DCC6", floor: "oxide", curtain: "#F0E7D4", sofa: "#D9CDB8", bed: "#F3ECDD", wood: "#5B3420", kitchen: "#6B3E26", rug: "#D8C4A0" } },
    { id: "charcoal", name: "Charcoal & marble", look: { wall: "#E9E6E0", feature: "#4A4B4D", floor: "marble", curtain: "#8D867C", sofa: "#6B6A68", bed: "#C9C5BE", wood: "#3E2C20", kitchen: "#3A3B3D", rug: "#A9A59D" } },
];
const themeOf = new Map(THEMES.map((t) => [t.id, t]));

/** Pieces a builder can stand in a room, at ordinary sizes (feet). */
const PIECES = [
    { k: "sofa", name: "Sofa", w: 6.4, d: 3, h: 2.7, tint: "sofa", rooms: ["living", "study", "passage", "sitout"] },
    { k: "armchair", name: "Armchair", w: 2.5, d: 2.6, h: 2.7, tint: "sofa", rooms: ["living", "bedroom", "master_bedroom", "study", "balcony", "sitout"] },
    { k: "coffee", name: "Coffee table", w: 3.6, d: 2, h: 1.25, tint: "wood", rooms: ["living"] },
    { k: "side", name: "Side table", w: 1.4, d: 1.4, h: 1.7, tint: "wood", rooms: ["living", "bedroom", "master_bedroom", "study", "balcony", "sitout"] },
    { k: "tvunit", name: "TV unit", w: 5.4, d: 1.35, h: 1.6, tint: "wood", rooms: ["living", "bedroom", "master_bedroom"] },
    { k: "bed", name: "Bed", w: 5.2, d: 6.5, h: 3.6, tint: "bed", rooms: ["bedroom", "master_bedroom"] },
    { k: "nightstand", name: "Bedside table", w: 1.4, d: 1.3, h: 1.7, tint: "wood", rooms: ["bedroom", "master_bedroom"] },
    { k: "wardrobe", name: "Wardrobe", w: 5, d: 2, h: 7, tint: "wood", rooms: ["bedroom", "master_bedroom", "dress", "store", "passage"] },
    { k: "table", name: "Dining table", w: 5, d: 3, h: 2.5, tint: "wood", rooms: ["dining", "kitchen"] },
    { k: "chair", name: "Chair", w: 1.45, d: 1.5, h: 3, tint: "wood", rooms: ["dining", "kitchen", "study", "bedroom", "master_bedroom"] },
    { k: "desk", name: "Study desk", w: 4.2, d: 2.1, h: 2.5, tint: "wood", rooms: ["study", "bedroom", "master_bedroom", "living"] },
    { k: "shelf", name: "Book shelf", w: 4, d: 1, h: 6.6, tint: "wood", rooms: ["study", "living", "bedroom", "master_bedroom", "store", "passage"] },
    { k: "console", name: "Console table", w: 3.4, d: 1.1, h: 2.6, tint: "wood", rooms: ["passage", "living", "dining"] },
    { k: "mandir", name: "Pooja mandir", w: 2.4, d: 1.5, h: 4.6, tint: "wood", rooms: ["pooja", "living", "dining", "passage"] },
    { k: "swing", name: "Swing (jhoola)", w: 4.6, d: 1.9, h: 7.6, tint: "wood", rooms: ["living", "balcony", "sitout"] },
    { k: "plant", name: "Plant", w: 1.6, d: 1.6, h: 4.4, rooms: ["living", "dining", "bedroom", "master_bedroom", "study", "passage", "balcony", "sitout", "bathroom"] },
    { k: "rug", name: "Rug", w: 7, d: 5, h: 0.05, tint: "rug", rooms: ["living", "dining", "bedroom", "master_bedroom", "study"] },
    { k: "fridge", name: "Fridge", w: 2.3, d: 2.3, h: 5.8, rooms: ["kitchen", "dining", "utility"] },
    { k: "washer", name: "Washing machine", w: 2, d: 2, h: 2.85, rooms: ["utility", "bathroom", "kitchen"] },
];
// what the planner also places, and may be moved or taken out but not added
const FIXED = ["counter", "uppers", "wc", "basin", "shower", "floorlamp", "dresser", "planter", "chaise", "car"];
const KINDS = new Set([...PIECES.map((p) => p.k), ...FIXED]);

const keyOf = (floor, room) => `${floor}|${String(room.name || room.type || "").slice(0, 60)}`;

function look(o) {
    const out = {};
    if (!o || typeof o !== "object") return out;
    for (const k of COLOURS) if (HEX.test(o[k] || "")) out[k] = o[k];
    if (FLOORS.some((f) => f.k === o.floor)) out.floor = o.floor;
    if ([0, 1, 2, 3].includes(o.side)) out.side = o.side;
    return out;
}
const num = (v, lo, hi) => (Number.isFinite(v) ? r2(Math.max(lo, Math.min(hi, v))) : null);
function items(list, [w, d]) {
    const out = [];
    for (const p of Array.isArray(list) ? list.slice(0, 40) : []) {
        if (!p || !KINDS.has(p.k)) continue;
        const q = { k: p.k, w: num(p.w, 0.4, 14), d: num(p.d, 0.4, 14), h: num(p.h, 0.03, 9), r: [0, 90, 180, 270].includes(p.r) ? p.r : 0 };
        if (!q.w || !q.d || !q.h) continue;
        // inside the room's own walls, whichever way it is turned
        const across = q.r % 180 === 0, hw = (across ? q.w : q.d) / 2, hd = (across ? q.d : q.w) / 2;
        const x = num(p.x, Math.min(hw, w / 2), Math.max(w - hw, w / 2)), z = num(p.z, Math.min(hd, d / 2), Math.max(d - hd, d / 2));
        if (x === null || z === null) continue;
        out.push({ ...q, x, z, ...(p.m ? { m: 1 } : {}) });
    }
    return out;
}

/** Whatever was sent → only what may be there. Undefined when nothing is left of it. */
function clean(input) {
    if (!input || typeof input !== "object") return undefined;
    const out = { all: look(input.all), rooms: {} };
    if (themeOf.has(input.theme)) out.theme = input.theme;
    for (const [k, v] of Object.entries(input.rooms && typeof input.rooms === "object" ? input.rooms : {}).slice(0, 80)) {
        // the key becomes a field name in the database: no dots, no $
        if (!/^\d\|[^.$\u0000]{0,60}$/.test(k) || !v || typeof v !== "object") continue;
        const l = look(v);
        if (Array.isArray(v.items) && Array.isArray(v.size)) {
            const size = [num(v.size[0], 1, 100), num(v.size[1], 1, 100)];
            if (size[0] && size[1]) { l.size = size; l.items = items(v.items, size); }
        }
        if (Object.keys(l).length) out.rooms[k] = l;
    }
    return out.theme || Object.keys(out.all).length || Object.keys(out.rooms).length ? out : undefined;
}

/** The furniture put in this room by hand, on the plan; null when the planner's own should stand. */
function itemsFor(decor, floor, r) {
    const own = decor && decor.rooms && decor.rooms[keyOf(floor, r)];
    if (!own || !own.items || !own.size || Math.abs(own.size[0] - r.w) > 0.1 || Math.abs(own.size[1] - r.d) > 0.1) return null;
    return own.items.map((p) => ({ ...p, x: r2(r.x + p.x), z: r2(r.y + p.z) }));
}

/** What the viewer's pickers offer. */
const choices = () => ({ floors: FLOORS, themes: THEMES, pieces: PIECES });

module.exports = { clean, itemsFor, choices, keyOf, FLOORS, THEMES, PIECES, themeOf };
