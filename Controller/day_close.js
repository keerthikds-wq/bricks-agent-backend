/**
 * Close today — the one place a site's day is recorded.
 *
 * Before this, the same day could be entered in six places, each starting blank. Now
 * the app opens one flow, pre-filled from this site's last day ("copy yesterday, change
 * only what changed"), and saves it here in one request:
 *
 *   GET  /api/projects/:pid/day/start?date=YYYY-MM-DD   what to pre-fill
 *   POST /api/projects/:pid/day/close                     save the day
 *
 * close fans out to the existing handlers through Utils/subcall, so every rule they
 * carry (wage accrual, the feed mirror, stock checks, notifications) applies exactly
 * as when each is saved on its own. Each part reports ok or its own reason; one part
 * failing doesn't lose the others. Retries are safe: the app sends an Idempotency-Key
 * (Utils/idempotency).
 */
const subcall = require("../Utils/subcall");
const attendance = require("./attendance");
const collab = require("./project_collab");
const stageWork = require("./stage_work");
const mat = require("./site_materials");
const labour = require("./labour");
const checks = require("./site_checks");
const DailyLog = require("../Model/DailyLog");
const Attendance = require("../Model/Attendance");
const MaterialMove = require("../Model/MaterialMove");

const DAY = 864e5;
const IST = 5.5 * 3600e3;
const ok = (res, data, code = 200) => res.status(code).json({ success: true, data });
const fail = (res, code, message, extra = {}) => res.status(code).json({ success: false, message, ...extra });

/** Today's date on the site's clock (India), as YYYY-MM-DD. */
const todayIST = () => new Date(Date.now() + IST).toISOString().slice(0, 10);
const validDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s).getTime());
/** The UTC instant a YYYY-MM-DD day begins, as the rest of the app stores days. */
const dayStart = (s) => { const d = new Date(s); d.setHours(0, 0, 0, 0); return d; };

const canAdvance = (req) => req.user && req.user.role === "builder";

// GET /:pid/day/start
exports.start = async (req, res) => {
    try {
        const date = validDate(req.query.date) ? req.query.date : todayIST();
        const day = dayStart(date);
        const pid = req.project._id;

        const [sheet, runway, lastLog, mine, lastAtt, moves] = await Promise.all([
            subcall(attendance.getSheet, req, { query: { date } }),
            subcall(stageWork.runway, req),
            DailyLog.findOne({ project_id: pid, is_delete: 0, log_date: { $lt: day } }).sort({ log_date: -1 }).lean(),
            DailyLog.findOne({ project_id: pid, is_delete: 0, log_date: day }).select("_id author_name").lean(),
            Attendance.findOne({ project_id: pid, is_delete: 0, date: { $lt: day } }).sort({ date: -1 }).select("date").lean(),
            MaterialMove.find({ project_id: pid, is_delete: { $ne: 1 }, date: { $gte: new Date(day.getTime() - 45 * DAY) } })
                .sort({ date: -1 }).limit(60).select("material label unit kind party").lean(),
        ]);

        // the last day anyone was marked on this site: who came then is today's guess
        let lastCrew = new Map();
        if (lastAtt) {
            const from = dayStart(new Date(lastAtt.date).toISOString().slice(0, 10));
            const rows = await Attendance.find({ project_id: pid, is_delete: 0, date: { $gte: from, $lt: new Date(from.getTime() + DAY) } }).select("worker_id status").lean();
            lastCrew = new Map(rows.map((r) => [String(r.worker_id), r.status]));
        }
        const rows = (sheet.status < 300 && sheet.body && sheet.body.data && sheet.body.data.sheet) || [];
        const crew = rows.map((w) => ({
            worker_id: w.worker_id, name: w.name, trade: w.trade,
            today: w.status,                              // already marked today, or null
            last: lastCrew.get(String(w.worker_id)) || null, // how they were last marked here
            day_left: w.day_left,
        }));

        // the materials this site actually deals in, most recent first
        const seen = new Set(); const materials = [];
        for (const m of moves) {
            const k = m.material || m.label;
            if (!k || seen.has(k)) continue;
            seen.add(k);
            materials.push({ material: m.material, label: m.label || m.material, unit: m.unit, supplier: m.kind === "received" ? m.party || "" : "" });
            if (materials.length >= 6) break;
        }

        const now = runway.status < 300 && runway.body && runway.body.data ? runway.body.data.now || null : null;
        return ok(res, {
            date,
            role: req.projectRole,
            can_advance: canAdvance(req),
            already_logged: !!mine,
            crew,
            last: lastLog ? {
                date: lastLog.log_date,
                labour: (lastLog.labour || []).filter((l) => l.count).map((l) => ({ trade: l.trade, count: l.count })),
                work_done: lastLog.work_done || "",
                weather: lastLog.weather || "clear",
                stage: lastLog.stage || "",
            } : null,
            stage: now ? {
                key: now.key, name: now.name, day: now.day, of: now.of,
                steps: (now.tasks || []).filter((t) => t.action && (t.action.type === "tick" || t.action.type === "water"))
                    .map((t) => ({ step_key: t.step_key || null, title: t.title, type: t.action.type, curing_id: t.action.curing_id || null, last: !!t.last })),
            } : null,
            materials,
        });
    } catch (err) {
        console.error("day start error:", err);
        return fail(res, 500, "Server error");
    }
};

const arr = (x, n) => (Array.isArray(x) ? x.slice(0, n) : []);
const msgOf = (r) => (r.body && (r.body.message || r.body.error)) || "Could not save";

/**
 * Save the day. Body (every part optional; send what changed):
 *   date: YYYY-MM-DD (today if absent)
 *   attendance: [{worker_id, status}]          labour: [{trade, count}]
 *   work_done, issues, weather                  stage_key, steps: [{step_key} | {curing_id}]
 *   received: [{material,label,unit,qty,party}] used: [{material,label,unit,qty}]
 *   advances: [{worker_id, amount, mode}]       photos: [data URI]
 */
exports.close = async (req, res) => {
    try {
        const b = req.body || {};
        const date = validDate(b.date) ? b.date : todayIST();
        if (date > todayIST()) return fail(res, 400, "A day can't be closed before it happens.");
        const parts = [];
        const run = async (part, handler, opts) => {
            const r = await subcall(handler, req, opts);
            const good = r.status < 300;
            parts.push(good ? { part, ok: true } : { part, ok: false, status: r.status, message: msgOf(r) });
            return r;
        };

        const photos = arr(b.photos, 4);
        const note = String(b.work_done || "").trim().slice(0, 2000);

        // 1. who came — wages follow from the marks
        const att = arr(b.attendance, 200).filter((e) => e && e.worker_id);
        if (att.length) await run("attendance", attendance.markSheet, { body: { date, entries: att } });

        // 2. the steps ticked (photos ride with the first), curing watered
        let photosLeft = photos;
        const stageKey = String(b.stage_key || "");
        for (const s of arr(b.steps, 12)) {
            if (s && s.curing_id) {
                await run("watered", checks.markWatered, { params: { lid: String(s.curing_id) }, body: {} });
            } else if (s && s.step_key && stageKey) {
                await run("step", stageWork.tick, {
                    params: { key: stageKey, step: String(s.step_key) },
                    body: { status: "done", ...(photosLeft.length ? { photos: photosLeft } : {}), ...(photosLeft.length && note ? { note } : {}) },
                });
                photosLeft = [];
            }
        }
        // photos with no step to carry them go on the feed
        if (photosLeft.length) {
            await run("photos", collab.addUpdate, { body: { title: "Today on site", description: note, category: "progress", images: [], photos: photosLeft } });
        }

        // 3. the day's log (headcount, work done) — once per person per day
        const labourRows = arr(b.labour, 20).filter((l) => l && l.trade && Number(l.count) > 0).map((l) => ({ trade: String(l.trade), count: Math.min(500, Math.round(Number(l.count))) }));
        if (labourRows.length || note || b.issues) {
            const r = await run("daily_log", collab.addDailyLog, {
                body: { log_date: date, weather: b.weather || "clear", labour: labourRows, work_done: note, issues: String(b.issues || "").slice(0, 1000), stage: stageKey },
            });
            // already posted today is not a failure of the day: say so plainly
            if (r.status === 409) parts[parts.length - 1] = { part: "daily_log", ok: true, already: true, message: "Today's log was already posted — edit it from the site diary." };
        }

        // 4. material that came in, material used
        for (const m of arr(b.received, 8)) {
            if (m && (m.material || m.label) && Number(m.qty) > 0) {
                await run("received", mat.receive, { body: { date, material: m.material, label: m.label, unit: m.unit, qty: Number(m.qty), party: String(m.party || "") } });
            }
        }
        const used = arr(b.used, 8).filter((m) => m && (m.material || m.label) && Number(m.qty) > 0);
        if (used.length) {
            await run("used", mat.use, { body: { date, items: used.map((m) => ({ material: m.material, label: m.label, unit: m.unit, qty: Number(m.qty) })), note: "Close today", confirm_short_stock: true } });
        }

        // 5. advances — labour money is the builder's alone
        const adv = arr(b.advances, 20).filter((a) => a && a.worker_id && Number(a.amount) > 0);
        if (adv.length && !canAdvance(req)) {
            parts.push({ part: "advances", ok: false, status: 403, message: "Advances are recorded by the builder." });
        } else {
            for (const a of adv) {
                await run("advance", labour.advance, { body: { date, worker_id: a.worker_id, project_id: String(req.project._id), amount: String(a.amount), mode: a.mode || "cash", note: "Close today" } });
            }
        }

        if (!parts.length) return fail(res, 400, "Nothing to save — add who came, what was done or a photo.");
        const saved = parts.filter((p) => p.ok).length;
        if (!saved) return fail(res, 400, parts[0].message || "Nothing could be saved.", { parts });
        return ok(res, { date, parts, saved, failed: parts.length - saved });
    } catch (err) {
        console.error("day close error:", err);
        return fail(res, 500, "Server error");
    }
};
