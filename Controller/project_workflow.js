const Project         = require("../Model/Project");
const ProjectUpdate   = require("../Model/ProjectUpdate");
const ProjectPayment  = require("../Model/ProjectPayment");
const Approval        = require("../Model/Approval");
const DailyLog        = require("../Model/DailyLog");
const BOQ             = require("../Model/BOQ");
const RFQ             = require("../Model/RFQ");
const VendorLink      = require("../Model/VendorLink");
const AiArtifact      = require("../Model/AiArtifact");
const SiteCheck       = require("../Model/SiteCheck");
const { t: tr, langOf }   = require("../Utils/i18n");

const ok   = (res, data) => res.status(200).json({ success: true, data });
const fail = (res, s, m) => res.status(s).json({ success: false, message: m });

/**
 * The site's journey: "what has been done on this site, and what next?"
 *
 * Every step is read from the site's own records, never ticked by hand unless
 * the builder says so. Each one says what it found ("8 photos · latest 3 Dec",
 * "2 suppliers — Ramesh Traders, Sri Cement"), not a stock sentence, and the
 * moment the record exists the step is done and the next one is offered.
 *
 * The builder decides what this site needs: a step can be set aside ("not
 * needed") or marked as done outside the app, and brought back later.
 * Set-aside steps leave the count, so 100% means everything this site needs.
 *
 * Three steps repeat while the site is being built (the daily log, stage
 * checklists, the owner's report): once done they come back as "due" when
 * they go stale, so the journey keeps pointing at today's work.
 */

const PHASES = [
    { key: "planning", label: "Planning" },
    { key: "design",   label: "Design" },
    { key: "money",    label: "Money" },
    { key: "buying",   label: "Buying" },
    { key: "building", label: "Building" },
];

// In the order a site is built. deps are advice ("after the estimate"), never a lock.
const STEPS = [
    { key: "location",     label: "Where the site is",        phase: "planning", deps: [] },
    { key: "plot",         label: "Plot size and floors",     phase: "planning", deps: [] },
    { key: "site_visit",   label: "Site photos",              phase: "planning", deps: [] },
    { key: "site_plan",    label: "Site plan",                phase: "planning", deps: ["location", "plot"] },
    { key: "floor_plan",   label: "Floor plan",               phase: "design",   deps: ["plot"] },
    { key: "boq",          label: "Estimate and budget",      phase: "money",    deps: ["plot"] },
    { key: "payment_plan", label: "Owner's payment stages",   phase: "money",    deps: ["boq"] },
    { key: "vendors",      label: "Your suppliers",           phase: "buying",   deps: [] },
    { key: "rfq",          label: "Prices from suppliers",    phase: "buying",   deps: ["vendors"] },
    { key: "construction", label: "Work starts on site",      phase: "building", deps: [] },
    { key: "daily_logs",   label: "Daily site log",           phase: "building", deps: ["construction"], recurring: true },
    { key: "inspection",   label: "Stage checklists",         phase: "building", deps: ["construction"], recurring: true },
    { key: "reports",      label: "Progress report to owner", phase: "building", deps: ["construction"], recurring: true },
];
const KEYS = new Set(STEPS.map((s) => s.key));
const PHASE_LABEL = Object.fromEntries(PHASES.map((p) => [p.key, p.label]));

const IST = 5.5 * 3600 * 1000;
const istDay = (d) => new Date(new Date(d).getTime() + IST).toISOString().slice(0, 10);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayLabel = (d) => { const t = new Date(new Date(d).getTime() + IST); return `${t.getUTCDate()} ${MONTHS[t.getUTCMonth()]}`; };
const daysAgo = (d, now) => Math.round((Date.parse(istDay(now)) - Date.parse(istDay(d))) / 86400000);
const lakh = (v) => {
    const n = Math.round(Number(v) || 0);
    if (n >= 1e7) return `₹${(n / 1e7).toFixed(n >= 1e8 ? 0 : 2).replace(/\.?0+$/, "")} Cr`;
    if (n >= 1e5) return `₹${(n / 1e5).toFixed(1).replace(/\.0$/, "")}L`;
    return `₹${n.toLocaleString("en-IN")}`;
};
const names = (list, max = 2) => list.length <= max ? list.join(", ") : `${list.slice(0, max).join(", ")} +${list.length - max}`;

/** Everything the steps read, in one round of queries. */
async function factsFor(project) {
    const pid = project._id;
    const [photoUpdates, firstUpdate, updateCount, arts, boq, payments, vendors, rfqs, logCount, lastLog, checks] = await Promise.all([
        ProjectUpdate.find({ project_id: pid, is_delete: 0, "images.0": { $exists: true } }).sort({ createdAt: -1 }).select("images createdAt").limit(12).lean(),
        ProjectUpdate.findOne({ project_id: pid, is_delete: 0 }).sort({ createdAt: 1 }).select("createdAt").lean(),
        ProjectUpdate.countDocuments({ project_id: pid, is_delete: 0 }),
        AiArtifact.find({ project_id: pid, kind: { $in: ["site_plan", "floor_plan", "report", "inspection", "cost_estimate"] } })
            .sort({ createdAt: -1 }).select("kind createdAt input result.tiers.economy.total_cost_inr result.tiers.standard.total_cost_inr result.tiers.premium.total_cost_inr").limit(60).lean(),
        BOQ.findOne({ project_id: pid, is_delete: 0 }).sort({ createdAt: -1 }).select("final_estimate construction_type createdAt").lean(),
        ProjectPayment.find({ project_id: pid, is_delete: 0 }).select("amount status").lean(),
        VendorLink.find({ builder_id: project.builder_id, is_delete: 0 }).sort({ preferred: -1, createdAt: 1 }).select("name").limit(40).lean(),
        RFQ.find({ project_id: pid, is_delete: 0 }).select("material_name quotes createdAt").lean(),
        DailyLog.countDocuments({ project_id: pid, is_delete: 0 }),
        DailyLog.findOne({ project_id: pid, is_delete: 0 }).sort({ log_date: -1 }).select("log_date").lean(),
        SiteCheck.find({ project_id: pid, status: "done", is_delete: { $ne: 1 } }).sort({ completed_at: -1 }).select("title completed_at updatedAt").limit(20).lean(),
    ]);
    const latest = (kind, extra = () => true) => arts.find((a) => a.kind === kind && extra(a)) || null;
    return {
        photos: photoUpdates.flatMap((u) => (u.images || []).map((url) => ({ url, at: u.createdAt }))),
        firstUpdate, updateCount,
        sitePlan: latest("site_plan"),
        floorPlan: latest("floor_plan"),
        report: latest("report"),
        aiInspection: latest("inspection"),
        baseline: latest("cost_estimate", (a) => a.input && a.input.baseline),
        boq, payments, vendors, rfqs, logCount, lastLog, checks,
    };
}

/**
 * The steps, each with what was found on this site — in the caller's language.
 * Every line is a pattern (translated and checked once, Utils/i18n); the site's
 * figures, names and dates are filled in after, so nothing is guessed at run time.
 */
function stepsFor(project, f, now, lang = "en") {
    const T = (p, v) => tr(lang, p, v);
    const N = (n, one, many) => T(n === 1 ? one : many, { n });
    const ago = (d) => { const n = daysAgo(d, now); return n <= 0 ? T("today") : n === 1 ? T("yesterday") : T("{n} days ago", { n }); };
    const prior  = new Set((project.catch_up && project.catch_up.prior_stages) || []);
    const marked = new Set((project.workflow && project.workflow.marked) || []);
    const skipped = new Set((project.workflow && project.workflow.skipped) || []);
    const area = Number(project.area_sqft) || 0;
    const floors = Math.max(1, Number(project.floors) || 1);
    // the site's size, the one every feature uses (Utils/siteSize)
    const size = require("../Utils/siteSize").siteSize(project);
    const phases = project.phases || [];
    const building = f.updateCount > 0 || f.logCount > 0 || (project.progress || 0) > 0 ||
        phases.some((p) => p.status === "in_progress" || p.status === "completed");
    const sqft = (n) => Number(n).toLocaleString("en-IN");

    const s = {};
    // where
    {
        const pin = project.pincode || ((project.address || "").match(/\b[1-9]\d{5}\b/) || [])[0] || "";
        const coords = project.location && project.location.coordinates;
        const pinned = Array.isArray(coords) && (coords[0] || coords[1]);
        const done = Boolean(project.address || pin || pinned);
        const place = (project.address || "").split(",").map((x) => x.trim()).filter(Boolean).slice(0, 2).join(", ");
        s.location = done
            ? { done, detail: [place || (pinned ? T("Map spot set") : ""), pin && !place.includes(pin) ? `PIN ${pin}` : ""].filter(Boolean).join(" · ") }
            : { done, detail: T("Add the address, PIN or map spot — weather, local prices and the site plan all use it.") };
    }
    s.plot = size.from === "declared"
        ? { done: true, detail: floors === 1
            ? T("{built} sq ft built-up · ground floor only", { built: sqft(size.sqft) })
            : T("{built} sq ft built-up · G+{up}", { built: sqft(size.sqft), up: floors - 1 }) }
        : area > 0
        ? { done: true, detail: floors === 1
            ? T("{area} sq ft · ground floor only", { area: sqft(area) })
            : T("{area} sq ft a floor · G+{up} · {built} sq ft built", { area: sqft(area), up: floors - 1, built: sqft(area * floors) }) }
        : { done: false, detail: T("The plot area and number of floors — the estimate and both plans need them.") };
    s.site_visit = f.photos.length
        ? { done: true, done_at: f.photos[0].at, detail: `${N(f.photos.length, "{n} photo", "{n} photos")} · ${T("latest {date}", { date: dayLabel(f.photos[0].at) })}`, photos: f.photos.slice(0, 4).map((p) => p.url) }
        : { done: false, detail: T("3 or 4 photos of the plot — road side, corners, any slope or standing water. The owner sees them too.") };
    s.site_plan = f.sitePlan
        ? { done: true, done_at: f.sitePlan.createdAt, detail: T("Drawn {date} — open it to see setbacks and parking", { date: dayLabel(f.sitePlan.createdAt) }) }
        : { done: false, detail: area > 0
            ? T("Your {area} sq ft plot drawn to scale — setbacks, gate, car park and the building's footprint.", { area: sqft(area) })
            : T("The plot drawn to scale — setbacks, gate, car park and the building's footprint.") };
    s.floor_plan = f.floorPlan
        ? { done: true, done_at: f.floorPlan.createdAt, detail: T("Drawn {date} — rooms, 3D view, and bricks and paint measured", { date: dayLabel(f.floorPlan.createdAt) }) }
        : { done: false, detail: floors === 1
            ? T("Rooms laid out for the ground floor. It also measures the bricks and paint for the estimate.")
            : T("Rooms laid out for all {n} floors. It also measures the bricks and paint for the estimate.", { n: floors }) };
    {
        const b = f.baseline;
        const tier = b && b.input && b.input.baseline_tier;
        const total = b && b.result && b.result.tiers && b.result.tiers[tier] && b.result.tiers[tier].total_cost_inr;
        const TIER = { economy: T("Economy build"), standard: T("Standard build"), premium: T("Premium build") };
        if (b && total) s.boq = { done: true, done_at: (b.input && b.input.adopted_at) || b.createdAt, detail: `${TIER[tier] || TIER.standard} · ${T("{amount} budget · set {date}", { amount: lakh(total), date: dayLabel((b.input && b.input.adopted_at) || b.createdAt) })}` };
        else if (f.boq) s.boq = { done: true, done_at: f.boq.createdAt, detail: T("BOQ of {amount} · {date}", { amount: lakh(f.boq.final_estimate), date: dayLabel(f.boq.createdAt) }) };
        else s.boq = { done: false, detail: size.sqft > 0
            ? T("{area} sq ft priced from your own bills — economy, standard and premium, every price with its source.", { area: sqft(size.sqft) })
            : T("Priced from your own bills — economy, standard and premium, every price with its source.") };
    }
    {
        const pays = f.payments;
        const total = pays.reduce((a, p) => a + (p.amount || 0), 0);
        const got = pays.filter((p) => p.status === "paid").reduce((a, p) => a + (p.amount || 0), 0);
        s.payment_plan = pays.length
            ? { done: true, detail: `${N(pays.length, "{n} stage", "{n} stages")} · ${T("{got} of {total} received", { got: lakh(got), total: lakh(total) })}` }
            : { done: false, detail: project.budget > 0
                ? T("Split the {amount} contract into stages the owner pays as the work reaches them.", { amount: lakh(project.budget) })
                : T("Split the contract into stages the owner pays as the work reaches them.") };
    }
    s.vendors = f.vendors.length
        ? { done: true, detail: `${N(f.vendors.length, "{n} supplier", "{n} suppliers")} — ${names(f.vendors.map((v) => v.name))}` }
        : { done: false, detail: T("The people you buy cement, steel and sand from. Price requests go to them on WhatsApp — they don't need the app.") };
    {
        const quotes = f.rfqs.reduce((a, r) => a + ((r.quotes || []).length), 0);
        s.rfq = f.rfqs.length
            ? { done: true, done_at: f.rfqs[0].createdAt, detail: `${N(f.rfqs.length, "{n} request", "{n} requests")} · ${N(quotes, "{n} price received", "{n} prices received")} · ${names(f.rfqs.map((r) => r.material_name), 2)}` }
            : { done: false, detail: f.vendors.length
                ? N(f.vendors.length, "Send a material list to your supplier on WhatsApp and compare what they quote.", "Send a material list to your {n} suppliers on WhatsApp and compare what they quote.")
                : T("Send a material list to your suppliers on WhatsApp and compare what they quote.") };
    }
    s.construction = building
        ? { done: true, done_at: f.firstUpdate && f.firstUpdate.createdAt, detail: f.firstUpdate
            ? `${T("Started {date}", { date: dayLabel(f.firstUpdate.createdAt) })} · ${N(f.updateCount, "{n} update so far", "{n} updates so far")}`
            : T("Under way") }
        : { done: false, detail: T("Post the first site update — bhoomi pooja, marking out, the first trench. The owner sees it straight away.") };
    {
        const last = f.lastLog && f.lastLog.log_date;
        const stale = last ? daysAgo(last, now) >= 1 : true;
        s.daily_logs = f.logCount
            ? { done: true, done_at: last, due: building && stale, detail: `${N(f.logCount, "{n} log", "{n} logs")} · ${T("last {when}", { when: ago(last) })}${building && stale ? ` — ${T("post today's")}` : ""}` }
            : { done: false, detail: T("Who came, what was used, what got done — two minutes a day, and wages and stock are worked out from it.") };
    }
    {
        const c = f.checks[0];
        const at = c ? (c.completed_at || c.updatedAt) : f.aiInspection && f.aiInspection.createdAt;
        s.inspection = c || f.aiInspection
            ? { done: true, done_at: at, detail: c
                ? `${N(f.checks.length, "{n} checklist finished", "{n} checklists finished")} · ${T("last: {title}", { title: c.title })}`
                : T("Site review {date}", { date: dayLabel(at) }) }
            : { done: false, detail: T("Finish the IS checklist for this stage — cover, plumb, curing — before the next pour.") };
    }
    {
        const r = f.report;
        const stale = r ? daysAgo(r.createdAt, now) >= 30 : true;
        s.reports = r
            ? { done: true, done_at: r.createdAt, due: building && stale, detail: building && stale
                ? T("Last sent {date} — a month ago, time for the next", { date: dayLabel(r.createdAt) })
                : T("Last sent {date}", { date: dayLabel(r.createdAt) }) }
            : { done: false, detail: T("One tap turns this site's logs, photos and money into a report the owner can read.") };
    }

    return STEPS.map((d) => {
        const x = s[d.key];
        const step = { key: d.key, label: T(d.label), phase: T(PHASE_LABEL[d.phase]), phase_key: d.phase, deps: d.deps, recurring: Boolean(d.recurring), detail: x.detail, done: x.done };
        if (x.done_at) step.done_at = x.done_at;
        if (x.photos) step.photos = x.photos;
        if (!x.done && prior.has(d.key)) { step.done = true; step.done_before = true; step.detail = T("Done before this site was added to Bricks Agent"); }
        if (!step.done && marked.has(d.key)) { step.done = true; step.marked = true; step.detail = T("You marked this done"); }
        step.skipped = !step.done && skipped.has(d.key);
        step.due = Boolean(step.done && x.due && !skipped.has(d.key));
        return step;
    });
}

const ACTION = (pid, T) => ({
    location:     { title: T("Add where the site is"),        cta: T("Add location"),       why: T("Weather, local prices and the site plan all start from here."),          route: `/project/${pid}?edit=details`,               icon: "location" },
    plot:         { title: T("Add the plot size and floors"), cta: T("Add plot size"),      why: T("The estimate, site plan and floor plan all need it."),                   route: `/project/${pid}?edit=details`,               icon: "resize" },
    site_visit:   { title: T("Take the site photos"),         cta: T("Add photos"),         why: T("A record of the plot before work starts — and the owner can see it too."), route: `/project/${pid}?tab=feed&action=photo`,      icon: "camera" },
    site_plan:    { title: T("Draw the site plan"),           cta: T("Draw site plan"),     why: T("Setbacks and the footprint, to scale — the base for the floor plan."),   route: `/project/${pid}/ai/site-plan`,               icon: "map" },
    floor_plan:   { title: T("Draw the floor plan"),          cta: T("Draw floor plan"),    why: T("Rooms, a 3D walk-through, and measured quantities for the estimate."),   route: `/project/${pid}/ai/floor-plan`,              icon: "grid" },
    boq:          { title: T("Make the estimate"),            cta: T("Open estimate"),      why: T("Your prices, your margin — then set one option as the site's budget."),      route: `/project/${pid}/boq`,                        icon: "calculator" },
    payment_plan: { title: T("Set the owner's payment stages"), cta: T("Plan payments"),    why: T("The owner sees what's due at each stage; reminders go on WhatsApp."),    route: `/project/${pid}?tab=money`,                  icon: "card" },
    vendors:      { title: T("Add your suppliers"),           cta: T("Add suppliers"),      why: T("Requests for prices go to them on WhatsApp."),                           route: `/vendors`,                                   icon: "people" },
    rfq:          { title: T("Ask suppliers for prices"),     cta: T("Ask for prices"),     why: T("Compare their quotes side by side before you buy."),                     route: `/project/${pid}/rfq/new`,                    icon: "pricetags" },
    construction: { title: T("Post the first site update"),   cta: T("Post update"),        why: T("Work has started — the owner is told the moment you post."),             route: `/project/${pid}?tab=feed&action=add`,        icon: "construct" },
    daily_logs:   { title: T("Post today's site log"),        cta: T("Post today's log"),   why: T("Labour, material and work done — wages and stock are worked out from it."),      route: `/project/${pid}?tab=feed&action=daily_log`,  icon: "clipboard" },
    inspection:   { title: T("Finish this stage's checklist"), cta: T("Open checklists"),    why: T("Cover, plumb, curing — checked before the next stage covers it up."),    route: `/project/${pid}/checks`,                     icon: "shield-checkmark" },
    reports:      { title: T("Send the owner a progress report"), cta: T("Make report"),    why: T("Logs, photos and money in one page the owner can read."),                route: `/project/${pid}/ai/report`,                  icon: "reader" },
});

/** The whole journey for one caller. */
async function workflowFor(project, role, now = new Date(), lang = "en") {
    const T = (p, v) => tr(lang, p, v);
    const pid = project._id;
    const f = await factsFor(project);
    const stages = stepsFor(project, f, now, lang);
    const ACTIONS = ACTION(pid, T);
    const byKey = (k) => stages.find((s) => s.key === k);
    const open = (s) => !s.done && !s.skipped;

    // the next step for the builder: the first open one in order, or the first that's due again
    let nextKey = null;
    for (const s of stages) {
        if (!open(s)) continue;
        const dep = (s.deps || []).map(byKey).find((d) => d && open(d));
        nextKey = dep ? dep.key : s.key;
        break;
    }
    if (!nextKey) { const due = stages.find((s) => s.due); if (due) nextKey = due.key; }

    for (const s of stages) {
        if (s.skipped) s.status = "skipped";
        else if (s.key === nextKey) s.status = s.done ? "due" : "next";
        else if (s.due) s.status = "due";
        else if (s.done) s.status = "done";
        else {
            const waits = (s.deps || []).map(byKey).filter((d) => d && open(d));
            s.status = waits.length ? "waiting" : "todo";
            if (waits.length) s.after = waits.map((d) => d.label);
        }
    }

    let nextAction;
    if (role === "client") {
        const [pendingApprovals, pendingPayments] = await Promise.all([
            Approval.countDocuments({ project_id: pid, status: "pending", is_delete: 0 }),
            ProjectPayment.countDocuments({ project_id: pid, status: "pending", is_delete: 0 }),
        ]);
        if (pendingApprovals > 0) nextAction = { stage: "approve", title: T(pendingApprovals === 1 ? "{n} item waiting on your approval" : "{n} items waiting on your approval", { n: pendingApprovals }), cta: T("Review approvals"), why: T("Your builder has raised changes that need a decision."), route: `/project/${pid}?tab=approvals`, icon: "checkmark-circle" };
        else if (pendingPayments > 0) nextAction = { stage: "pay", title: T("A payment is due"), cta: T("Open payments"), why: T("Review and settle when you're ready."), route: `/project/${pid}?tab=payments`, icon: "card" };
        else nextAction = { stage: "watch", title: T("Follow your build live"), cta: T("Open the feed"), why: T("You're told the moment there's a site update."), route: `/project/${pid}?tab=feed`, icon: "eye" };
    } else if (role === "field_staff") {
        const key = !byKey("site_visit").done ? "site_visit" : !byKey("construction").done ? "construction" : "daily_logs";
        nextAction = { stage: key, ...ACTIONS[key], detail: byKey(key).detail };
    } else if (role === "vendor") {
        nextAction = { stage: "quote", title: T("Check open material requests"), cta: T("View requests"), why: T("Quote fast — the builder usually picks within a day."), route: `/rfq/feed`, icon: "pricetags" };
    } else {
        nextAction = nextKey
            ? { stage: nextKey, ...ACTIONS[nextKey], detail: byKey(nextKey).detail, phase: byKey(nextKey).phase, step_no: stages.filter((s) => !s.skipped).findIndex((s) => s.key === nextKey) + 1 }
            : { stage: "complete", title: T("Every step this site needs is done"), cta: T("Open the feed"), why: T("Keep the daily log going until handover."), route: `/project/${pid}?tab=feed`, icon: "trophy" };
    }

    const active = stages.filter((s) => !s.skipped);
    const doneCount = active.filter((s) => s.done).length;
    const phaseProgress = {};
    const phaseList = PHASES.map((p) => {
        const items = active.filter((s) => s.phase_key === p.key);
        const done = items.filter((s) => s.done).length;
        const pct = items.length ? Math.round((done * 100) / items.length) : 100;
        phaseProgress[p.key] = pct;
        return { key: p.key, label: T(p.label), done, total: items.length, pct, current: items.some((s) => s.key === nextKey) };
    });

    const lastDone = stages.filter((s) => s.done && s.done_at).sort((a, b) => new Date(b.done_at) - new Date(a.done_at))[0] || null;
    const upcoming = active.filter((s) => !s.done && s.key !== nextKey).slice(0, 3).map((s) => ({ key: s.key, label: s.label }));

    let narration;
    if (role === "client") {
        const pct = phaseProgress.building;
        narration = nextAction.stage === "approve" ? T("Something needs your input — take a quick look.")
                  : nextAction.stage === "pay"     ? T("A payment is waiting whenever you're ready.")
                  : pct >= 50                      ? T("Construction is {pct}% through its steps.", { pct })
                  : T("Planning has started. You'll be told at every milestone.");
    } else if (doneCount === 0) {
        narration = T("A new site — start with the basics, and skip anything this site doesn't need.");
    } else if (!nextKey) {
        narration = T("Every step this site needs is done.");
    } else if (byKey(nextKey).due) {
        narration = T("{done} of {total} steps done. {step} is due again.", { done: doneCount, total: active.length, step: byKey(nextKey).label });
    } else if (lastDone) {
        narration = T("{done} of {total} steps done — last: {step}, {date}.", { done: doneCount, total: active.length, step: lang === "en" ? lastDone.label.toLowerCase() : lastDone.label, date: dayLabel(lastDone.done_at) });
    } else {
        narration = T("{done} of {total} steps done.", { done: doneCount, total: active.length });
    }

    return {
        project_id: pid,
        project_name: project.name,
        my_role: role,
        stages,
        phases: phaseList,
        next_action: nextAction,
        upcoming,
        last_done: lastDone ? { key: lastDone.key, label: lastDone.label, done_at: lastDone.done_at } : null,
        narration,
        done_count: doneCount,
        total_count: active.length,
        skipped_count: stages.length - active.length,
        progress_pct: active.length ? Math.round((doneCount * 100) / active.length) : 100,
        phase_progress: phaseProgress,
    };
}

exports.workflowFor = workflowFor;
exports.STEPS = STEPS;

// GET /api/projects/:pid/workflow
exports.getWorkflow = async (req, res) => {
    try {
        return ok(res, await workflowFor(req.project, req.projectRole, new Date(), langOf(req)));
    } catch (err) {
        console.error("getWorkflow error:", err);
        return fail(res, 500, "Server error");
    }
};

// PATCH /api/projects/:pid/workflow/:key   { state: "skip" | "done" | "reset" }   (builder)
// "skip": this site doesn't need it. "done": done outside the app. "reset": bring it back.
exports.setStep = async (req, res) => {
    try {
        const key = String(req.params.key || "");
        const state = String((req.body && req.body.state) || "");
        if (!KEYS.has(key)) return fail(res, 400, "Unknown step");
        if (!["skip", "done", "reset"].includes(state)) return fail(res, 400, "state must be skip, done or reset");
        const update = state === "skip"
            ? { $addToSet: { "workflow.skipped": key }, $pull: { "workflow.marked": key } }
            : state === "done"
                ? { $addToSet: { "workflow.marked": key }, $pull: { "workflow.skipped": key } }
                : { $pull: { "workflow.skipped": key, "workflow.marked": key, "catch_up.prior_stages": key } };
        const project = await Project.findByIdAndUpdate(req.project._id, update, { new: true }).lean();
        return ok(res, await workflowFor(project, req.projectRole, new Date(), langOf(req)));
    } catch (err) {
        console.error("setStep error:", err);
        return fail(res, 500, "Server error");
    }
};
