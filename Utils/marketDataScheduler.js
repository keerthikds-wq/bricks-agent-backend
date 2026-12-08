/**
 * Market data, real only.
 *
 * Until December 2026 the server generated a year of "price history" for nine
 * materials at start-up and added a random-walk point every day (the old
 * priceTrendScheduler). Builders were shown it as market prices. It is gone:
 *
 *   - purgeSamples() deletes every generated row (source "seed" / "auto") —
 *     idempotent, so it is safe on every start; rates an admin entered by hand
 *     are left alone;
 *   - the market rate now comes from builders' own bills, pooled
 *     (Utils/marketPrices), and the direction from the official monthly index
 *     (Utils/wpi), refreshed here once a day — the release lands around the
 *     14th, and a check that finds nothing new costs one page fetch.
 */
const PriceTrend = require("../Model/PriceTrend");
const { refreshIndex, seedIfEmpty } = require("./wpi");

async function purgeSamples() {
    try {
        const r = await PriceTrend.deleteMany({ source: { $in: ["seed", "auto"] } });
        if (r.deletedCount) console.log(`[market data] removed ${r.deletedCount} generated sample prices`);
        return r.deletedCount || 0;
    } catch (e) {
        console.error("[market data] sample purge failed:", e.message);
        return 0;
    }
}

let timer = null;
async function start() {
    await purgeSamples();
    if (process.env.NODE_ENV === "test" || timer) return;
    // the official index is never empty: the bundled real release until a newer one is fetched
    await seedIfEmpty().catch(() => null);
    const tick = () => refreshIndex().then((r) => { if (r && (r.changed || r.error)) console.log("[market data] price index:", JSON.stringify(r)); });
    setTimeout(tick, 30 * 1000).unref?.();
    timer = setInterval(tick, 24 * 3600 * 1000);
    if (timer.unref) timer.unref();
}

module.exports = { start, purgeSamples };
