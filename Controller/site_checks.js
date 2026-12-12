const SiteCheck = require("../Model/SiteCheck");
const CuringLog = require("../Model/CuringLog");
const { TEMPLATES, curingDays, strippingPlan, cubeVerdict } = require("../data/siteChecks");
const { callerId } = require("../Middleware/projectAccess");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });

/**
 * Site inspections — stage checklists, curing and cube tests.
 *
 * Read by everyone on the project (an owner seeing that the slab cover was
 * checked is the point); written by the builder and site staff.
 *
 * ── Days are IST days ────────────────────────────────────────────────────────
 * The server runs in UTC. "Watered today" must mean today on the site, so a day
 * is the IST calendar date — otherwise a 6 am watering in Bengaluru lands on
 * the previous day's row.
 */
const IST_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const istDay = (d = new Date()) => new Date(new Date(d).getTime() + IST_MS).toISOString().slice(0, 10);
const dayIndex = (key) => Math.round(Date.parse(key + "T00:00:00Z") / DAY_MS);
const addDays = (key, n) => new Date((dayIndex(key) + n) * DAY_MS).toISOString().slice(0, 10);

const templateByKey = Object.fromEntries(TEMPLATES.map((t) => [t.key, t]));

function counts(items) {
    const c = { total: items.length, answered: 0, pass: 0, fail: 0, na: 0, critical_fail: 0 };
    for (const it of items) {
        if (it.result) c.answered++;
        if (it.result === "pass") c.pass++;
        if (it.result === "fail") {
            c.fail++;
            if (it.critical) c.critical_fail++;
        }
        if (it.result === "na") c.na++;
    }
    return c;
}

function runSummary(r) {
    return {
        _id: r._id,
        template_key: r.template_key,
        stage: r.stage,
        title: r.title,
        location: r.location,
        status: r.status,
        counts: counts(r.items),
        createdAt: r.createdAt,
        completed_at: r.completed_at,
    };
}

/** Everything the curing card needs, worked out on the server. */
function curingView(log, today = istDay()) {
    const poured = istDay(log.poured_on);
    const required = curingDays(log.cement, log.hot_weather);
    const lastDay = addDays(poured, required - 1);
    const dayNumber = dayIndex(today) - dayIndex(poured) + 1;
    const inWindow = new Set(log.watered.filter((d) => d >= poured && d <= lastDay));
    const elapsedInWindow = Math.max(0, Math.min(required, dayNumber));
    const missed = [];
    for (let i = 0; i < elapsedInWindow; i++) {
        const d = addDays(poured, i);
        if (d < today && !inWindow.has(d)) missed.push(d);
    }
    const finished = dayNumber > required;

    const pourMs = new Date(log.poured_on).getTime();
    const stripping = strippingPlan(log.element_type, log.span_m).map((s) => {
        const at = s.hours ? new Date(pourMs + s.hours * 3600 * 1000) : new Date(pourMs + s.days * DAY_MS);
        return { ...s, earliest: at };
    });

    const cubes = [7, 28].map((age) => {
        const due = addDays(poured, age);
        const results = log.cubes.filter((c) => c.age === age);
        const latest = results[results.length - 1];
        return {
            age,
            due,
            done: !!latest,
            overdue: !latest && today > due,
            mpa: latest ? latest.mpa : [],
            verdict: latest ? cubeVerdict(log.grade, age, latest.mpa) : null,
        };
    });

    return {
        _id: log._id,
        element: log.element,
        element_type: log.element_type,
        span_m: log.span_m,
        cement: log.cement,
        grade: log.grade,
        hot_weather: log.hot_weather,
        poured_on: poured,
        required_days: required,
        last_day: lastDay,
        day_number: dayNumber,
        days_watered: inWindow.size,
        watered: [...inWindow].sort(),
        missed,
        watered_today: log.watered.includes(today),
        active: !finished && dayNumber >= 1,
        finished,
        stripping,
        cubes,
    };
}

/* ── Read ─────────────────────────────────────────────────────────────────── */

// GET /api/projects/:pid/checks
exports.overview = async (req, res) => {
    try {
        const pid = req.project._id;
        const [runs, logs] = await Promise.all([
            SiteCheck.find({ project_id: pid, is_delete: { $ne: 1 } }).sort({ createdAt: -1 }).lean(),
            CuringLog.find({ project_id: pid, is_delete: { $ne: 1 } }).sort({ poured_on: -1 }).lean(),
        ]);
        const today = istDay();
        const curing = logs.map((l) => curingView(l, today));

        // Per stage: the latest run of each one-off checklist.
        const stages = TEMPLATES.filter((t) => !t.repeats).map((t) => {
            const latest = runs.find((r) => r.template_key === t.key);
            return {
                key: t.key,
                stage: t.stage,
                title: t.title,
                when: t.when,
                total: t.items.length,
                critical: t.items.filter((i) => i.critical).length,
                latest: latest ? runSummary(latest) : null,
            };
        });
        const recurring = TEMPLATES.filter((t) => t.repeats).map((t) => ({
            key: t.key,
            stage: t.stage,
            title: t.title,
            when: t.when,
            total: t.items.length,
            runs: runs.filter((r) => r.template_key === t.key).slice(0, 5).map(runSummary),
        }));

        // What needs doing today, plainest first.
        const due = [];
        for (const c of curing) {
            if (c.active && !c.watered_today) {
                due.push({ kind: "water", ref: c._id, text: `Water ${c.element}`, detail: `Day ${c.day_number} of ${c.required_days}` });
            }
            for (const cube of c.cubes) {
                if (!cube.done && cube.due <= today) {
                    due.push({
                        kind: "cube",
                        ref: c._id,
                        text: `${cube.age}-day cube test — ${c.element}`,
                        detail: cube.overdue ? `was due ${cube.due}` : "due today",
                    });
                }
            }
        }
        for (const r of runs.filter((x) => x.status === "open")) {
            const n = counts(r.items);
            due.push({ kind: "check", ref: r._id, text: `Finish: ${r.title}`, detail: `${n.answered} of ${n.total} answered` });
        }

        return ok(res, { stages, recurring, curing, due, today });
    } catch (err) {
        console.error("checks overview error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/:pid/checks/:cid
exports.getRun = async (req, res) => {
    const run = await SiteCheck.findOne({ _id: req.params.cid, project_id: req.project._id, is_delete: { $ne: 1 } }).lean();
    if (!run) return fail(res, 404, "Inspection not found");
    return ok(res, { ...run, counts: counts(run.items) });
};

/* ── Write ────────────────────────────────────────────────────────────────── */

// POST /api/projects/:pid/checks  { template_key, location? }
exports.startRun = async (req, res) => {
    try {
        const t = templateByKey[req.body?.template_key];
        if (!t) return fail(res, 400, "Unknown checklist");
        // One open run of a checklist at a time, so two people do not fill in
        // two copies of the same inspection.
        const open = await SiteCheck.findOne({ project_id: req.project._id, is_delete: { $ne: 1 }, template_key: t.key, status: "open" });
        if (open) return ok(res, { ...open.toObject(), counts: counts(open.items) });

        const run = await SiteCheck.create({
            project_id: req.project._id,
            template_key: t.key,
            stage: t.stage,
            title: t.title,
            location: String(req.body?.location || "").slice(0, 120),
            items: t.items.map((i) => ({ ...i, result: null, note: "" })),
            started_by: callerId(req),
        });
        return ok(res, { ...run.toObject(), counts: counts(run.items) }, 201);
    } catch (err) {
        console.error("startRun error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /api/projects/:pid/checks/:cid/items/:key  { result, note }
exports.answerItem = async (req, res) => {
    try {
        const { result, note } = req.body || {};
        if (![ "pass", "fail", "na", null ].includes(result ?? null)) {
            return fail(res, 400, "Answer must be pass, fail or not applicable");
        }
        const run = await SiteCheck.findOne({ _id: req.params.cid, project_id: req.project._id, is_delete: { $ne: 1 } });
        if (!run) return fail(res, 404, "Inspection not found");
        if (run.status === "done") return fail(res, 409, "This inspection is already closed");
        const it = run.items.find((i) => i.key === req.params.key);
        if (!it) return fail(res, 404, "Item not found");
        // A failed item has to say what was wrong — "fail" alone cannot be acted on.
        if (result === "fail" && !String(note ?? it.note ?? "").trim()) {
            return fail(res, 400, "Say what was wrong, so it can be fixed");
        }
        it.result = result ?? null;
        if (note !== undefined) it.note = String(note).slice(0, 500);
        it.answered_by = callerId(req);
        it.answered_at = new Date();
        run.markModified("items");
        await run.save();
        return ok(res, { ...run.toObject(), counts: counts(run.items) });
    } catch (err) {
        console.error("answerItem error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /api/projects/:pid/checks/:cid/complete
exports.completeRun = async (req, res) => {
    try {
        const run = await SiteCheck.findOne({ _id: req.params.cid, project_id: req.project._id, is_delete: { $ne: 1 } });
        if (!run) return fail(res, 404, "Inspection not found");
        const c = counts(run.items);
        if (c.answered < c.total) {
            return fail(res, 400, `${c.total - c.answered} item(s) still need an answer`);
        }
        run.status = "done";
        run.completed_by = callerId(req);
        run.completed_at = new Date();
        await run.save();
        return ok(res, { ...run.toObject(), counts: c });
    } catch (err) {
        console.error("completeRun error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/curing
exports.addCuring = async (req, res) => {
    try {
        const b = req.body || {};
        const element = String(b.element || "").trim();
        if (!element) return fail(res, 400, "Name the element, e.g. \"First floor slab\"");
        const poured = b.poured_on ? new Date(b.poured_on) : new Date();
        if (isNaN(poured.getTime())) return fail(res, 400, "Pour date is not a date");
        if (poured.getTime() > Date.now() + DAY_MS) return fail(res, 400, "Pour date is in the future");
        const log = await CuringLog.create({
            project_id: req.project._id,
            element,
            element_type: ["footing", "column", "beam", "slab", "wall", "other"].includes(b.element_type) ? b.element_type : "other",
            span_m: Math.max(0, Number(b.span_m) || 0),
            cement: ["opc", "ppc", "psc"].includes(b.cement) ? b.cement : "opc",
            grade: /^M\d{2}$/.test(String(b.grade || "")) ? b.grade : "M20",
            hot_weather: !!b.hot_weather,
            poured_on: poured,
            created_by: callerId(req),
        });
        return ok(res, curingView(log.toObject()), 201);
    } catch (err) {
        console.error("addCuring error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/curing/:lid/water  { date? }
exports.markWatered = async (req, res) => {
    try {
        const log = await CuringLog.findOne({ _id: req.params.lid, project_id: req.project._id, is_delete: { $ne: 1 } });
        if (!log) return fail(res, 404, "Curing log not found");
        const today = istDay();
        const day = req.body?.date ? istDay(req.body.date) : today;
        if (day > today) return fail(res, 400, "Cannot mark a future day");
        if (day < istDay(log.poured_on)) return fail(res, 400, "That day is before the pour");
        if (!log.watered.includes(day)) {
            log.watered.push(day);
            await log.save();
        }
        return ok(res, curingView(log.toObject(), today));
    } catch (err) {
        console.error("markWatered error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/curing/:lid/cubes  { age: 7|28, mpa: [n, n, n] }
exports.addCubes = async (req, res) => {
    try {
        const age = Number(req.body?.age);
        const mpa = (req.body?.mpa || []).map(Number).filter((x) => x > 0 && x < 150);
        if (![7, 28].includes(age)) return fail(res, 400, "Cube age is 7 or 28 days");
        if (mpa.length < 1 || mpa.length > 3) return fail(res, 400, "Enter 1 to 3 cube strengths in N/mm²");
        const log = await CuringLog.findOne({ _id: req.params.lid, project_id: req.project._id, is_delete: { $ne: 1 } });
        if (!log) return fail(res, 404, "Curing log not found");
        log.cubes.push({ age, mpa, by: callerId(req) });
        await log.save();
        return ok(res, curingView(log.toObject()));
    } catch (err) {
        console.error("addCubes error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /api/projects/:pid/checks/templates/:key — the checklist, for preview.
exports.template = (req, res) => {
    const t = templateByKey[req.params.key];
    if (!t) return fail(res, 404, "Unknown checklist");
    return ok(res, t);
};

module.exports.istDay = istDay;
module.exports.curingView = curingView;
