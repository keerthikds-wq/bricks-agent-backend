/**
 * The Builder Book — this builder's own numbers, from their own records.
 *
 * A phone assistant can tell anyone what cement "usually" costs. It cannot tell
 * a builder what THEY paid for it last week, what their masons cost a day,
 * what their sites actually came to per square foot, how much cement their
 * brickwork really eats, or how long their slabs really take. That is what
 * this is, and it is what the estimate, the quotation, the budget check and
 * the assistant stand on.
 *
 * ── Derived, never copied ────────────────────────────────────────────────────
 *
 * Like the project timeline (Controller/memory.js), nothing here is stored: it
 * is read from the ledger, wage rates, stock moves and phases every time, so
 * it cannot disagree with them after an edit.
 *
 * ── Every number says where it came from ─────────────────────────────────────
 *
 * Each figure is { value, unit, n, source, since, confidence }:
 *   source "your bills" | "your wage rates" | "your sites" — the builder's own
 *          "market sample" — the shared price feed, when there is no history yet
 *          "typical" — a thumb rule, when there is neither
 * A figure with no history is never presented as the builder's own: quoting the
 * market back as "your rate" would be inventing the one number this exists for.
 */
const LedgerEntry  = require("../Model/LedgerEntry");
const Project      = require("../Model/Project");
const WageRate     = require("../Model/WageRate");
const MaterialMove = require("../Model/MaterialMove");
const PriceTrend   = require("../Model/PriceTrend");
const { classify, normaliseUnit, packOf } = require("./materialMatch");

const DAY = 864e5;
const OUT_STATUSES = ["pending", "settled"];
const LABOUR_CATEGORIES = ["labour_wage", "subcontractor"];
const MIN_PROGRESS = 20;   // a site under 20% done says too little about its final cost

/** A figure and where it came from. */
function fig(value, unit, { n = 0, source, since = null, note = null } = {}) {
    const confidence = !source || /market|typical/.test(source) ? "none" : n >= 6 ? "high" : n >= 3 ? "medium" : "low";
    return { value: round(value), unit, n, source, since: since ? new Date(since).toISOString().slice(0, 10) : null, confidence, ...(note ? { note } : {}) };
}
const round = (v) => (v == null || !isFinite(v) ? null : Math.round(v * 100) / 100);
const median = (xs) => {
    if (!xs.length) return null;
    const s = xs.slice().sort((a, b) => a - b), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** The book's material keys: the bill matcher's buckets, with TMT folded into steel (both per kg). */
const bucketOf = (name) => { const b = classify(name); return b === "tmt_bars" ? "steel" : b; };

/** Built-up area of a site: the area on record is one floor's. */
const builtUp = (p) => (Number(p.area_sqft) || 0) * Math.max(1, Number(p.floors) || 1);

/** How far along a site is, 0–100: done if completed, else its recorded progress. */
const progressOf = (p) => (p.status === "completed" ? 100 : Math.max(0, Math.min(100, Number(p.progress) || 0)));

/* ───────────────────────────── materials ───────────────────────────── */

/**
 * What the builder pays, per material: from the line items on their material
 * bills. A material is quoted in its most common unit; lines in other units
 * are left out (bundles can't be averaged with kilos). Recent first: the median
 * of the last 180 days, else of everything.
 */
async function materialRates(projectIds, { now = Date.now() } = {}) {
    const bills = projectIds.length
        ? await LedgerEntry.find({
            project_id: { $in: projectIds }, is_delete: 0, direction: "out",
            category: "material_bill", status: { $in: OUT_STATUSES },
        }).select("line_items occurred_on party_name project_id").lean()
        : [];
    const groups = new Map();   // material → unit → lines
    for (const b of bills) {
        for (const li of b.line_items || []) {
            const material = bucketOf(li.name);
            if (!material) continue;
            let rate = li.rate_paise ? li.rate_paise / 100 : Number(li.rate) || 0;
            if (!(rate > 0)) continue;
            // "₹9,000 per 1000 bricks" is ₹9 a brick; "₹2,200 a brass" is ₹22 a cft
            const pack = packOf(li.unit);
            if (pack) rate = rate / pack.per;
            const unit = pack ? pack.unit : normaliseUnit(li.unit) || "unit";
            if (!groups.has(material)) groups.set(material, new Map());
            const byUnit = groups.get(material);
            if (!byUnit.has(unit)) byUnit.set(unit, []);
            byUnit.get(unit).push({ rate, at: new Date(b.occurred_on).getTime(), supplier: (b.party_name || "").trim(), project: String(b.project_id) });
        }
    }
    const out = {};
    for (const [material, byUnit] of groups) {
        const [unit, lines] = [...byUnit.entries()].sort((a, b) => b[1].length - a[1].length)[0];
        const recent = lines.filter((l) => now - l.at <= 180 * DAY);
        const use = recent.length >= 2 ? recent : lines;
        const last = lines.slice().sort((a, b) => b.at - a.at)[0];
        const bySupplier = new Map();
        for (const l of use) if (l.supplier) { if (!bySupplier.has(l.supplier)) bySupplier.set(l.supplier, []); bySupplier.get(l.supplier).push(l.rate); }
        const suppliers = [...bySupplier.entries()]
            .map(([name, rs]) => ({ name, rate: round(median(rs)), n: rs.length }))
            .sort((a, b) => a.rate - b.rate);
        out[material] = {
            material, unit,
            rate: fig(median(use.map((l) => l.rate)), `₹/${unit}`, { n: use.length, source: "your bills", since: Math.min(...use.map((l) => l.at)) }),
            last: { rate: round(last.rate), on: new Date(last.at).toISOString().slice(0, 10), supplier: last.supplier || null },
            suppliers: suppliers.slice(0, 3),
            sites: new Set(use.map((l) => l.project)).size,
        };
    }
    return out;
}

/** The shared price feed's latest rate per material — a fallback, labelled as such. */
async function marketRates() {
    const latest = await PriceTrend.aggregate([
        { $match: { region: "national" } },
        { $sort: { recorded_at: -1 } },
        { $group: { _id: "$material", doc: { $first: "$$ROOT" } } },
    ]);
    const out = {};
    for (const { _id, doc } of latest) {
        const key = _id === "tmt_bars" ? "steel" : _id;
        if (out[key] && _id === "tmt_bars") continue;   // steel's own feed wins over TMT's
        const pack = packOf(doc.unit);
        const unit = pack ? pack.unit : normaliseUnit(doc.unit) || "unit";
        const price = pack ? doc.price / pack.per : doc.price;
        out[key] = { material: key, unit, rate: fig(price, `₹/${unit}`, { source: "market sample", since: doc.recorded_at }) };
    }
    return out;
}

/* ───────────────────────────── labour ───────────────────────────── */

/** The day rate in force per trade (the builder's own wage rates). */
async function labourRates(builderId) {
    if (!builderId) return [];
    const rows = await WageRate.find({ builder_id: builderId, is_delete: 0 }).sort({ effective_from: -1 }).lean();
    const seen = new Set(), out = [];
    for (const r of rows) {
        if (seen.has(r.trade)) continue;
        seen.add(r.trade);
        out.push({ trade: r.trade, day_rate: fig(r.daily_rate, "₹/day", { n: 1, source: "your wage rates", since: r.effective_from }) });
    }
    return out;
}

/* ───────────────────────────── what sites cost ───────────────────────────── */

/**
 * What each site has cost per square foot of built-up area, by ledger
 * category — final for completed sites, projected from progress for running
 * ones (spent ÷ share done). Sites under 20% done are listed but not averaged.
 */
async function siteCosts(projects) {
    const ids = projects.map((p) => p._id);
    const rows = ids.length
        ? await LedgerEntry.aggregate([
            { $match: { project_id: { $in: ids }, is_delete: 0, direction: "out", status: { $in: OUT_STATUSES } } },
            { $group: { _id: { p: "$project_id", c: "$category" }, paise: { $sum: "$amount_paise" } } },
        ])
        : [];
    const spent = new Map();
    for (const r of rows) {
        const k = String(r._id.p);
        if (!spent.has(k)) spent.set(k, {});
        spent.get(k)[r._id.c] = r.paise;
    }
    const sites = [];
    for (const p of projects) {
        const area = builtUp(p), progress = progressOf(p);
        const byCat = spent.get(String(p._id)) || {};
        const totalPaise = Object.values(byCat).reduce((a, v) => a + v, 0);
        const labourPaise = LABOUR_CATEGORIES.reduce((a, c) => a + (byCat[c] || 0), 0);
        const counts = area > 0 && progress >= MIN_PROGRESS && totalPaise > 0;
        const scale = progress > 0 ? 100 / progress : 0;
        sites.push({
            id: String(p._id), name: p.name, area_sqft: area, progress, final: progress >= 100,
            spent_inr: totalPaise / 100,
            per_sqft: counts ? round((totalPaise / 100) * scale / area) : null,
            labour_per_sqft: counts && labourPaise > 0 ? round((labourPaise / 100) * scale / area) : null,
            material_per_sqft: counts && byCat.material_bill ? round((byCat.material_bill / 100) * scale / area) : null,
            by_category: Object.fromEntries(Object.entries(byCat).map(([c, v]) => [c, v / 100])),
            counts,
        });
    }
    const counted = sites.filter((s) => s.counts);
    const label = (xs) => counted.length && xs.length
        ? `${counted.filter((s) => s.final).length} finished, ${counted.filter((s) => !s.final).length} running (projected from progress)`
        : null;
    const per = counted.map((s) => s.per_sqft).filter((v) => v != null);
    const lab = counted.map((s) => s.labour_per_sqft).filter((v) => v != null);
    const mat = counted.map((s) => s.material_per_sqft).filter((v) => v != null);
    return {
        sites,
        all_in: per.length ? fig(median(per), "₹/sq ft", { n: per.length, source: "your sites", note: label(per) }) : null,
        labour: lab.length ? fig(median(lab), "₹/sq ft", { n: lab.length, source: "your sites", note: label(lab) }) : null,
        material: mat.length ? fig(median(mat), "₹/sq ft", { n: mat.length, source: "your sites", note: label(mat) }) : null,
    };
}

/* ───────────────────────────── how much material sites use ───────────────────────────── */

/**
 * Material actually used per square foot of built-up area (stock "used"
 * entries, net of returns), projected from progress — what the builder's
 * sites really consume, to set against the thumb rules.
 */
async function consumption(projects) {
    const counted = projects.filter((p) => builtUp(p) > 0 && progressOf(p) >= MIN_PROGRESS);
    if (!counted.length) return {};
    const moves = await MaterialMove.aggregate([
        { $match: { project_id: { $in: counted.map((p) => p._id) }, is_delete: 0, kind: { $in: ["used", "wasted"] } } },
        { $group: { _id: { p: "$project_id", m: "$material", u: "$unit" }, qty: { $sum: "$qty" } } },
    ]);
    const per = new Map();   // material → [{ value, unit }]
    for (const m of moves) {
        const p = counted.find((x) => String(x._id) === String(m._id.p));
        if (!p) continue;
        const material = String(m._id.m).replace(/^other:/, "");
        const v = (m.qty * (100 / progressOf(p))) / builtUp(p);
        if (!per.has(material)) per.set(material, []);
        per.get(material).push({ v, unit: normaliseUnit(m._id.u) || m._id.u });
    }
    const out = {};
    for (const [material, xs] of per) {
        const unit = xs[0].unit;
        const same = xs.filter((x) => x.unit === unit).map((x) => x.v);
        out[material] = { material, per_sqft: fig(median(same), `${unit}/sq ft`, { n: same.length, source: "your sites" }) };
    }
    return out;
}

/* ───────────────────────────── how long stages take ───────────────────────────── */

/**
 * Days per stage across the builder's sites: the gap between one phase's
 * completion and the previous one's (the first from the site's start).
 */
function stageDurations(projects) {
    const days = new Map();   // phase name → [days]
    for (const p of projects) {
        let prev = p.start_date ? new Date(p.start_date).getTime() : null;
        for (const ph of p.phases || []) {
            const done = ph.completed_at ? new Date(ph.completed_at).getTime() : null;
            if (ph.status !== "completed" || !done) { prev = null; continue; }
            if (prev != null && done >= prev) {
                const d = Math.round((done - prev) / DAY);
                if (d > 0 && d < 400) {
                    if (!days.has(ph.name)) days.set(ph.name, []);
                    days.get(ph.name).push(d);
                }
            }
            prev = done;
        }
    }
    return [...days.entries()].map(([phase, ds]) => ({ phase, days: fig(median(ds), "days", { n: ds.length, source: "your sites" }) }));
}

/* ───────────────────────────── the book ───────────────────────────── */

/**
 * The builder's book across all their sites.
 * @param builderId  the builder (owner of the sites)
 * @param projects   optional: the sites to read (default: all the builder's live sites)
 */
async function bookFor(builderId, { projects = null } = {}) {
    const sites = projects || await Project.find({ builder_id: builderId, is_delete: 0, status: { $ne: "archived" } })
        .select("name area_sqft floors progress status phases start_date builder_id").lean();
    const ids = sites.map((p) => p._id);
    const [own, market, labour, costs, used] = await Promise.all([
        materialRates(ids), marketRates(), labourRates(builderId), siteCosts(sites), consumption(sites),
    ]);
    const materials = {};
    for (const key of new Set([...Object.keys(own), ...Object.keys(market)])) {
        materials[key] = own[key]
            ? { ...own[key], market: market[key] ? market[key].rate : null, market_unit: market[key] ? market[key].unit : null }
            : { material: key, unit: market[key].unit, rate: market[key].rate, last: null, suppliers: [], sites: 0, market: market[key].rate, market_unit: market[key].unit };
    }
    return {
        as_of: new Date().toISOString(),
        sites: sites.length,
        materials,
        labour: { trades: labour, per_sqft: costs.labour },
        cost_per_sqft: { all_in: costs.all_in, material: costs.material, labour: costs.labour, sites: costs.sites },
        consumption: used,
        stages: stageDurations(sites),
        // how much of this is the builder's own — the UI says so, and says what would add more
        own_share: {
            materials: Object.values(materials).filter((m) => m.rate && m.rate.source === "your bills").length,
            materials_total: Object.keys(materials).length,
            has_wage_rates: labour.length > 0,
            costed_sites: costs.sites.filter((s) => s.counts).length,
        },
    };
}

/**
 * The rate to price a material at: the builder's own if they have bought it in
 * a comparable unit, else the market sample if comparable, else null (the
 * caller then uses its thumb rule and says so).
 */
function rateFor(book, material, unit) {
    const m = book && book.materials[material];
    if (!m || !m.rate || m.rate.value == null) return null;
    const want = normaliseUnit(unit);
    if (m.rate.source === "your bills") {
        if (normaliseUnit(m.unit) === want) return m.rate;
        if (m.market && normaliseUnit(m.market_unit) === want) return m.market;
        return null;
    }
    return normaliseUnit(m.unit) === want ? m.rate : null;
}

module.exports = { bookFor, materialRates, marketRates, labourRates, siteCosts, consumption, stageDurations, rateFor, bucketOf, builtUp, progressOf, fig };
