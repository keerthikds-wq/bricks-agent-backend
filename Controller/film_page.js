/**
 * The stage film, opened from WhatsApp: /f/<token>.
 *
 * The stage's own site photos, one after another, each with a slow camera move
 * (push, pull or drift), a fast blurred swipe between them, and the story in short
 * white lines — two to four words at a time, the way they're read on a phone. Then
 * an end card: the house, its stage out of all of them, and when it should be ready.
 *
 * All of it is CSS: no video is made, nothing is uploaded, nothing to install. It
 * plays on any phone browser, and stops moving for people who ask phones not to.
 * Never shows a cost: the film is made from the owner's story (Controller/stage_work),
 * which carries none.
 */
const ShareLink = require("../Model/ShareLink");
const { live, esc } = require("./share");
const { storyOf } = require("./stage_work");
const { t: tr } = require("../Utils/i18n");

const BOTS = /bot|crawl|spider|facebookexternalhit|whatsapp|telegram|slack|discord|preview/i;
const SHOT = 4;           // seconds a line stays up
const END = 4;            // the end card
const WHIP = 0.12;        // the swipe, either side of a cut

/** Words in beats of 2–4, never ending a beat on a small word. */
function beats(line) {
    const words = String(line).split(/\s+/).filter(Boolean);
    const small = /^(a|an|the|of|to|in|on|and|your|for|is|it|its|with|by)$/i;
    const out = [];
    let cur = [];
    for (const w of words) {
        cur.push(w);
        const longEnough = cur.length >= 3 || (cur.join(" ").length >= 16 && cur.length >= 2);
        if (longEnough && !small.test(w)) { out.push(cur.join(" ")); cur = []; }
    }
    if (cur.length) { if (out.length && cur.length === 1) out[out.length - 1] += " " + cur[0]; else out.push(cur.join(" ")); }
    return out;
}

const MOVES = [["scale(1)", "scale(1.08)"], ["scale(1.07) translateX(2%)", "scale(1.07) translateX(-2%)"], ["scale(1.08)", "scale(1)"], ["scale(1.07) translateY(2%)", "scale(1.07) translateY(-2%)"], ["scale(1.07) translateX(-2%)", "scale(1.07) translateX(2%)"]];
const pc = (x) => `${+x.toFixed(3)}%`;

function filmHtml(story, lang) {
    const T = (x, v) => tr(lang, x, v);
    const { film, stage, project } = story;
    const n = film.lines.length;
    const total = n * SHOT + END;
    const P = (sec) => (sec / total) * 100;
    let css = "";
    const layers = [];
    const caps = [];
    film.lines.forEach((line, i) => {
        const shot = film.shots[i % film.shots.length];
        const a = i * SHOT, b = (i + 1) * SHOT;
        const [m0, m1] = MOVES[i % MOVES.length];
        const ax = i % 3 === 2 ? "Y" : "X", sg = i % 2 ? -1 : 1;
        const k = [];
        if (i === 0) k.push(`0%{opacity:1;transform:${m0};filter:blur(0)}`);
        else k.push(`0%,${pc(P(a) - 0.01)}{opacity:0}`, `${pc(P(a))}{opacity:1;transform:translate${ax}(${30 * sg}%) ${m0};filter:blur(14px)}`, `${pc(P(a + WHIP))}{transform:${m0};filter:blur(0)}`);
        k.push(`${pc(P(b - WHIP))}{opacity:1;transform:${m1};filter:blur(0)}`, `${pc(P(b))}{opacity:1;transform:translate${ax}(${-30 * sg}%) ${m1};filter:blur(14px)}`, `${pc(P(b) + 0.01)},100%{opacity:0}`);
        css += `@keyframes s${i}{${k.join("")}}.s${i}{animation:s${i} ${total}s linear infinite}\n`;
        layers.push(`<img class="shot s${i}" src="${esc(shot.url)}" alt="" style="opacity:${i ? 0 : 1}">`);
        const bs = beats(line);
        bs.forEach((txt, j) => {
            const ca = a + (j * SHOT) / bs.length + 0.15, cb = a + ((j + 1) * SHOT) / bs.length - 0.1;
            css += `@keyframes c${i}_${j}{0%,${pc(P(ca) - 0.01)}{opacity:0;transform:scale(.94)}${pc(P(ca))}{opacity:1;transform:scale(.94)}${pc(P(ca + 0.15))}{transform:scale(1)}${pc(P(cb))}{opacity:1}${pc(P(cb) + 0.01)},100%{opacity:0}}.c${i}_${j}{animation:c${i}_${j} ${total}s linear infinite}\n`;
            caps.push(`<div class="cap c${i}_${j}">${esc(txt)}</div>`);
        });
        css += `@keyframes b${i}{0%,${pc(P(a))}{width:0}${pc(P(b))},100%{width:100%}}.b${i}{animation:b${i} ${total}s linear infinite}\n`;
    });
    const endA = P(n * SHOT);
    css += `@keyframes endc{0%,${pc(endA)}{opacity:0;transform:translateY(16px)}${pc(endA + 3)},99%{opacity:1;transform:none}100%{opacity:0}}.endc{animation:endc ${total}s ease-out infinite}\n`;
    const bars = film.lines.map((_, i) => `<i><b class="b${i}"></b></i>`).join("");
    const chain = story.chain.map((s) => `<i class="${s === "completed" ? "d" : s === "in_progress" ? "n" : ""}"></i>`).join("");
    const keys = story.handover ? new Date(story.handover).toLocaleDateString(lang === "te" ? "te-IN" : lang === "kn" ? "kn-IN" : lang === "hi" ? "hi-IN" : "en-IN", { month: "long", year: "numeric" }) : "";
    const title = `${stage.name} — ${project.name}`;
    return `<!doctype html>
<html lang="${esc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>${esc(title)}</title>
<meta property="og:type" content="video.other">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(T("Your home, stage by stage."))}">
<meta property="og:image" content="${esc(film.shots[0].url)}">
<meta name="theme-color" content="#0E141B">
<style>
*{box-sizing:border-box}html,body{margin:0;height:100%;background:#0E141B;font-family:Figtree,system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Telugu","Noto Sans Kannada","Noto Sans Devanagari",sans-serif;color:#fff}
main{position:relative;width:min(100vw,56.25vh);height:min(100vh,177.8vw);margin:0 auto;overflow:hidden;background:#000}
.shot{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;will-change:transform,filter,opacity}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5) 0%,rgba(0,0,0,0) 18%,rgba(0,0,0,0) 55%,rgba(0,0,0,.4) 100%)}
.bars{position:absolute;top:12px;left:12px;right:12px;display:flex;gap:4px}.bars i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.3);overflow:hidden}.bars b{display:block;height:100%;width:0;background:#fff}
.top{position:absolute;top:24px;left:14px;right:14px;display:flex;justify-content:space-between;font-size:13px;font-weight:800;text-shadow:0 1px 4px rgba(0,0,0,.6)}
.cap{position:absolute;left:6%;right:6%;top:66%;text-align:center;font-size:clamp(24px,7.5vw,34px);line-height:1.12;font-weight:900;letter-spacing:-.01em;text-shadow:0 2px 12px rgba(0,0,0,.8),0 0 2px rgba(0,0,0,.7);opacity:0}
.endc{position:absolute;left:14px;right:14px;bottom:18px;padding:18px;border-radius:20px;background:rgba(14,20,27,.82);opacity:0}
.endc small{font-size:11px;font-weight:800;letter-spacing:.12em;color:#F2A27E}.endc h2{margin:6px 0 10px;font-size:20px}
.chain{display:flex;gap:3px}.chain i{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.22)}.chain i.d{background:#5FB49A}.chain i.n{background:#F08A5D}
.endc p{margin:10px 0 0;font-size:13px;color:rgba(255,255,255,.8)}
${css}
@media (prefers-reduced-motion:reduce){.shot,.cap,.bars b,.endc{animation:none!important}.s0{opacity:1}.endc{opacity:1}}
</style>
</head>
<body>
<main aria-label="${esc(title)}">
${layers.join("\n")}
<div class="shade"></div>
<div class="bars">${bars}</div>
<div class="top"><span>${esc(project.name)}</span><span>${esc(stage.name)}</span></div>
${caps.join("\n")}
<div class="endc"><small>${esc(T("YOUR HOME · {n} OF {total} STAGES", { n: stage.done, total: stage.total }))}</small><h2>${esc(project.name)}</h2><div class="chain">${chain}</div>${keys ? `<p>${esc(T("Gruhapravesam in {when}", { when: keys }))}</p>` : ""}</div>
</main>
</body>
</html>`;
}

function closedPage(res, why, lang = "en") {
    const msg = why === "expired" ? tr(lang, "This film link has expired.") : tr(lang, "This film is no longer shared.");
    res.status(why === "expired" ? 410 : 404).type("html").send(`<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(msg)}</title></head><body style="margin:0;display:grid;place-items:center;height:100vh;background:#FBF9F6;font-family:system-ui,sans-serif;color:#241A16"><main style="text-align:center;padding:24px"><h1 style="font-size:20px">${esc(msg)}</h1><p>${esc(tr(lang, "Ask your builder for a new link."))}</p></main></body></html>`);
}

// GET /f/:token
exports.page = async (req, res) => {
    try {
        const r = await live(req.params.token, "film");
        if (!r.l || !r.p) return closedPage(res, r.why, r.l ? r.l.lang : "en");
        const lang = r.l.lang || "en";
        const story = await storyOf(r.p, r.l.stage_key, lang);
        if (!story || !story.film) return closedPage(res, "gone", lang);
        if (!BOTS.test(req.get("user-agent") || "")) {
            const now = new Date();
            await ShareLink.updateOne({ _id: r.l._id }, { $inc: { views: 1 }, $set: { last_viewed_at: now } });
            if (!r.l.last_told_at || now - r.l.last_told_at > 6 * 3600e3) {
                await ShareLink.updateOne({ _id: r.l._id }, { $set: { last_told_at: now } });
                try {
                    const { notifyUsers } = require("../Utils/projectNotify");
                    await notifyUsers([r.l.created_by], { projectId: r.p._id, title: `${r.l.to_name || "Someone"} watched the ${story.stage.name} film`, body: r.p.name, kind: "share_opened", route: `/project/${r.p._id}?tab=stages` });
                } catch (e) { console.error("film notify (non-fatal):", e.message); }
            }
        }
        res.set("Cache-Control", "private, max-age=60");
        return res.type("html").send(filmHtml(story, lang));
    } catch (err) {
        console.error("film page error:", err);
        return res.status(500).type("text").send("Something went wrong — try again in a minute.");
    }
};

exports.filmHtml = filmHtml;
exports.beats = beats;
