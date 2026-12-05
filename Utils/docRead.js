/**
 * Reading a bill or delivery note from a photo — the checking half.
 *
 * The model reads the paper (Controller/ai_read.js); everything here is plain
 * code, so what the builder is shown has been checked line by line:
 *   • each line's quantity × rate against its amount
 *   • the lines against the subtotal, subtotal + GST against the total
 *   • each line matched to a site-stock material by its words (not by the AI)
 * Anything that doesn't add up is listed as a flag next to the draft. Nothing
 * is saved until the builder confirms the draft in the app.
 */
const money = require("./money");

const MATERIAL_WORDS = [
    ["cement", /\b(cement|opc|ppc|psc|ultratech|ramco|acc|dalmia|birla|zuari|coromandel|chettinad|bharathi)\b/i],
    ["steel", /\b(steel|tmt|fe ?5\d\d|rod|bars?|jsw|tata tiscon|kamdhenu|vizag|sail)\b/i],
    ["sand", /\b(sand|m[- ]?sand|p[- ]?sand|river sand|plaster sand)\b/i],
    ["aggregate", /\b(aggregate|jelly|jalli|metal|gitti|blue metal|chips|20 ?mm|40 ?mm|12 ?mm)\b/i],
    ["bricks", /\b(bricks?|red bricks?|wire ?cut)\b/i],
    ["blocks", /\b(blocks?|aac|solid block|hollow block|concrete block)\b/i],
    ["tiles", /\b(tiles?|vitrified|ceramic|granite|marble)\b/i],
    ["paint", /\b(paint|emulsion|primer|putty|enamel|asian paints|berger|nerolac)\b/i],
];

const UNIT_WORDS = {
    bag: /\b(bags?|bg)\b/i, kg: /\b(kgs?|kilo)\b/i, ton: /\b(tons?|tonnes?|mt)\b/i, cft: /\b(cft|cu\.? ?ft|cubic feet)\b/i,
    nos: /\b(nos?|pcs?|pieces?|numbers?)\b/i, sqft: /\b(sq\.? ?ft|sft)\b/i, litre: /\b(l|ltrs?|litres?|liters?)\b/i,
    load: /\b(loads?|lorry|truck|tipper|unit)\b/i,
};

function materialOf(name) {
    const s = String(name || "");
    for (const [key, re] of MATERIAL_WORDS) if (re.test(s)) return key;
    return null;
}

function unitOf(u) {
    const s = String(u || "").trim();
    for (const [k, re] of Object.entries(UNIT_WORDS)) if (re.test(s)) return k;
    return s.toLowerCase().slice(0, 12) || null;
}

/** Rupees in whatever shape the model returned ("1,25,000.00", 125000, "₹125000") → paise, or null. */
function paise(v) {
    if (v == null || v === "") return null;
    const s = String(v).replace(/[₹,\s]|rs\.?|inr/gi, "");
    if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
    return Math.round(Number(s) * 100);
}
const num = (v) => {
    if (v == null || v === "") return null;
    const n = Number(String(v).replace(/[,\s]/g, ""));
    return Number.isFinite(n) ? n : null;
};

/** "2026-12-04", "04/12/2026", "4-12-26" → "YYYY-MM-DD" (Indian day-first), or null. */
function isoDate(s) {
    const t = String(s || "").trim();
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
    if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
    m = /^(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{2,4})$/.exec(t);
    if (m) {
        const y = m[3].length === 2 ? `20${m[3]}` : m[3];
        const d = new Date(Date.UTC(+y, +m[2] - 1, +m[1]));
        if (d.getUTCMonth() === +m[2] - 1 && +m[1] <= 31) return `${y}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
    }
    return null;
}

// ₹39,000 rather than ₹39,000.00 when there are no paise
const rs = (p) => money.formatRupees(p).replace(/\.00$/, "");
const near = (a, b) => Math.abs(a - b) <= Math.max(100, Math.abs(b) * 0.005);   // ₹1 or 0.5%

/**
 * Clean up what the model read and check it.
 * Returns { draft, flags } — draft amounts in paise, quantities as numbers.
 */
function checkBill(raw) {
    const r = raw && typeof raw === "object" ? raw : {};
    const flags = [];
    const items = (Array.isArray(r.items) ? r.items : []).slice(0, 30).map((it, i) => {
        const qty = num(it?.qty);
        const rate = paise(it?.rate);
        const amount = paise(it?.amount);
        const name = String(it?.name || "").trim().slice(0, 80);
        const line = { name, qty, unit: unitOf(it?.unit), rate_paise: rate, amount_paise: amount, material: materialOf(`${name} ${it?.unit || ""}`) };
        if (qty != null && rate != null && amount != null && !near(Math.round(qty * rate), amount)) {
            flags.push(`Line ${i + 1} (${name || "item"}): ${qty} × ${rs(rate)} = ${rs(Math.round(qty * rate))}, but the bill says ${rs(amount)}.`);
        }
        if (amount == null && qty != null && rate != null) line.amount_paise = Math.round(qty * rate);
        return line;
    }).filter((l) => l.name || l.amount_paise);

    const lineSum = items.reduce((t, l) => t + (l.amount_paise || 0), 0);
    const subtotal = paise(r.subtotal);
    const gst = paise(r.gst_amount) ?? 0;
    const total = paise(r.total);
    if (subtotal != null && items.length && !near(lineSum, subtotal)) {
        flags.push(`The lines add up to ${rs(lineSum)}, but the subtotal says ${rs(subtotal)}.`);
    }
    const base = subtotal ?? lineSum;
    if (total != null && base && !near(base + gst, total)) {
        flags.push(`${rs(base)}${gst ? ` + GST ${rs(gst)}` : ""} = ${rs(base + gst)}, but the total says ${rs(total)}.`);
    }
    const gstin = String(r.gstin || "").toUpperCase().replace(/\s/g, "");
    if (gstin && !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/.test(gstin)) flags.push(`The GSTIN "${gstin}" doesn't look right — check it on the bill.`);
    if (!items.length && total == null) flags.push("Couldn't read any items or a total — try a clearer, straighter photo.");

    return {
        draft: {
            supplier: String(r.supplier || "").trim().slice(0, 80),
            bill_no: String(r.bill_no || "").trim().slice(0, 40),
            date: isoDate(r.date),
            gstin: gstin || "",
            items,
            // worked out from the lines only when the lines had amounts — never a made-up zero
            subtotal_paise: subtotal ?? (items.some((l) => l.amount_paise) ? lineSum : null),
            gst_paise: gst || 0,
            total_paise: total ?? (items.some((l) => l.amount_paise) ? lineSum + gst : null),
            vehicle_no: String(r.vehicle_no || "").trim().slice(0, 20),
        },
        flags,
    };
}

module.exports = { checkBill, materialOf, unitOf, paise, isoDate };
