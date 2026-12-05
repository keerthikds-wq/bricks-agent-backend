const User = require("../Model/User");
const aiProvider = require("../Utils/aiProvider");
const aiGuard = require("../Utils/aiGuard");
const { checkBill } = require("../Utils/docRead");

const ok   = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message, extra = {}) => res.status(s).json({ success: false, message, ...extra });
const uid  = (req) => String(req.user?.id || req.user?._id);

/**
 * Photo → entries. A photo of a supplier's bill, a delivery note (challan) or
 * a petty-cash bill is read by the vision model and comes back as a DRAFT —
 * supplier, bill no., date, items with qty × rate, GST, total — already
 * checked line by line in code (Utils/docRead). The app pre-fills the
 * delivery / bill / spend form with it; the builder fixes anything and saves.
 * Nothing is written here.
 *
 * Uses one request from the daily AI allowance; given back if the read fails.
 */

const IMAGE_RE = /^data:image\/(jpeg|jpg|png|webp);base64,/;
const MAX_CHARS = 6 * 1024 * 1024;

const PROMPT =
    "You read Indian construction-material bills, tax invoices, delivery challans and shop receipts from a photo. " +
    "Copy exactly what is printed or handwritten — do not calculate, guess or round anything. If a value is not on the paper, use null. " +
    "Numbers: digits only (no ₹, no commas). Dates as printed. Return ONLY JSON:\n" +
    '{"supplier":string|null,"bill_no":string|null,"date":string|null,"gstin":string|null,"vehicle_no":string|null,' +
    '"items":[{"name":string,"qty":number|null,"unit":string|null,"rate":number|null,"amount":number|null}],' +
    '"subtotal":number|null,"gst_amount":number|null,"total":number|null,"handwritten":boolean}';

/** Read one photo (the model) and check it (code). Shared by the endpoint and eval/run.js. */
async function readBillPhoto(photo, kind = "bill") {
    const what = kind === "delivery_note" ? "This is a delivery challan (it may have no prices)." : kind === "cash_bill" ? "This is a small shop receipt paid in cash." : "This is a supplier's bill or tax invoice.";
    const out = await aiProvider.chat({
        messages: [
            { role: "system", content: PROMPT },
            { role: "user", content: [{ type: "text", text: `${what} Read it.` }, { type: "image_url", image_url: { url: photo } }] },
        ],
        maxTokens: 1500, temperature: 0, json: true, vision: true, timeoutMs: 120000,
    });
    const raw = aiGuard.extractJson(out.text);
    if (!raw) return { raw: null, model: out.model };
    return { raw, model: out.model, ...checkBill(raw) };
}

async function planOf(id) {
    const u = await User.findById(id).select("role plan").lean();
    return u?.role === "builder" ? (u.plan || "trial") : "free";
}

// POST /api/ai/read-bill { photo, kind?: "bill" | "delivery_note" | "cash_bill" }
exports.readBill = async (req, res) => {
    const me = uid(req);
    let charged = false;
    try {
        const photo = String(req.body?.photo || "");
        if (!IMAGE_RE.test(photo.slice(0, 40))) return fail(res, 400, "Send a photo (JPEG, PNG or WebP)");
        if (photo.length > MAX_CHARS) return fail(res, 400, "That photo is too large — retake it at a lower quality");
        const kind = ["bill", "delivery_note", "cash_bill"].includes(req.body?.kind) ? req.body.kind : "bill";

        const quota = await aiGuard.consumeQuota(me, await planOf(me));
        if (!quota.allowed) {
            return res.status(429).json({ success: false, limit_reached: true, usage: quota, message: `Daily AI limit of ${quota.limit} reached. Enter it by hand, or try tomorrow.` });
        }
        charged = true;

        const { raw, draft, flags } = await readBillPhoto(photo, kind);
        if (!raw) {
            await aiGuard.refundQuota(me);
            return fail(res, 502, "The photo couldn't be read — try a clearer, straighter one with the whole bill in view.");
        }
        return ok(res, { kind, draft, flags, handwritten: raw.handwritten === true, usage: quota });
    } catch (err) {
        if (charged) await aiGuard.refundQuota(me);
        console.error("read bill error:", err.message);
        return fail(res, err.status === 503 ? 503 : 502, err.status === 503 ? err.message : "Reading the photo failed — please try again, or enter it by hand.");
    }
};

module.exports.readBillPhoto = readBillPhoto;
module.exports.PROMPT = PROMPT;
