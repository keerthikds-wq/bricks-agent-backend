const mongoose     = require("mongoose");
const MaterialMove = require("../Model/MaterialMove");
const Project      = require("../Model/Project");
const LedgerEntry  = require("../Model/LedgerEntry");
const money        = require("../Utils/money");
const { MATERIALS, expectedFor, checkUse } = require("../Utils/materialNorms");
const { checkFiles, storeFiles, UploadError } = require("../Utils/upload");
const { callerId } = require("../Middleware/projectAccess");

const ok   = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });

/**
 * Site material stock — what came in, what went into the work, and whether
 * that was about right.
 *
 * Cement, steel and sand going missing is the commonest quiet loss on an
 * Indian site, and it is only ever found at the end. Here every bag in has a
 * delivery note photo, every bag out names the work it went into, and work
 * with dimensions is checked against what it should take (Utils/materialNorms).
 *
 * Supervisors (field staff) can record receipts and use — they are the ones on
 * site. Only the builder attaches the supplier's bill, because that is money.
 */

const KINDS_IN = ["received", "moved_in"];
const KINDS_OUT = ["used", "moved_out", "wasted", "returned"];

function dayOf(s) {
    if (!s) {
        const n = new Date(Date.now() + 5.5 * 3600 * 1000);
        return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 12));
    }
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s).trim());
    if (!m) return null;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
    return d.getUTCMonth() === +m[2] - 1 ? d : null;
}
const inFuture = (d) => d.getTime() > Date.now() + 18 * 3600 * 1000;

/** A material key with its label and unit: a catalogue item, or "other:<name>". */
function materialOf(key, label, unit) {
    if (MATERIALS[key]) return { key, label: MATERIALS[key].label, unit: MATERIALS[key].unit };
    const name = String(label || (String(key || "").startsWith("other:") ? key.slice(6) : "")).trim().slice(0, 40);
    const u = String(unit || "").trim().slice(0, 12);
    if (!name || !u) return null;
    return { key: `other:${name.toLowerCase()}`, label: name, unit: u };
}

async function stockOf(projectId, materials = null) {
    const rows = await MaterialMove.aggregate([
        { $match: { project_id: new mongoose.Types.ObjectId(String(projectId)), is_delete: 0, ...(materials ? { material: { $in: materials } } : {}) } },
        { $group: { _id: { m: "$material", k: "$kind" }, qty: { $sum: "$qty" }, label: { $last: "$label" }, unit: { $last: "$unit" }, last: { $max: "$date" } } },
    ]);
    const map = new Map();
    for (const r of rows) {
        const k = r._id.m;
        if (!map.has(k)) map.set(k, { material: k, label: r.label || MATERIALS[k]?.label || k, unit: r.unit, received: 0, moved_in: 0, used: 0, moved_out: 0, wasted: 0, returned: 0, last_move: null });
        const s = map.get(k);
        s[r._id.k] = Math.round(r.qty * 1000) / 1000;
        if (!s.last_move || r.last > s.last_move) s.last_move = r.last;
    }
    for (const s of map.values()) {
        s.in_stock = Math.round((KINDS_IN.reduce((t, k) => t + s[k], 0) - KINDS_OUT.reduce((t, k) => t + s[k], 0)) * 1000) / 1000;
    }
    return map;
}

// GET /api/projects/:pid/materials
exports.overview = async (req, res) => {
    try {
        const pid = req.project._id;
        const [stock, recent, checks, need] = await Promise.all([
            stockOf(pid),
            MaterialMove.find({ project_id: pid, is_delete: 0 }).sort({ date: -1, createdAt: -1 }).limit(40).lean(),
            MaterialMove.find({ project_id: pid, is_delete: 0, kind: "used", expected_qty: { $gt: 0 } }).lean(),
            // what the drawings say the house takes, if the builder chose to use it (Controller/drawings)
            require("../Model/MaterialNeed").findOne({ project_id: pid, is_delete: 0 }).sort({ createdAt: -1 }).lean(),
        ]);
        // over-use per material across all checked work
        const over = {};
        for (const m of checks) {
            const c = checkUse(m.material, m.qty, m.expected_qty);
            if (!c) continue;
            const o = over[m.material] || (over[m.material] = { material: m.material, used: 0, expected: 0, works: 0, flagged: 0 });
            o.used += m.qty; o.expected += m.expected_qty; o.works += 1;
            if (c.status === "over") o.flagged += 1;
        }
        const usage = Object.values(over).map((o) => ({
            ...o, used: Math.round(o.used * 10) / 10, expected: Math.round(o.expected * 10) / 10,
            over_pct: o.expected ? Math.round(((o.used - o.expected) / o.expected) * 100) : 0,
        }));
        return ok(res, {
            stock: [...stock.values()].sort((a, b) => (MATERIALS[a.material] ? 0 : 1) - (MATERIALS[b.material] ? 0 : 1) || a.label.localeCompare(b.label)),
            usage,
            needed: need ? { rev: need.rev, at: need.createdAt, items: need.items.map((i) => { const s = stock.get(i.material); return { ...i, came: s ? Math.round((s.received + s.moved_in - s.moved_out - s.returned) * 10) / 10 : 0 }; }) } : null,
            recent,
            catalogue: Object.entries(MATERIALS).map(([key, v]) => ({ key, label: v.label, unit: v.unit })),
        });
    } catch (err) {
        console.error("materials overview error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/materials/receive
// { material, label?, unit?, qty, date?, party?, challan_no?, note?, photos?, bill?: { amount | rate, paid?: bool, mode? } }
exports.receive = async (req, res) => {
    try {
        const b = req.body || {};
        const mat = materialOf(b.material, b.label, b.unit);
        if (!mat) return fail(res, 400, "Pick a material (or name it and give its unit)");
        const qty = Number(b.qty);
        if (!(qty > 0) || qty > 1e7) return fail(res, 400, "Quantity must be more than zero");
        const day = dayOf(b.date);
        if (!day) return fail(res, 400, "date must be like 2026-12-04");
        if (inFuture(day)) return fail(res, 400, "A delivery can't be in the future");
        let photos;
        try { photos = checkFiles(b.photos, { max: 4 }); } catch (e) { if (e instanceof UploadError) return fail(res, 400, e.message); throw e; }

        // the bill is money: builder only
        let billPaise = 0;
        const bill = b.bill && req.projectRole === "builder" ? b.bill : null;
        if (b.bill && req.projectRole !== "builder") return fail(res, 403, "Only the builder adds the supplier's bill — record the delivery without it.");
        if (bill) {
            try {
                billPaise = bill.amount != null && bill.amount !== ""
                    ? money.toPaise(String(bill.amount))
                    : Math.round(money.toPaise(String(bill.rate)) * qty);
            } catch (e) { return fail(res, 400, `Bill: ${e.message}`); }
            if (billPaise <= 0) return fail(res, 400, "Bill amount must be more than zero");
        }

        const urls = await storeFiles(photos, `bricksagent/projects/${req.project._id}/materials`);
        const move = await MaterialMove.create({
            builder_id: req.project.builder_id, project_id: req.project._id, material: mat.key, label: mat.label, unit: mat.unit,
            qty, kind: "received", date: day, party: String(b.party || "").slice(0, 80), challan_no: String(b.challan_no || "").slice(0, 40),
            note: String(b.note || "").slice(0, 200), photos: urls, created_by: callerId(req),
        });
        if (bill) {
            const e = await LedgerEntry.create({
                project_id: req.project._id, builder_id: req.project.builder_id, direction: "out", category: "material_bill",
                amount_paise: billPaise, amount: money.toRupees(billPaise),
                status: bill.paid ? "settled" : "pending", settled_on: bill.paid ? day : undefined,
                payment_mode: bill.paid && ["cash", "upi", "bank_transfer", "cheque"].includes(bill.mode) ? bill.mode : "",
                party_name: move.party, description: `${mat.label} — ${qty} ${mat.unit}${move.challan_no ? ` (DC ${move.challan_no})` : ""}`,
                line_items: [{ name: mat.label, qty, unit: mat.unit, rate_paise: Math.round(billPaise / qty), amount_paise: billPaise, rate: money.toRupees(Math.round(billPaise / qty)), amount: money.toRupees(billPaise) }],
                attachments: urls, occurred_on: day, source: "material_receipt", source_ref: move._id, created_by: callerId(req),
            });
            move.ledger_entry_id = e._id;
            await move.save();
            await require("./ledger").syncProjectSpent(req.project._id);
        }
        const stock = (await stockOf(req.project._id, [mat.key])).get(mat.key);
        return ok(res, { move, in_stock: stock?.in_stock ?? qty }, 201);
    } catch (err) {
        console.error("materials receive error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/materials/use
// { date?, note?, work?: {type, grade?, element?, volume_cum? | length_ft,width_ft,depth_ft | area_sqft},
//   items: [{ material, label?, unit?, qty }], confirm_short_stock? }
exports.use = async (req, res) => {
    try {
        const b = req.body || {};
        const day = dayOf(b.date);
        if (!day) return fail(res, 400, "date must be like 2026-12-04");
        if (inFuture(day)) return fail(res, 400, "Use can't be recorded in the future");
        const items = Array.isArray(b.items) ? b.items.slice(0, 8) : [];
        if (!items.length) return fail(res, 400, "Say what was used and how much");

        let exp = null;
        if (b.work && b.work.type) {
            try { exp = expectedFor(b.work); } catch (e) { return fail(res, 400, e.message); }
        }
        const lines = [];
        for (const [i, it] of items.entries()) {
            const mat = materialOf(it.material, it.label, it.unit);
            if (!mat) return fail(res, 400, `Item ${i + 1}: pick a material`);
            const qty = Number(it.qty);
            if (!(qty > 0) || qty > 1e7) return fail(res, 400, `${mat.label}: quantity must be more than zero`);
            lines.push({ mat, qty, expected: exp ? exp.expected[mat.key] : undefined });
        }
        // more than the site has: usually a delivery nobody recorded — say so, let them confirm
        const stock = await stockOf(req.project._id, lines.map((l) => l.mat.key));
        const short = lines.filter((l) => (stock.get(l.mat.key)?.in_stock ?? 0) < l.qty);
        if (short.length && !b.confirm_short_stock) {
            const s = short[0];
            return fail(res, 409, `Only ${stock.get(s.mat.key)?.in_stock ?? 0} ${s.mat.unit} of ${s.mat.label} is on record at this site. Record the delivery first, or confirm to go ahead.`,
                { needs_confirm: "confirm_short_stock" });
        }
        const batch = new mongoose.Types.ObjectId();
        const moves = await MaterialMove.insertMany(lines.map((l) => ({
            builder_id: req.project.builder_id, project_id: req.project._id, material: l.mat.key, label: l.mat.label, unit: l.mat.unit,
            qty: l.qty, kind: "used", date: day, note: String(b.note || "").slice(0, 200),
            work: exp ? { type: b.work.type, label: exp.label, batch_id: batch } : { batch_id: batch },
            expected_qty: l.expected, created_by: callerId(req),
        })));
        const checks = lines.map((l) => checkUse(l.mat.key, l.qty, l.expected)).filter(Boolean);
        return ok(res, { moves, work: exp && { label: exp.label, basis: exp.basis, expected: exp.expected }, checks }, 201);
    } catch (err) {
        console.error("materials use error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/materials/estimate   (no save) — what a piece of work should take
exports.estimate = async (req, res) => {
    try {
        const exp = expectedFor(req.body || {});
        return ok(res, exp);
    } catch (e) {
        return fail(res, 400, e.message);
    }
};

// POST /api/projects/:pid/materials/move { to_project_id, items: [{material, label?, unit?, qty}], date?, note? }
exports.move = async (req, res) => {
    try {
        const b = req.body || {};
        const to = mongoose.isValidObjectId(b.to_project_id) &&
            await Project.findOne({ _id: b.to_project_id, builder_id: req.project.builder_id, is_delete: 0 }).select("name").lean();
        if (!to) return fail(res, 400, "Pick another of your sites to move it to");
        if (String(to._id) === String(req.project._id)) return fail(res, 400, "That's the same site");
        const day = dayOf(b.date);
        if (!day || inFuture(day)) return fail(res, 400, "date must be today or earlier, like 2026-12-04");
        const items = Array.isArray(b.items) ? b.items.slice(0, 8) : [];
        if (!items.length) return fail(res, 400, "Say what is being moved");
        const lines = [];
        for (const it of items) {
            const mat = materialOf(it.material, it.label, it.unit);
            const qty = Number(it.qty);
            if (!mat || !(qty > 0)) return fail(res, 400, "Each item needs a material and a quantity");
            lines.push({ mat, qty });
        }
        const stock = await stockOf(req.project._id, lines.map((l) => l.mat.key));
        for (const l of lines) {
            const have = stock.get(l.mat.key)?.in_stock ?? 0;
            if (have < l.qty) return fail(res, 409, `Only ${have} ${l.mat.unit} of ${l.mat.label} is here to move.`);
        }
        const docs = [];
        for (const l of lines) {
            const pair = new mongoose.Types.ObjectId();
            const base = { builder_id: req.project.builder_id, material: l.mat.key, label: l.mat.label, unit: l.mat.unit, qty: l.qty, date: day, note: String(b.note || "").slice(0, 200), pair_id: pair, created_by: callerId(req) };
            docs.push({ ...base, project_id: req.project._id, kind: "moved_out", party: to.name, other_project_id: to._id });
            docs.push({ ...base, project_id: to._id, kind: "moved_in", party: req.project.name, other_project_id: req.project._id });
        }
        const moves = await MaterialMove.insertMany(docs);
        // Quantity moves; the cost stays on the site whose bill paid for it.
        return ok(res, { moves, note: `The cost stays on ${req.project.name}'s books — only the material moves.` }, 201);
    } catch (err) {
        console.error("materials move error:", err);
        return fail(res, 500, "Server error");
    }
};

// POST /api/projects/:pid/materials/adjust { material, label?, unit?, qty, kind: wasted|returned, date?, note? }
exports.adjust = async (req, res) => {
    try {
        const b = req.body || {};
        if (!["wasted", "returned"].includes(b.kind)) return fail(res, 400, "kind must be wasted or returned");
        const mat = materialOf(b.material, b.label, b.unit);
        const qty = Number(b.qty);
        if (!mat || !(qty > 0)) return fail(res, 400, "Pick a material and a quantity");
        const day = dayOf(b.date);
        if (!day || inFuture(day)) return fail(res, 400, "date must be today or earlier, like 2026-12-04");
        const have = (await stockOf(req.project._id, [mat.key])).get(mat.key)?.in_stock ?? 0;
        if (have < qty) return fail(res, 409, `Only ${have} ${mat.unit} of ${mat.label} is on record here.`);
        const move = await MaterialMove.create({
            builder_id: req.project.builder_id, project_id: req.project._id, material: mat.key, label: mat.label, unit: mat.unit,
            qty, kind: b.kind, date: day, party: String(b.party || "").slice(0, 80), note: String(b.note || "").slice(0, 200), created_by: callerId(req),
        });
        return ok(res, { move }, 201);
    } catch (err) {
        console.error("materials adjust error:", err);
        return fail(res, 500, "Server error");
    }
};

// DELETE /api/projects/:pid/materials/moves/:mid — a wrong entry (a move takes its pair with it)
exports.remove = async (req, res) => {
    try {
        const m = mongoose.isValidObjectId(req.params.mid) &&
            await MaterialMove.findOne({ _id: req.params.mid, project_id: req.project._id, is_delete: 0 });
        if (!m) return fail(res, 404, "Entry not found");
        const q = m.pair_id ? { pair_id: m.pair_id } : m.work?.batch_id ? { "work.batch_id": m.work.batch_id } : { _id: m._id };
        await MaterialMove.updateMany({ ...q, is_delete: 0 }, { $set: { is_delete: 1 } });
        let billNote = null;
        if (m.ledger_entry_id) {
            const e = await LedgerEntry.findById(m.ledger_entry_id);
            if (e && e.status === "pending") {
                e.is_delete = 1; await e.save();
                await require("./ledger").syncProjectSpent(req.project._id);
                billNote = "Its unpaid bill was removed too.";
            } else if (e) {
                billNote = "Its bill was already paid, so it stays in the books — cancel it in Money if it was wrong.";
            }
        }
        return ok(res, { removed: true, bill: billNote });
    } catch (err) {
        console.error("materials remove error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.stockOf = stockOf;
