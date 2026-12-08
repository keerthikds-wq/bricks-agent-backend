/**
 * What builders near you are actually paying — pooled, anonymously, from the
 * material bills recorded on BricksAgent.
 *
 * No price list or website knows what a bag of cement really cost in a town
 * last week; the bills do. Every material bill a builder itemises carries the
 * rate paid. Pooled across builders, by area, that is a live market price no
 * one else has.
 *
 * Privacy, by construction:
 *   - a rate is shown only when at least MIN_BUILDERS different builders'
 *     bills are behind it — fewer, and one builder's prices could be read off;
 *   - each builder counts once (the median of their own lines, then the median
 *     across builders), so one big buyer can't set the "market";
 *   - no supplier names, builder names or sites ever leave this module.
 *
 * Area = the first three digits of the site's PIN code (one postal district,
 * roughly a city); if too few builders there, the first two (a postal region,
 * roughly a state); then all of India. The result says which.
 */
const LedgerEntry = require("../Model/LedgerEntry");
const Project = require("../Model/Project");
const { classify, normaliseUnit, packOf } = require("./materialMatch");

const MIN_BUILDERS = 3;
const DAY = 864e5;

const bucketOf = (name) => { const b = classify(name); return b === "tmt_bars" ? "steel" : b; };
const median = (xs) => {
    const s = xs.filter((x) => isFinite(x)).sort((a, b) => a - b);
    if (!s.length) return null;
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const round = (v) => (v == null ? null : v >= 100 ? Math.round(v) : Math.round(v * 100) / 100);
const pinOf = (p) => String((p && p.pincode) || "").replace(/\D/g, "");

/** Every itemised bill line in a window, with who bought it and where. */
async function linesSince(since) {
    const bills = await LedgerEntry.find({
        is_delete: 0, direction: "out", category: "material_bill",
        status: { $in: ["pending", "settled"] }, occurred_on: { $gte: since },
        "line_items.0": { $exists: true },
    }).select("line_items occurred_on project_id builder_id").lean();
    const pids = [...new Set(bills.map((b) => String(b.project_id)))];
    const projects = await Project.find({ _id: { $in: pids } }).select("pincode builder_id").lean();
    const pin = new Map(projects.map((p) => [String(p._id), pinOf(p)]));
    const out = [];
    for (const b of bills) {
        const code = pin.get(String(b.project_id)) || "";
        for (const li of b.line_items || []) {
            const material = bucketOf(li.name);
            if (!material) continue;
            let rate = li.rate_paise ? li.rate_paise / 100 : Number(li.rate) || 0;
            if (!(rate > 0)) continue;
            const pack = packOf(li.unit);
            if (pack) rate = rate / pack.per;
            const unit = pack ? pack.unit : normaliseUnit(li.unit) || "unit";
            out.push({ material, unit, rate, builder: String(b.builder_id), area: code.slice(0, 3), region: code.slice(0, 2), at: new Date(b.occurred_on).getTime() });
        }
    }
    return out;
}

/** The pooled rate for one material's lines: per-builder medians, then the median of those. */
function pool(lines) {
    if (!lines.length) return null;
    // the unit most builders buy in (bags with bags, kilos with kilos)
    const byUnit = new Map();
    for (const l of lines) {
        if (!byUnit.has(l.unit)) byUnit.set(l.unit, new Set());
        byUnit.get(l.unit).add(l.builder);
    }
    const unit = [...byUnit.entries()].sort((a, b) => b[1].size - a[1].size)[0][0];
    const same = lines.filter((l) => l.unit === unit);
    const perBuilder = new Map();
    for (const l of same) {
        if (!perBuilder.has(l.builder)) perBuilder.set(l.builder, []);
        perBuilder.get(l.builder).push(l.rate);
    }
    const meds = [...perBuilder.values()].map(median).sort((a, b) => a - b);
    return {
        unit, builders: meds.length, lines: same.length,
        rate: round(median(meds)),
        low: round(meds[Math.floor((meds.length - 1) * 0.25)]),
        high: round(meds[Math.ceil((meds.length - 1) * 0.75)]),
    };
}

/**
 * @param pincode     the site's PIN code (narrows to its area when it can)
 * @param days        the window (default 30): the rate is this window's; the
 *                    change is against the window before it
 * @returns { [material]: { material, unit, rate, low, high, builders, lines,
 *            scope: "area"|"region"|"india", label, change_pct, days } }
 */
async function pooledRates({ pincode = "", days = 30, minBuilders = MIN_BUILDERS, now = Date.now() } = {}) {
    const all = await linesSince(new Date(now - 2 * days * DAY));
    const cut = now - days * DAY;
    const pin = String(pincode || "").replace(/\D/g, "");
    const scopes = [
        pin.length >= 3 && { scope: "area", label: `builders near ${pin.slice(0, 3)}xxx`, keep: (l) => l.area === pin.slice(0, 3) },
        pin.length >= 2 && { scope: "region", label: "builders in your region", keep: (l) => l.region === pin.slice(0, 2) },
        { scope: "india", label: "builders across India", keep: () => true },
    ].filter(Boolean);
    const out = {};
    for (const material of new Set(all.map((l) => l.material))) {
        const mine = all.filter((l) => l.material === material);
        for (const s of scopes) {
            const lines = mine.filter(s.keep);
            const now_ = pool(lines.filter((l) => l.at >= cut));
            if (!now_ || now_.builders < minBuilders) continue;
            const before = pool(lines.filter((l) => l.at < cut && l.unit === now_.unit));
            const change = before && before.builders >= minBuilders && before.rate
                ? Math.round(((now_.rate - before.rate) / before.rate) * 1000) / 10 : null;
            out[material] = { material, ...now_, scope: s.scope, label: s.label, change_pct: change, days };
            break;
        }
    }
    return out;
}

module.exports = { pooledRates, MIN_BUILDERS, bucketOf };
