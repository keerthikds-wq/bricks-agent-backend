/**
 * The estimate, from the builder's own numbers.
 *
 * It used to be one question to a language model: "estimate a 1500 sq ft
 * house in Bengaluru" — an answer any phone assistant gives, built on nobody's
 * real costs. Now nothing in it is guessed by a model:
 *
 *   quantities  the BOQ thumb rules on the built-up area (Controller/boq.js),
 *               with the masonry and paint taken from the site's own floor plan
 *               when one is saved (Utils/wallQuantities)
 *   prices      the builder's own bill rates (Utils/builderBook), else the
 *               what builders near you pay (pooled from bills), else the thumb-rule rate — each line says which
 *   labour      what the builder's own sites cost in labour per sq ft, else a
 *               typical contract rate, labelled
 *   tiers       economy / standard / premium are the BOQ's specification steps
 *               (the same rule, a better spec), never a model's mood
 *
 * The result keeps the shape the app's cost-estimate screen already reads
 * (tiers → totals, breakdown, materials) and adds the line-by-line source.
 */
const { THUMB_RULES_PER_SQFT } = require("../Controller/boq");
const { rateFor, fig } = require("./builderBook");

const TIERS = ["economy", "standard", "premium"];

/** Which tracked material a BOQ line is, by name — explicit, never fuzzy (an adhesive is not cement). */
const RULE_MATERIAL = {
    "OPC Cement 53 Grade": "cement",
    "TMT Steel Bars Fe-500D": "steel",
    "River Sand (Fine Aggregate)": "sand",
    "M-Sand (Manufactured Sand)": "sand",
    "Coarse Aggregate 20mm (Jelly)": "aggregate",
    "Red Clay Bricks (Modular)": "bricks",
    "Ceramic Floor Tiles": "tiles",
    "Wall Tiles (Bathroom & Kitchen)": "tiles",
    "Interior Emulsion Paint": "paint",
    "Exterior Weather-Proof Paint": "paint",
    "Plywood (18mm, BWR Grade)": "plywood",
};

/** Labour contract rates by spec, ₹ per sq ft built-up — used only when the builder's own sites can't say. */
const TYPICAL_LABOUR = { economy: 300, standard: 360, premium: 450 };
/**
 * What each level means — the materials and the brands a builder in India
 * typically uses at that spec, so an owner can see what the difference in price
 * buys. They are examples of the grade (a builder picks their own brands); the
 * prices in the estimate come from the builder's bills and the market, never
 * from this table. `category` ties each row to the estimate's own lines, so the
 * app can say how much that part adds at each level.
 */
const { L } = require("./i18n");
const SPECS = {
    levels: {
        economy: L("Sound and durable for a budget: standard grades, plain finishes, the trusted value brands."),
        standard: L("What most owners choose: branded materials throughout, better tiles and fittings, UPVC windows."),
        premium: L("Top grades and premium brands: large-format flooring, designer fittings, solid teak, system windows."),
    },
    rows: [
        { area: L("Cement"), category: "Structural", economy: L("PPC cement — Ramco, Dalmia, Chettinad"), standard: L("OPC 53 grade — UltraTech, ACC, Ramco Supergrade"), premium: L("OPC 53 premium — UltraTech Premium, ACC Gold") },
        { area: L("Steel"), category: "Structural", economy: L("Fe 500 TMT, ISI marked"), standard: L("Fe 500D TMT — JSW Neosteel, Vizag (RINL), Kamdhenu"), premium: L("Fe 550D TMT — TATA Tiscon, JSW Neosteel") },
        { area: L("Walls"), category: "Structural", economy: L("Red clay bricks or solid concrete blocks"), standard: L("Wire-cut bricks or AAC blocks"), premium: L("AAC blocks (Magicrete, Renacon) — lighter, cooler walls") },
        { area: L("Waterproofing"), category: "Structural", economy: L("Dr. Fixit LW+ in roof concrete"), standard: L("Dr. Fixit coatings on roof and bathrooms"), premium: L("Membrane waterproofing on the roof and every wet area") },
        { area: L("Flooring"), category: "Finishing & Flooring", economy: L("Vitrified tiles 2'×2' — Kajaria, Somany value ranges"), standard: L("Glazed vitrified 4'×2' — Kajaria, Somany, Johnson"), premium: L("Italian marble or large slabs 4'×8', granite on stairs") },
        { area: L("Paint"), category: "Finishing & Flooring", economy: L("Asian Paints Tractor Emulsion inside, Ace outside"), standard: L("Asian Apcolite or Berger Easy Clean inside, Apex outside"), premium: L("Asian Royale or Dulux Velvet Touch inside, Apex Ultima outside") },
        { area: L("Kitchen"), category: "Finishing & Flooring", economy: L("Granite platform, stainless steel sink"), standard: L("Granite platform with basic modular units"), premium: L("Quartz counter, full modular kitchen") },
        { area: L("Bathroom fittings"), category: "Plumbing & Electrical", economy: L("Hindware or Parryware basic range"), standard: L("Jaquar Continental or Cera"), premium: L("Kohler, Grohe or Jaquar Artize, concealed cisterns") },
        { area: L("Pipes"), category: "Plumbing & Electrical", economy: L("PVC pipes — Supreme, Finolex"), standard: L("CPVC hot and cold lines — Astral, Ashirvad"), premium: L("CPVC with pressure pumps and a hot water line to every bath") },
        { area: L("Wiring & switches"), category: "Plumbing & Electrical", economy: L("FR wires — Finolex, Polycab; Anchor switches"), standard: L("FR-LSH wires — Havells, Polycab; Havells or Legrand switches"), premium: L("FRLS-HF wires; Legrand Arteor or Schneider, automation-ready") },
        { area: L("Doors & windows"), category: "Doors, Windows & Wood", economy: L("Sal wood frames, flush doors, aluminium or MS windows"), standard: L("Teak main door, laminated flush doors, UPVC windows"), premium: L("Solid teak doors, UPVC or aluminium system windows (Fenesta class)") },
    ],
    note: L("Brands are examples of each grade — the builder picks the final makes. The prices come from the builder's own bills and the market."),
};

// the names of the estimate's parts, as the app shows them (marked so they get translated)
const PART_NAMES = [L("Structural"), L("Finishing & Flooring"), L("Plumbing & Electrical"), L("Doors, Windows & Wood"), L("Labour")];
void PART_NAMES;

/** One level's money by part: the estimate's own lines summed by category, and labour. */
function byCategory(t) {
    const out = {};
    for (const l of t.lines || []) out[l.category] = (out[l.category] || 0) + l.amount;
    out.Labour = t.labour ? t.labour.amount : 0;
    return out;
}

const EQUIPMENT_SHARE = 0.03;   // scaffolding, mixer, vibrator, small tools
const CONTINGENCY = 0.05;

/**
 * A rate from the book is only used if it is the same kind of number as the
 * rule's: more than 4× away from the typical rate means a different unit (a
 * bill "per 1000 bricks", a bundle of steel), and is left out — a wrong unit
 * read as a rate is the one mistake that would make every total wrong.
 */
function plausible(rate, typical) {
    return rate > 0 && typical > 0 && rate / typical <= 4 && rate / typical >= 0.25;
}

/**
 * @param project  { area_sqft, floors, name }
 * @param book     Utils/builderBook bookFor(...)
 * @param opts     { plan: { built_up_sqft, floors, walls (wallQuantities) } | null, margin_pct }
 */
function estimateFor(project, book, { plan = null, margin_pct = 10, overrides = null } = {}) {
    // the builder's own changes: a rate (for the standard spec), a quantity, the labour rate
    const ov = cleanOverrides(overrides);
    // The site's size is what the builder declared (Utils/siteSize) — a drawn floor
    // plan never overrides it. It once did: a 4,500 sq ft site was estimated at the
    // 720 sq ft its first plan happened to draw. The plan only adds its measured
    // walls and paint, and only when it draws the same house (within 15%).
    const size = require("./siteSize").siteSize(project);
    const planSqft = (plan && plan.built_up_sqft) || 0;
    const planMatches = !!(planSqft && size.sqft && Math.abs(planSqft - size.sqft) / size.sqft <= 0.15);
    const builtUp = size.sqft || planSqft;
    const usePlan = !!plan && (planMatches || !size.sqft);
    const floors = Math.max(1, Number(project.floors) || (plan && plan.floors) || 1);
    if (!(builtUp >= 100)) {
        const e = new Error("Add the site's built-up area (all floors) in its details — an estimate needs the size.");
        e.status = 400;
        throw e;
    }
    // what the plan says about masonry and paint, when it draws this house
    const fromPlan = {};
    if (usePlan && plan.walls && Array.isArray(plan.walls.materials)) {
        let bricks = 0, paintIn = 0, paintOut = 0;
        for (const m of plan.walls.materials) {
            if (m.expected && m.expected.bricks) bricks += m.expected.bricks;
            if (/inside paint/i.test(m.work) && m.expected.paint) paintIn += m.expected.paint;
            if (/outside paint/i.test(m.work) && m.expected.paint) paintOut += m.expected.paint;
        }
        if (bricks) fromPlan["Red Clay Bricks (Modular)"] = Math.ceil(bricks * 1.05);              // 5% breakage
        if (paintIn) fromPlan["Interior Emulsion Paint"] = Math.ceil(paintIn * 1.1);              // 10% allowance
        if (paintOut) fromPlan["Exterior Weather-Proof Paint"] = Math.ceil(paintOut * 1.1);
    }

    const rules = [
        ...THUMB_RULES_PER_SQFT.structural.map((r) => ({ ...r, group: "material" })),
        ...THUMB_RULES_PER_SQFT.finishing.map((r) => ({ ...r, group: "finishing" })),
        ...THUMB_RULES_PER_SQFT.plumbing.map((r) => ({ ...r, group: "material" })),
        ...THUMB_RULES_PER_SQFT.doors_windows.map((r) => ({ ...r, group: "finishing" })),
    ];
    const count = { your_bills: 0, market: 0, typical: 0, floor_plan: 0 };
    const tiers = {};
    for (const tier of TIERS) {
        const lines = [];
        for (const r of rules) {
            const planQty = fromPlan[r.material];
            const setQty = ov.qtys[r.material];
            const qty = setQty != null ? setQty : planQty != null ? planQty : Math.ceil(r.qty[tier] * builtUp * 100) / 100;
            // the price: the builder's own (scaled to this spec), else the market, else the rule
            const material = RULE_MATERIAL[r.material];
            const book_rate = material ? rateFor(book, material, r.unit) : null;
            const specScale = r.rate[tier] / r.rate.standard;
            let rate = r.rate[tier], source = "typical", n = 0, confidence = "none", note = null;
            if (ov.rates[r.material] != null) {
                rate = Math.round(ov.rates[r.material] * specScale * 100) / 100;
                source = "you set"; n = 0; confidence = "high";
                if (tier !== "standard" && specScale !== 1) note = `${tier} spec`;
            } else if (book_rate && plausible(book_rate.value, r.rate.standard)) {
                rate = Math.round(book_rate.value * specScale * 100) / 100;
                source = book_rate.source; n = book_rate.n; confidence = book_rate.confidence;
                if (tier !== "standard" && specScale !== 1) note = `${tier} spec`;
            } else if (book_rate) {
                note = "your rate is in a different unit — typical used";
            }
            const amount = Math.round(qty * rate);
            lines.push({
                material: r.material, category: r.category, group: r.group,
                qty, unit: r.unit, rate, amount,
                source, n, confidence,
                qty_source: setQty != null ? "you set" : planQty != null ? "your floor plan" : "thumb rule",
                ...(note ? { note } : {}),
            });
            if (tier === "standard") {
                count[source === "your bills" || source === "you set" ? "your_bills" : source === "typical" ? "typical" : "market"]++;
                if (planQty != null) count.floor_plan++;
            }
        }
        const material_cost = lines.filter((l) => l.group === "material").reduce((a, l) => a + l.amount, 0);
        const finishing_cost = lines.filter((l) => l.group === "finishing").reduce((a, l) => a + l.amount, 0);
        // labour: the builder's own sites, else typical
        const ownLabour = book && book.cost_per_sqft && book.cost_per_sqft.labour;
        const tierScale = TYPICAL_LABOUR[tier] / TYPICAL_LABOUR.standard;
        const labourRate = ov.labour != null ? ov.labour * tierScale
            : ownLabour && ownLabour.value ? ownLabour.value * tierScale : TYPICAL_LABOUR[tier];
        const labour = {
            per_sqft: Math.round(labourRate),
            amount: Math.round(labourRate * builtUp),
            source: ov.labour != null ? "you set" : ownLabour && ownLabour.value ? "your sites" : "typical",
            n: ownLabour ? ownLabour.n : 0,
            ...(ownLabour && ownLabour.note ? { note: ownLabour.note } : {}),
        };
        const equipment = Math.round((material_cost + finishing_cost) * EQUIPMENT_SHARE);
        const subtotal = material_cost + finishing_cost + labour.amount + equipment;
        const contingency = Math.round(subtotal * CONTINGENCY);
        const margin = Math.round((subtotal + contingency) * (Number(margin_pct) || 0) / 100);
        const total = subtotal + contingency + margin;
        const pct = (v) => Math.round((v / total) * 1000) / 10;
        tiers[tier] = {
            // the shape the app's estimate screen reads
            total_cost_inr: total,
            cost_per_sqft: Math.round(total / builtUp),
            timeline_months: timelineMonths(book, floors),
            labour_cost_inr: labour.amount,
            material_cost_inr: material_cost,
            equipment_cost_inr: equipment,
            finishing_cost_inr: finishing_cost,
            builder_margin_inr: margin,
            contingency_inr: contingency,
            breakdown: [
                { category: "Materials", cost_inr: material_cost, percent: pct(material_cost) },
                { category: "Finishing", cost_inr: finishing_cost, percent: pct(finishing_cost) },
                { category: "Labour", cost_inr: labour.amount, percent: pct(labour.amount) },
                { category: "Equipment", cost_inr: equipment, percent: pct(equipment) },
                { category: "Contingency", cost_inr: contingency, percent: pct(contingency) },
                { category: "Builder margin", cost_inr: margin, percent: pct(margin) },
            ],
            materials: lines.map((l) => ({ name: l.material, quantity: `${l.qty} ${l.unit}`, cost_inr: l.amount, source: l.source })),
            // and now where every number came from
            lines,
            labour,
        };
    }

    const notes = [];
    const priced = count.your_bills + count.market + count.typical;
    if (count.your_bills) notes.push(`${count.your_bills} of ${priced} prices are from your own bills.`);
    else notes.push("No prices from your own bills yet — record material bills with their items and this estimate prices at what you actually pay.");
    if (count.market) notes.push(`${count.market} ${count.market === 1 ? "price is" : "prices are"} what other builders near you pay, pooled from their bills.`);
    if (tiers.standard.labour.source === "typical") notes.push("Labour is a typical contract rate — once a site is past 20% with its wages recorded, it is what your sites really cost.");
    else notes.push(`Labour is what your sites cost: ${tiers.standard.labour.note || ""}.`.replace(/: \.$/, "."));
    if (count.floor_plan) notes.push("Bricks and paint are measured from this site's floor plan.");
    else notes.push("Quantities are per-sq-ft thumb rules — draw the floor plan to measure the walls.");
    return {
        basis: {
            built_up_sqft: Math.round(builtUp), floors,
            from: size.sqft ? "site details" : "floor plan",
            // "declared" = the built-up area the builder gave; "per floor" = worked out as area × floors
            size_from: size.sqft ? size.from : "floor plan",
            // the drawn plan, when there is one: its size, and whether it draws this house
            ...(plan ? { plan_sqft: Math.round(planSqft), plan_matches: planMatches || !size.sqft } : {}),
            margin_pct: Number(margin_pct) || 0,
        },
        // what each level means in materials and brands, and where its money goes
        specs: SPECS,
        by_category: Object.fromEntries(TIERS.map((tier) => [tier, byCategory(tiers[tier])])),
        overrides: ov.any ? { rates: ov.rates, qtys: ov.qtys, ...(ov.labour != null ? { labour_per_sqft: ov.labour } : {}) } : null,
        tiers,
        provenance: count,
        notes,
        book_as_of: book ? book.as_of : null,
    };
}

/** Only positive numbers for materials the estimate knows. */
function cleanOverrides(o) {
    const out = { rates: {}, qtys: {}, labour: null, any: false };
    if (!o || typeof o !== "object") return out;
    const known = new Set(Object.values(THUMB_RULES_PER_SQFT).flat().map((r) => r.material));
    for (const [k, map] of [["rates", o.rates], ["qtys", o.qtys]]) {
        if (!map || typeof map !== "object") continue;
        for (const [m, v] of Object.entries(map)) {
            const n = Number(v);
            if (known.has(m) && Number.isFinite(n) && n > 0 && n < 1e8) { out[k][m] = Math.round(n * 100) / 100; out.any = true; }
        }
    }
    const l = Number(o.labour_per_sqft);
    if (Number.isFinite(l) && l > 0 && l < 1e5) { out.labour = Math.round(l); out.any = true; }
    return out;
}

/** Months to build: the builder's own stage times when they have most of them, else a typical pace. */
function timelineMonths(book, floors) {
    const stages = (book && book.stages) || [];
    const own = stages.filter((s) => s.days && s.days.value);
    if (own.length >= 5) {
        const days = own.reduce((a, s) => a + s.days.value, 0) * (1 + 0.25 * Math.max(0, floors - 1));
        return Math.round((days / 30) * 10) / 10;
    }
    return Math.round((5 + 2.5 * floors) * 10) / 10;
}

module.exports = { estimateFor, plausible, RULE_MATERIAL, TYPICAL_LABOUR, fig };
