const Product = require("../Model/Product");

const ok = (res, data) => res.status(200).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

/**
 * Materials & rates — the reference desk.
 *
 * This replaces the seller marketplace. Content is admin-published, common to
 * every builder, and read-only: nobody buys in-app, they buy from their own
 * WhatsApp suppliers. Its job is to answer "am I being overcharged?", which is
 * the one thing a builder cannot easily get elsewhere.
 *
 * A rate is only ever returned WITH the date it was recorded. An undated price
 * in this trade is a liability — cement and steel move weekly, and a builder
 * who quotes off a stale number loses money and blames us. Where there is no
 * recent rate we return none rather than an old one.
 */

/// Beyond this, a rate is too old to show as "current".
const STALE_AFTER_DAYS = 45;

/**
 * The market rate per material: what builders near you actually pay, pooled
 * anonymously from their bills (Utils/marketPrices — 3+ builders or nothing),
 * with the official monthly index's 3-month move for the direction of travel
 * (Utils/wpi). There is no generated sample any more: a material with no real
 * rate behind it is omitted, never filled in.
 */
async function marketView({ pincode = "" } = {}) {
    const { pooledRates } = require("../Utils/marketPrices");
    const { trendsFor } = require("../Utils/wpi");
    const [pooled, trends] = await Promise.all([pooledRates({ pincode, days: 30 }), trendsFor()]);
    const today = new Date();
    return Object.values(pooled).map((p) => {
        const t = trends[p.material];
        return {
            material: p.material,
            price: p.rate,
            unit: p.unit,
            region: p.scope,
            label: p.label,
            builders: p.builders,
            low: p.low, high: p.high,
            recorded_at: today,
            age_days: 0,
            as_of: `last ${p.days} days`,
            source: "builders' bills",
            change_pct: t ? t.change_3m_pct : null,           // the official index, 3 months
            change_pct_recent: p.change_pct,                  // near you, vs the 30 days before
            index_signal: t ? t.signal : null,
            series: t ? t.series.map((s) => s.value) : [],    // the index, month by month
        };
    });
}

/**
 * GET /api/materials/rates?pincode=
 * What builders pay, per material, with the official index's direction.
 */
exports.rates = async (req, res) => {
    try {
        const items = await marketView({ pincode: req.query.pincode || "" });
        return ok(res, { region: req.query.pincode ? "area" : "india", stale_after_days: STALE_AFTER_DAYS, items });
    } catch (err) {
        console.error("materials.rates error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.marketView = marketView;

/**
 * GET /api/materials/products?material=&limit=
 * Admin-published catalogue. Sponsored items float to the top but are flagged
 * so the client can label them — an unlabelled paid placement is deceptive.
 */
exports.products = async (req, res) => {
    try {
        const q = { is_published: true, is_delete: { $ne: 1 } };
        if (req.query.material) q.material_key = req.query.material;

        const now = new Date();
        const items = await Product.find(q)
            .sort({ sponsored: -1, createdAt: -1 })
            .limit(Math.min(Number(req.query.limit) || 40, 100))
            .lean();

        // An expired sponsorship stops being paid placement immediately.
        const shaped = items.map((p) => {
            const live = p.sponsored && (!p.sponsor_until || new Date(p.sponsor_until) > now);
            return { ...p, sponsored: live, sponsor_name: live ? p.sponsor_name : "" };
        });
        shaped.sort((a, b) => (b.sponsored ? 1 : 0) - (a.sponsored ? 1 : 0));

        return ok(res, shaped);
    } catch (err) {
        console.error("materials.products error:", err);
        return fail(res, 500, "Server error");
    }
};

/**
 * GET /api/materials/benchmark?material=&region=
 *
 * The contextual hook: what a material should cost, for showing beside a BOQ
 * line or next to a supplier's quote. Returns null rather than a guess when
 * there is no fresh data.
 */
exports.benchmark = async (req, res) => {
    try {
        const { material } = req.query;
        if (!material) return fail(res, 400, "material is required");

        const items = await marketView({ pincode: req.query.pincode || "" });
        const doc = items.find((i) => i.material === material || (material === "tmt_bars" && i.material === "steel")) || null;
        return ok(res, { material, rate: doc });
    } catch (err) {
        console.error("materials.benchmark error:", err);
        return fail(res, 500, "Server error");
    }
};
