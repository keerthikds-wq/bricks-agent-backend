/**
 * GET /api/prices[?pincode=&advice=1] — "What you pay": for each material,
 *
 *   yours    the builder's own rate, from their bills (Utils/builderBook)
 *   near you what builders near the site pay, pooled anonymously from bills
 *            (Utils/marketPrices) — shown only with ≥3 builders behind it
 *   trend    the official monthly index and what it means for buying now
 *            (Utils/wpi: Wholesale Price Index, Office of Economic Adviser)
 *
 * and a verdict in plain words, worked out in code: over or under the market,
 * and buy now or as needed. ?advice=1 adds two or three sentences from the
 * model over the same facts; any sentence quoting a figure the facts don't
 * hold is dropped (Utils/grounded).
 *
 * Replaces Price trends, which showed a generated sample, not real prices.
 */
const Project = require("../Model/Project");
const { callerId } = require("../Middleware/projectAccess");
const { bookFor } = require("../Utils/builderBook");
const { pooledRates } = require("../Utils/marketPrices");
const { trendsFor, ITEMS } = require("../Utils/wpi");
const { normaliseUnit } = require("../Utils/materialMatch");
const { keepGrounded } = require("../Utils/grounded");
const aiProvider = require("../Utils/aiProvider");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

const { t: tr, L, langOf } = require("../Utils/i18n");
const MONTH = [L("Jan"), L("Feb"), L("Mar"), L("Apr"), L("May"), L("Jun"), L("Jul"), L("Aug"), L("Sep"), L("Oct"), L("Nov"), L("Dec")];
const monthName = (k, T = (x) => x) => { const [y, m] = String(k).split("-"); return `${T(MONTH[Number(m) - 1])} ${y}`; };
const rs = (v) => `₹${Number(v).toLocaleString("en-IN", { maximumFractionDigits: v < 100 ? 2 : 0 })}`;
const NAMES = { cement: L("Cement"), steel: L("Steel"), bricks: L("Bricks"), sand: L("Sand"), aggregate: L("Aggregate"), tiles: L("Tiles"), paint: L("Paint"), plywood: L("Plywood") };

/** The verdict lines for one material, from the three sources. */
function verdictFor(m, T = (x, v) => tr("en", x, v)) {
    const out = [];
    let gap = null;
    if (m.yours && m.near && normaliseUnit(m.yours.unit) === normaliseUnit(m.near.unit) && m.near.rate > 0) {
        gap = Math.round(((m.yours.rate - m.near.rate) / m.near.rate) * 1000) / 10;
        const near = T("{who} ({rate}/{unit}, {n} builders)", { who: m.near.label, rate: rs(m.near.rate), unit: m.near.unit, n: m.near.builders });
        if (gap >= 5) out.push({ kind: "gap", tone: "warn", text: T("You pay {rate}/{unit} — {pct}% over {near}.", { rate: rs(m.yours.rate), unit: m.yours.unit, pct: gap, near }), action: m.yours.cheapest ? T("Ask {supplier} to match {rate}, or get another quote.", { supplier: m.yours.cheapest, rate: rs(m.near.rate) }) : T("Get another quote — the going rate is {rate}.", { rate: rs(m.near.rate) }) });
        else if (gap <= -5) out.push({ kind: "gap", tone: "good", text: T("You pay {rate}/{unit} — {pct}% under {near}. You're getting a good price.", { rate: rs(m.yours.rate), unit: m.yours.unit, pct: -gap, near }) });
        else out.push({ kind: "gap", tone: "info", text: T("You pay about what {near} pay.", { near }) });
    }
    if (m.trend && m.trend.change_3m_pct != null) {
        const c = m.trend.change_3m_pct, when = monthName(m.trend.month, T);
        if (m.trend.signal === "rising") out.push({ kind: "index", tone: "warn", text: T("Official index: up {pct}% in 3 months (to {when}).", { pct: c, when }), action: T("Prices are rising — buy what your next stage needs now.") });
        else if (m.trend.signal === "easing") out.push({ kind: "index", tone: "good", text: T("Official index: down {pct}% in 3 months (to {when}).", { pct: -c, when }), action: T("Prices are easing — buy as you need it.") });
        else out.push({ kind: "index", tone: "info", text: T("Official index: steady over 3 months ({pct}%, to {when}).", { pct: `${c >= 0 ? "+" : ""}${c}`, when }) });
    }
    if (m.near && m.near.change_pct != null && Math.abs(m.near.change_pct) >= 3) {
        out.push({ kind: "near", tone: m.near.change_pct > 0 ? "warn" : "good", text: T("Near you it moved {pct}% in the last {days} days.", { pct: `${m.near.change_pct > 0 ? "+" : ""}${m.near.change_pct}`, days: m.near.days }) });
    }
    return { gap_pct: gap, lines: out };
}

/** Everything the screen (and Today) needs, for one builder. */
async function pricesFor(builderId, { pincode = "", lang = "en" } = {}) {
    const T = (x, v) => tr(lang, x, v);
    // who "near you" is: the PIN area, the region, or all of India
    const whoNear = (n) => (n.scope === "area" ? T("builders near {area}", { area: String(n.label).replace(/^builders near /, "") }) : n.scope === "region" ? T("builders in your region") : T("builders across India"));
    let pin = String(pincode || "").replace(/\D/g, "");
    if (!pin) {
        const site = await Project.findOne({ builder_id: builderId, is_delete: 0, pincode: { $nin: ["", null] }, status: { $in: ["active", "planning", "on_hold"] } })
            .sort({ updatedAt: -1 }).select("pincode").lean();
        pin = site ? String(site.pincode).replace(/\D/g, "") : "";
    }
    const [book, near, trends] = await Promise.all([
        bookFor(builderId).catch(() => null),
        pooledRates({ pincode: pin }),
        trendsFor(),
    ]);
    const keys = new Set([...Object.keys(NAMES)].filter((k) => (book && book.materials[k] && book.materials[k].rate && book.materials[k].rate.source === "your bills") || near[k] || trends[k]));
    const materials = [];
    for (const k of keys) {
        const own = book && book.materials[k] && book.materials[k].rate && book.materials[k].rate.source === "your bills" ? book.materials[k] : null;
        const m = {
            material: k, name: T(NAMES[k]),
            yours: own ? { rate: own.rate.value, unit: own.unit, n: own.rate.n, last: own.last, cheapest: own.suppliers && own.suppliers[0] ? own.suppliers[0].name : null } : null,
            near: near[k] ? { ...near[k], label: whoNear(near[k]) } : null,
            trend: trends[k] || null,
        };
        const v = verdictFor(m, T);
        m.gap_pct = v.gap_pct;
        m.verdict = v.lines;
        m.attention = (v.gap_pct != null && v.gap_pct >= 5) || (m.trend && m.trend.signal === "rising");
        materials.push(m);
    }
    // what needs a decision first: overpaying, then rising, then the rest
    const rank = (m) => (m.gap_pct != null && m.gap_pct >= 5 ? 0 : m.trend && m.trend.signal === "rising" ? 1 : m.yours ? 2 : 3);
    materials.sort((a, b) => rank(a) - rank(b) || (b.gap_pct || 0) - (a.gap_pct || 0));
    return {
        pincode: pin || null,
        materials,
        sources: {
            yours: T("your own bills"),
            near: T("builders' bills on BricksAgent, pooled anonymously; shown only with 3 or more builders"),
            trend: T("Wholesale Price Index, Office of Economic Adviser, Ministry of Commerce & Industry (base 2022-23 = 100)"),
        },
        own_bills: materials.filter((m) => m.yours).length,
    };
}

exports.prices = async (req, res) => {
    try {
        const lang = langOf(req);
        const out = await pricesFor(callerId(req), { pincode: req.query.pincode, lang });
        if (req.query.advice === "1" && aiProvider.configured() && out.materials.length) {
            const en = lang === "en" ? out : await pricesFor(callerId(req), { pincode: req.query.pincode });
            const facts = en.materials.map((m) => `${m.name}: ${m.verdict.map((v) => `${v.text}${v.action ? ` ${v.action}` : ""}`).join(" ")}`).join("\n");
            try {
                const r = await aiProvider.chat({
                    messages: [
                        { role: "system", content: "You advise an Indian house builder on buying materials. Use ONLY the facts given. Never add, change or estimate a number; quote figures exactly as given. Two or three short sentences: what to buy now, what to renegotiate, what can wait. No headings, no lists, no markdown." },
                        { role: "user", content: facts },
                    ],
                    maxTokens: 260, temperature: 0.3,
                });
                const g = keepGrounded(r.text, facts);
                out.advice = g.text ? g.text.slice(0, 600) : null;
            } catch (e) { out.advice = null; }
        }
        return ok(res, out);
    } catch (err) {
        console.error("prices error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.pricesFor = pricesFor;
module.exports.verdictFor = verdictFor;
module.exports.ITEMS = ITEMS;
