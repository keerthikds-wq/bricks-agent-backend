/**
 * The official monthly price index for building materials, fetched from the
 * Office of Economic Adviser's download page (the Wholesale Price Index, item
 * level, base 2022-23). Released around the 14th of each month for the month
 * before; the file holds every month of the series, so one download fills in
 * any months missed.
 *
 *   refreshIndex()      → fetch the newest release if we don't have it yet
 *   trendsFor()         → per material: latest value, 3- and 12-month change,
 *                         the last 12 months, and what it means for buying
 *
 * The page and file names have been stable (indx_download_2223/
 * wpi_monthly_index_YYYYMM.xlsx). If they change, refreshIndex logs and keeps
 * what it already has — the index is a trend, a month late is still useful.
 */
const https = require("https");
const MaterialIndex = require("../Model/MaterialIndex");
const { firstSheetRows } = require("./xlsx");

const HOST = "https://eaindustry.nic.in/";
const PAGE = `${HOST}download_data_2223.asp`;

// our material → the index item that tracks it (exact names in the release)
const ITEMS = {
    cement:    { item: "Ordinary Portland Cement (OPC)", label: "Cement (OPC)" },
    steel:     { item: "Bars and Rods of Mild steel", label: "Steel bars & rods" },
    tmt_bars:  { item: "Bars and Rods of Mild steel", label: "Steel bars & rods" },
    bricks:    { item: "Plain bricks", label: "Bricks" },
    sand:      { item: "Sand/Beach Sand/Morum", label: "Sand" },
    aggregate: { item: "Stone chip", label: "Stone chips (aggregate)" },
    tiles:     { item: "Ceramic tiles", label: "Ceramic tiles" },
    paint:     { item: "Paint/Colour", label: "Paint" },
    plywood:   { item: "Plywood board", label: "Plywood" },
};

const MONTHS = { jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06", jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12" };
/** "Oct-26" → "2026-10" */
function monthKey(h) {
    const m = String(h || "").trim().match(/^([A-Za-z]{3})[- ]?(\d{2}|\d{4})$/);
    if (!m || !MONTHS[m[1].toLowerCase()]) return null;
    const y = m[2].length === 2 ? `20${m[2]}` : m[2];
    return `${y}-${MONTHS[m[1].toLowerCase()]}`;
}

/**
 * The government site sends its own certificate but not the Let's Encrypt
 * intermediates above it (YR1, and Root YR cross-signed by ISRG Root X1), so
 * Node can't build the chain ("unable to verify the first certificate"). The
 * two public intermediates ship in data/certs and are offered for this host
 * only; trust still ends at Node's own ISRG Root X1 — nothing is switched off.
 */
const tls = require("tls");
let CA = null;
function caForHost() {
    if (CA) return CA;
    try {
        const extra = require("fs").readFileSync(require("path").join(__dirname, "..", "data", "certs", "letsencrypt-yr-intermediates.pem"), "utf8");
        CA = [...tls.rootCertificates, extra];
    } catch (e) {
        CA = undefined;   // fall back to Node's defaults
    }
    return CA;
}

function get(url, { binary = false, timeout = 60000 } = {}) {
    return new Promise((resolve, reject) => {
        const ca = new URL(url).hostname === "eaindustry.nic.in" ? caForHost() : undefined;
        const req = https.get(url, { headers: { "User-Agent": "BricksAgent/1.0 (price index reader)" }, timeout, ...(ca ? { ca } : {}) }, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                res.resume();
                return resolve(get(new URL(res.headers.location, url).toString(), { binary, timeout }));
            }
            if (res.statusCode !== 200) { res.resume(); return reject(new Error(`HTTP ${res.statusCode} for ${url}`)); }
            const chunks = [];
            res.on("data", (c) => chunks.push(c));
            res.on("end", () => { const b = Buffer.concat(chunks); resolve(binary ? b : b.toString("utf8")); });
        });
        req.on("timeout", () => req.destroy(new Error("timed out")));
        req.on("error", reject);
    });
}

/** The newest monthly item-level file named on the download page. */
function latestFileIn(html) {
    const files = [...String(html).matchAll(/href="([^"]*wpi_monthly_index_(\d{6})\.xlsx)"/gi)]
        .map((m) => ({ href: m[1], stamp: m[2] }))
        .sort((a, b) => b.stamp.localeCompare(a.stamp));
    return files[0] ? { url: new URL(files[0].href, HOST).toString(), stamp: files[0].stamp } : null;
}

/** Rows of the release → index docs for the items we track. */
function parseRelease(buf, file = "") {
    const rows = firstSheetRows(buf);
    const head = rows[0] || [];
    const months = head.map(monthKey);
    const byName = new Map(rows.slice(1).filter((r) => r && r[1]).map((r) => [String(r[1]).trim(), r]));
    const docs = [];
    for (const [material, { item }] of Object.entries(ITEMS)) {
        const r = byName.get(item);
        if (!r) continue;
        r.forEach((v, i) => {
            if (!months[i] || typeof v !== "number" || !isFinite(v)) return;
            docs.push({ material, item, code: String(r[2] || ""), month: months[i], value: v, file });
        });
    }
    return docs;
}

/** Store a release (insert new months, correct revised ones — the provisional figure is revised two months on). */
async function store(docs) {
    if (!docs.length) return 0;
    const ops = docs.map((d) => ({
        updateOne: { filter: { material: d.material, code: d.code, month: d.month }, update: { $set: d }, upsert: true },
    }));
    const res = await MaterialIndex.bulkWrite(ops, { ordered: false }).catch((e) => e.result || { nUpserted: 0 });
    return (res.upsertedCount ?? res.nUpserted ?? 0) + (res.modifiedCount ?? res.nModified ?? 0);
}

/**
 * A real release shipped with the server (data/), so the index is never empty
 * while the government site can't be reached. Loaded only into an empty table;
 * a newer release from the site replaces it as soon as one is fetched.
 */
const BUNDLED = { file: require("path").join(__dirname, "..", "data", "wpi_monthly_index_202611.xlsx"), stamp: "202611" };
async function seedIfEmpty() {
    if (await MaterialIndex.estimatedDocumentCount()) return { seeded: false };
    try {
        const docs = parseRelease(require("fs").readFileSync(BUNDLED.file), BUNDLED.stamp);
        await store(docs);
        return { seeded: true, rows: docs.length };
    } catch (e) {
        return { seeded: false, error: e.message };
    }
}

let lastTry = 0, lastResult = null;
/** Fetch the newest release unless we already have it (at most one attempt every 6 hours). */
async function refreshIndex({ force = false } = {}) {
    if (!force && Date.now() - lastTry < 6 * 3600e3) return { skipped: "recently tried" };
    lastTry = Date.now();
    const seed = await seedIfEmpty();
    try {
        const html = await get(PAGE);
        const f = latestFileIn(html);
        if (!f) return (lastResult = { error: "no release found on the page", seed });
        const have = await MaterialIndex.exists({ file: f.stamp });
        if (have && !force) return (lastResult = { up_to_date: f.stamp, seed });
        const docs = parseRelease(await get(f.url, { binary: true }), f.stamp);
        const changed = await store(docs);
        return (lastResult = { file: f.stamp, rows: docs.length, changed, seed });
    } catch (e) {
        console.error("price index refresh failed (keeping what we have):", e.message);
        return (lastResult = { error: e.message, seed });
    }
}

/** What the index holds, and how the last refresh went — for the public status check. */
async function indexStatus() {
    const rows = await MaterialIndex.estimatedDocumentCount();
    const latest = await MaterialIndex.findOne().sort({ month: -1 }).select("month file").lean();
    return { rows, latest_month: latest ? latest.month : null, release: latest ? latest.file : null, last_refresh: lastResult, last_try: lastTry ? new Date(lastTry).toISOString() : null };
}

const pct = (a, b) => (a && b ? Math.round(((b - a) / a) * 1000) / 10 : null);

/**
 * What the index says about buying each material now.
 *   rising   ≥ +2% over 3 months → buy what the next stage needs now
 *   easing   ≤ −2% over 3 months → buy as you need it
 *   steady   otherwise
 */
async function trendsFor(materials = Object.keys(ITEMS)) {
    const rows = await MaterialIndex.find({ material: { $in: materials } }).sort({ month: 1 }).lean();
    const out = {};
    for (const m of materials) {
        const s = rows.filter((r) => r.material === m);
        if (!s.length) continue;
        const last = s[s.length - 1];
        const at = (k) => s[s.length - 1 - k];
        const c3 = at(3) ? pct(at(3).value, last.value) : null;
        const c12 = at(12) ? pct(at(12).value, last.value) : null;
        const signal = c3 == null ? "unknown" : c3 >= 2 ? "rising" : c3 <= -2 ? "easing" : "steady";
        out[m] = {
            material: m, label: ITEMS[m].label, item: last.item, month: last.month, value: last.value,
            change_3m_pct: c3, change_12m_pct: c12, signal,
            series: s.slice(-12).map((r) => ({ month: r.month, value: r.value })),
            source: last.source,
        };
    }
    return out;
}

module.exports = { refreshIndex, trendsFor, parseRelease, latestFileIn, monthKey, store, seedIfEmpty, indexStatus, ITEMS };
