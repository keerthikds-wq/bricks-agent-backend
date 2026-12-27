/**
 * Every value taken from a code, in one place.
 *
 * verifiedBy is null on every line and may only be filled in by a licensed engineer who has
 * the code open in front of them. `read` says whether the clause itself was read when this was
 * written: it was not, for any of them. The values come from the usual design practice for these
 * codes (many are repeated in SP 16 and textbooks), so all of them are on the engineer's list.
 */
const V = (value, code, clause, note = "") => ({ value, ...EDITION[code], code, clause, note, read: false, verifiedBy: null });
const EDITION = {
    "IS 456": { edition: "2000, reaffirmed 2021" }, "SP 16": { edition: "1980" }, "SP 34": { edition: "1987" }, "IS 875 (Part 1)": { edition: "1987" }, "IS 875 (Part 2)": { edition: "1987" }, "IS 875 (Part 3)": { edition: "2015" },
    "IS 1893 (Part 1)": { edition: "2016" }, "IS 13920": { edition: "2016" }, "IS 1904": { edition: "2021" }, "IS 2470 (Part 1)": { edition: "1985" }, "NBC": { edition: "2016" }, practice: { edition: "" },
};
const CODES = {
    // materials
    gammaC: V(1.5, "IS 456", "36.4.2", "partial safety factor, concrete"), gammaS: V(1.15, "IS 456", "36.4.2", "partial safety factor, steel"),
    Es: V(200000, "IS 456", "5.6.3", "N/mm²"), Ec: V(5000, "IS 456", "6.2.3.1", "times √fck, N/mm²"),
    unitRCC: V(25, "IS 875 (Part 1)", "Table 1", "kN/m³"), unitPCC: V(24, "IS 875 (Part 1)", "Table 1", "kN/m³"), unitBrick: V(19, "IS 875 (Part 1)", "Table 1", "kN/m³"), plaster: V(0.5, "practice", "", "both faces, kN/m²"), unitSoil: V(18, "practice", "", "kN/m³"),
    ultStrain: V(0.0035, "IS 456", "38.1"), xuMax: V({ 415: 0.48, 500: 0.46, 550: 0.44 }, "IS 456", "38.1", "limit of neutral axis depth / d"),
    bond: V({ 20: 1.2, 25: 1.4, 30: 1.5, 35: 1.7 }, "IS 456", "26.2.1.1", "design bond stress for plain bars in tension; 1.6 times for ribbed bars"),
    // loads
    live: V({ room: 2, wet: 2, common: 3, balcony: 3, terrace: 1.5, stair: 3, roof: 0.75 }, "IS 875 (Part 2)", "Table 1", "kN/m²"),
    finish: V({ room: 1.5, wet: 3.5, common: 1.5, balcony: 1.5, terrace: 2.5 }, "practice", "", "floor finish; sunk or filled bath floor; terrace waterproofing, kN/m²"),
    partition: V({ share: 1 / 3, least: 1 }, "IS 875 (Part 2)", "3.1.2", "a light partition as an even load: a third of its weight per metre, at least 1 kN/m²"),
    // earthquake and wind
    zone: V({ II: 0.1, III: 0.16, IV: 0.24, V: 0.36 }, "IS 1893 (Part 1)", "Table 3"), importance: V(1, "IS 1893 (Part 1)", "Table 8"), R: V(5, "IS 1893 (Part 1)", "Table 9", "special moment resisting frame"),
    saG: V(2.5, "IS 1893 (Part 1)", "6.4.2", "the highest value of the curve, for any soil"), liveInMass: V(0.25, "IS 1893 (Part 1)", "Table 10", "share of floor live load up to 3 kN/m²"), accidental: V(0.05, "IS 1893 (Part 1)", "7.8.2", "eccentricity, of the building's width"),
    crackedBeam: V(0.35, "IS 1893 (Part 1)", "6.4.3.1"), crackedColumn: V(0.7, "IS 1893 (Part 1)", "6.4.3.1"), drift: V(0.004, "IS 1893 (Part 1)", "7.11.1.1", "storey drift / storey height"),
    openGround: V(2.5, "IS 1893 (Part 1)", "7.10", "columns and beams of an open ground storey. The 2016 edition also asks for walls or braces in it: the engineer must decide"),
    windK: V({ k1: 1, k2: 1, k3: 1, kd: 0.9, ka: 0.9, kc: 0.9, cf: 1.3 }, "IS 875 (Part 3)", "6 and 7"),
    // concrete members
    minBeam: V(0.24, "IS 13920", "6.2.1", "times √fck / fy"), maxBeam: V(0.025, "IS 13920", "6.2.2"), minBeamWidth: V(200, "IS 13920", "6.1.2", "mm"), overstrength: V(1.4, "IS 13920", "6.3.3", "beam capacity in shear design; also column / beam strength, 7.2.1"),
    beamHoop: V({ d: 4, bar: 6, most: 100 }, "IS 13920", "6.3.5", "closest of d/4, 6 × smallest main bar, 100 mm; for 2d from each support, d/2 elsewhere"),
    columnLeast: V({ size: 300, beamBars: 20 }, "IS 13920", "7.1.1", "mm; 20 × the largest beam bar passing through"), columnSteel: V({ min: 0.008, max: 0.04 }, "IS 456", "26.5.3.1"),
    columnHoop: V({ side: 4, bar: 6, most: 100, a: 0.18, b: 0.05 }, "IS 13920", "8.1", "closest of side/4, 6 × smallest bar, 100 mm; hoop area"),
    slabMin: V(0.0012, "IS 456", "26.5.2.1", "of the gross section, ribbed bars"), slabSpacing: V({ main: 300, tie: 450 }, "IS 456", "26.3.3", "mm, also 3d and 5d"),
    tauMax: V({ 20: 2.8, 25: 3.1, 30: 3.5, 35: 3.7 }, "IS 456", "Table 20", "N/mm²"), punch: V(0.25, "IS 456", "31.6.3.1", "times √fck"),
    spanDepth: V({ simple: 20, continuous: 26 }, "IS 456", "23.2.1"), maxSoilUp: V(1.25, "IS 1893 (Part 1)", "Table 1", "allowed rise in soil pressure with wind or earthquake; depends on the soil"),
    cover: V({ footing: 50, column: 40, beam: 25, slab: 20, stair: 20, tank: 40 }, "IS 456", "26.4", "mm; for moderate exposure"), coverSevere: V({ footing: 50, column: 45, beam: 45, slab: 45, stair: 45, tank: 50 }, "IS 456", "Table 16", "mm; for severe exposure"),
    // tanks, stairs, planning
    septic: V([[5, 1.5, 0.75, 1.05], [10, 2, 0.9, 1.4], [15, 2, 0.9, 2], [20, 2.3, 1.1, 1.8]], "IS 2470 (Part 1)", "Table 1", "people, length, breadth, liquid depth in metres, cleaned every 2 years"), waterPerPerson: V(135, "NBC", "Part 9", "litres a day"),
    riser: V(190, "NBC", "Part 4", "mm, the most in a home"), tread: V(250, "NBC", "Part 4", "mm, the least in a home"), flight: V(900, "NBC", "Part 4", "mm, the least width in a home"), headroom: V(2200, "NBC", "Part 4", "mm"), doorHeight: V(2000, "NBC", "Part 3", "mm"), roomHeight: V(2750, "NBC", "Part 3", "mm, the least clear height of a room"),
};
const val = (k) => CODES[k].value;
/** Development length in tension, as a multiple of the bar's diameter (ribbed bars). */
const devLength = (fy, fck) => (0.87 * fy) / (4 * val("bond")[fck] * 1.6);
module.exports = { CODES, val, devLength };
