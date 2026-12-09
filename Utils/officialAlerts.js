/**
 * Official warnings for a site — India Meteorological Department and the state
 * disaster management authorities, through NDMA's SACHET feed (the national
 * Common Alerting Protocol system): cyclones, thunderstorms and lightning,
 * heat waves, heavy rain, floods, landslides, fog, cold waves.
 *
 * Each warning carries the exact area it covers as map polygons, so a site is
 * matched by where it is — a point inside the polygon — not by a state name.
 *
 *   refreshOfficial()   read the feed; for each new warning, its details and
 *                       (when it may concern a site we serve) its polygons
 *   alertsAt(lat, lon)  the warnings in force at a point now
 *
 * The feed is read at most every 30 minutes (the scheduler); sites only read
 * what has been stored. SACHET_FEED_URL / SACHET_BASE_URL override the hosts
 * for tests.
 */
const { t: tr, L } = require("./i18n");
const https = require("https");
const http = require("http");
const { model, Schema, models } = require("mongoose");

const OfficialAlert = models.officialalert || model("officialalert", new Schema({
    identifier: { type: String, required: true, unique: true },
    event: String, category: String, severity: String, urgency: String, certainty: String,
    sender: String, headline: String, area_desc: String, instruction: String,
    effective: Date, expires: { type: Date, index: true },
    polygons: { type: [[[Number]]], default: [] },   // [[ [lat, lon], … ], …]
    bbox: { type: Schema.Types.Mixed, default: null },
    has_polygon: { type: Boolean, default: false },
    relevant: { type: Boolean, default: false },
}, { timestamps: true }));

const FEED = () => process.env.SACHET_FEED_URL || "https://sachet.ndma.gov.in/cap_public_website/rss/rss_india.xml";
const BASE = () => (process.env.SACHET_BASE_URL || "https://sachet.ndma.gov.in/cap_public_website").replace(/\/$/, "");
const MAX_POLYGON_FETCHES = 25;      // per refresh
const MAX_POINTS = 400;              // per polygon, after thinning

function get(url, timeout = 30000) {
    const lib = url.startsWith("http://") ? http : https;
    return new Promise((resolve, reject) => {
        const req = lib.get(url, { timeout, headers: { "User-Agent": "BricksAgent/1.0 (site weather alerts)" } }, (res) => {
            if (res.statusCode !== 200) { res.resume(); return reject(new Error(`SACHET HTTP ${res.statusCode}`)); }
            let body = "";
            res.setEncoding("utf8");
            res.on("data", (c) => { body += c; });
            res.on("end", () => resolve(body));
        });
        req.on("timeout", () => req.destroy(new Error("SACHET timed out")));
        req.on("error", reject);
    });
}

const unxml = (s) => String(s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&").trim();
const tag = (xml, t) => { const m = String(xml).match(new RegExp(`<(?:cap:)?${t}>([\\s\\S]*?)</(?:cap:)?${t}>`)); return m ? unxml(m[1]) : ""; };

/** The warning identifiers the feed lists (newest first). */
function idsInFeed(html) {
    return [...new Set([...String(html).matchAll(/FetchXMLFile\?identifier=(\d+)/g)].map((m) => m[1]))];
}

/** A CAP message → the fields we keep. */
function parseCap(xml) {
    const params = [...String(xml).matchAll(/<(?:cap:)?parameter>([\s\S]*?)<\/(?:cap:)?parameter>/g)].map((m) => ({ name: tag(m[1], "valueName"), value: tag(m[1], "value") }));
    const polyUrl = (params.find((p) => /polygon/i.test(p.name)) || {}).value || "";
    return {
        event: tag(xml, "event"), category: tag(xml, "category"),
        severity: tag(xml, "severity"), urgency: tag(xml, "urgency"), certainty: tag(xml, "certainty"),
        sender: tag(xml, "senderName") || tag(xml, "sender"),
        headline: tag(xml, "headline"), area_desc: tag(xml, "areaDesc"), instruction: tag(xml, "instruction"),
        effective: tag(xml, "effective") || tag(xml, "onset") || tag(xml, "sent"),
        expires: tag(xml, "expires"),
        msg_type: tag(xml, "msgType"),
        polygon_url: polyUrl,
    };
}

/** "lat,lon lat,lon …" rings → thinned [[lat, lon]] rings and their bounding box. */
function parsePolygons(xml) {
    const rings = [...String(xml).matchAll(/<(?:cap:)?polygon>([\s\S]*?)<\/(?:cap:)?polygon>/g)].map((m) =>
        m[1].trim().split(/\s+/).map((p) => p.split(",").map(Number)).filter((p) => p.length === 2 && p.every(isFinite)));
    const thin = rings.filter((r) => r.length >= 3).map((r) => {
        if (r.length <= MAX_POINTS) return r;
        const step = Math.ceil(r.length / MAX_POINTS);
        return r.filter((_, i) => i % step === 0);
    });
    let bbox = null;
    for (const r of thin) for (const [la, lo] of r) {
        if (!bbox) bbox = { minLat: la, maxLat: la, minLon: lo, maxLon: lo };
        bbox.minLat = Math.min(bbox.minLat, la); bbox.maxLat = Math.max(bbox.maxLat, la);
        bbox.minLon = Math.min(bbox.minLon, lo); bbox.maxLon = Math.max(bbox.maxLon, lo);
    }
    return { polygons: thin, bbox };
}

/** Ray casting: is the point inside the ring? */
function inside(lat, lon, ring) {
    let hit = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [yi, xi] = ring[i], [yj, xj] = ring[j];
        if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
}

const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z]/g, "");

let lastRefresh = 0;
/**
 * Read the feed and store what's new.
 * @param states  the states our sites are in — a warning that names one (or is
 *                severe) gets its polygons fetched; others are kept as seen
 */
async function refreshOfficial({ states = [], now = Date.now(), force = false } = {}) {
    if (!force && now - lastRefresh < 30 * 60e3) return { skipped: "recent" };
    lastRefresh = now;
    let feed;
    try { feed = await get(FEED()); } catch (e) { return { error: e.message }; }
    const ids = idsInFeed(feed);
    const have = new Set((await OfficialAlert.find({ identifier: { $in: ids } }).select("identifier").lean()).map((a) => a.identifier));
    const wanted = states.map(norm).filter(Boolean);
    let added = 0, polygons = 0;
    for (const id of ids.filter((x) => !have.has(x))) {
        let cap;
        try { cap = parseCap(await get(`${BASE()}/FetchXMLFile?identifier=${id}`)); } catch (e) { continue; }
        const expires = cap.expires ? new Date(cap.expires) : null;
        if (expires && expires.getTime() < now) {   // already over: remember it so it isn't fetched again
            await OfficialAlert.updateOne({ identifier: id }, { $set: { identifier: id, event: cap.event, expires } }, { upsert: true });
            continue;
        }
        const text = norm(`${cap.sender} ${cap.area_desc} ${cap.headline}`);
        const relevant = wanted.some((s) => text.includes(s)) || /extreme|severe/i.test(cap.severity);
        const doc = { identifier: id, ...cap, effective: cap.effective ? new Date(cap.effective) : null, expires, relevant };
        delete doc.polygon_url; delete doc.msg_type;
        if (relevant && cap.polygon_url && polygons < MAX_POLYGON_FETCHES) {
            try {
                // the address is built here, never taken from the feed: only SACHET is ever fetched
                const p = parsePolygons(await get(`${BASE()}/FetchPolygonXMLFile?identifier=${id}`, 60000));
                doc.polygons = p.polygons; doc.bbox = p.bbox; doc.has_polygon = p.polygons.length > 0;
                polygons++;
            } catch (e) { /* try again next refresh: don't store it yet */ continue; }
        }
        await OfficialAlert.updateOne({ identifier: id }, { $set: doc }, { upsert: true });
        added++;
    }
    // forget warnings that ended more than two days ago
    await OfficialAlert.deleteMany({ expires: { $lt: new Date(now - 2 * 864e5) } });
    return { in_feed: ids.length, added, polygons };
}

/** Advice for a warning, by what kind of event it is. */
function adviceFor(event) {
    const e = String(event || "").toLowerCase();
    if (/cyclon|depression|storm surge/.test(e)) return [L("Stop all work at height and lifting"), L("Lower and tie scaffolding sheets, shuttering and loose roofing"), L("Store cement and tools under cover; keep the team off site until it passes")];
    if (/thunder|lightning|squall/.test(e)) return [L("Stop work at height and on metal scaffolding"), L("Shelter in a building — not under trees or tin sheds"), L("Unplug site machines")];
    if (/heat/.test(e)) return [L("Work 6–11 am and after 4 pm; rest in shade 12–3 pm"), L("Water, ORS and shade for the team"), L("Pour only early morning; cure at once")];
    if (/cold|frost/.test(e)) return [L("Cover fresh concrete overnight"), L("Start mortar and plaster work after it warms up")];
    if (/flood|rain|cloudburst/.test(e)) return [L("No pours or open excavations"), L("Move cement, steel and tools to high, covered ground"), L("Clear the site drains; keep a pump ready")];
    if (/landslide|avalanche/.test(e)) return [L("Stop excavation and work near cut slopes"), L("Keep the team and vehicles away from slopes"), L("Watch for cracks in the slope above the site")];
    if (/fog/.test(e)) return [L("No crane lifts or reversing without a banksman"), L("Lights on site vehicles; drive slowly to site")];
    if (/wind|gale/.test(e)) return [L("Stop work at height"), L("Tie down sheets, shuttering and loose material")];
    return [L("Follow the authority's instructions")];
}

/** The official warnings in force at a point. */
async function alertsAt(lat, lon, { now = Date.now(), lang = "en" } = {}) {
    const T = (p, v) => tr(lang, p, v);
    if (lat == null || lon == null) return [];
    const at = new Date(now);
    const cands = await OfficialAlert.find({
        has_polygon: true, expires: { $gt: at },
        "bbox.minLat": { $lte: lat }, "bbox.maxLat": { $gte: lat }, "bbox.minLon": { $lte: lon }, "bbox.maxLon": { $gte: lon },
    }).lean();
    return cands
        .filter((a) => (!a.effective || new Date(a.effective).getTime() <= now + 2 * 864e5) && (a.polygons || []).some((r) => inside(lat, lon, r)))
        .map((a) => ({
            id: a.identifier,
            kind: "official",
            tone: /extreme|severe/i.test(a.severity) ? "bad" : /moderate/i.test(a.severity) ? "warn" : "info",
            // the event name as the authority wrote it — translated where it is a known one
            title: a.event ? T(a.event) : T("Official warning"),
            headline: a.headline,
            severity: a.severity, urgency: a.urgency, certainty: a.certainty,
            from: a.effective, until: a.expires,
            do: adviceFor(a.event).map((x) => T(x)),
            instruction: a.instruction && !/^please follow/i.test(a.instruction) ? a.instruction : null,
            source: a.sender ? T("{sender} (via NDMA SACHET)", { sender: a.sender }) : "IMD / NDMA SACHET",
            official: true,
        }))
        .sort((x, y) => ({ bad: 0, warn: 1, info: 2 }[x.tone] - { bad: 0, warn: 1, info: 2 }[y.tone]));
}

module.exports = { refreshOfficial, alertsAt, parseCap, parsePolygons, idsInFeed, inside, adviceFor, OfficialAlert };
