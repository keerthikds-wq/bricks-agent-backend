/**
 * Retry-safe writes.
 *
 * The app saves on site with weak signal: a save can reach the server while its reply
 * never reaches the phone, and the phone's outbox will send it again. A write that
 * carries an `Idempotency-Key` header runs once; any repeat of the same key from the
 * same caller gets the first reply back instead of a second record.
 *
 *   - keyed by the VERIFIED caller (the user id inside a valid token) + the key, so nobody
 *     can replay someone else's key, and a refreshed token still matches its retries; a
 *     request without a valid token passes straight through (auth refuses it there)
 *   - a key still running answers 409 "already being saved" (the outbox tries again
 *     later); one stuck for over 2 minutes (a crash) is treated as never run
 *   - server errors (5xx) are not remembered, so a retry runs for real
 *   - remembered for 7 days, then Mongo's TTL index drops it
 */
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const IdemSchema = new mongoose.Schema({
    _id:     { type: String },
    method:  String,
    path:    String,
    state:   { type: String, enum: ["running", "done"], default: "running" },
    status:  Number,
    body:    mongoose.Schema.Types.Mixed,
    created: { type: Date, default: Date.now, expires: 7 * 24 * 3600 },
}, { versionKey: false });
const Idem = mongoose.models.IdempotencyKey || mongoose.model("IdempotencyKey", IdemSchema);

const WRITES = new Set(["POST", "PATCH", "PUT", "DELETE"]);
const STALE_MS = 2 * 60 * 1000;
const MAX_BODY = 200 * 1024;

/** The user id inside a valid token, or null (auth will refuse the request later). */
function callerOf(req) {
    const h = String(req.get("Authorization") || "");
    if (!h) return null;
    const token = h.startsWith("Bearer ") ? h.slice(7) : h;
    try {
        const u = jwt.verify(token, process.env.SECRET);
        const id = u && (u.id || u._id || u.phone);
        return id ? `u${String(id)}` : null;
    } catch (_) {
        return null;
    }
}

async function middleware(req, res, next) {
    const key = req.get("Idempotency-Key");
    if (!key || !WRITES.has(req.method)) return next();
    if (!/^[\w-]{8,80}$/.test(key)) {
        return res.status(400).json({ success: false, message: "Idempotency-Key must be 8–80 letters, digits, - or _." });
    }
    const scope = callerOf(req);
    if (!scope) return next();
    const id = `${scope}:${key}`;

    try {
        await Idem.create({ _id: id, method: req.method, path: req.originalUrl.split("?")[0] });
    } catch (err) {
        if (err && err.code === 11000) {
            const prev = await Idem.findById(id).lean();
            if (prev && prev.state === "done") {
                res.set("Idempotent-Replay", "true");
                return res.status(prev.status || 200).json(prev.body);
            }
            if (prev && Date.now() - new Date(prev.created).getTime() > STALE_MS) {
                await Idem.deleteOne({ _id: id, state: "running" });
                return middleware(req, res, next);
            }
            return res.status(409).json({ success: false, retry: true, message: "This is already being saved. It will finish on its own." });
        }
        return next(err);
    }

    const json = res.json.bind(res);
    res.json = (body) => {
        const status = res.statusCode;
        if (status >= 500) {
            Idem.deleteOne({ _id: id }).catch(() => {});
        } else {
            let keep = body;
            try { if (JSON.stringify(body).length > MAX_BODY) keep = { success: status < 300, trimmed: true }; } catch (_) { keep = { success: status < 300 }; }
            Idem.updateOne({ _id: id }, { $set: { state: "done", status, body: keep } }).catch(() => {});
        }
        return json(body);
    };
    // a reply sent without json (send/end) still finishes the key
    res.on("finish", () => {
        Idem.updateOne({ _id: id, state: "running" }, { $set: { state: "done", status: res.statusCode, body: { success: res.statusCode < 300 } } }).catch(() => {});
    });
    return next();
}

module.exports = { middleware, Idem };
