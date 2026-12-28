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
 *   mixed     every floor its own use (Utils/planMixed): parking, a home to let, guest rooms…
 *   flat      one apartment unit: no plot, no setbacks, no stairs; the main
 *             door opens from the lobby and "facing" is the door's direction.
 *
 * Every floor keeps the same three bands (front, middle, back) and the stairs
 * keep the same edge and the same width, so the flights line up floor to floor.
 * Nothing here calls a model.
 */
const P = require("./planDrawing");
const { planLayout } = require("./planLayout");
const { isStiltBay, isTwoWheeler } = require("./parkingBays");
const { checkBuilding } = require("./planCheck");
const Rules = require("./planRules");
const Vastu = require("./vastu");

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
    mixed: "mixed",
};
const LABELS = { house: "Independent house", duplex: "Duplex / villa", rental: "Rental floors", flat: "Apartment flat", mixed: "Building with different floors" };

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

/**
 * The whole building. The circulation-first planner (Utils/planLayout) runs
 * first and every plan is checked (Utils/planCheck); the older row packer
 * below is kept only as a fallback for footprints the new planner can't
 * resolve — and then its findings are shown, never hidden.
 */
function planBuilding(args) {
    if (args.type === "mixed") return mixedBuilding(args);
    const { brief, type, floors = 1, facing = "North", fpWidth, fpDepth, setbacks = null, plotWidth = null } = args;
    // a side with no gap is a wall shared with the neighbour: no windows on it
    const partyWall = !setbacks || typeOf(type, brief) === "flat" ? [] : setbacks.oneSide ? "either" : [...(setbacks.left === 0 ? ["left"] : []), ...(setbacks.right === 0 ? ["right"] : [])];
    const kind = typeOf(type, brief);
    const nFloors = kind === "flat" ? 1 : Math.max(kind === "duplex" ? 2 : 1, Math.min(4, Number(floors) || 1));
    const b = P.readBrief(brief, nFloors);
    let fresh = null;
    try {
        fresh = planLayout({ kind, b, nFloors, W: fpWidth, D: fpDepth, facing, partyWall, frontGap: setbacks ? setbacks.front : undefined, plotWidth });
    } catch (e) {
        console.error("planLayout failed:", e);
    }
    let legacy = null, legacyCheck = null;
    if (!fresh || fresh.errors > 0) {
        legacy = legacyBuilding(args);
        if (legacy) legacyCheck = checkBuilding(legacy.floors, { W: fpWidth, D: fpDepth, flat: kind === "flat", facing: legacy.brief && legacy.brief.vastu ? facing : null });
    }
    const errs = (c) => c.findings.filter((f) => f.severity === "error").length;
    const useFresh = fresh && (!legacy || fresh.errors <= errs(legacyCheck));
    if (useFresh) {
        const W = fresh.W || fpWidth, D = fresh.D || fpDepth;
        const notes = [...fresh.notes, ...missingFrom(b, fresh)];
        const vn = vastuNote(fresh.floors, { W, D, facing });
        if (b.vastu && vn) notes.unshift(vn);
        if (fresh.errors > 0) notes.unshift(TOO_TIGHT);
        if (kind === "flat") notes.push(`"Facing" for a flat is the direction its main door faces; the lobby side is drawn at the bottom.`);
        return {
            type: kind, label: LABELS[kind], floors: fresh.floors, notes: dedupe(notes), brief: b,
            check: fresh.check, footprint: { width: W, depth: D }, planner: "circulation", party: fresh.party || [],
        };
    }
    if (!legacy) return null;
    // the same Vastu note as the main planner: where the rooms landed, and the score
    const lvn = b.vastu ? vastuNote(legacy.floors, { W: fpWidth, D: fpDepth, facing }) : null;
    const lnotes = [...(lvn ? [lvn] : []), ...(legacy.notes || []).filter((n) => !/^Vastu: /.test(n) && !(lvn && /^(Ground floor|First floor|Flat): /.test(n) && /(north|south|east|west)/.test(n) && /Kitchen|Master|Pooja/.test(n)))];
    lnotes.push(...missingFrom(b, { floors: legacy.floors, notes: lnotes }));
    if (errs(legacyCheck) > 0) lnotes.unshift(TOO_TIGHT);
    return { ...legacy, notes: dedupe(lnotes), check: legacyCheck, footprint: { width: fpWidth, depth: fpDepth }, planner: "rows" };
}

/** A different use on every floor. Null when nothing keeps the rules: a building for tenants is never drawn as a sketch. */
function mixedBuilding({ brief, uses, facing = "North", fpWidth, fpDepth, setbacks = null, plotWidth = null }) {
    const partyWall = !setbacks ? [] : setbacks.oneSide ? "either" : ["left", "right"].filter((k) => setbacks[k] === 0);
    const b = { ...P.readBrief(brief, uses.length), parking: false, sitout: false };
    // the drawing engine itself says whether columns, doors and openings all have their room
    const { modelOf } = require("../drawings/model/fromPlan"), { inch } = require("../drawings/model/units");
    const draws = (path, { W, D }, party) => {
        const floors = path.map((c, i) => ({ label: `Floor ${i}`, rows: c.rows, entrance: i === 0 })), check = checkBuilding(floors, { W, D, facing: b.vastu ? facing : null, party });
        const drawn = drawBuilding({ floors, check, type: "mixed", party }, { fpWidth: W, fpDepth: D, plotWidth: W, plotDepth: D, facing, title: "" });
        try { modelOf({ floors: drawn, opts: { plot: { width: W, depth: D }, setbacks: {} } }, { date: "2000-01-01", facing, column: { b: inch(12), d: inch(18) } }); return true; } catch (e) { if (e.code) return false; throw e; }
    };
    const r = planLayout({ kind: "mixed", uses, b, draws, W: fpWidth, D: fpDepth, facing, partyWall, frontGap: setbacks ? setbacks.front : undefined, plotWidth });
    if (!r) return null;
    return { type: "mixed", label: LABELS.mixed, floors: r.floors, notes: dedupe(r.notes), brief: b, check: r.check, footprint: { width: r.W, depth: r.D }, planner: "circulation", party: r.party, uses: r.uses, stands: r.stands, draws: r.draws, columns: r.columns };
}

/** Said first when no layout keeps every rule: the drawing is a sketch, and why. */
const TOO_TIGHT = "This footprint is too tight for what was asked: no layout keeps every rule, so take this only as a sketch. Ask for fewer rooms, add a floor, or check the setbacks. What is wrong is marked ⚠ below.";

/** Anything the brief asked for that is neither drawn nor already explained — never dropped in silence. */
function missingFrom(b, plan) {
    const rooms = plan.floors.flatMap((f) => Rules.roomsOf(f.rows));
    const said = plan.notes.join(" ").toLowerCase();
    const out = [];
    if (b.pooja && !rooms.some((r) => r.type === "pooja") && !/pooja/.test(said)) out.push("No separate pooja room on this footprint — a pooja niche in the living instead.");
    if (b.study && !rooms.some((r) => r.type === "study") && !/study/.test(said)) out.push("No room for a separate study on this footprint — a desk fits in a bedroom.");
    if (b.utility && !rooms.some((r) => r.type === "utility") && !/utility|wash area/.test(said)) out.push("Utility: a wash area outside the kitchen, in the open space.");
    if (b.parking && !rooms.some((r) => r.type === "parking") && !/parking/.test(said)) out.push("The covered car bay you asked for did not fit this layout.");
    return out;
}

const dedupe = (list) => list.filter((n, i) => n && list.indexOf(n) === i);

const DIRS = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"];
/** Where the vastu rooms actually landed — never where we hoped — and the plan's score. */
function vastuNote(floors, { W, D, facing }) {
    const NAME = (z) => Vastu.NAME[z].toLowerCase();
    const where = {};
    let score = null;
    floors.forEach((f, i) => {
        const rooms = Rules.roomsOf(f.rows);
        if (i === 0) score = Vastu.report(rooms, { W, D, facing, door: Vastu.entryDoorFor(rooms, W, facing) }).score;
        for (const r of rooms) {
            if (!["kitchen", "master_bedroom", "pooja"].includes(r.type) || where[r.type]) continue;
            where[r.type] = NAME(Vastu.zoneOf(r.x + r.w / 2, r.y + r.d / 2, W, D, facing));
        }
    });
    const said = [["kitchen", "Kitchen"], ["master_bedroom", "Master bedroom"], ["pooja", "Pooja"]].filter(([k]) => where[k]).map(([k, l]) => `${l} ${where[k]}`);
    return said.length ? `Vastu: ${said.join(", ")}${score != null ? ` — ${score}/100` : ""}.` : null;
}

/** The older row packer — the fallback. */
function legacyBuilding({ brief, type, floors = 1, facing = "North", fpWidth, fpDepth }) {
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

/**
 * Draw every floor of a planned building exactly as it was checked: the doors
 * and the stair from Utils/planCheck, on the footprint the planner used.
 * Returns [{ label, svg, rooms, geometry }] — what the floor-plan tool saves.
 */
function drawBuilding(planned, { fpWidth, fpDepth, plotWidth, plotDepth, facing, title = "Floor plan" }) {
    const W = planned.footprint ? planned.footprint.width : fpWidth, D = planned.footprint ? planned.footprint.depth : fpDepth;
    const checked = planned.check || null;
    return planned.floors.map((fl, i) => {
        const ck = checked && checked.floors[i];
        const d = P.floorPlanSvg({
            rows: fl.rows, fpWidth: W, fpDepth: D, plotWidth, plotDepth, facing, title, floorLabel: fl.label, entrance: fl.entrance,
            plan: ck ? { rooms: ck.rooms, doors: ck.doors, stair: ck.design, toTerrace: i === planned.floors.length - 1, party: planned.party || [] } : null,
        });
        // under a building on stilts the columns are part of the plan: cars stand between them
        if (i === 0 && planned.columns) for (const r of d.geometry.rooms.filter((q) => isStiltBay(q) || isTwoWheeler(q))) {
            r.columns = planned.columns.filter((c) => c.x > r.x - 0.6 && c.x < r.x + r.w + 0.6 && c.y > r.y - 0.6 && c.y < r.y + r.d + 0.6);
        }
        return { label: fl.label, svg: d.svg, rooms: d.rooms, geometry: d.geometry };
    });
}

module.exports = { drawBuilding, planBuilding, legacyBuilding, typeOf, stairsPin, LABELS };
