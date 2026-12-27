/**
 * The drawing engine: a building model in; drawings, checks, quantities and calculations out.
 *
 *   const { generate, fit } = require("./drawings");
 *   const { model } = fit(housePlan, options);        // from a plan the app drew
 *   const { pdf, dxf, checks, … } = await generate(model);
 *
 * It knows nothing of the web, the database or users. The same model and the same VERSION give
 * the same drawings. When a check fails there is no PDF: `blocked` is true and `checks` says why.
 */
const { validate, SCHEMA } = require("./model/validate");
const { design } = require("./design");
const { quantities } = require("./quantities");
const { build } = require("./sheets");
const { cabinOf } = require("./sheets/house");
const { review } = require("./sheets/papers");
const checks = require("./checks");
const { val, devLength, CODES } = require("./codes");
const { Refused } = require("./model/errors");
const { fit } = require("./fit");

/** Raise this with every change that can move a line or a number. */
const VERSION = "1.0.0";

function prepare(raw, ready) {
    const model = validate(raw), d = ready || design(model);
    const r = { ...d, covers: val(model.basis.exposure === "severe" ? "coverSevere" : "cover"), ld: devLength(model.basis.fy, model.basis.fck), cabin: cabinOf(model) };
    const q = quantities(model, r), sheets = build(model, r, q), list = checks.run(model, r, sheets);
    review(sheets[sheets.length - 1], model, list);
    return { model, r, q, sheets, checks: list };
}
/** The numbers behind the drawings, as plain data. */
function calculations(model, r) {
    const pick = (o, ks) => Object.fromEntries(ks.map((k) => [k, o[k]]));
    return {
        loads: r.a.info, tried: r.tried,
        slabs: r.slabs.types.map((t) => ({ ...pick(t, ["mark", "bar", "spacing", "given", "panels"]), need: t.worst.need })),
        beams: r.beams.marks.map((b) => ({ ...pick(b, ["mark", "b", "D", "hog", "sag", "V", "span", "spanDepth", "spanDepthMax", "links"]), top: pick(b.top, ["n", "p", "A", "need", "Mr"]), bot: pick(b.bot, ["n", "p", "A", "need", "Mr"]) })),
        columns: r.columns.marks.map((c) => pick(c, ["mark", "b", "d", "bars", "pct", "P", "use", "ratio", "joint", "links", "cols"])),
        footings: r.foot.marks.map((k) => pick(k, ["mark", "type", "b", "l", "D", "gross", "net", "need", "tv", "tc", "vp", "tp", "bar", "cols"])),
        stair: r.stair, tanks: r.tanks,
        codes: Object.entries(CODES).map(([id, c]) => ({ id, ...c })),
    };
}
/** The finished files of a prepared set. `only: "arch"` leaves the structural sheets out. */
async function filesOf(p, only) {
    const sheets = only ? p.sheets.filter((s) => s.kind === only) : p.sheets, m = p.model;
    return {
        pdf: await require("./drawing/pdf").pdf(sheets, { title: `${m.project.name || "Residence"}, ${only ? "house plans" : "drawing set"}`, author: m.firm.name || "Bricks Agent", date: new Date(`${m.project.date}T00:00:00Z`) }),
        dxf: require("./drawing/dxf").dxf(sheets),
    };
}

async function generate(raw, { preview = false, ready = null } = {}) {
    const p = prepare(raw, ready), { model, r, q, sheets, checks: list } = p, blocked = list.some((c) => c.result === "fail");
    const svgs = () => { const { svg } = require("./drawing/svg"); return sheets.map((s) => ({ no: s.no, title: s.title, kind: s.kind, svg: svg(s) })); };
    const base = { version: VERSION, model, checks: list, blocked, sheets: sheets.map((s) => ({ no: s.no, title: s.title, kind: s.kind, scale: s.scaleText })), quantities: { ...q, cft: undefined }, calculations: calculations(model, r), pdf: null, dxf: null, ...(preview ? { previews: svgs() } : {}) };
    if (blocked) return base;
    return Object.assign(base, await filesOf(p));
}
module.exports = { generate, prepare, filesOf, calculations, fit, validate, Refused, VERSION, SCHEMA };
