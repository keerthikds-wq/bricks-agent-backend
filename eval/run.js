/**
 * Live eval of the AI features against eval/cases.js — run it before and after
 * changing a model or a prompt, and compare the reports.
 *
 *   node eval/run.js                      # bills + voice
 *   node eval/run.js bills | voice
 *   RAPIDROUTER_MODEL=... node eval/run.js
 *   EVAL_ENV_FILE=path/to/.env node eval/run.js   (where the keys are; never printed)
 *
 * Uses the exact functions the app's endpoints use (Controller/ai_read.
 * readBillPhoto, Controller/ai_voice.draftFromTranscript), so what is measured
 * is what ships. Writes eval/results/<date>_<model>.md.
 *
 * Scoring is strict: a field is right only if it equals the known answer
 * (amounts to the paisa, names to the roster person, materials to the stock
 * key). Precision matters more than coverage — an empty field is a miss, a
 * WRONG or invented one is counted separately as an error.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const envFile = process.env.EVAL_ENV_FILE || path.join(__dirname, "..", ".env");
if (fs.existsSync(envFile)) {
    for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
        const m = /^(RAPIDROUTER_API_KEY|RAPIDROUTER_MODEL|GROQ_API_KEY|AI_PROVIDER)=(.*)$/.exec(line.trim());
        if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
    }
}

const { BILLS, VOICE, ROSTER } = require("./cases");
const { readBillPhoto } = require("../Controller/ai_read");
const { draftFromTranscript } = require("../Controller/ai_voice");
const ai = require("../Utils/aiProvider");

const CHROME = process.env.CHROME || ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => fs.existsSync(p));

function billImage(c) {
    const dir = path.join(__dirname, "bills");
    fs.mkdirSync(dir, { recursive: true });
    const html = path.join(dir, `${c.id}.html`), png = path.join(dir, `${c.id}.png`);
    if (!fs.existsSync(png) || fs.readFileSync(html, "utf8") !== c.html) {
        fs.writeFileSync(html, c.html);
        if (!CHROME) throw new Error("Chrome not found — set CHROME=path to draw the bills");
        execFileSync(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${path.join(require("os").tmpdir(), "bricks-eval-chrome")}`, "--hide-scrollbars",
            "--window-size=720,900", `--screenshot=${png}`, `file:///${html.replace(/\\/g, "/")}`], { timeout: 240000, stdio: "ignore" });
    }
    return `data:image/png;base64,${fs.readFileSync(png).toString("base64")}`;
}

const norm = (s) => String(s ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");

async function evalBills() {
    const rows = [];
    for (const c of BILLS.filter((x) => !process.env.EVAL_CASE || x.id === process.env.EVAL_CASE)) {
        const t = Date.now();
        const r = { id: c.id, right: 0, total: 0, errors: [], misses: [], ms: 0 };
        try {
            const out = await readBillPhoto(billImage(c), c.kind);
            r.ms = Date.now() - t;
            r.model = out.model;
            if (!out.raw) { r.errors.push("no JSON back"); rows.push(r); continue; }
            const d = out.draft, g = c.gold;
            const field = (name, got, want, eqf = (a, b) => a === b) => {
                if (want === undefined) return;
                r.total++;
                if (eqf(got, want)) r.right++;
                else if (got == null || got === "") r.misses.push(`${name}: missing (want ${want})`);
                else r.errors.push(`${name}: got ${got}, want ${want}`);
            };
            field("bill_no", d.bill_no, g.bill_no, (a, b) => norm(a) === norm(b));
            field("date", d.date, g.date);
            if (g.supplier) field("supplier", d.supplier, g.supplier, (a, b) => norm(a).includes(norm(b)) || norm(b).includes(norm(a)));
            field("total", d.total_paise, g.total_paise);
            if (g.gst_paise !== undefined) field("gst", d.gst_paise, g.gst_paise);
            field("lines", d.items.length, g.items.length);
            g.items.forEach((gi, i) => {
                const di = d.items[i] || {};
                field(`line${i + 1}.qty`, di.qty ?? null, gi.qty);
                field(`line${i + 1}.rate`, di.rate_paise ?? null, gi.rate_paise);
                field(`line${i + 1}.amount`, di.amount_paise ?? null, gi.amount_paise);
                field(`line${i + 1}.material`, di.material ?? null, gi.material);
            });
            // the checker must catch a bad bill and must not cry wolf on a good one
            r.total++;
            if (g.flags ? out.flags.length >= 1 : out.flags.length === 0) r.right++;
            else r.errors.push(g.flags ? "the wrong total was NOT flagged" : `false alarm: ${out.flags.join(" | ")}`);
        } catch (e) {
            r.ms = Date.now() - t;
            r.failed = `call failed: ${e.message}`;
        }
        rows.push(r);
        console.log(`  bill ${c.id}: ${r.right}/${r.total}${r.failed ? `  ⚠ ${r.failed}` : ""}${r.errors.length ? `  ✗ ${r.errors.join("; ")}` : ""}${r.misses.length ? `  … ${r.misses.join("; ")}` : ""}  (${Math.round(r.ms / 1000)} s)`);
    }
    return rows;
}

async function evalVoice() {
    const rows = [];
    for (const c of VOICE.filter((x) => !process.env.EVAL_CASE || x.id === process.env.EVAL_CASE)) {
        const t = Date.now();
        const r = { id: c.id, right: 0, total: 0, errors: [], misses: [], ms: 0 };
        try {
            const out = await draftFromTranscript(c.text, "Villa 27", ROSTER);
            r.ms = Date.now() - t;
            if (!out) { r.errors.push("no JSON back"); rows.push(r); continue; }
            const d = out.draft, g = c.gold;
            const setCheck = (name, got, want) => {
                const G = new Set(got.map((x) => JSON.stringify(x))), W = new Set(want.map((x) => JSON.stringify(x)));
                for (const w of W) { r.total++; if (G.has(w)) r.right++; else r.misses.push(`${name} missing ${w}`); }
                for (const x of G) if (!W.has(x)) { r.total++; r.errors.push(`${name} invented/wrong ${x}`); }
            };
            setCheck("attendance", d.attendance.map((a) => [a.name, a.status]), g.attendance);
            setCheck("used", d.used.map((m) => [m.material, m.qty]), g.used);
            setCheck("received", d.received.map((m) => [m.material, m.qty]), g.received);
            setCheck("advances", d.advances.map((a) => [a.name, a.amount]), g.advances);
            r.total++;
            if ((d.weather || null) === g.weather) r.right++;
            else r.errors.push(`weather: got ${d.weather}, want ${g.weather}`);
            for (const u of g.unmatched) {
                r.total++;
                if (out.flags.some((f) => f.includes(u))) r.right++; else r.errors.push(`${u} (not on the crew) was not flagged`);
            }
        } catch (e) {
            r.ms = Date.now() - t;
            r.failed = `call failed: ${e.message}`;
        }
        rows.push(r);
        console.log(`  voice ${c.id}: ${r.right}/${r.total}${r.failed ? `  ⚠ ${r.failed}` : ""}${r.errors.length ? `  ✗ ${r.errors.join("; ")}` : ""}${r.misses.length ? `  … ${r.misses.join("; ")}` : ""}  (${Math.round(r.ms / 1000)} s)`);
    }
    return rows;
}

(async () => {
    const which = process.argv[2] || "all";
    const status = ai.status();
    if (!status.configured) { console.error("No AI key found — set RAPIDROUTER_API_KEY (or EVAL_ENV_FILE)."); process.exit(1); }
    const model = status.order[0];
    console.log(`\nEval — ${model.provider} / ${model.model}\n`);
    const parts = {};
    if (which === "all" || which === "bills") parts.bills = await evalBills();
    if (which === "all" || which === "voice") parts.voice = await evalVoice();

    const lines = [`# AI eval — ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`, "", `Model: \`${model.provider} / ${model.model}\``, ""];
    for (const [name, rows] of Object.entries(parts)) {
        const right = rows.reduce((t, r) => t + r.right, 0), total = rows.reduce((t, r) => t + r.total, 0);
        const errs = rows.reduce((t, r) => t + r.errors.length, 0), down = rows.filter((r) => r.failed).length, ms = rows.reduce((t, r) => t + r.ms, 0);
        const summary = `${name}: ${right}/${total} fields right (${total ? Math.round((right / total) * 100) : 0}%), ${errs} wrong or invented${down ? `, ${down} case(s) not answered (not scored)` : ""}, avg ${Math.round(ms / rows.length / 1000)} s per case`;
        console.log(`\n  ${summary}`);
        lines.push(`## ${name}`, "", summary, "", "| case | right | wrong / invented | missing | seconds |", "|---|---|---|---|---|");
        for (const r of rows) lines.push(`| ${r.id} | ${r.right}/${r.total} | ${r.failed || r.errors.join("; ") || "—"} | ${r.misses.join("; ") || "—"} | ${Math.round(r.ms / 1000)} |`);
        lines.push("");
    }
    const dir = path.join(__dirname, "results");
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `${new Date().toISOString().slice(0, 10)}_${model.model.replace(/[^a-z0-9.-]+/gi, "-")}${process.env.EVAL_CASE ? `_${process.env.EVAL_CASE}` : ""}.md`);
    fs.writeFileSync(file, lines.join("\n"));
    console.log(`\n  report: ${path.relative(path.join(__dirname, ".."), file)}\n`);
})().catch((e) => { console.error(e); process.exit(1); });
