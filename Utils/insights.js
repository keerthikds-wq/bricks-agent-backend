/**
 * "From your sites" — this site, measured against the builder's own others.
 *
 * The comparisons no outside assistant can make, because they need this
 * builder's history: what they paid here against what they usually pay, how
 * much cement this site is eating against their other sites, how long this
 * stage is taking against how long it takes them, and what this site will
 * cost per square foot against what theirs usually do.
 *
 * Each insight carries its reason, the two numbers, and how many records the
 * "usual" stands on. Nothing is said when the history is too thin to say it
 * (fewer than 2 other records, or a difference too small to matter) — silence
 * is better than a confident line about one bill.
 */
const Project = require("../Model/Project");
const { bookFor, builtUp, progressOf } = require("./builderBook");

const DAY = 864e5;
const pct = (a, b) => (b ? Math.round(((a - b) / b) * 100) : null);
const inr = (v) => `₹${Math.round(v).toLocaleString("en-IN")}`;
const NAMES = { cement: "cement", steel: "steel", sand: "sand", aggregate: "aggregate", bricks: "bricks", tiles: "tiles", paint: "paint", plywood: "plywood", blocks: "blocks" };

async function insightsFor(project) {
    const all = await Project.find({ builder_id: project.builder_id, is_delete: 0, status: { $ne: "archived" } })
        .select("name area_sqft floors progress status phases start_date builder_id").lean();
    const here = all.find((p) => String(p._id) === String(project._id)) || project;
    const others = all.filter((p) => String(p._id) !== String(project._id));
    if (!others.length) return { insights: [], others: 0, note: "Insights compare this site with your others — they start with your second site." };
    const [mine, theirs] = await Promise.all([bookFor(project.builder_id, { projects: [here] }), bookFor(project.builder_id, { projects: others })]);
    const out = [];

    // ── rates: what this site paid against what the builder usually pays
    for (const [key, m] of Object.entries(mine.materials)) {
        const u = theirs.materials[key];
        if (!m.rate || m.rate.source !== "your bills" || !u || !u.rate || u.rate.source !== "your bills") continue;
        if (m.unit !== u.unit || u.rate.n < 2) continue;
        const d = pct(m.rate.value, u.rate.value);
        if (d == null || Math.abs(d) < 5) continue;
        const cheaper = u.suppliers && u.suppliers[0];
        out.push({
            kind: "rate", material: key, tone: d > 0 ? "warn" : "good",
            text: d > 0
                ? `${cap(NAMES[key] || key)} here cost ${inr(m.rate.value)}/${m.unit} — your usual is ${inr(u.rate.value)} (+${d}%)${cheaper ? `. ${cheaper.name} has been your cheapest at ${inr(cheaper.rate)}` : ""}.`
                : `${cap(NAMES[key] || key)} here cost ${inr(m.rate.value)}/${m.unit}, ${-d}% under your usual ${inr(u.rate.value)}.`,
            value: m.rate.value, usual: u.rate.value, diff_pct: d, n: u.rate.n, here_n: m.rate.n, source: "your bills",
        });
    }

    // ── consumption: material used per sq ft against the builder's other sites
    for (const [key, c] of Object.entries(mine.consumption)) {
        const u = theirs.consumption[key];
        if (!u || !c.per_sqft.value || !u.per_sqft.value || c.per_sqft.unit !== u.per_sqft.unit || u.per_sqft.n < 2) continue;
        const d = pct(c.per_sqft.value, u.per_sqft.value);
        if (d == null || Math.abs(d) < 15) continue;
        out.push({
            kind: "consumption", material: key, tone: d > 0 ? "warn" : "good",
            text: `This site is using ${Math.abs(d)}% ${d > 0 ? "more" : "less"} ${NAMES[key] || key} per sq ft than your other sites (${c.per_sqft.value} vs ${u.per_sqft.value} ${c.per_sqft.unit.replace("/sq ft", "")} per sq ft, projected from ${progressOf(here)}% done).`,
            value: c.per_sqft.value, usual: u.per_sqft.value, diff_pct: d, n: u.per_sqft.n, source: "your sites",
        });
    }

    // ── the stage under way: days so far against how long it usually takes this builder
    const phases = here.phases || [];
    const i = phases.findIndex((p) => p.status === "in_progress");
    if (i >= 0) {
        const prevDone = i === 0 ? here.start_date : phases.slice(0, i).reverse().find((p) => p.completed_at)?.completed_at;
        const usual = theirs.stages.find((s) => s.phase === phases[i].name);
        if (prevDone && usual && usual.days.n >= 2) {
            const sofar = Math.round((Date.now() - new Date(prevDone).getTime()) / DAY);
            const d = pct(sofar, usual.days.value);
            if (d != null && d >= 20) {
                out.push({
                    kind: "stage", phase: phases[i].name, tone: d >= 50 ? "bad" : "warn",
                    text: `${phases[i].name} has run ${sofar} days so far — it usually takes you ${Math.round(usual.days.value)}.`,
                    value: sofar, usual: usual.days.value, diff_pct: d, n: usual.days.n, source: "your sites",
                });
            }
        }
    }

    // ── what this site will cost per sq ft, against what the builder's sites do
    const site = mine.cost_per_sqft.sites[0];
    const usualCost = theirs.cost_per_sqft.all_in;
    if (site && site.counts && site.per_sqft && usualCost && usualCost.n >= 2) {
        const d = pct(site.per_sqft, usualCost.value);
        if (d != null && Math.abs(d) >= 10) {
            out.push({
                kind: "cost", tone: d > 0 ? "warn" : "good",
                text: `At this rate the site comes to ${inr(site.per_sqft)}/sq ft — your sites usually come to ${inr(usualCost.value)} (${d > 0 ? "+" : ""}${d}%).`,
                value: site.per_sqft, usual: usualCost.value, diff_pct: d, n: usualCost.n, source: "your sites",
            });
        }
    }

    const order = { bad: 0, warn: 1, good: 2 };
    out.sort((a, b) => order[a.tone] - order[b.tone] || Math.abs(b.diff_pct) - Math.abs(a.diff_pct));
    return { insights: out, others: others.length, built_up_sqft: builtUp(here) };
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

module.exports = { insightsFor };
