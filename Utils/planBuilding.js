/**
 * Whole buildings, floor by floor — the template engine behind the floor plan.
 *
 * There is no library of Indian house designs we could legally copy: plan
 * sites (Brick & Bolt, NoBroker, Studio Matrx…) publish copyrighted designs,
 * and the open floor-plan datasets (RPLAN, CubiCasa5k, ResPlan) are research-
 * or non-commercial-only and not Indian or vastu-aware. What IS free to use are
 * the conventions every Indian plan follows, and those are what this encodes:
 *
 *   house     independent house. One floor: everything on the ground.
 *             More floors: bedrooms that don't fit go up (a family floor);
 *             if they all fit, the upper floors become rental units with
 *             their own stair from the road — the usual G+1/G+2 pattern.
 *   duplex    one home on two floors (also villa / villament / row house):
 *             living, dining, kitchen, pooja and a guest room below;
 *             master and other bedrooms, a family lounge and a balcony above.
 *   rental    G+N with one self-contained unit per floor and a common stair
 *             at the front.
 *   flat      one apartment unit: no plot, no setbacks, no stairs; the main
 *             door opens from the lobby and "facing" is the door's direction.
 *
 * Every floor keeps the same three bands (front, middle, back) and the stairs
 * keep the same edge and the same width, so the flights line up floor to floor.
 * Nothing here calls a model.
 */
const P = require("./planDrawing");

const R = (name, type, width_ft) => ({ name, type, width_ft });

/**
 * The stair bay's width, pinned so the fitter can't squeeze it: two flights of
 * about 3'4" (1.03 m — over NBC 2016's 0.9 m for a common stair) and the wall
 * between. A 10' floor is 17 risers of ≤ 190 mm; at 250 mm treads the longer
 * flight runs 8 treads, so with its landing the bay wants ~11'6" of depth.
 * It used to be a 5' wish the fitter squeezed to 4' — no code stair fits that
 * (found when the plans were first built as 3D models, Utils/planToWadi).
 */
const STAIR_BAY_FT = 7.5;
const STAIRS = () => ({ ...R("Stairs", "stairs", STAIR_BAY_FT), fixed_ft: STAIR_BAY_FT });
const S = (width_ft, a, c) => ({ width_ft, stack: [{ name: a[0], type: a[1], depth_ft: a[2] }, { name: c[0], type: c[1], depth_ft: c[2] }] });

const TYPE_ALIASES = {
    house: "house", independent: "house", independent_house: "house", bungalow: "house",
    duplex: "duplex", villa: "duplex", villament: "duplex", row_house: "duplex", rowhouse: "duplex",
    rental: "rental", apartment_building: "rental", multi_unit: "rental", building: "rental",
    flat: "flat", apartment: "flat",
};
const LABELS = { house: "Independent house", duplex: "Duplex / villa", rental: "Rental floors", flat: "Apartment flat" };

/** Pull the building type from an explicit field or from the brief itself. */
function typeOf(type, brief) {
    const t = String(type || "").toLowerCase().replace(/[\s-]+/g, "_");
    if (TYPE_ALIASES[t]) return TYPE_ALIASES[t];
    const b = String(brief || "").toLowerCase();
    if (/\b(flat|apartment)\b/.test(b)) return "flat";
    if (/\b(duplex|villa|villament|row\s*house)\b/.test(b)) return "duplex";
    if (/\b(rental|for rent|units? per floor|portions?)\b/.test(b)) return "rental";
    return "house";
}

const floorName = (i) => (i === 0 ? "Ground floor" : ["First", "Second", "Third", "Fourth"][i - 1] + " floor");

/** Which edge of which band the stairs ended up on, and how wide. */
function stairsPin(rows, fpWidth) {
    for (let ri = 0; ri < rows.length; ri++) {
        let x = 0;
        for (const c of rows[ri].cells) {
            if (c.rooms.some((m) => m.type === "stairs")) {
                const side = x < 0.5 ? "left" : Math.abs(x + c.width - fpWidth) < 0.5 ? "right" : null;
                return side ? { row: ri, side, width: c.width } : null;
            }
            x += c.width;
        }
    }
    return null;
}

/** Best of both stair sides when the stairs are ours to place. */
function arrangeWithStairs(spec, base, rowForStairs) {
    let best = null;
    for (const side of ["left", "right"]) {
        const out = P.arrangeFloor({ ...spec, ...base, pin: { row: rowForStairs, side } });
        if (out && (!best || out.score > best.score)) best = out;
    }
    return best;
}

/** The rooms of a home's main (ground) floor. */
function homeSpec(b, { beds, stairs, stairsRow = 1, guestOnly = false, balcony = false, parking = true }) {
    const fixed = [[R("Living", "living", 15)], [R("Dining", "dining", 10)], []];
    if (parking && b.parking) fixed[0].push(R("Car parking", "parking", 10));
    if (parking && b.sitout && !b.parking) fixed[0].push(R("Sit-out", "sitout", 6));
    if (stairs) fixed[stairsRow].push(STAIRS());
    const movable = [[R("Kitchen", "kitchen", 9), [1, 0, 2]]];
    const masterBath = beds >= 2;
    if (guestOnly) {
        // duplex ground floor: one guest room and a common toilet
        if (beds >= 1) movable.push([R("Guest bedroom", "bedroom", 11), [0, 2]]);
        movable.push([S(5, ["Common toilet", "toilet", 6], [b.utility ? "Utility" : "Store", b.utility ? "utility" : "store", 4]), [2, 1, 0]]);
    } else if (beds >= 1) {
        movable.push([[R(beds === 1 ? "Bedroom" : "Master bedroom", "master_bedroom", 13),
            masterBath ? S(6, ["Common toilet", "toilet", 5], ["Bath", "bathroom", 7])
                : S(6, ["Bath", "bathroom", 7], [b.utility ? "Utility" : "Store", b.utility ? "utility" : "store", 4])], [2, 0]]);
        for (let i = 2; i <= beds; i++) movable.push([R(`Bedroom ${i}`, "bedroom", 11), [0, 2, 1]]);
    }
    if (b.pooja) movable.push([R("Pooja", "pooja", 5), [1, 0, 2]]);
    if (b.study && !guestOnly) movable.push([R("Study", "study", 9), [0, 1]]);
    if (b.utility && !guestOnly && masterBath) movable.push([R("Utility", "utility", 5), [1, 2]]);
    if (balcony) movable.push([R("Balcony", "balcony", 6), [2, 0]]);
    return { fixed, movable };
}

/** An upper family floor: bedrooms around a lounge at the head of the stairs. */
function familyFloorSpec(b, { names, withMaster, pin }) {
    const fixed = [[R("Balcony", "balcony", 7)], [R("Family lounge", "living", 11)], []];
    // few rooms up here: the rest of the front is open terrace, not a 30-foot balcony
    if (names.length + (withMaster ? 1 : 0) <= 2) fixed[0].push(R("Open terrace", "balcony", 12));
    fixed[pin.row].push({ ...R("Stairs", "stairs", 5), fixed_ft: pin.width });
    const movable = [];
    if (withMaster) movable.push([[R("Master bedroom", "master_bedroom", 13), S(6, ["Toilet", "toilet", 5], ["Bath", "bathroom", 7])], [2, 0]]);
    else movable.push([S(6, ["Toilet", "toilet", 5], ["Bath", "bathroom", 7]), [2, 1, 0]]);
    for (const n of names) movable.push([R(n, "bedroom", 11), [0, 2, 1]]);
    return { fixed, movable };
}

/** A self-contained unit reached from the common stair. */
function unitSpec(b, beds, pin) {
    const spec = homeSpec({ ...b, parking: false, sitout: false, study: false }, { beds, stairs: false, parking: false, balcony: true });
    spec.fixed[pin.row].push({ ...R("Stairs", "stairs", 5), fixed_ft: pin.width });
    return spec;
}

function planBuilding({ brief, type, floors = 1, facing = "North", fpWidth, fpDepth }) {
    const kind = typeOf(type, brief);
    const nFloors = kind === "flat" ? 1 : Math.max(kind === "duplex" ? 2 : 1, Math.min(4, Number(floors) || 1));
    const b = P.readBrief(brief, nFloors);
    const base = { fpWidth, fpDepth, facing, vastu: b.vastu };
    const notes = [];
    const out = [];
    const vastuBits = [];
    const done = (extra) => {
        if (vastuBits.length) notes.unshift(`${vastuBits.join("; ")}.`);
        return { type: kind, label: LABELS[kind], floors: out, notes, brief: b, ...extra };
    };
    const push = (label, arranged, entrance) => {
        out.push({ label, rows: arranged.rows, entrance });
        if (arranged.vastuNote) vastuBits.push(out.length === 1 ? arranged.vastuNote.replace(/.$/, "") : `${label}: ${arranged.vastuNote.replace(/^Vastu: /, "").replace(/.$/, "")}`);
    };

    if (kind === "flat") {
        const spec = homeSpec({ ...b, parking: false, sitout: false }, { beds: Math.min(b.bhk, 3), stairs: false, parking: false, balcony: true });
        const a = P.arrangeFloor({ ...spec, ...base });
        if (!a) return null;
        push("Flat", a, true);
        notes.push(`"Facing" for a flat is the direction its main door faces; the lobby side is drawn at the bottom.`);
        if (b.bhk > 3) notes.push("Flats above 3 BHK are drawn as 3 BHK — a bigger flat needs its own layout.");
        return done();
    }

    const maxBeds = fpDepth >= 40 && fpWidth >= 28 ? 4 : 3;

    if (kind === "house" && nFloors === 1) {
        const plan = P.layoutFromBrief({ brief, floors: 1, facing, fpWidth, fpDepth });
        out.push({ label: "Ground floor", rows: plan.rows, entrance: true });
        return { type: kind, label: LABELS[kind], floors: out, notes: plan.notes, brief: b };
    }

    if (kind === "duplex" || (kind === "house" && b.bhk > maxBeds)) {
        // one home over two floors
        const guest = kind === "duplex" ? (b.bhk >= 3 ? 1 : 0) : 0;
        const groundBeds = kind === "duplex" ? guest : maxBeds;
        const spec = homeSpec(b, { beds: groundBeds, stairs: true, guestOnly: kind === "duplex" });
        const g = P.arrangeFloor({ ...spec, ...base });
        if (!g) return null;
        push("Ground floor", g, true);
        const pin = stairsPin(g.rows, fpWidth);
        if (!pin) return null;
        const upstairs = kind === "duplex" ? b.bhk - guest : b.bhk - groundBeds;
        const withMaster = kind === "duplex";
        // the master is bedroom 1; a duplex's guest room is named as such
        const names = [];
        if (withMaster) for (let i = 0; i < upstairs - 1; i++) names.push(`Bedroom ${i + 2}`);
        else for (let i = 0; i < upstairs; i++) names.push(`Bedroom ${groundBeds + 1 + i}`);
        const f1 = P.arrangeFloor({ ...familyFloorSpec(b, { names: names.slice(0, 3), withMaster, pin }), ...base, pin });
        if (f1) push("First floor", f1, false);
        else notes.push("The first floor could not be laid out on this footprint — draw it with fewer rooms.");
        if (names.length > 3) notes.push(`${names.length - 3} more bedroom${names.length - 3 > 1 ? "s" : ""} would need a second floor.`);
        if (nFloors > 2) notes.push("Floors above the first are left as terrace in this drawing.");
        notes.push(kind === "duplex" ? "One home on two floors: living below, bedrooms above." : "Bedrooms that did not fit below are on the first floor.");
        return done();
    }

    // house with upper floors to let, or a rental building: a common stair at the front
    const ownerBeds = kind === "rental" ? Math.min(b.bhk, 2) : Math.min(b.bhk, maxBeds);
    const groundSpec = kind === "rental" ? unitSpec(b, ownerBeds, { row: 0, width: STAIR_BAY_FT }) : homeSpec(b, { beds: ownerBeds, stairs: true, stairsRow: 0 });
    if (kind === "rental") groundSpec.fixed[0] = groundSpec.fixed[0].map((c) => (c.type === "stairs" ? STAIRS() : c));
    const g = arrangeWithStairs(groundSpec, base, 0);
    if (!g) return null;
    push("Ground floor", g, true);
    const pin = stairsPin(g.rows, fpWidth);
    if (!pin) return null;
    const unitBeds = Math.min(kind === "rental" ? b.bhk : 2, 2);
    for (let i = 1; i < nFloors; i++) {
        const u = P.arrangeFloor({ ...unitSpec(b, unitBeds, pin), ...base, pin });
        if (!u) { notes.push(`${floorName(i)} could not be laid out on this footprint.`); break; }
        push(`${floorName(i)} — ${unitBeds} BHK unit`, u, false);
    }
    notes.push(kind === "rental"
        ? `One ${unitBeds} BHK unit per floor; the common stair is at the front so tenants never pass through a home.`
        : `The owner's home is on the ground floor; the floors above are ${unitBeds} BHK units to let, with their own stair from the road. Say "duplex" for one home on two floors.`);
    return done();
}

module.exports = { planBuilding, typeOf, stairsPin, LABELS };
