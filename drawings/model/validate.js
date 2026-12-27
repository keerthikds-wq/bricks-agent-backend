/**
 * Whatever comes in is checked again here before a line is drawn: shape, sizes, counts, and
 * whether it is a building this engine can design at all. Text is cleaned, unknown keys are
 * dropped. A wrong model gets a plain reason (Refused), never a half-drawn sheet.
 */
const U = require("./units");
const { Refused } = require("./errors");
const { clean } = require("../drawing/sheet");
const { MAX_SPAN } = require("./grid");

const SCHEMA = 1;
/** A step for each change of the schema: MIGRATE[1] turns a version 1 model into version 2. */
const MIGRATE = {};
const ZONES = ["II", "III", "IV", "V"], EXPOSURE = ["mild", "moderate", "severe"], FACING = ["North", "South", "East", "West", "North-East", "North-West", "South-East", "South-West"];
const WALLS = ["ext", "stair", "int", "rail"], SWINGS = ["+", "-", "open", "slide", "lift"];

function validate(raw) {
    const bad = (m) => { throw new Refused("MODEL", m); };
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) bad("The building's details are missing.");
    let v = raw.schema;
    if (!Number.isInteger(v) || v < 1 || v > SCHEMA) bad("These building details are from a different version of the app.");
    while (v < SCHEMA) { raw = MIGRATE[v](raw); v++; }
    const int = (x, name, lo, hi) => { if (!Number.isInteger(x) || x < lo || x > hi) bad(`${name} is missing or not a workable size.`); return x; };
    const num = (x, name, lo, hi) => { if (typeof x !== "number" || !(x >= lo && x <= hi)) bad(`${name} should be between ${lo} and ${hi}.`); return x; };
    const one = (x, name, list) => { if (!list.includes(x)) bad(`${name} should be one of: ${list.join(", ")}.`); return x; };
    const list = (x, name, max, min = 0) => { if (!Array.isArray(x) || x.length < min || x.length > max) bad(`${name}: expected ${min} to ${max}.`); return x; };
    const FT = U.feet(1);
    const p = raw.project || {}, pl = raw.plot || {}, b = raw.building || {}, lv = raw.levels || {}, ba = raw.basis || {}, sb = pl.setbacks || {};
    const W = int(b.width, "The building's width", 10 * FT, 100 * FT), D = int(b.depth, "The building's depth", 10 * FT, 150 * FT);
    const rect = (r, name) => {
        const q = { x0: int(r && r.x0, name, 0, W), y0: int(r && r.y0, name, 0, D), x1: int(r && r.x1, name, 0, W), y1: int(r && r.y1, name, 0, D) };
        if (q.x1 <= q.x0 || q.y1 <= q.y0) bad(`${name} has no size.`);
        return q;
    };
    const date = (d) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(d || "") || isNaN(Date.parse(d))) bad("The date is missing."); return d; };
    const plot = {
        width: int(pl.width, "The plot's width", W, 200 * FT), depth: int(pl.depth, "The plot's depth", D, 300 * FT), facing: one(pl.facing, "The road side", FACING),
        roadWidth: pl.roadWidth == null ? null : int(pl.roadWidth, "The road's width", 5 * FT, 200 * FT),
        setbacks: { front: int(sb.front, "The front setback", 0, 200 * FT), rear: int(sb.rear, "The rear setback", 0, 200 * FT), left: int(sb.left, "The left setback", 0, 150 * FT), right: int(sb.right, "The right setback", 0, 150 * FT) },
    };
    const levels = { plinth: int(lv.plinth, "The plinth", 0, 5 * FT), storey: int(lv.storey, "The floor height", 9 * FT, 13 * FT), headroom: int(lv.headroom, "The stair cabin's height", 7 * FT, 10 * FT), parapet: int(lv.parapet, "The parapet", 2 * FT, 5 * FT) };

    const floors = list(raw.floors, "Floors", 12, 1).map((f, i) => {
        const L = clean(f && f.label, 40) || `Floor ${i}`;
        return {
            label: L,
            rooms: list(f.rooms, `${L}: rooms`, 40, 1).map((r) => ({ name: clean(r && r.name, 30) || "Room", type: clean(r && r.type, 20), ...rect(r, `${L}: a room`) })),
            walls: list(f.walls, `${L}: walls`, 200, 1).map((w) => ({ ...rect(w, `${L}: a wall`), kind: one(w.kind, `${L}: a wall's kind`, WALLS) })),
            doors: list(f.doors, `${L}: doors`, 60).map((d) => ({ mark: clean(d && d.mark, 6), ...rect(d, `${L}: a door`), along: one(d.along, "A door's direction", ["x", "y"]), swing: one(d.swing, "A door's swing", SWINGS), hinge: d.hinge ? 1 : 0 })),
            windows: list(f.windows, `${L}: windows`, 60).map((d) => ({ mark: clean(d && d.mark, 6), ...rect(d, `${L}: a window`), along: one(d.along, "A window's direction", ["x", "y"]) })),
        };
    });
    // ── outside what this engine can design ──
    const no = (code, m) => { throw new Refused(code, m); };
    if (floors.length > 4) no("FLOORS", `This has ${floors.length} floors. The drawing set covers up to ground + 3; a taller building needs a structural engineer's own design from the start.`);
    if (raw.basement) no("BASEMENT", "Basements are not covered: they need earth-retaining walls and waterproofing designed by an engineer.");
    if (raw.sloping) no("SLOPE", "Sloping sites are not covered: footings at different levels need an engineer's own design.");
    const fnd = int(ba.founding, "The founding depth", 3 * FT, 12 * FT), sbc = num(ba.sbc, "The soil's safe capacity (kN/m²)", 1, 600);
    if (sbc < 80) no("SOIL", `A safe soil capacity of ${sbc} kN/m² is too weak for separate footings. Such soil may need a raft or piles: ask a structural engineer.`);

    const G = raw.grid || {}, lineOf = (l, name, max, size) => {
        const out = list(l, name, 9, 2).map((q) => ({ id: clean(q && q.id, 3), at: int(q && q.at, name, 0, size) }));
        for (let i = 1; i < out.length; i++) {
            if (out[i].at <= out[i - 1].at) bad(`${name} must run in order.`);
        }
        if (new Set(out.map((q) => q.id)).size !== out.length) bad(`${name}: the same name is used twice.`);
        return out;
    };
    if ((raw.grid && raw.grid.skew) || raw.steel || raw.prestressed) no("FRAME", "Only square-cornered concrete frames are covered: not skew grids, steel or prestressed frames.");
    const x = lineOf(G.x, "Grid lines A, B, C", 9, W), y = lineOf(G.y, "Grid lines 1, 2, 3", 9, D);
    const omit = [...new Set(list(G.omit || [], "Left-out columns", 40).map((s) => clean(s, 6)))];
    for (const o of omit) {
        const X = x.findIndex((q) => o.startsWith(q.id)), Y = y.findIndex((q) => X >= 0 && o === x[X].id + q.id);
        if (Y < 0) bad(`There is no grid point ${o}.`);
        if (X === 0 || Y === 0 || X === x.length - 1 || Y === y.length - 1) no("COLUMNS", `The column at ${o} is on the outside wall and can't be left out.`);
    }
    for (const [A, B, nm] of [[x, y, (a, c) => a.id + c.id], [y, x, (a, c) => c.id + a.id]]) for (const line of A) {
        let last = null;
        for (const q of B) {
            if (omit.includes(nm(line, q))) continue;
            if (last && q.at - last.at > MAX_SPAN) no("SPAN", `The beam on line ${line.id} from ${last.id} to ${q.id} would be ${U.ft(q.at - last.at)} long. The most is 6 m (19'-8"): add a column or a wall line.`);
            last = q;
        }
    }
    const size = (c, name) => ({ b: int(c && c.b, name, U.inch(9), U.inch(36)), d: int(c && c.d, name, U.inch(9), U.inch(36)) });
    const cs = raw.columns || {}, columns = { ...size(cs, "The column size"), byLine: {} };
    for (const q of x) if (cs.byLine && Object.prototype.hasOwnProperty.call(cs.byLine, q.id)) columns.byLine[q.id] = size(cs.byLine[q.id], "A column size");
    if (Math.min(columns.b, columns.d, ...Object.values(columns.byLine).flatMap((c) => [c.b, c.d])) < U.inch(11.8)) no("COLUMN_MIN", "Columns must be at least 12\" (300 mm) each way for an earthquake-resistant frame.");

    const openings = {};
    for (const mk of new Set(floors.flatMap((f) => [...f.doors, ...f.windows].map((d) => d.mark)))) {
        const o = raw.openings && Object.prototype.hasOwnProperty.call(raw.openings, mk) ? raw.openings[mk] : null;
        if (!mk || !o) bad(`The door or window mark "${mk}" has no size.`);
        openings[mk] = { name: clean(o.name, 60), w: int(o.w, `${mk}: the width`, FT, 20 * FT), h: int(o.h, `${mk}: the height`, FT, 10 * FT), sill: int(o.sill, `${mk}: the sill`, 0, 9 * FT) };
    }
    let stair = null;
    if (raw.stair) {
        const s = raw.stair;
        stair = { ...rect(s, "The stair"), bay: rect(s.bay || s, "The stair bay"), along: one(s.along, "The stair's direction", ["x", "y"]), flipU: !!s.flipU, flipV: !!s.flipV, flight: int(s.flight, "The stair flight", 2 * FT, 6 * FT), well: int(s.well, "The stair well", 0, 6 * FT), tread: int(s.tread, "The tread", U.inch(6), U.inch(14)), risers: list(s.risers, "Risers", 2, 2).map((q) => int(q, "Risers", 2, 20)), landing: int(s.landing, "The landing", 2 * FT, 8 * FT), toTerrace: !!s.toTerrace };
    }
    const tanks = raw.tanks ? Object.fromEntries(["sump", "septic"].filter((k) => raw.tanks[k]).map((k) => {
        const t = raw.tanks[k], q = {};
        for (const c of ["x0", "y0", "x1", "y1"]) q[c] = int(t[c], `The ${k} tank`, -200 * FT, 300 * FT);
        return [k, { ...q, depth: int(t.depth, `The ${k} tank's depth`, 3 * FT, 15 * FT), liquid: int(t.liquid, `The ${k} tank's water depth`, FT, 14 * FT) }];
    })) : null;
    const firm = raw.firm || {};
    return {
        schema: SCHEMA,
        project: { siteId: clean(p.siteId, 60), name: clean(p.name, 60) || "Residence", client: clean(p.client, 60), address: clean(p.address, 120), drawingNo: clean(p.drawingNo, 30), date: date(p.date), revisions: list(p.revisions, "Revisions", 200, 1).map((r) => ({ rev: clean(r && r.rev, 6), date: date(r && r.date), note: clean(r && r.note, 80) })) },
        plot, building: { width: W, depth: D }, levels, grid: { x, y, omit }, columns, openings, floors, stair,
        lift: raw.lift ? rect(raw.lift, "The lift") : null, tanks,
        basis: {
            fck: one(ba.fck, "The concrete grade", [20, 25, 30, 35]), fy: one(ba.fy, "The steel grade", [415, 500, 550]), sbc, soil: one(ba.soil, "The soil capacity", ["assumed", "tested"]), founding: fnd,
            exposure: one(ba.exposure, "The exposure", EXPOSURE), zone: one(ba.zone, "The earthquake zone", ZONES), wind: num(ba.wind, "The wind speed (m/s)", 33, 60), floorsDesigned: int(ba.floorsDesigned, "The number of floors designed for", 1, 4),
            tankLitres: num(ba.tankLitres, "The roof tank (litres)", 0, 10000), openGround: !!ba.openGround, people: int(ba.people, "The number of people", 1, 60),
        },
        firm: { name: clean(firm.name, 50), address: clean(firm.address, 100), phone: clean(firm.phone, 20) },
        units: raw.units === "metric" ? "metric" : "imperial",
        notes: list(raw.notes || [], "Notes", 200).map((n) => clean(n, 220)),
    };
}
module.exports = { validate, SCHEMA, ZONES };
