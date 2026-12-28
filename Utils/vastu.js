/**
 * Vastu Shastra, as Indian builders and owners actually ask for it — one rulebook that
 * the planner scores with and the sheet reports from.
 *
 * The footprint is read as the Vastu Purusha grid: nine equal zones, the centre
 * (Brahmasthan) and the eight directions, turned to the plot's real compass from its
 * facing. A room belongs to the zone its centre falls in.
 *
 * Each room type has an ideal zone, acceptable zones and zones to avoid — the common
 * ground of the classical texts as practised today (fire in the south-east, the master
 * in the south-west, the pooja in the north-east, water and waste never in the
 * north-east, the centre kept light and open). The main door is read by its pada: the
 * half of the front wall towards the auspicious corner is good.
 *
 *   zoneOf(cx, cy, W, D, facing)   → "NE" | "E" | ... | "C"
 *   report(rooms, { W, D, facing, door })  → { score, rooms:[...], entrance, tips }
 *   penalty(rooms, { W, D, facing, door, upper })  → a number for the planner (0 = ideal)
 *
 * Rooms are { name, type, x, y, w, d } in feet, x across from the drawing's left, y back
 * from the road (the planner's and the geometry's own coordinates).
 */

const DIR8 = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
const NAME = { N: "North", NE: "North-east", E: "East", SE: "South-east", S: "South", SW: "South-west", W: "West", NW: "North-west", C: "Centre" };

function facingDegrees(facing) {
    const k = String(facing || "north").toLowerCase().replace(/[^a-z]/g, "");
    const map = { n: 0, north: 0, ne: 45, northeast: 45, e: 90, east: 90, se: 135, southeast: 135, s: 180, south: 180, sw: 225, southwest: 225, w: 270, west: 270, nw: 315, northwest: 315 };
    return map[k] == null ? 0 : map[k];
}
/** (dx across from the left, dy back from the road) → compass bearing, for a plot facing `facing`. */
function compass(facing) {
    const f = facingDegrees(facing);
    const u = (b) => [Math.sin((b * Math.PI) / 180), Math.cos((b * Math.PI) / 180)];
    const right = u(f + 270), back = u(f + 180);
    return (dx, dy) => {
        const e = dx * right[0] + dy * back[0], n = dx * right[1] + dy * back[1];
        return ((Math.atan2(e, n) * 180) / Math.PI + 360) % 360;
    };
}
const dirOf = (b) => DIR8[Math.round(b / 45) % 8];
const gap = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
const BEAR = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 };

/** The nine zones of a plot facing each way: [3 across][3 back]. Worked out once per facing (the planner asks millions of times). */
const _zones = new Map();
function zonesFor(facing) {
    let z = _zones.get(facing);
    if (!z) {
        const c = compass(facing);
        z = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (i === 1 && j === 1 ? "C" : dirOf(c(i - 1, j - 1)))));
        if (_zones.size > 64) _zones.clear();
        _zones.set(facing, z);
    }
    return z;
}

/** The zone of the nine a point falls in. */
function zoneOf(cx, cy, W, D, facing) {
    const i = Math.max(0, Math.min(2, Math.floor((cx / W) * 3))), j = Math.max(0, Math.min(2, Math.floor((cy / D) * 3)));
    return zonesFor(facing)[i][j];
}

/**
 * The rulebook. weight = how much it matters to an Indian owner.
 * ideal / ok / avoid: zones; anything else is neutral (allowed, not preferred).
 */
const RULES = {
    kitchen:        { ideal: ["SE"], ok: ["NW", "E"], avoid: ["NE", "SW", "C", "N"], weight: 3, why: "Agni, fire, rules the south-east; the north-west is the accepted second place" },
    master_bedroom: { ideal: ["SW"], ok: ["S", "W"], avoid: ["NE", "SE", "C"], weight: 3, why: "the south-west is the heaviest, most stable corner — for the head of the family" },
    pooja:          { ideal: ["NE"], ok: ["E", "N"], avoid: ["S", "SW", "SE", "C"], weight: 3, why: "Ishanya, the north-east, is the corner of the gods" },
    toilet:         { ideal: ["NW", "W"], ok: ["S", "SE"], avoid: ["NE", "C", "SW"], weight: 2, why: "waste goes north-west or west — never the north-east or the centre" },
    bathroom:       { ideal: ["NW", "W"], ok: ["S", "SE", "E", "N"], avoid: ["NE", "C"], weight: 1.4, why: "a bath goes west or north-west — never the north-east or the centre" },
    stairs:         { ideal: ["S", "SW", "W"], ok: ["SE", "NW"], avoid: ["NE", "C"], weight: 1.6, why: "the stair's weight belongs south or west; the north-east and centre stay light" },
    living:         { ideal: ["N", "E", "NE"], ok: ["NW"], avoid: ["SW"], weight: 1.2, why: "the living gathers the morning light from the north and east" },
    dining:         { ideal: ["W", "E"], ok: ["S", "N", "NW", "C"], avoid: [], weight: 0.5, why: "dining sits west or east, beside the kitchen" },
    bedroom:        { ideal: ["W", "NW", "S"], ok: ["N", "E"], avoid: ["NE", "SE", "C"], weight: 0.8, why: "children's and guest rooms go west, north-west or south" },
    study:          { ideal: ["W", "NE", "E", "N"], ok: ["NW", "SW"], avoid: ["SE", "C"], weight: 0.4, why: "study faces east or north, in the west or north-east" },
    parking:        { ideal: ["NW", "SE"], ok: ["N", "E"], avoid: ["SW", "NE", "C"], weight: 0.5, why: "vehicles stand north-west or south-east" },
    utility:        { ideal: ["NW", "SE"], ok: ["W", "S"], avoid: ["NE", "C"], weight: 0.5, why: "the wash area goes north-west or south-east" },
    store:          { ideal: ["SW", "S", "W"], ok: ["NW"], avoid: ["NE", "C"], weight: 0.4, why: "heavy storage belongs in the south-west" },
    dress:          { ideal: ["SW", "S", "W", "NW"], ok: [], avoid: ["NE"], weight: 0.3, why: "wardrobes go along the south and west walls" },
    balcony:        { ideal: ["N", "E", "NE"], ok: ["NW", "SE"], avoid: ["SW"], weight: 0.3, why: "open spaces open to the north and east" },
    sitout:         { ideal: ["N", "E", "NE"], ok: ["NW", "SE"], avoid: ["SW"], weight: 0.3, why: "the sit-out opens to the north and east" },
};
const COST = { ideal: 0, ok: 0.35, neutral: 0.6, avoid: 1.6 };

function verdict(type, zone) {
    const r = RULES[type];
    if (!r) return null;
    if (r.ideal.includes(zone)) return "ideal";
    if (r.ok.includes(zone)) return "ok";
    if (r.avoid.includes(zone)) return "avoid";
    return "neutral";
}

/** The auspicious corner for the main door of a plot facing each way. */
const DOOR_CORNER = { N: "NE", E: "NE", S: "SE", W: "NW" };

/**
 * Which end of the front wall the door should sit towards: -1 the drawing's left, +1 its right,
 * 0 for a corner-facing plot (no rule).
 */
function doorSide(facing) {
    const fd = dirOf(facingDegrees(facing));
    const corner = DOOR_CORNER[fd];
    if (!corner) return 0;
    const b = compass(facing);
    return gap(b(-1, 0), BEAR[corner]) < gap(b(1, 0), BEAR[corner]) ? -1 : 1;
}

/** The main door's verdict from where it sits along the front wall (cx, feet from the left). */
function entranceOf(cx, W, facing) {
    const fd = dirOf(facingDegrees(facing));
    const side = doorSide(facing);
    if (!side) return { verdict: "neutral", why: "a corner-facing plot: put the door in the half towards the north or east" };
    const t = cx / W;                     // 0 at the left, 1 at the right
    const towards = side < 0 ? 1 - t : t;  // 1 at the good corner
    const corner = NAME[DOOR_CORNER[fd]].toLowerCase();
    if (towards >= 5 / 9) return { verdict: "ideal", why: `in the ${corner} half of the ${NAME[fd].toLowerCase()} wall` };
    if (towards >= 4 / 9) return { verdict: "ok", why: "at the middle of the front wall" };
    const bad = fd === "S" || fd === "W";
    return { verdict: bad ? "avoid" : "ok", why: bad ? `towards the south-west end — move it towards the ${corner}` : `the ${corner} half would be better` };
}

/**
 * The plan's Vastu, room by room.
 * @param rooms  [{ name, type, x, y, w, d }]
 * @param o      { W, D, facing, door: { a, b } (main door span on the road wall), upper: true for an upper floor }
 */
function report(rooms, o) {
    const { W, D, facing } = o;
    const out = [];
    for (const r of rooms) {
        const rule = RULES[r.type];
        if (!rule || (r.type === "parking" && /stilt|two-wheeler/i.test(r.name))) continue;      // a whole open floor stands in no one corner
        const zone = zoneOf(r.x + r.w / 2, r.y + r.d / 2, W, D, facing);
        const v = verdict(r.type, zone);
        out.push({ name: r.name, type: r.type, zone, zone_name: NAME[zone], verdict: v, ideal: rule.ideal.map((z) => NAME[z]), why: rule.why, weight: rule.weight });
    }
    const entrance = o.door && !o.upper ? { ...entranceOf((o.door.a + o.door.b) / 2, W, facing), zone: zoneOf((o.door.a + o.door.b) / 2, 0.01, W, D, facing) } : null;
    // a score out of 100: each rule by its weight
    let got = 0, max = 0;
    const add = (v, w) => { max += w; got += w * (v === "ideal" ? 1 : v === "ok" ? 0.75 : v === "neutral" ? 0.5 : 0); };
    out.forEach((x) => add(x.verdict, x.weight));
    if (entrance) add(entrance.verdict, 2.5);
    const centre = out.filter((x) => x.zone === "C" && ["toilet", "bathroom", "stairs", "kitchen"].includes(x.type));
    const tips = [];
    if (!o.upper) {
        tips.push("Sump / borewell: north-east of the plot. Overhead tank: over the south-west.");
        tips.push("Septic tank: north-west, never north-east or south-west.");
    }
    if (centre.length) tips.push(`Keep the centre (Brahmasthan) open — ${centre.map((x) => x.name).join(", ")} sits there.`);
    const met = out.filter((x) => x.verdict === "ideal" || x.verdict === "ok").length + (entrance && (entrance.verdict === "ideal" || entrance.verdict === "ok") ? 1 : 0);
    const broken = breaches(rooms, o);
    for (const b of broken.filter((x) => x.type === "pooja_wall")) tips.push(`${b.name} shares a wall with ${b.with} — Vastu keeps them apart.`);
    return { score: max ? Math.round((got / max) * 100) : 100, compliant: broken.length === 0, breaches: broken, met, total: out.length + (entrance ? 1 : 0), rooms: out, entrance, tips, facing: NAME[dirOf(facingDegrees(facing))] };
}

/** The planner leans hardest on the rules owners check first. */
const PLAN_WEIGHT = { kitchen: 4, master_bedroom: 4, pooja: 4, toilet: 3, stairs: 2.5, bathroom: 1.5 };
/** A cost for the planner: 0 when every room is where Vastu wants it. */
function penalty(rooms, o) {
    let p = 0;
    for (const r of rooms) {
        const rule = RULES[r.type];
        if (!rule) continue;
        if (r.filler) continue;   // a store or utility the planner added to fill a column
        // an upper floor: what matters there is the master, baths and toilets, the pooja and the stair
        if (o.upper && !["master_bedroom", "toilet", "bathroom", "pooja", "stairs", "bedroom"].includes(r.type)) continue;
        p += (PLAN_WEIGHT[r.type] || rule.weight * 0.7) * COST[verdict(r.type, zoneOf(r.x + r.w / 2, r.y + r.d / 2, o.W, o.D, o.facing))];
    }
    if (o.door && !o.upper) p += 3 * COST[entranceOf((o.door.a + o.door.b) / 2, o.W, o.facing).verdict];
    return p;
}

/** The rules an owner would call broken: a key room, or the main door, in a zone to avoid. */
const KEY = ["kitchen", "master_bedroom", "pooja", "toilet", "bathroom", "stairs"];
function breaches(rooms, o) {
    const out = [];
    for (const r of rooms) {
        if (!KEY.includes(r.type)) continue;
        const z = zoneOf(r.x + r.w / 2, r.y + r.d / 2, o.W, o.D, o.facing);
        if (verdict(r.type, z) === "avoid") out.push({ name: r.name, type: r.type, zone: z });
    }
    if (o.door && !o.upper && entranceOf((o.door.a + o.door.b) / 2, o.W, o.facing).verdict === "avoid") out.push({ name: "Main door", type: "door", zone: zoneOf((o.door.a + o.door.b) / 2, 0.01, o.W, o.D, o.facing) });
    // the pooja never shares a wall with a toilet or bath
    const touch = (a, b) => {
        const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.d, b.y + b.d) - Math.max(a.y, b.y);
        return (Math.abs(ox) < 0.1 && oy > 1) || (Math.abs(oy) < 0.1 && ox > 1);
    };
    for (const p of rooms.filter((r) => r.type === "pooja")) {
        const t = rooms.find((r) => (r.type === "toilet" || r.type === "bathroom") && touch(p, r));
        if (t) out.push({ name: p.name, type: "pooja_wall", zone: null, with: t.name });
    }
    return out;
}

/** The door of a home behind stilt parking: on the wall its living shares with the parking, at the Vastu end. */
function stiltDoor(rooms, facing) {
    for (const room of rooms.filter((r) => r.type === "living")) for (const from of rooms.filter((r) => r.type === "parking" && Math.abs(r.y + r.d - room.y) < 0.06)) {
        const s0 = Math.max(room.x, from.x), s1 = Math.min(room.x + room.w, from.x + from.w), dw = 3.5;
        if (s1 - s0 < dw + 1) continue;
        const side = facing ? doorSide(facing) : 0, a = side > 0 ? s1 - 0.5 - dw : s0 + 0.5;
        return { room, from, at: room.y, a, b: a + dw };
    }
    return null;
}

/** The main door of a floor: the living's (or the entry room's) front wall, at its Vastu end. */
function entryDoorFor(rooms, W, facing) {
    if (rooms.some((r) => r.type === "parking" && /stilt/i.test(r.name))) { const d = stiltDoor(rooms, facing); return d && { a: d.a, b: d.b }; }
    const front = rooms.filter((r) => Math.abs(r.y) < 0.05 && r.type !== "parking");
    const e = front.find((r) => r.type === "living") || front.find((r) => r.type === "sitout") || front.sort((a, b) => b.w * b.d - a.w * a.d)[0];
    if (!e) return null;
    const side = doorSide(facing);
    const inner = side > 0 ? e.x + e.w < W - 0.05 : side < 0 ? e.x > 0.05 : false;   // the same rule as planRules.planDoors
    const dw = Math.min(3.5, e.w - 2), off = inner ? 1 : Math.max(1, Math.min(2.5, (e.w - dw) / 2));
    const a = side > 0 ? e.x + e.w - off - dw : e.x + off;
    return { a, b: a + dw };
}

module.exports = { zoneOf, report, penalty, breaches, verdict, entranceOf, doorSide, entryDoorFor, stiltDoor, RULES, NAME, DIR8, compass, facingDegrees };
