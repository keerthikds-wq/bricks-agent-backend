/**
 * Build the reader's review page for one language: node scripts/i18n_review_page.js te <export.json> <compare.json> <out.html>
 *
 * export.json  = GET /api/i18n/export/:lang     compare.json = GET /api/i18n/compare/:lang
 * The page holds the engine comparison, every held-back line, and a fixed
 * random 200 of the passed lines (i18n/out/<lang>_sample.json keeps the
 * choice, so a rebuild never reshuffles what was already marked). Marks are
 * saved in the page's db (collection "verdicts"), one document per line.
 */
const fs = require("fs");
const path = require("path");
const [lang, exportFile, compareFile, outFile] = process.argv.slice(2);
const NAMES = { te: ["Telugu", "తెలుగు", "Noto Sans Telugu"], kn: ["Kannada", "ಕನ್ನಡ", "Noto Sans Kannada"], hi: ["Hindi", "हिन्दी", "Noto Sans Devanagari"] };
const [langName, native, font] = NAMES[lang];

const all = JSON.parse(fs.readFileSync(exportFile, "utf8")).data;
const cmp = JSON.parse(fs.readFileSync(compareFile, "utf8")).data.result;

const id = (s) => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const held = Object.entries(all).filter(([, e]) => e.status === "review")
    .map(([en, e]) => ({ id: id(en), en, tr: e.text || "", why: (e.why || []).join("; "), sug: e.suggestion || "", back: e.back || "" }));
const passed = Object.entries(all).filter(([, e]) => e.status === "pass");

// the sample: chosen once, kept, topped up only if lines it held were re-done
const sampleFile = path.join(path.dirname(outFile), `${lang}_sample.json`);
let keys = fs.existsSync(sampleFile) ? JSON.parse(fs.readFileSync(sampleFile, "utf8")) : [];
keys = keys.filter((k) => all[k] && all[k].status === "pass");
const rest = passed.map(([k]) => k).filter((k) => !keys.includes(k));
for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
keys = keys.concat(rest.slice(0, Math.max(0, 200 - keys.length)));
fs.writeFileSync(sampleFile, JSON.stringify(keys, null, 1));
const sample = keys.map((en) => ({ id: id(en), en, tr: all[en].text, back: all[en].back || "", m: all[en].meaning, n: all[en].natural }));

const engines = cmp.columns.map((c) => ({ name: c.name, secs: Math.round(c.ms / 1000), pass: c.checks.filter((x) => !x.length).length, out: c.out, checks: c.checks }));
const data = { lang, langName, native, held, sample, samples: cmp.samples, engines, stats: { total: Object.keys(all).length, passed: passed.length, held: held.length } };
const json = JSON.stringify(data).replace(/</g, "\\u003c");

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${langName} review — Bricks Agent</title>
<meta name="claude:search" content="A review sheet for the ${langName} translation of a construction app. The reader marks each translated line right or wrong, or keeps it in English, and the page keeps a running accuracy score against a 98% bar. It opens with a side-by-side comparison of translation engines on the same lines. Like a proofreading checklist or a translation QA sheet.">
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;600;700&family=${font.replace(/ /g, "+")}:wght@400;600&display=swap" rel="stylesheet">
<style>
/* VOICE: a site office's proofing desk — plain, ruled, decisive.
   IDEA: the checking sheet a site engineer signs line by line.
   PICTURE: the score meter against the 98% line, then the sheet itself.
   COLOUR and TYPE: stone ground, black ink, brick for wrong, patina for right; Schibsted Grotesk + ${font}.
   LAYOUT: score band, then tabs: Engines · Held back · Sample of 200; one ruled card per line. */
:root{color-scheme:light dark;--bg:light-dark(#e7e4df,#171513);--card:light-dark(#fff,#211e1b);--ink:light-dark(#111,#eee9e3);--mut:light-dark(#5f5a54,#a59d94);--rule:light-dark(#d3cdc4,#38332e);--brick:#c8371e;--ok:light-dark(#2f7a5f,#5fb393);--warn:light-dark(#9a6a12,#e0b45a)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Schibsted Grotesk",system-ui,sans-serif;overflow-x:clip}
.band{padding:clamp(22px,4vw,48px) max(5vw,16px);max-width:1240px;margin:auto}
h1{font-size:clamp(30px,5vw,46px);line-height:1.05;margin:0 0 6px;text-wrap:balance}
h2{font-size:24px;line-height:1.15;margin:0 0 10px}
.tel{font-family:"${font}","Schibsted Grotesk",sans-serif;font-size:19px;line-height:1.6}
.mut{color:var(--mut);font-size:14px}
.score{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:24px;align-items:end;margin-top:18px}
.meter{position:relative;height:56px;background:var(--card);border:1px solid var(--rule);border-radius:10px;overflow:hidden}
.fill{position:absolute;inset:0 auto 0 0;background:var(--ok);transition:width .5s}
.line98{position:absolute;top:-6px;bottom:-6px;left:98%;width:3px;background:var(--brick)}
.big{font-size:clamp(34px,6vw,52px);font-weight:700;line-height:1}
.tabs{display:flex;gap:6px;flex-wrap:wrap;margin:26px 0 14px;border-bottom:2px solid var(--rule)}
.tabs a{padding:12px 14px;color:var(--mut);text-decoration:none;font-weight:600;border-bottom:3px solid transparent;margin-bottom:-2px;min-height:44px}
.tabs a.on{color:var(--ink);border-color:var(--brick)}
.card{background:var(--card);border:1px solid var(--rule);border-radius:12px;padding:16px;margin-bottom:12px}
.card.ok{border-left:6px solid var(--ok)}.card.bad{border-left:6px solid var(--brick)}.card.en{border-left:6px solid var(--mut)}
.en-line{font-weight:600}
.why{color:var(--warn);font-size:14px;margin-top:4px}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
button{font:600 15px "Schibsted Grotesk",sans-serif;min-height:44px;padding:0 16px;border-radius:9px;border:1px solid var(--rule);background:transparent;color:var(--ink);cursor:pointer}
button:focus-visible,input:focus-visible{outline:3px solid var(--brick);outline-offset:2px}
button.ok.on{background:var(--ok);color:#fff;border-color:var(--ok)}button.bad.on{background:var(--brick);color:#fff;border-color:var(--brick)}button.en.on{background:var(--mut);color:#fff}
input{width:100%;font:17px "${font}",sans-serif;padding:10px 12px;border:1px solid var(--rule);border-radius:9px;background:var(--bg);color:var(--ink);margin-top:10px}
.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;background:var(--card);min-width:760px}
td,th{border-bottom:1px solid var(--rule);padding:10px;text-align:left;vertical-align:top}th{font-size:14px}
td.f{color:var(--brick)}td small{display:block;color:var(--brick);font-size:12px}
.win{font-size:18px;max-width:70ch}
.bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.note{background:var(--card);border:1px dashed var(--rule);padding:10px 12px;border-radius:9px;font-size:14px;margin-top:10px}
@media(max-width:600px){.score{grid-template-columns:1fr}.tel{font-size:18px}}
@media(prefers-reduced-motion:reduce){.fill{transition:none}}
</style></head><body>
<div class="band">
  <h1>${langName} review: is it right?</h1>
  <p class="mut">Mark each line the way a builder would read it. Your marks save as you go and decide whether ${langName} meets the 98% bar.</p>
  <div class="score">
    <div><div class="meter" aria-label="Accuracy of the sample"><div class="fill" id="fill" style="width:0"></div><div class="line98" title="98%"></div></div>
      <p class="mut" id="scoreTxt">No sample lines marked yet.</p></div>
    <div><div class="big" id="pct">—</div><p class="mut" id="counts"></p></div>
  </div>
  <p class="note" id="dbNote" hidden></p>
  <nav class="tabs" id="tabs"><a href="#engines">Which engine won</a><a href="#held">Held back</a><a href="#sample">Sample of 200</a></nav>
  <div class="bar" id="filter" hidden><label><input type="checkbox" id="todoOnly" style="width:auto;margin:0 6px 0 0">Only lines not marked yet</label></div>
  <main id="view"></main>
</div>
<script type="application/json" id="data">${json}</script>
<script>
{
const D = JSON.parse(document.getElementById('data').textContent);
const marks = {};              // id -> {verdict, fix}
let db = null;
const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };

function score() {
  const s = D.sample.filter(x => marks[x.id]);
  const ok = s.filter(x => marks[x.id].verdict === 'ok').length;
  const pct = s.length ? ok * 100 / s.length : 0;
  document.getElementById('fill').style.width = pct + '%';
  document.getElementById('pct').textContent = s.length ? pct.toFixed(1) + '%' : '—';
  document.getElementById('scoreTxt').textContent = s.length
    ? ok + ' of ' + s.length + ' sample lines right · ' + (D.sample.length - s.length) + ' still to mark · the bar is 196 of 200'
    : 'No sample lines marked yet. The bar is 196 of 200 right.';
  const h = D.held.filter(x => marks[x.id]).length;
  document.getElementById('counts').textContent = D.stats.passed + ' passed every check · ' + D.stats.held + ' held back (' + h + ' marked)';
}

async function save(item, group, verdict, fix) {
  marks[item.id] = { verdict, fix: fix || '' };
  score();
  if (!db) return;
  try { await db.doc('verdicts/' + item.id).set({ key: item.en, group, verdict, fix: fix || '', at: Date.now() }); }
  catch (e) { const n = document.getElementById('dbNote'); n.hidden = false; n.textContent = 'Could not save that mark: ' + (e && e.message ? e.message : 'try again') + '.'; }
}

function card(item, group) {
  const m = marks[item.id];
  const c = el('div', 'card' + (m ? ' ' + (m.verdict === 'ok' ? 'ok' : m.verdict === 'english' ? 'en' : 'bad') : ''));
  c.append(el('div', 'en-line', item.en));
  c.append(el('div', 'tel', item.tr || '(empty)'));
  if (item.why) c.append(el('div', 'why', 'Held back: ' + item.why));
  if (item.back) c.append(el('div', 'mut', 'Read back into English: ' + item.back));
  if (item.sug) c.append(el('div', 'mut', 'Judge suggests: ' + item.sug));
  const row = el('div', 'row');
  const b = (label, cls, v) => { const x = el('button', cls + (m && m.verdict === v ? ' on' : ''), label); x.type = 'button'; return x; };
  const okB = b('Right', 'ok', 'ok'), badB = b('Wrong — fix it', 'bad', 'fix'), enB = b('Keep English', 'en', 'english');
  row.append(okB, badB, enB);
  let sugB = null;
  if (item.sug) { sugB = b('Use the suggestion', 'ok', 'sug'); row.append(sugB); }
  c.append(row);
  const inp = el('input'); inp.placeholder = 'The right ${langName} line'; inp.value = m && m.fix ? m.fix : '';
  inp.hidden = !(m && m.verdict === 'fix');
  c.append(inp);
  okB.onclick = () => { save(item, group, 'ok'); render(); };
  enB.onclick = () => { save(item, group, 'english'); render(); };
  badB.onclick = () => { inp.hidden = false; inp.focus(); marks[item.id] = { verdict: 'fix', fix: inp.value }; c.className = 'card bad'; okB.classList.remove('on'); enB.classList.remove('on'); badB.classList.add('on'); };
  if (sugB) sugB.onclick = () => { save(item, group, 'fix', item.sug); render(); };
  inp.onchange = () => { if (inp.value.trim()) save(item, group, 'fix', inp.value.trim()); };
  return c;
}

function engines() {
  const w = el('div');
  const best = D.engines.reduce((a, b) => (b.pass > a.pass ? b : a));
  const p = el('p', 'win');
  p.textContent = 'Winner: ' + best.name.replace('Existing AI · ', 'the existing AI — ') + '. It passed ' + best.pass + ' of ' + D.samples.length +
    ' lines on the automatic checks, and read naturally, the way a builder talks. Sarvam mixed up meaning on several lines (read the rows below), so it now only reads each translation back into English as a check.';
  w.append(p);
  const sc = el('div', 'scroll'), t = el('table'), hr = el('tr');
  hr.append(el('th', null, 'English'));
  for (const e of D.engines) hr.append(el('th', null, e.name + ' — ' + e.pass + '/' + D.samples.length + ' · ' + e.secs + ' s'));
  t.append(hr);
  D.samples.forEach((s, i) => {
    const r = el('tr'); r.append(el('td', null, s));
    for (const e of D.engines) {
      const td = el('td', 'tel'); td.textContent = e.out[i];
      if (e.checks[i].length) td.append(el('small', null, e.checks[i].join('; ')));
      r.append(td);
    }
    t.append(r);
  });
  sc.append(t); w.append(sc);
  return w;
}

function render() {
  const v = document.getElementById('view');
  const tab = (location.hash || '#engines').slice(1);
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + tab));
  document.getElementById('filter').hidden = tab === 'engines';
  v.replaceChildren();
  if (tab === 'engines') { v.append(engines()); return; }
  const list = tab === 'held' ? D.held : D.sample;
  const todo = document.getElementById('todoOnly').checked;
  const head = el('p', 'mut', tab === 'held'
    ? 'These did not pass a check, so the app shows them in English for now. Mark the ones that are actually right, or give the right line.'
    : 'A random 200 of the lines that passed every check. These decide the score above.');
  v.append(head);
  for (const it of list) if (!todo || !marks[it.id]) v.append(card(it, tab));
  if (!v.querySelector('.card')) v.append(el('p', 'mut', 'Every line here is marked.'));
}

document.getElementById('todoOnly').onchange = render;
addEventListener('hashchange', render);
score(); render();

(async () => {
  try {
    db = window.claude && window.claude.use ? await window.claude.use('db') : null;
  } catch (_) { db = null; }
  const note = document.getElementById('dbNote');
  if (!db) { note.hidden = false; note.textContent = 'Marks can only be kept while this page is open here — open it on claude.ai, signed in, to save them.'; return; }
  const timer = setTimeout(() => { note.hidden = false; note.textContent = 'Still loading your earlier marks…'; }, 10000);
  try {
    const snap = await db.collection('verdicts').get();
    clearTimeout(timer); note.hidden = true;
    for (const d of snap.docs) { const x = d.data(); const it = [...D.held, ...D.sample].find(i => i.en === x.key); if (it) marks[it.id] = { verdict: x.verdict, fix: x.fix || '' }; }
    score(); render();
  } catch (e) { clearTimeout(timer); note.hidden = false; note.textContent = 'Could not load earlier marks: ' + (e && e.message ? e.message : 'try again later') + '.'; }
})();
}
</script>
</body></html>`;
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, html);
console.log(`wrote ${outFile}: ${held.length} held back, ${sample.length} in the sample, ${engines.length} engines`);
