/**
 * The reader's part of the 98% bar.
 *
 *   node scripts/i18n_review.js export te         → i18n/out/te_review.csv
 *   node scripts/i18n_review.js import te <file>  → i18n/te.review.json, and the score
 *
 * The sheet has every line that was flagged for review, then a random sample of
 * 200 lines that passed on their own. Open it in Excel or Google Sheets and fill
 * the "verdict" column:
 *     ok       the translation is right
 *     fix      it's wrong — write the right line in "correct line"
 *     english  keep this one in English
 * (on a flagged line with a suggestion, "s" takes the suggestion.)
 *
 * Import saves the verdicts (they always win and are never overwritten) and
 * prints the accuracy of the passed lines: ok ÷ sample. The language ships at
 * 98% or better (196 of 200).
 */
const fs = require("fs");
const path = require("path");
const { DIR } = require("../Utils/i18n");

const [mode, lang, csvFile] = process.argv.slice(2);
if (!["export", "import"].includes(mode) || !["te", "kn", "hi"].includes(lang)) {
    console.error("usage: node scripts/i18n_review.js export|import te|kn|hi [file.csv]");
    process.exit(1);
}
const all = JSON.parse(fs.readFileSync(path.join(DIR, `${lang}.json`), "utf8"));
const reviewFile = path.join(DIR, `${lang}.review.json`);
const reviewed = fs.existsSync(reviewFile) ? JSON.parse(fs.readFileSync(reviewFile, "utf8")) : {};

const cell = (s) => `"${String(s == null ? "" : s).replace(/"/g, '""')}"`;
function parseCsv(text) {
    const rows = []; let row = [], f = "", q = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
        else if (c === '"') q = true;
        else if (c === ",") { row.push(f); f = ""; }
        else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
        else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows;
}

if (mode === "export") {
    const flagged = Object.entries(all).filter(([en, e]) => e.status === "review" && reviewed[en] == null);
    const passed = Object.entries(all).filter(([en, e]) => e.status === "pass" && reviewed[en] == null);
    // a fair sample: shuffled, not the first 200
    for (let i = passed.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [passed[i], passed[j]] = [passed[j], passed[i]]; }
    const sample = passed.slice(0, 200);
    const lines = [["group", "english", "translation", "suggestion", "why flagged", "verdict (ok / fix / english / s)", "correct line"].map(cell).join(",")];
    for (const [en, e] of flagged) lines.push(["flagged", en, e.text, e.suggestion, (e.why || []).join("; "), "", ""].map(cell).join(","));
    for (const [en, e] of sample) lines.push(["sample", en, e.text, "", "", "", ""].map(cell).join(","));
    fs.mkdirSync(path.join(DIR, "out"), { recursive: true });
    const outFile = path.join(DIR, "out", `${lang}_review.csv`);
    fs.writeFileSync(outFile, "﻿" + lines.join("\r\n") + "\r\n");   // BOM so Excel shows Telugu
    console.log(`wrote ${outFile}: ${flagged.length} flagged + ${sample.length} sample lines`);
    process.exit(0);
}

const rows = parseCsv(fs.readFileSync(csvFile, "utf8").replace(/^﻿/, "")).slice(1).filter((r) => r.length >= 6 && r[1]);
let sample = 0, sampleOk = 0, saved = 0, blank = 0;
for (const [group, en, , suggestion, , verdictRaw, fix] of rows) {
    const v = String(verdictRaw || "").trim().toLowerCase();
    if (!v) { blank++; continue; }
    if (group === "sample") { sample++; if (v === "ok") sampleOk++; }
    if (v === "ok") reviewed[en] = "ok";
    else if (v === "english") reviewed[en] = "en";
    else if (v === "s" && suggestion) reviewed[en] = suggestion;
    else if (v === "fix" && String(fix || "").trim()) reviewed[en] = String(fix).trim();
    else continue;
    saved++;
}
const sorted = Object.fromEntries(Object.keys(reviewed).sort().map((k) => [k, reviewed[k]]));
fs.writeFileSync(reviewFile, JSON.stringify(sorted, null, 1) + "\n");
console.log(`saved ${saved} verdicts to ${reviewFile}${blank ? ` (${blank} rows left blank — not saved)` : ""}`);
if (sample) {
    const pct = Math.round((sampleOk * 1000) / sample) / 10;
    console.log(`accuracy of the lines that passed on their own: ${sampleOk}/${sample} = ${pct}% — ${pct >= 98 ? "meets the 98% bar" : "UNDER 98%: fix the pattern, re-run, re-sample"}`);
}
