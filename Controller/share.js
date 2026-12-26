/**
 * Sharing a design: a link the builder sends on WhatsApp that opens a page
 * anyone can read on a phone — no app, no sign-in.
 *
 *   POST   /api/projects/:pid/shares          make a link (builder)
 *   GET    /api/projects/:pid/shares          the links, with how often each was opened
 *   DELETE /api/projects/:pid/shares/:sid     withdraw one
 *   GET    /d/:token                          the page (Design Room)
 *   GET    /d/:token/scene.json               the 3D house, in its current front
 *   GET    /d/:token/3d                       the 3D house alone, full screen (any browser)
 *   POST   /api/projects/:pid/view3d-link     your own link to it, to open in a browser
 *   PUT    /api/projects/:pid/ai/plan-preview a picture of the 3D house (the app takes it)
 *   GET    /d/:token/floor/:i.svg, /site.svg  the drawings
 *
 * What can be on the page: the 3D house, the floor plans, the site plan, the
 * quotation (only if the builder ticks it) and the builder's contact. Never the
 * builder's own costs, the ledger, or anyone else's phone number.
 */
const crypto = require("crypto");
const { withWindows } = require("../Utils/planWindows");
const mongoose = require("mongoose");
const ShareLink = require("../Model/ShareLink");
const Project = require("../Model/Project");
const AiArtifact = require("../Model/AiArtifact");
const User = require("../Model/User");
const SavedPlan = require("../Model/SavedPlan");
const { planHome } = require("../Utils/planHome");
const { t: tr, LANGS } = require("../Utils/i18n");

const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });
const fail = (res, s, message) => res.status(s).json({ success: false, message });
const EXPIRY = [0, 7, 30, 90];
const BOTS = /WhatsApp|facebookexternalhit|Facebot|TelegramBot|Twitterbot|Slackbot|Discordbot|LinkedInBot|SkypeUriPreview|bot\b|crawler|spider|preview/i;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/** 12.5 → 12'6" */
const ftIn = (n) => { let f = Math.floor(n + 1e-6), i = Math.round((n - f) * 12); if (i === 12) { f++; i = 0; } return `${f}'${i ? i + '"' : ""}`; };
const inr = (n) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
const baseUrl = (req) => (process.env.PUBLIC_URL || process.env.RENDER_EXTERNAL_URL || `${req.headers["x-forwarded-proto"] || req.protocol}://${req.get("host")}`).replace(/\/$/, "");
const latest = (p, kind, id) => AiArtifact.findOne({ ...planHome(p), kind, is_delete: 0, ...(id ? { _id: id } : {}) }).sort({ createdAt: -1 }).lean();

/** What this project can share right now. */
async function available(p) {
    const [fp, sp, qt] = await Promise.all([latest(p, "floor_plan"), latest(p, "site_plan"), latest(p, "quotation")]);
    return { fp, sp, qt };
}

/* ───────────────────────────── the builder's side ───────────────────────────── */

exports.create = async (req, res) => {
    try {
        const b = req.body || {};
        const want = b.include || {};
        const { fp, sp, qt } = await available(req.project);
        const include = {
            house3d: want.house3d !== false && !!fp,
            floorPlans: want.floorPlans !== false && !!fp,
            sitePlan: want.sitePlan !== false && !!sp,
            price: want.price === true && !!qt,
            contact: want.contact !== false,
        };
        if (!include.house3d && !include.floorPlans && !include.sitePlan && !include.price) {
            return fail(res, 400, "Nothing to share yet — draw a floor plan or a site plan first.");
        }
        const days = EXPIRY.includes(Number(b.expires_days)) ? Number(b.expires_days) : 30;
        const lang = LANGS[b.lang] ? b.lang : "en";
        let cover = "";
        // a snapshot of the 3D house, taken in the viewer, becomes the picture WhatsApp shows
        if (typeof b.cover === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(b.cover) && b.cover.length < 3 * 1024 * 1024) {
            try {
                const { cloudinary } = require("../config");
                const up = await cloudinary.uploader.upload(b.cover, { folder: `bricksagent/projects/${req.project._id}/shares`, resource_type: "image", format: "jpg", transformation: [{ width: 1200, height: 630, crop: "fill", gravity: "center" }] });
                cover = up.secure_url;
            } catch (e) { console.error("share cover upload (non-fatal):", e.message || e); }
        }
        // else the house as the 3D viewer last drew it, else the plan's picture
        if (!cover) cover = (include.house3d || include.floorPlans ? fp?.result?.preview3d || fp?.image_url : "") || sp?.image_url || "";
        const link = await ShareLink.create({
            token: crypto.randomBytes(16).toString("base64url"),
            ...planHome(req.project),
            created_by: req.user.id || req.user._id,
            include,
            floor_plan_id: fp?._id || null, site_plan_id: sp?._id || null, quotation_id: include.price ? qt._id : null,
            cover_url: cover,
            message: String(b.message || "").slice(0, 600),
            lang,
            to_name: String(b.to_name || req.project.client_name || "").slice(0, 60),
            expires_at: days ? new Date(Date.now() + days * 864e5) : null,
        });
        return ok(res, { ...view(link, req), whatsapp_text: whatsappText(link, req) }, 201);
    } catch (err) {
        console.error("share create error:", err);
        return fail(res, 500, "Server error");
    }
};

/** The words that go with the link on WhatsApp: the builder's own, or a good default in their language. */
function whatsappText(link, req) {
    const T = (x, v) => tr(link.lang, x, v);
    const url = `${baseUrl(req)}/d/${link.token}`;
    if (link.message) return `${link.message}\n\n${url}`;
    const parts = [];
    if (link.include.house3d) parts.push(T("walk around the 3D house"));
    if (link.include.floorPlans) parts.push(T("see the floor plans"));
    if (link.include.sitePlan) parts.push(T("the site plan"));
    if (link.include.price) parts.push(T("the price, stage by stage"));
    const hello = link.to_name ? T("Namaste {name},", { name: link.to_name }) : T("Namaste,");
    return `${hello}\n${T("Here is the design for {project}: {what}.", { project: req.project.name, what: parts.join(", ") })}\n${T("Open it on your phone — no app needed.")}\n\n${url}`;
}

function view(l, req) {
    const now = Date.now();
    return {
        id: String(l._id), url: `${baseUrl(req)}/d/${l.token}`, include: l.include, cover_url: l.cover_url,
        created_at: l.createdAt, expires_at: l.expires_at, revoked: l.revoked,
        live: !l.revoked && (!l.expires_at || l.expires_at.getTime() > now),
        views: l.views, last_viewed_at: l.last_viewed_at, to_name: l.to_name,
    };
}

exports.list = async (req, res) => {
    try {
        const links = await ShareLink.find({ ...planHome(req.project), self: { $ne: true }, kind: { $ne: "film" } }).sort({ createdAt: -1 }).limit(30).lean();
        const { fp, sp, qt } = await available(req.project);
        return ok(res, {
            links: links.map((l) => ({ ...view(l, req), whatsapp_text: whatsappText(l, { ...req, project: req.project }) })),
            can: { house3d: !!fp, floorPlans: !!fp, sitePlan: !!sp, price: !!qt, price_total: qt?.result?.total_inr || null },
        });
    } catch (err) {
        console.error("share list error:", err);
        return fail(res, 500, "Server error");
    }
};

exports.revoke = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.sid)) return fail(res, 404, "Not found");
    const r = await ShareLink.updateOne({ _id: req.params.sid, ...planHome(req.project) }, { $set: { revoked: true } });
    if (!r.matchedCount) return fail(res, 404, "Not found");
    return ok(res, { revoked: true });
};

/* ───────────────────────────── the public page ───────────────────────────── */

/** The link if it is live; otherwise why not ("gone" | "expired"). */
async function live(token, kind = "design") {
    if (!/^[A-Za-z0-9_-]{16,40}$/.test(String(token || ""))) return { why: "gone" };
    const l = await ShareLink.findOne({ token }).lean();
    if (!l || l.revoked || (l.kind || "design") !== kind) return { why: "gone" };
    if (l.expires_at && l.expires_at.getTime() < Date.now()) return { why: "expired", l };
    const p = l.saved_plan_id ? await SavedPlan.findById(l.saved_plan_id).lean() : await Project.findById(l.project_id).lean();
    if (!p || p.is_delete) return { why: "gone" };
    if (l.saved_plan_id) p.is_saved_plan = true;
    return { l, p };
}

/** Counted once per visit (not for the preview robots), and the builder told — at most every six hours. */
async function counted(req, l, p) {
    if (l.self || BOTS.test(req.get("user-agent") || "")) return;
    const now = new Date();
    await ShareLink.updateOne({ _id: l._id }, { $inc: { views: 1 }, $set: { last_viewed_at: now } });
    if (l.last_told_at && now - l.last_told_at < 6 * 3600e3) return;
    await ShareLink.updateOne({ _id: l._id }, { $set: { last_told_at: now } });
    try {
        const { notifyUsers } = require("../Utils/projectNotify");
        const who = l.to_name ? `${l.to_name} opened` : "Someone opened";
        await notifyUsers([l.created_by], { projectId: p.is_saved_plan ? null : p._id, title: `${who} the ${p.name} design`, body: "Your shared link was just viewed.", kind: "share_opened", route: p.is_saved_plan ? "/plans" : `/project/${p._id}` });
    } catch (e) { console.error("share notify (non-fatal):", e.message); }
}

const PAGE_CSS = "/d/_/share.css?v=1", PAGE_JS = "/d/_/share.js?v=1";

function shell({ lang, title, desc, image, url, body }) {
    return `<!doctype html>
<html lang="${esc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>${esc(title)}</title>
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${image ? `<meta property="og:image" content="${esc(image)}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">` : ""}
<meta property="og:url" content="${esc(url)}">
<meta name="theme-color" content="#B4532A">
<link rel="stylesheet" href="${PAGE_CSS}">
</head>
<body>
${body}
<script src="${PAGE_JS}"></script>
</body>
</html>`;
}

function closed(res, why, lang = "en") {
    const T = (x, v) => tr(lang, x, v);
    const msg = why === "expired" ? T("This design link has expired.") : T("This design link is no longer shared.");
    res.status(why === "expired" ? 410 : 404).type("html").send(shell({
        lang, title: msg, desc: T("Ask your builder for a new link."), image: "", url: "",
        body: `<main class="closed"><div class="mark">B</div><h1>${esc(msg)}</h1><p>${esc(T("Ask your builder for a new link."))}</p></main>`,
    }));
}

exports.page = async (req, res) => {
    try {
        const { l, p, why } = await live(req.params.token);
        if (!l || why) return closed(res, why, l?.lang);
        if (l.self) return res.redirect(302, `/d/${l.token}/3d`);
        const lang = req.query.lang === "en" ? "en" : l.lang || "en";
        const T = (x, v) => tr(lang, x, v);
        const [builder, fp, sp, qt] = await Promise.all([
            User.findById(l.created_by).select("name phone").lean(),
            l.floor_plan_id ? latest(p, "floor_plan", l.floor_plan_id) : null,
            l.include.sitePlan && l.site_plan_id ? latest(p, "site_plan", l.site_plan_id) : null,
            l.include.price && l.quotation_id ? latest(p, "quotation", l.quotation_id) : null,
        ]);
        await counted(req, l, p);
        const base = baseUrl(req), url = `${base}/d/${l.token}`;
        const floors = (fp?.result?.floors || []).filter((f) => f.svg);
        const style = p.elevation?.style ? require("../Utils/elevation").STYLES.find((s) => s.id === p.elevation.style) : null;
        const builtUp = floors.length ? Math.round(floors.reduce((a, f) => a + (f.rooms || []).reduce((s, r) => s + (Number(r.area_sqft) || 0), 0), 0)) : 0;
        const facts = [
            floors.length ? (floors.length === 1 ? T("1 floor") : T("{n} floors", { n: floors.length })) : "",
            builtUp ? T("{area} sq ft of rooms", { area: builtUp.toLocaleString("en-IN") }) : p.area_sqft ? T("{area} sq ft", { area: Number(p.area_sqft).toLocaleString("en-IN") }) : "",
            sp?.result?.plot?.width_ft && sp?.result?.plot?.depth_ft ? T("plot {w}' × {d}'", { w: sp.result.plot.width_ft, d: sp.result.plot.depth_ft }) : "",
            style ? T("{style} front", { style: style.name }) : "",
        ].filter(Boolean);
        const by = builder?.name ? T("Designed by {name}", { name: builder.name }) : "";
        const title = `${p.name}${builder?.name ? ` — ${builder.name}` : ""}`;
        const what = [l.include.house3d && T("3D house"), l.include.floorPlans && T("floor plans"), l.include.sitePlan && T("site plan"), l.include.price && T("price")].filter(Boolean).join(" · ");

        const sec = [];
        // the cover: the picture, the name, the facts
        sec.push(`<header class="hero">
  ${l.cover_url ? `<img class="cover" src="${esc(l.cover_url)}" alt="">` : `<div class="cover blank"></div>`}
  <div class="hero-card">
    ${by ? `<p class="by">${esc(by)}</p>` : ""}
    <h1>${esc(p.name)}</h1>
    ${facts.length ? `<p class="facts">${facts.map((f) => `<span>${esc(f)}</span>`).join("")}</p>` : ""}
    ${l.message ? `<p class="note">${esc(l.message)}</p>` : ""}
  </div>
</header>`);
        const nav = [];
        if (l.include.house3d && fp) {
            nav.push(["house", T("3D house")]);
            sec.push(`<section id="house" class="block">
  <h2>${esc(T("Walk around the house"))}</h2>
  <p class="sub">${esc(T("Turn it, look inside every floor, or walk through the rooms."))}</p>
  <p class="open3d"><a href="/d/${esc(l.token)}/3d">${esc(T("Open it full screen"))} →</a></p>
  <div class="stage" data-scene="/d/${esc(l.token)}/scene.json" data-title="${esc(p.name)}">
    ${l.cover_url ? `<img src="${esc(l.cover_url)}" alt="">` : ""}
    <button class="play" type="button"><span class="ring"></span><b>${esc(T("Open the 3D house"))}</b><small>${esc(T("About 1 MB"))}</small></button>
  </div>
</section>`);
        }
        if (l.include.floorPlans && floors.length) {
            nav.push(["plans", T("Floor plans")]);
            sec.push(`<section id="plans" class="block">
  <h2>${esc(T("Floor plans"))}</h2>
  ${floors.length > 1 ? `<div class="tabs" role="tablist">${floors.map((f, i) => `<button role="tab" class="${i ? "" : "on"}" data-tab="fp${i}">${esc(String(f.label || "").split(" — ")[0])}</button>`).join("")}</div>` : ""}
  ${floors.map((f, i) => `<figure class="plan${i ? "" : " on"}" id="fp${i}"><a href="/d/${esc(l.token)}/floor/${i}.svg" target="_blank" rel="noopener"><img loading="lazy" src="/d/${esc(l.token)}/floor/${i}.svg" alt="${esc(f.label || "")}"></a>
    ${(f.rooms || []).length ? `<figcaption><ul>${f.rooms.filter((r) => r.name).slice(0, 14).map((r) => `<li><b>${esc(r.name)}</b><span>${esc(r.width_ft && r.depth_ft ? `${ftIn(r.width_ft)} × ${ftIn(r.depth_ft)}` : r.area_sqft ? `${Math.round(r.area_sqft)} sq ft` : "")}</span></li>`).join("")}</ul></figcaption>` : ""}</figure>`).join("")}
  <p class="hint">${esc(T("Tap a plan to open it full size and zoom in."))}</p>
</section>`);
        }
        if (l.include.sitePlan && sp?.result?.svg) {
            nav.push(["site", T("Site plan")]);
            sec.push(`<section id="site" class="block">
  <h2>${esc(T("Site plan"))}</h2>
  <figure class="plan on"><a href="/d/${esc(l.token)}/site.svg" target="_blank" rel="noopener"><img loading="lazy" src="/d/${esc(l.token)}/site.svg" alt=""></a></figure>
  <p class="hint">${esc(T("Setbacks differ by city and road width; they are confirmed with the local authority before work starts."))}</p>
</section>`);
        }
        if (l.include.price && qt?.result?.total_inr) {
            const q = qt.result;
            nav.push(["price", T("Price")]);
            sec.push(`<section id="price" class="block">
  <h2>${esc(T("The price"))}</h2>
  <div class="total"><small>${esc(T("Total, with GST"))}</small><b>${esc(inr(q.total_inr))}</b><span>${esc(T("{rate} per sq ft", { rate: inr(q.cost_per_sqft_inr) }))}</span></div>
  ${q.summary ? `<p class="sub">${esc(q.summary)}</p>` : ""}
  ${(q.payment_schedule || []).length ? `<h3>${esc(T("Paid in stages, as the work reaches them"))}</h3><ol class="stages">${q.payment_schedule.map((s) => `<li><span>${esc(s.stage)}</span><i>${esc(s.percent)}%</i><b>${esc(inr(s.amount_inr))}</b></li>`).join("")}</ol>` : ""}
  ${(q.terms || []).length ? `<details><summary>${esc(T("Terms"))}</summary><ul class="terms">${q.terms.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}
  <p class="hint">${esc(T("Quoted on {date}.", { date: new Date(qt.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) }))}</p>
</section>`);
        }
        if (l.include.contact && builder) {
            const phone = String(builder.phone || "").replace(/\D/g, "").slice(-10);
            sec.push(`<section class="block contact">
  <h2>${esc(builder.name || T("Your builder"))}</h2>
  ${phone.length === 10 ? `<div class="cta"><a class="btn wa" href="https://wa.me/91${phone}?text=${encodeURIComponent(T("About the {project} design", { project: p.name }))}">${esc(T("WhatsApp"))}</a><a class="btn" href="tel:+91${phone}">${esc(T("Call"))}</a></div>` : ""}
</section>`);
        }
        const exp = l.expires_at ? T("This link works until {date}.", { date: new Date(l.expires_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) }) : "";
        const navHtml = nav.length > 1 ? `<nav class="jump">${nav.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join("")}</nav>` : "";
        const langLink = lang !== "en" ? `<a class="lang" href="/d/${esc(l.token)}?lang=en">English</a>` : l.lang !== "en" ? `<a class="lang" href="/d/${esc(l.token)}">${esc({ te: "తెలుగు", kn: "ಕನ್ನಡ", hi: "हिन्दी" }[l.lang] || "")}</a>` : "";
        const body = `${sec[0]}${navHtml}<main>${sec.slice(1).join("\n")}</main>
<footer><p>${esc(exp)}</p><p class="made">${esc(T("Shared with Bricks Agent"))}${langLink ? ` · ${langLink}` : ""}</p></footer>`;
        res.set("Cache-Control", "no-store");
        return res.type("html").send(shell({ lang, title, desc: [by, what].filter(Boolean).join(" · "), image: l.cover_url, url, body }));
    } catch (err) {
        console.error("share page error:", err);
        return res.status(500).type("text").send("Something went wrong.");
    }
};

/** The drawings, as pictures: never run as a page (no script can run in them). */
function svg(res, s) {
    res.set({ "Content-Type": "image/svg+xml; charset=utf-8", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:", "X-Content-Type-Options": "nosniff", "Cache-Control": "private, max-age=300" });
    return res.send(s);
}

exports.floorSvg = async (req, res) => {
    const { l, p } = await live(req.params.token);
    if (!l || !l.include.floorPlans || !l.floor_plan_id) return res.status(404).end();
    const fp = await latest(p, "floor_plan", l.floor_plan_id);
    const f = (fp?.result?.floors || [])[Number(req.params.i)];
    return f?.svg ? svg(res, f.svg) : res.status(404).end();
};

exports.siteSvg = async (req, res) => {
    const { l, p } = await live(req.params.token);
    if (!l || !l.include.sitePlan || !l.site_plan_id) return res.status(404).end();
    const sp = await latest(p, "site_plan", l.site_plan_id);
    return sp?.result?.svg ? svg(res, sp.result.svg) : res.status(404).end();
};

exports.scene = async (req, res) => {
    try {
        const { l, p } = await live(req.params.token);
        if (!l || !l.include.house3d || !l.floor_plan_id) return res.status(404).json({ success: false });
        const fp = await latest(p, "floor_plan", l.floor_plan_id);
        const r = fp?.result;
        const floors = (r?.floors || []).filter((f) => f.geometry).map((f) => ({ label: f.label, geometry: withWindows(f.geometry) }));
        if (!floors.length) return res.status(404).json({ success: false });
        const { sceneFor } = require("../Utils/elevation");
        const opts = { name: p.name, kind: r.type, plot: r.plot ? { width: r.plot.width_ft, depth: r.plot.depth_ft } : null, setbacks: r.setbacks_ft || null };
        const scene = sceneFor(floors, opts, { style: p.elevation?.style, overrides: p.elevation?.overrides, decor: p.decor });
        res.set("Cache-Control", "private, max-age=60");
        return res.json(scene);
    } catch (err) {
        console.error("share scene error:", err);
        return res.status(500).json({ success: false });
    }
};

/* ───────────────────────────── the 3D house in a browser ───────────────────────────── */

// POST /api/projects/:pid/view3d-link
// Your own link to the 3D house, to open in a phone's browser or on a computer — full
// screen, the guided tour, a picture to save. Private: never listed with the shared links,
// never counted, no "someone opened it" message. A week long; while it has a day left and
// the plan hasn't changed, the same link comes back.
exports.selfLink = async (req, res) => {
    try {
        const fp = await latest(req.project, "floor_plan");
        if (!fp || !(fp.result?.floors || []).some((f) => f.geometry)) return fail(res, 400, "Draw a floor plan first — the 3D house is built from it.");
        const me = req.user.id || req.user._id;
        let link = await ShareLink.findOne({
            ...planHome(req.project), created_by: me, self: true, revoked: false,
            floor_plan_id: fp._id, expires_at: { $gt: new Date(Date.now() + 864e5) },
        }).sort({ createdAt: -1 });
        if (!link) {
            link = await ShareLink.create({
                token: crypto.randomBytes(16).toString("base64url"),
                ...planHome(req.project), created_by: me, self: true,
                include: { house3d: true, floorPlans: false, sitePlan: false, price: false, contact: false },
                floor_plan_id: fp._id, cover_url: fp.result?.preview3d || "",
                expires_at: new Date(Date.now() + 7 * 864e5),
            });
        }
        return ok(res, { url: `${baseUrl(req)}/d/${link.token}/3d`, expires_at: link.expires_at });
    } catch (err) {
        console.error("view3d link error:", err);
        return fail(res, 500, "Server error");
    }
};

// GET /d/:token/3d — the viewer, full screen, with nothing round it. The page fetches the
// house and hands it to the viewer (which itself never fetches anything).
exports.house3d = async (req, res) => {
    try {
        const { l, p, why } = await live(req.params.token);
        if (!l || why) return closed(res, why, l?.lang);
        if (!l.include.house3d || !l.floor_plan_id) return closed(res, "gone", l.lang);
        await counted(req, l, p);
        const fp = await latest(p, "floor_plan", l.floor_plan_id);
        const image = l.cover_url || fp?.result?.preview3d || "";
        const title = `${p.name} · 3D`;
        res.set("Cache-Control", "no-store");
        return res.type("html").send(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#151E25">
<title>${esc(title)}</title>
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="Walk around the house in 3D — every floor, every room.">
${image ? `<meta property="og:image" content="${esc(image)}">\n<meta name="twitter:card" content="summary_large_image">` : ""}
<link rel="stylesheet" href="/d/_/house3d.css?v=1">
</head>
<body>
<iframe id="v" title="${esc(title)}" allow="fullscreen" src="/viewer3d/?shared" data-scene="/d/${esc(l.token)}/scene.json" data-title="${esc(p.name)}"></iframe>
<p id="err" class="err" hidden>Couldn't open the 3D house. <a href="">Try again</a></p>
<script src="/d/_/house3d.js?v=1"></script>
</body>
</html>`);
    } catch (err) {
        console.error("house3d page error:", err);
        return res.status(500).type("text").send("Something went wrong.");
    }
};

// PUT /api/projects/:pid/ai/plan-preview   { image: "data:image/jpeg;base64,…" }
// A picture of the 3D house as the viewer drew it (the app takes it once the house has
// built itself): the 3D card in the app, and the picture a shared link shows on WhatsApp.
exports.savePreview = async (req, res) => {
    try {
        const img = req.body && req.body.image;
        if (typeof img !== "string" || !/^data:image\/(jpeg|png|webp);base64,/.test(img) || img.length > 3 * 1024 * 1024) {
            return fail(res, 400, "Send the picture as a JPEG, PNG or WebP under 2 MB.");
        }
        const fp = await latest(req.project, "floor_plan");
        if (!fp) return fail(res, 400, "Draw a floor plan first — the 3D house is built from it.");
        const { cloudinary } = require("../config");
        const up = await cloudinary.uploader.upload(img, {
            folder: `bricksagent/projects/${req.project._id}/preview3d`, resource_type: "image", format: "jpg",
            transformation: [{ width: 1200, height: 630, crop: "fill", gravity: "center" }],
        });
        await AiArtifact.updateOne({ _id: fp._id }, { $set: { "result.preview3d": up.secure_url, "result.preview3d_at": new Date(), "result.preview3d_style": req.project.elevation?.style || "" } });
        return ok(res, { url: up.secure_url });
    } catch (err) {
        console.error("plan preview error:", err.message || err);
        return fail(res, 502, "The picture could not be saved just now.");
    }
};

module.exports.live = live;
module.exports.esc = esc;
module.exports.counted = counted;
