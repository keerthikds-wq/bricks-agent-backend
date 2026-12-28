/**
 * Making a drawing set off the main thread: designing and drawing take seconds, and more on a
 * small server. One at a time; the rest wait their turn.
 *
 *   drawInWorker({ plan, opts }, onStep) → { status, …, files: [{ kind, data }] }
 *
 * The worker knows nothing of the database. It answers with plain data, or says why not.
 */
const { Worker, isMainThread, parentPort, workerData } = require("worker_threads");
// A set takes about 25 s of full processor time; a small host gives a part of one, so it may need minutes.
const MAX_MS = 14 * 60 * 1000;

if (!isMainThread && workerData && workerData.drawing) work(workerData.drawing).catch((e) => parentPort.postMessage({ done: { status: "failed", message: "", error: String(e.stack || e).slice(0, 2000) } }));

async function work({ plan, opts }) {
    const zlib = require("zlib"), E = require("../drawings"), step = (s) => parentPort.postMessage({ step: s }), plain = (o) => JSON.parse(JSON.stringify(o));
    try {
        step("design");
        const k = E.fit(plan, opts);
        step("draw");
        const p = E.prepare(k.model, k.design), failed = p.checks.filter((c) => c.result === "fail");
        const out = { status: failed.length ? "blocked" : "ready", engine: E.VERSION, building: plain(p.model), checks: plain(p.checks), sheets: p.sheets.map((s) => ({ no: s.no, title: s.title, kind: s.kind, scale: s.scaleText })), files: [] };
        if (!failed.length) {
            const { bars, cft, ...q } = p.q;
            Object.assign(out, { quantities: plain(q), calculations: plain(E.calculations(p.model, p.r)), summary: summary(p) });
            step("files");
            const all = await E.filesOf(p), house = await E.filesOf(p, "arch");
            const add = (kind, d) => { const b = Buffer.from(d); out.files.push({ kind, size: b.length, data: zlib.gzipSync(b) }); };
            add("house.pdf", house.pdf); add("house.dxf", house.dxf); add("full.pdf", all.pdf); add("full.dxf", all.dxf); add("quantities.csv", csv(p));
        }
        parentPort.postMessage({ done: out });
    } catch (e) {
        if (!e.code || !e.message) throw e;
        parentPort.postMessage({ done: { status: "refused", code: e.code, message: e.message } });
    }
}
function summary({ model: m, r, q }) {
    const U = require("../drawings/model/units"), f = (v) => U.len(v, m.units);
    return {
        plot: `${f(m.plot.width)} x ${f(m.plot.depth)}`, building: `${f(m.building.width)} x ${f(m.building.depth)}`, floors: m.floors.length,
        rooms: Object.fromEntries(m.floors.flatMap((fl) => fl.rooms.map((x) => [`${fl.label}: ${x.name}`, `${f(x.x1 - x.x0)} x ${f(x.y1 - x.y0)}`]))),
        soil: `${m.basis.sbc} kN/m², ${m.basis.soil}`, zone: m.basis.zone, columns: r.columns.marks.map((c) => `${f(c.b)} x ${f(c.d)}, ${c.cols.length} no.`).join("; "),
        footings: r.foot.placed.length, steel_kg: Math.round(q.steelKg), concrete_cum: Math.round(q.concreteTotal * 10) / 10, steel_per_sqft: q.perSqft.steel, area_sqft: Math.round(U.sqft(m.building.width * m.building.depth) * m.floors.length),
    };
}
/** The quantities and every bar, for a spreadsheet. */
function csv({ model: m, q }) {
    const { steelIn } = require("../drawings/quantities");
    // a cell that starts like a formula must not run as one
    const cell = (v) => { let s = String(v ?? ""); if (/^[=+\-@\t\r]/.test(s) && typeof v !== "number") s = `'${s}`; return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
    const rows = [["Quantities", m.project.name], ["For the engineer's review. Order steel only from the signed set."], [], ["Item", "Net", "Unit", "Extra %", "Order", "Note"], ...q.items.map((i) => [i.item, round(i.net), i.unit, i.extra, round(i.order), i.note]), [], ["Member", "Concrete, cu m", "Steel, kg"], ...Object.keys(q.concrete).map((k) => [k, round(q.concrete[k], 2), round(steelIn(q, k))]), [], ["Bar list"]];
    const keys = q.bars.length ? Object.keys(q.bars[0]) : [];
    rows.push(keys, ...q.bars.map((b) => keys.map((k) => (typeof b[k] === "number" ? round(b[k], 2) : b[k]))));
    return `\uFEFF${rows.map((r) => r.map(cell).join(",")).join("\r\n")}\r\n`;
}
const round = (v, n = 1) => Math.round(v * 10 ** n) / 10 ** n;

let line = Promise.resolve();
function drawInWorker(drawing, onStep = () => {}) {
    const run = () => new Promise((resolve) => {
        let over = false, timer = null;
        const end = (v) => { if (over) return; over = true; clearTimeout(timer); resolve(v); };
        let w;
        try { w = new Worker(__filename, { workerData: { drawing }, resourceLimits: { maxOldGenerationSizeMb: 320 } }); } catch (e) { return end({ status: "failed", error: e.message }); }
        timer = setTimeout(() => { end({ status: "failed", error: "took too long" }); w.terminate(); }, MAX_MS);
        w.on("message", (m) => { if (m.step) onStep(m.step); if (m.done) { end(m.done); w.terminate(); } });
        w.once("error", (e) => end({ status: "failed", error: e.message }));
        w.once("exit", () => end({ status: "failed", error: "stopped" }));
    });
    const mine = line.then(run, run);
    line = mine.catch(() => {});
    return mine;
}
module.exports = { drawInWorker, csv };
