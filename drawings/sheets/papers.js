/** Sheets 19 to 21: quantities, the calculations in brief, and the check report with the engineer's page. */
const U = require("../model/units");
const { C, L } = require("../drawing/sheet");
const { CODES, val } = require("../codes");
const { A, sheet, len } = require("./frame");
const n0 = (v) => Math.round(v).toLocaleString("en-IN"), n1 = (v) => v.toFixed(1), head = (s, x, y, t) => s.text(x, y, t, { h: 3.2, font: "B", c: C.navy });

function quantities(md, r, q) {
    const s = sheet(md, "Quantities"); s.scaleText = "None";
    const x1 = A.x0 + 3, x2 = 186;
    head(s, x1, 278, "What to buy");
    let y = s.table(x1, 274, [56, 26, 22, 28, 32], [["Item", "Net", "Extra", "Order", "For"], ...q.items.map((i) => [i.item, `${i.unit === "cu m" ? n1(i.net) : n0(i.net)} ${i.unit}`, `${i.extra}%`, `${i.unit === "cu m" ? n1(i.order) : n0(i.order)} ${i.unit}`, i.note || "bending and cutting"])], { al: "lrrr" });
    y = s.para(x1, y - 5, "\"Extra\" allows for cutting and waste. Everything else on this sheet is net.", 160, { h: 2.1, c: C.grey });
    head(s, x1, y - 6, "Brickwork, plaster and digging");
    y = s.table(x1, y - 10, [98, 66], [["Item", "Amount"], ["Brick walls 9\" thick, above the plinth", `${n1(q.brick9)} cu m`], ["Brick walls 4½\" thick, with the parapet", `${n1(q.brick4)} cu m`], ["Brick walls between the plinth beam and the floor", `${n1(q.below)} cu m`], ["Plaster inside, walls and ceilings", `${n0(q.plaster.inside)} sq m`], ["Plaster outside", `${n0(q.plaster.outside)} sq m`], ["Floor finish, all floors", `${n0(q.floor)} sq m`], ["Plain concrete under footings and tanks", `${n1(q.bed)} cu m`], ["Plain concrete floor on the ground, 4\"", `${n1(q.flooring)} cu m`], ["Digging for footings and tanks", `${n0(q.dig)} cu m`]], { al: "lr" });
    head(s, x2, 278, "Concrete and steel by member");
    const names = { "Floor and roof beams": ["Floor beams", "Roof beams", "Secondary beams"], Slabs: ["Floor slabs", "Roof slab"], Tanks: ["Water sump", "Septic tank"] };
    const rows = Object.entries(q.concrete).map(([k, v]) => { const st = (names[k] || [k]).reduce((t, p) => t + (q.steelBy[p] || 0), 0); return [k, n1(v), n0(st), v ? n0(st / v) : "-"]; });
    let z = s.table(x2, 274, [70, 28, 28, 32], [["Member", "Concrete, cu m", "Steel, kg", "kg in each cu m"], ...rows, ["Total", n1(q.concreteTotal), n0(q.steelKg), n0(q.steelKg / q.concreteTotal)]], { al: "lrrr", bold: [rows.length + 1] });
    head(s, x2, z - 9, "Steel by size");
    const ds = Object.keys(q.steel).map(Number).sort((a, b) => a - b);
    z = s.table(x2, z - 13, [38, 40, 40, 40], [["Bar", "Length, m", "Weight, kg", "12 m bars, about"], ...ds.map((d) => { const m = (q.steel[d] * 162.2) / (d * d); return [`T${d}`, n0(m), n0(q.steel[d]), n0(Math.ceil(m / 12))]; }), ["Total", "", n0(q.steelKg), ""]], { al: "lrrr", bold: [ds.length + 1] });
    const area = md.building.width * md.building.depth * md.floors.length;
    s.notes(x2, z - 10, 158, "Notes", [
        `Measured from the same model as the drawings: ${q.bars.length} kinds of bar, each with its length and number. The full bar list is in the spreadsheet that comes with this set.`,
        `Steel is ${q.perSqft.steel.toFixed(1)} kg and concrete ${q.perSqft.concrete.toFixed(2)} cu ft for each sq ft of floor (${n0(U.sqft(area))} sq ft, all floors).`,
        "Not included: compound wall, gate, sunshades, lofts, lift pit, waterproofing, pipes, wiring, doors, windows and tiles.",
        "Brick count is for 9 x 4½ x 3 inch bricks with mortar. Blocks need a different count.",
        "Order steel only from the signed set: the engineer may change it.",
    ]);
    return s;
}

function calculations(md, r) {
    const s = sheet(md, "Calculation summary"); s.scaleText = "None";
    const I = r.a.info, B = md.basis, f = len(md), x1 = A.x0 + 3, x2 = 182, z = Math.PI;
    head(s, x1, 278, "Loads and sway");
    const lv = r.a.levels.filter((l) => l.slab);
    let y = s.table(x1, 274, [62, 42, 58], [["Item", "Value", "How"],
        ["Dead load", `${n0(I.total.D)} kN`, "concrete 25, brick 19 kN/m³, finishes"], ["Live load", `${n0(I.total.L)} kN`, "rooms 2, passages 3, terrace 1.5 kN/m²"], ["Pushed back by the footings", `${n0(I.react)} kN`, "must equal the two above"],
        ["Weight that shakes", `${n0(I.W)} kN`, "dead load and a quarter of live load"], ["Earthquake share of weight", I.Ah.toFixed(3), `Z ${val("zone")[B.zone]}, I ${val("importance")}, R ${val("R")}, Sa/g ${val("saG")}`], ["Earthquake push at the base", `${n0(I.Vb)} kN`, lv.map((l) => `${l.name.replace(" floor", "")} ${n0(I.Q[l.id])}`).join(", ")],
        ["Wind pressure", `${I.pd.toFixed(2)} kN/m²`, `${B.wind} m/s; push ${n0(Object.values(I.wind).reduce((t, w) => t + w[0], 0))} kN across, ${n0(Object.values(I.wind).reduce((t, w) => t + w[1], 0))} kN front to back`], ["Greatest lean of a storey", `${(1000 * I.drift).toFixed(1)} mm in a metre`, "4 is the most allowed"]], { al: "lr" });
    head(s, x1, y - 8, "Slabs and stair");
    const T = r.slabs.types;
    y = s.table(x1, y - 12, [16, 50, 24, 36, 36], [["Mark", "Worst panel", "Bending, kNm/m", "Steel needed / given, mm²/m", "Span / depth, allowed"], ...T.map((t) => { const w = t.worst, k = t.slimmest; return [t.mark, `${w.lx.toFixed(2)} x ${w.ly.toFixed(2)} m, ${w.w.toFixed(1)} kN/m²`, n1(Math.max(w.Mn, w.Mp)), `${n0(w.need)} / ${n0(t.given)}`, `${n1(k.ratio)}, ${n1(k.max)}`]; }), ...(r.stair ? [["Stair", `${r.stair.L.toFixed(2)} m, ${r.stair.w.toFixed(1)} kN/m²`, n1(r.stair.M), `${n0(r.stair.need)} / ${n0(r.stair.given)}`, `${n1(r.stair.ratio)}, ${n1(r.stair.max)}`]] : [])], { al: "llrrr" });
    head(s, x1, y - 8, "Columns");
    y = s.table(x1, y - 12, [14, 28, 26, 24, 24, 24, 22], [["Mark", "Size", "Greatest load, kN", "Steel, %", "Used, of 1.00", "Column / beam strength", "Joint, of 1.00"], ...r.columns.marks.map((c) => [c.mark, `${f(c.b)} x ${f(c.d)}`, n0(c.P), c.pct.toFixed(2), c.use.toFixed(2), c.ratio > 50 ? "-" : n1(c.ratio), c.joint.toFixed(2)])], { al: "llrrrrr" });
    head(s, x2, 278, "Beams");
    let q = s.table(x2, 274, [15, 25, 21, 21, 21, 31, 28], [["Mark", "Size", "Bending at column, kNm", "Bending in span, kNm", "Shear, kN", "Steel needed / given at the worst place, mm²", "Span / depth, allowed"], ...r.beams.marks.map((b) => { const top = b.top.need / b.top.A >= b.bot.need / b.bot.A ? b.top : b.bot; return [b.mark, `${f(b.b)} x ${f(b.D)}`, b.sec ? "-" : n0(b.hog), n0(b.sag), n0(b.V), `${n0(top.need)} / ${n0(top.A)}`, `${n1(b.spanDepth)}, ${n1(b.spanDepthMax)}`]; })], { al: "llrrrrr" });
    q = s.notes(x2, q - 9, 162, "How it was worked out", [
        "Beams and columns are one three-dimensional frame, fixed at the footings. Each floor slab moves as one piece. Beams count for 35% and columns for 70% of their full stiffness, because concrete cracks.",
        `Slab loads go to the beams along 45° lines, wall loads to the beam under them. ${r.a.beams.filter((b) => b.type === "sec").length} secondary beams rest on others and hand their end loads on.`,
        "26 load cases at failure: 1.5 (dead + live); 1.2 (dead + live ± sideways); 1.5 (dead ± sideways); 0.9 dead ± 1.5 sideways, for earthquake and wind each way, the earthquake also pushed 5% off centre.".replace("26", String(1 + 6 * 2 * 3)),
        ...(B.openGround ? ["Columns of the open ground floor carry 2.5 times the earthquake bending."] : []),
        "Column strength is worked out for bending both ways together. Links near the joints, and the check that columns are stronger than beams, follow IS 13920.",
        "Footings: soil pressure at the worst corner, bending at the column face, shear at one depth away, punching at half a depth away.",
        ...r.tried.slice(0, 5).map((t) => `Tried and changed: ${t}`),
    ]);
    if (Object.keys(r.tanks).length && q > 60) { head(s, x2, q - 4, "Tanks"); s.table(x2, q - 8, [40, 34, 44, 44], [["Tank", "Holds, litres", "Walls needed / given, mm²/m", "Cover needed / given, mm²/m"], ...Object.values(r.tanks).map((t) => [t.name, n0(t.litres), `${n0(t.need)} / ${n0(t.given)}`, `${n0(t.Ac)} / ${n0(t.coverGiven)}`])], { al: "lrrr" }); }
    return s;
}

/** The code values in plain words, for the engineer to tick. */
const SAY = {
    gammaC: "Safety factor, concrete", gammaS: "Safety factor, steel", Es: "Steel stiffness, N/mm²", Ec: ["Concrete stiffness, N/mm²", (v) => `${v} √fck`], unitRCC: "Concrete weight, kN/m³", unitPCC: "Plain concrete, kN/m³", unitBrick: "Brickwork, kN/m³", plaster: "Plaster, both faces, kN/m²", unitSoil: "Soil weight, kN/m³", ultStrain: "Concrete strain at failure",
    xuMax: ["Limit of neutral axis / d", (v, md) => v[md.basis.fy]], bond: ["Bond stress, plain bars", (v, md) => v[md.basis.fck]], live: ["Live load, rooms / passages", (v) => `${v.room} / ${v.common}`], finish: ["Floor finish, kN/m²", (v) => v.room], partition: ["Partition, share of weight", () => "1/3"], zone: ["Earthquake zone factor", (v, md) => v[md.basis.zone]], importance: "Importance factor", R: "Response reduction factor", saG: "Sa/g, highest on the curve", liveInMass: "Live load that shakes, share", accidental: "Off-centre push, of width", crackedBeam: "Beam stiffness, cracked", crackedColumn: "Column stiffness, cracked", drift: "Greatest storey drift", openGround: "Open ground storey factor", windK: ["Wind, cf / kd / ka / kc", (v) => `${v.cf} / ${v.kd} / ${v.ka} / ${v.kc}`],
    minBeam: ["Least beam steel, of bd", (v) => `${v} √fck/fy`], maxBeam: "Most beam steel, of bd", minBeamWidth: "Least beam width, mm", overstrength: "Column over beam strength", beamHoop: ["Beam links near ends", () => "d/4, 6φ, 100"], columnLeast: ["Least column side, mm", (v) => v.size], columnSteel: ["Column steel, least / most", (v) => `${v.min} / ${v.max}`], columnHoop: ["Column links near ends", () => "b/4, 6φ, 100"], slabMin: "Least slab steel, of bD", slabSpacing: ["Widest slab bars, mm", (v) => `${v.main} / ${v.tie}`], tauMax: ["Greatest shear, N/mm²", (v, md) => v[md.basis.fck]], punch: ["Punching shear, N/mm²", (v) => `${v} √fck`], spanDepth: ["Span / depth, end / inside", (v) => `${v.simple} / ${v.continuous}`], maxSoilUp: "Soil rise, wind or quake", cover: ["Cover, footing / column / beam", (v) => `${v.footing} / ${v.column} / ${v.beam}`], coverSevere: ["Cover in severe exposure", (v) => `${v.footing} / ${v.column} / ${v.beam}`], septic: ["Septic tank for 10 people, m", (v) => v[1].slice(1).join(" x ")], waterPerPerson: "Water, litres a person a day", riser: "Highest riser, mm", tread: "Least tread, mm", flight: "Least flight width, mm", headroom: "Least headroom, mm", doorHeight: "Least door height, mm", roomHeight: "Least room height, mm",
};
/** Drawn last, on the last sheet, once every check has run. */
function review(s, md, checks) {
    const bad = checks.filter((c) => c.result === "fail"), warn = checks.filter((c) => c.result === "warning"), ok = checks.filter((c) => c.result === "pass"), x1 = A.x0 + 3, x2 = 186, h = 2;
    s.scaleText = "None";
    head(s, x1, 278, "Checks made by the software");
    s.text(x1, 273, `${ok.length} passed, ${warn.length} need attention, ${bad.length} failed. These checks do not replace the engineer's.`, { h: 2.1, c: C.grey });
    const first = [...bad, ...warn], shown = first.slice(0, 12);
    let y = s.table(x1, 270, [46, 105, 17], [["Needs attention", "Why", "Sheet"], ...shown.map((c) => [c.name, c.message, c.sheet]), ...(first.length > shown.length ? [["And others", `${first.length - shown.length} more are in the app's check list.`, ""]] : [])], { h, rh: 4.4 });
    const rh = Math.max(3.5, Math.min(4.4, (y - 4 - A.y0) / (ok.length + 1.2)));
    y = s.table(x1, y - 3, [58, 93, 17], [["Passed", "Found", "Sheet"], ...ok.map((c) => [c.name, c.message, c.sheet])], { h, rh, one: true });
    head(s, x2, 278, "For the engineer to confirm");
    s.para(x2, 273, "Values used from the codes, taken from general practice without the clause open in front. Check each against the current edition.", 158, { h: 2.1, c: C.grey });
    const short = (c) => (c.code === "practice" ? "practice" : `${c.code.replace("IS 875 (Part ", "875-").replace("IS 1893 (Part 1)", "1893").replace("IS 2470 (Part 1)", "2470").replace("IS ", "").replace(")", "")}, ${c.clause}`);
    const rows = Object.entries(CODES).map(([k, c]) => { const q = SAY[k], [t, fn] = Array.isArray(q) ? q : [q || k, (v) => v]; return [t, String(fn(c.value, md)), short(c), c.verifiedBy ? "yes" : ""]; }), half = Math.ceil(rows.length / 2), W = [36, 19, 18, 5];
    let z = Math.min(...[0, 1].map((i) => s.table(x2 + i * 80, 265, W, [["Value", "Used", "Where", ""], ...rows.slice(i * half, (i + 1) * half)], { h, rh: 4.2, one: true })));
    const eds = [...new Set(Object.values(CODES).filter((c) => c.edition).map((c) => `${c.code}: ${c.edition}`))].join("; ");
    z = s.para(x2, z - 4, `Editions: ${eds}. The last column is for the engineer's tick.`, 158, { h, c: C.grey });
    z = s.notes(x2, z - 6, 158, "Questions for the engineer", [
        "IS 1893 (Part 1) had a new edition notified in 2025; its standing was not confirmed. This set uses the 2016 edition. Which one applies here?",
        ...(md.basis.openGround ? ["Is the open ground floor acceptable with stronger columns alone, or are walls or braces needed?"] : []),
        "Is the soil capacity right for this plot, and does the founding depth reach firm ground?",
        ...(md.stair && md.stair.toTerrace ? ["Is the stair room acceptable as brick walls on the roof beams, or should the columns go up?"] : []),
        "Do your own results for the most loaded column, footing and beam agree with the calculation sheet?",
    ], { h: 2 });
    // the page the engineer signs
    const top = Math.min(z - 4, 80), b0 = A.y0 + 1;
    s.rect(x2, b0, x2 + 158, top, { w: 0.4 });
    s.text(x2 + 3, top - 5.5, "Engineer's review", { h: 2.6, font: "B", c: C.navy });
    ["Accepted as drawn", "Accepted with the changes marked", "Not accepted: design again"].forEach((t, i) => { const y0 = top - 12 - i * 5.6; s.rect(x2 + 3, y0 - 0.6, x2 + 6, y0 + 2.4, { w: L.edge }); s.text(x2 + 8, y0, t, { h: 2.1 }); });
    s.text(x2 + 70, top - 5.5, "Remarks", { h: 2.1, c: C.grey }); for (let q = top - 12; q > b0 + 3; q -= 6) s.line(x2 + 70, q, x2 + 154, q, { w: L.thin, c: C.light });
    if (y < A.y0 - 1 || top - b0 < 24) s.problems = [...(s.problems || []), "the check sheet is too full"];
}
module.exports = { quantities, calculations, review };
