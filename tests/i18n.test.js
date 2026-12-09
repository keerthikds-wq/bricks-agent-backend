/**
 * Languages: what is served, and what is held back.
 *
 *   node tests/i18n.test.js
 *
 * The 98% bar rests on three things tested here: only lines that passed every
 * check (or a reader approved) are ever served; a reader's correction always
 * wins, including "keep this in English"; and the checks catch a translation
 * that lost a figure, a slot or a site word. Plus: the site journey comes back
 * in the language the app asks for, with the figures filled in after.
 */
const path = require('path');
const REPO = path.join(__dirname, '..');
process.env.TZ = 'UTC';
process.env.I18N_DIR = path.join(__dirname, 'fixtures', 'i18n');

const { MongoMemoryServer } = require('mongodb-memory-server');
const request = require('supertest');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = '') => (c ? ok(n) : bad(n, d));
const eq = (n, a, e) => check(`${n} = ${JSON.stringify(e)}`, JSON.stringify(a) === JSON.stringify(e), `got ${JSON.stringify(a)}`);

(async () => {
    console.log('\nLanguage tests\n' + '='.repeat(60));
    const i18n = require(path.join(REPO, 'Utils/i18n'));
    const { t } = i18n;
    const { protect, restore, checkTranslation } = require(path.join(REPO, 'Utils/i18n/protect'));

    console.log('\n--- Patterns ---');
    eq('English fills the pattern', t('en', '{n} photos', { n: 3 }), '3 photos');
    eq('Telugu uses the checked pattern', t('te', '{n} photos', { n: 3 }), '3 ఫోటోలు');
    eq('a line still under review stays English', t('te', 'Add where the site is'), 'Add where the site is');
    eq('an unknown line stays English', t('te', 'Something new'), 'Something new');
    eq('a reader\'s correction wins', t('te', 'Add supplier'), 'సప్లయర్ ని చేర్చండి');
    eq('"en" from the reader keeps English even when approved', t('te', 'Planning'), 'Planning');

    console.log('\n--- What must come through untouched ---');
    const s = '₹48L spent at 50% done — keep the slab wet for 7 days per IS 456; {n} suppliers on WhatsApp. This is it.';
    const p = protect(s);
    check('protect and restore give back the same line', restore(p.text, p.map) === s);
    check('"is" is not taken for IS', !p.map.includes('is'));
    eq('a clean translation passes', checkTranslation('Keep the slab wet for 7 days', 'slab ని 7 రోజులు తడిగా ఉంచండి', 'te'), []);
    check('a changed number fails', checkTranslation('Keep the slab wet for 7 days', 'slab ని 8 రోజులు తడిగా ఉంచండి', 'te').some((f) => /7/.test(f)));
    check('a lost ₹ amount fails', checkTranslation('₹48L spent so far', 'ఇప్పటివరకు ఖర్చు', 'te').length > 0);
    check('a lost slot fails', checkTranslation('{n} suppliers', 'సప్లయర్లు', 'te').length > 0);
    check('a translated site word fails', checkTranslation('Keep the slab wet', 'పైకప్పును తడిగా ఉంచండి', 'te').some((f) => /slab/.test(f)));
    check('English left as English fails', checkTranslation('Keep the slab wet for 7 days', 'Keep the slab wet for 7 days', 'te').length > 0);
    check('Telugu typed in English letters fails even on a short line', checkTranslation('{workersToday} on site', '{workersToday} site lo unnaru', 'te').some((f) => /English letters/.test(f)));
    eq('English words taken from the line itself are fine', checkTranslation('Add plot size', 'Plot size యాడ్ చేయండి', 'te', 'label'), []);
    eq('a site word in Telugu script as builders write it passes (site → సైట్)', checkTranslation('Add where the site is', 'సైట్ ఎక్కడ ఉందో జోడించండి', 'te'), []);
    eq('the glossary’s English word in another form passes (supplierలు)', checkTranslation('{n} suppliers', '{n} supplierలు', 'te'), []);
    eq('a Telugu button may run about three times the letters', checkTranslation('Mark paid', 'పే చేశారు గా గుర్తించండి', 'te', 'label'), []);
    check('a token left behind fails', checkTranslation('7 days', 'TKZ0 రోజులు', 'te').length > 0);
    check('a long button fails', checkTranslation('Add', 'దయచేసి ఇక్కడ కొత్తదాన్ని జోడించండి మరియు సేవ్ చేయండి', 'te', 'label').length > 0);

    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = 'i18n_secret';
    process.env.SESSION_SECRET = 'i18n_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log('\n--- The language pack ---');
    const b = await api.get('/api/i18n/bundle/te');
    eq('served without signing in', b.status, 200);
    const strings = b.body.data.strings;
    check('passed lines are in it', strings['Where the site is'] === 'సైట్ ఎక్కడ ఉంది');
    check('lines under review are not', !('Add where the site is' in strings));
    check('the reader\'s correction is', strings['Add supplier'] === 'సప్లయర్ ని చేర్చండి');
    check('"keep English" is honoured', !('Planning' in strings));
    eq('unknown language refused', (await api.get('/api/i18n/bundle/xx')).status, 404);
    const st = await api.get('/api/i18n/status');
    check('status counts what is served', st.body.data.languages.te.served === 9, JSON.stringify(st.body.data.languages.te));

    console.log('\n--- The builder\'s choice ---');
    const builder = await User.create({ name: 'B', phone: '9300000001', pincode: '560001', role: 'builder' });
    eq('saves Telugu', (await api.post('/api/i18n/me/language').set(tok(builder)).send({ lang: 'te' })).status, 200);
    eq('and remembers it', (await User.findById(builder._id).lean()).language, 'te');
    eq('refuses a language it doesn\'t have', (await api.post('/api/i18n/me/language').set(tok(builder)).send({ lang: 'fr' })).status, 400);
    eq('needs a sign-in', (await api.post('/api/i18n/me/language').send({ lang: 'te' })).status, 401);

    console.log('\n--- The site journey in Telugu ---');
    const project = await Project.create({ builder_id: builder._id, name: 'Villa 3' });
    const ProjectUpdate = require(path.join(REPO, 'Model/ProjectUpdate'));
    await ProjectUpdate.create({ project_id: project._id, title: 'Site photos', images: ['https://x/a.jpg', 'https://x/b.jpg', 'https://x/c.jpg'], author_id: builder._id });
    const te = (await api.get(`/api/projects/${project._id}/workflow`).set(tok(builder)).set('x-lang', 'te')).body.data;
    const en = (await api.get(`/api/projects/${project._id}/workflow`).set(tok(builder))).body.data;
    eq('a checked label comes in Telugu', te.stages.find((s) => s.key === 'location').label, 'సైట్ ఎక్కడ ఉంది');
    check('with the figures filled in', /^3 ఫోటోలు · /.test(te.stages.find((s) => s.key === 'site_visit').detail), te.stages.find((s) => s.key === 'site_visit').detail);
    eq('a line under review stays English', te.next_action.title, 'Add where the site is');
    eq('without the header it is English', en.stages.find((s) => s.key === 'location').label, 'Where the site is');
    eq('the step keys never change', te.stages.map((s) => s.key), en.stages.map((s) => s.key));

    console.log('\n--- What the server writes, in the builder\'s language ---');
    const { workPlan } = require(path.join(REPO, 'Utils/workWeather'));
    const fc = { days: [0, 1, 2].map((i) => ({ date: new Date(Date.parse('2026-12-09T00:00:00Z') + i * 864e5).toISOString().slice(0, 10), max: 30, min: 22, pop: 10, rain_mm: 0, gust_kmh: 10, thunder: 0 })), hours: [] };
    const now = Date.parse('2026-12-09T03:00:00Z');
    const planTe = workPlan('Structure', fc, { now, lang: 'te' });
    const planEn = workPlan('Structure', fc, { now });
    eq('the weather verdict in Telugu', planTe.days[0].label, 'పోయడానికి మంచి రోజు');
    eq('and in English unchanged', planEn.days[0].label, 'Good to pour');
    check('best days in Telugu, the day names too', /^పోయడానికి మంచి రోజులు: .*రేపు/.test(planTe.best_days_text), planTe.best_days_text);
    check('English best days unchanged', planEn.best_days_text.startsWith('Best days to pour: '), planEn.best_days_text);
    const { morningLine } = require(path.join(REPO, 'Utils/today'));
    const brief = { items: [{ tone: 'bad', title: 'x', site: null }], more: 0 };
    eq('the morning push in the builder\'s language', morningLine(brief, 'te').title, 'ఈరోజు ఒక పని');
    eq('and in English', morningLine(brief).title, 'One thing for today');

    console.log('\n--- The server job, against fake Sarvam and a fake judge ---');
    const http = require('http');
    const calls = { translate: 0, judge: 0 };
    const fake = http.createServer((rq, rs) => {
        let body = '';
        rq.on('data', (c) => (body += c));
        rq.on('end', () => {
            const j = JSON.parse(body || '{}');
            rs.setHeader('Content-Type', 'application/json');
            if (rq.url.startsWith('/translate')) {
                calls.translate++;
                // to Telugu: every English word becomes a Telugu one, tokens untouched; back: a fixed English line
                const out = j.target_language_code === 'en-IN' ? 'back in English'
                    : String(j.input).replace(/\b(?!TKZ\d)[A-Za-z']+\b/g, 'పదం');
                return rs.end(JSON.stringify({ translated_text: out }));
            }
            calls.lastAuth = rq.headers.authorization; calls.lastModel = j.model;
            if (/:free$/.test(j.model || '')) calls.freeHits = (calls.freeHits || 0) + 1;
            if (calls.freeDown && /:free$/.test(j.model || '')) { rs.statusCode = 503; return rs.end(JSON.stringify({ error: { message: 'busy' } })); }
            const prompt = j.messages[0].content;
            if (/^Translate each English line/.test(prompt)) {
                calls.aiTranslate = (calls.aiTranslate || 0) + 1;
                // the AI translator: plain words become Telugu; slots, figures and site words kept
                const lines = JSON.parse(prompt.slice(prompt.lastIndexOf('\n\n[') + 2)).map((o) => (typeof o === 'string' ? o : o.text));
                calls.lastTranslatePrompt = prompt;
                const out = lines.map((l) => l.replace(/\{[a-z_]+\}|₹?\d+%?|\b(?:slab|cement|site|WhatsApp)\b|[A-Za-z']+/g, (w) => (/^[A-Za-z']+$/.test(w) && !/^(slab|cement|site|WhatsApp)$/.test(w) ? 'పదం' : w)));
                // the first time, "Owed to you" comes back untranslated — the focused retry must fix it
                if (lines.includes('Owed to you') && !calls.owedOnce) { calls.owedOnce = true; out[lines.indexOf('Owed to you')] = 'Owed to you'; }
                // v4 answers {says, te}: what the line tells the builder, then the Telugu
                return rs.end(JSON.stringify({ choices: [{ message: { content: JSON.stringify(out.map((te, i) => ({ says: 'what it tells the builder', te, ...(lines[i] === 'Checklist closed' ? { better_english: 'Checklist done' } : {}) }))) } }] }));
            }
            calls.judge++;
            const items = JSON.parse(prompt.slice(prompt.lastIndexOf('\n\n[') + 2));
            const scores = items.map((x) => (x.english === 'Checklist closed' ? { meaning: 5, natural: 4, literal: true, fix: '' }
                : /loss/.test(x.english) ? { meaning: 3, natural: 4, fix: 'మంచి లైన్' }
                : x.english === 'Done already' && x.translation !== 'పూర్తయింది' ? { meaning: 4, natural: 5, fix: 'పూర్తయింది' }
                : { meaning: 5, natural: 5, fix: '' }));
            return rs.end(JSON.stringify({ choices: [{ message: { content: JSON.stringify(scores) } }] }));
        });
    });
    await new Promise((r) => fake.listen(0, r));
    const port = fake.address().port;
    process.env.SARVAM_URL = `http://127.0.0.1:${port}/translate`;
    process.env.SARVAM_API_KEY = 'test-only';
    process.env.RAPIDROUTER_URL = `http://127.0.0.1:${port}/v1/chat/completions`;
    process.env.RAPIDROUTER_API_KEY = 'test-only';
    process.env.AI_PROVIDER = 'rapidrouter';

    const st2 = (await api.get('/api/i18n/status')).body.data;
    eq('status says Sarvam is set (never the key)', st2.engines.sarvam, true);
    check('status never carries a key', !JSON.stringify(st2).includes('test-only'));
    const fs = require('fs');
    const fixtureStrings = path.join(process.env.I18N_DIR, 'strings.json');
    const savedStrings = fs.readFileSync(fixtureStrings, 'utf8');
    fs.writeFileSync(fixtureStrings, JSON.stringify([
        { key: 'Keep the slab wet for 7 days', kind: 'sentence', where: ['Inspections › curing'], as: ['text on screen'] },
        { key: 'Heading for a {amount} loss', kind: 'sentence' },
        { key: ' towards ', kind: 'fragment' },
        { key: 'Owed to you', kind: 'label' },
        { key: 'Done already', kind: 'label' },
    ]));
    const started = await api.post('/api/i18n/run/te');
    eq('the job starts', started.status, 202);
    eq('with the lines not yet stored', started.body.data.todo, 5);
    let prog;
    for (let i = 0; i < 60; i++) { prog = (await api.get('/api/i18n/run/te')).body.data; if (prog.job && !prog.job.running) break; await new Promise((r) => setTimeout(r, 250)); }
    check('the job finishes', prog.job && !prog.job.running, JSON.stringify(prog));
    const exp = (await api.get('/api/i18n/export/te')).body.data;
    eq('a clean line passes', exp['Keep the slab wet for 7 days'].status, 'pass');
    check('and kept slab and 7 exactly', /slab/.test(exp['Keep the slab wet for 7 days'].text) && /7/.test(exp['Keep the slab wet for 7 days'].text), exp['Keep the slab wet for 7 days'].text);
    eq('a line the judge marks down goes to review', exp['Heading for a {amount} loss'].status, 'review');
    eq('with the judge\'s better line kept as a suggestion', exp['Heading for a {amount} loss'].suggestion, 'మంచి లైన్');
    check('the slot survives', exp['Heading for a {amount} loss'].text.includes('{amount}'));
    check('a line first returned in English is retried and passes', calls.owedOnce && exp['Owed to you'].status === 'pass' && /[ఀ-౿]/.test(exp['Owed to you'].text), JSON.stringify(exp['Owed to you']));
    check('the judge’s own fix, re-checked and re-judged at 5/5, replaces a marked-down line', exp['Done already'].status === 'pass' && exp['Done already'].text === 'పూర్తయింది' && /correction/.test(exp['Done already'].engine), JSON.stringify(exp['Done already']));
    eq('a piece of a sentence never passes on its own', exp[' towards '].status, 'review');
    check('the AI translated the batch, Sarvam only turned it back', calls.aiTranslate >= 1 && /rapidrouter/.test(exp['Keep the slab wet for 7 days'].engine), JSON.stringify(exp['Keep the slab wet for 7 days']));
    check('the translator is told each line screen and slots', /"screen"/.test(calls.lastTranslatePrompt || '') && /Andhra Pradesh and Telangana/.test(calls.lastTranslatePrompt || '') && /పేమెంట్లు/.test(calls.lastTranslatePrompt || ''));
    eq('every stored line carries the prompt version', exp['Keep the slab wet for 7 days'].v, require(path.join(REPO, 'Utils/i18n/pipeline')).PROMPT_VERSION);
    const before = calls.translate;
    const again = await api.post('/api/i18n/run/te');
    eq('a second run has nothing left to do', again.body.data.todo, 0);
    eq('and calls Sarvam no more', calls.translate, before);
    await new Promise((r) => setTimeout(r, 300));
    i18n.clearCache();
    i18n.stringsFor('te'); await new Promise((r) => setTimeout(r, 300));
    const pack = (await api.get('/api/i18n/bundle/te')).body.data.strings;
    check('passed lines reach the language pack', 'Keep the slab wet for 7 days' in pack);
    check('lines under review do not', !('Heading for a {amount} loss' in pack));
    check('the reader\'s file still wins', pack['Add supplier'] === 'సప్లయర్ ని చేర్చండి');

    // ?review=1: the held lines get one more try, with what was written and why it was marked down
    const TrM = require(path.join(REPO, 'Model/Translation'));
    await TrM.updateOne({ key: 'Keep the slab wet for 7 days', lang: 'te' }, { $set: { text: 'స్లాబ్‌ను 7 రోజులు বিপরীতে ఉంచండి' } });
    const rv = await api.post('/api/i18n/run/te?review=1');
    eq('a review pass takes the held lines and any live line today\'s checks fail (not the fragment)', rv.body.data.todo, 2);
    for (let i = 0; i < 60; i++) { const pr = (await api.get('/api/i18n/run/te')).body.data; if (pr.job && !pr.job.running) break; await new Promise((r) => setTimeout(r, 200)); }
    check('and tells the translator its earlier try, the reason and the suggestion', /"earlier_try"/.test(calls.lastTranslatePrompt) && /marked_down_for/.test(calls.lastTranslatePrompt) && /మంచి లైన్/.test(calls.lastTranslatePrompt), (calls.lastTranslatePrompt || '').slice(-400));
    const { checkTranslation: chk } = require(path.join(REPO, 'Utils/i18n/protect'));
    eq('a word from another script fails', chk('cost {cost} against {revenue}', 'ఖర్చు {cost} مقابل {revenue}', 'te').some((f) => /another script/.test(f)), true);
    eq('a kept word with a Telugu ending passes', chk('Best days to plaster: {days}', 'ప్లాస్టరింగ్ చేయడానికి మంచి రోజులు: {days}', 'te'), []);
    eq('a unit that is a word may be translated, the number may not', [chk('20 bags', '20 బస్తాలు', 'te', 'label').length, chk('20 bags', '2 బస్తాలు', 'te', 'label').length], [0, 1]);
    eq('acronyms the builder uses stay as they are', chk('GSTIN {gstin}', 'GSTIN {gstin}', 'te', 'label'), []);

    const cmp = await api.post('/api/i18n/compare/te');
    eq('the comparison starts', cmp.status, 202);
    let c;
    for (let i = 0; i < 80; i++) { c = (await api.get('/api/i18n/compare/te')).body.data; if (!c.running) break; await new Promise((r) => setTimeout(r, 250)); }
    check('and compares four engines', c.result && c.result.columns.length === 4, JSON.stringify(c).slice(0, 300));
    eq('a second ask within the hour reuses it', (await api.post('/api/i18n/compare/te')).body.data.ready, true);
    const page = await api.get('/api/i18n/compare/te?html=1');
    check('and reads as a page', page.status === 200 && /Which engine writes better Telugu/.test(page.text));
    eq('an unknown language has no job', (await api.post('/api/i18n/run/fr')).status, 404);

    // Gemma only: when it can't be reached, a line waits for the next run — Sarvam never translates it
    const pipelineMod = require(path.join(REPO, 'Utils/i18n/pipeline'));
    const savedRouter = process.env.RAPIDROUTER_URL;
    process.env.RAPIDROUTER_URL = 'http://127.0.0.1:9/v1/chat/completions';
    const sarvamBefore = calls.translate;
    const down = await pipelineMod.translateBatch('te', [{ key: 'Owed to you', kind: 'label' }]);
    eq('with Gemma down the line is left for the next run', down['Owed to you'].status, 'error');
    eq('and Sarvam translated nothing', calls.translate, sarvamBefore);
    // and through the job, a failed call leaves the line's last good translation in place
    const Translation = require(path.join(REPO, 'Model/Translation'));
    const good = (await Translation.findOne({ key: 'Owed to you', lang: 'te' }).lean());
    await api.post('/api/i18n/run/te?redo=1');
    for (let i = 0; i < 60; i++) { const pr = (await api.get('/api/i18n/run/te')).body.data; if (pr.job && !pr.job.running) break; await new Promise((r) => setTimeout(r, 200)); }
    const after = (await Translation.findOne({ key: 'Owed to you', lang: 'te' }).lean());
    check('a failed run never overwrites a line already translated', good && after && after.status === good.status && after.text === good.text, JSON.stringify({ good: good && good.status, after: after && after.status }));
    process.env.RAPIDROUTER_URL = savedRouter;

    // meaning first: a line the judge calls word for word is held back even with full meaning
    const lit = await pipelineMod.translateBatch('te', [{ key: 'Checklist closed', kind: 'label' }]);
    check('a word-for-word line is held back, even with the meaning right', lit['Checklist closed'].status === 'review' && /word for word/.test((lit['Checklist closed'].why || []).join(' ')), JSON.stringify(lit['Checklist closed']));
    eq('an unclear English line comes back with a clearer one, for us to fix in the app', lit['Checklist closed'].en_suggestion, 'Checklist done');
    check('the translator is asked what each line tells the builder first', /"says"/.test(calls.lastTranslatePrompt) && /MEANING FIRST/.test(calls.lastTranslatePrompt));
    eq('English passive in Telugu is caught', chk('{n} checklist finished', '{n} చెక్‌లిస్ట్ మూసివేయబడింది', 'te', 'label'), ['reads like English: passive voice (…బడింది)']);
    eq('and యొక్క', chk('Add the site PIN code', 'సైట్ యొక్క PIN కోడ్ జోడించండి', 'te', 'label'), ['reads like English: యొక్క']);
    eq('the natural line passes', chk('{n} checklist finished', '{n} చెక్‌లిస్ట్ పూర్తయింది', 'te', 'label'), []);
    eq('బడ్జెట్ is a word, not a passive', chk('Set the budget', 'బడ్జెట్ నిర్ణయించండి', 'te', 'label'), []);

    // translation's own paid key: used for translation only, with Gemma turbo; the rest of the app keeps its key
    process.env.I18N_RAPIDROUTER_API_KEY = 'paid-test-only';
    await pipelineMod.translateBatch('te', [{ key: 'Done already', kind: 'label' }]);
    eq('translation uses its own key', calls.lastAuth, 'Bearer paid-test-only');
    eq('and the fast paid Gemma by default', calls.lastModel, 'google/gemma-4-31b-it-turbo');
    process.env.I18N_MODEL = 'google/gemma-4-31b-it:free';
    await pipelineMod.translateBatch('te', [{ key: 'Done already', kind: 'label' }]);
    eq('I18N_MODEL picks the model', calls.lastModel, 'google/gemma-4-31b-it:free');
    const st3 = (await api.get('/api/i18n/status')).body.data.engines.translator;
    check('status says translation has its own key, never the key', st3.own_key === true && !JSON.stringify(st3).includes('paid-test-only'), JSON.stringify(st3));
    await require(path.join(REPO, 'Utils/aiProvider')).chat({ messages: [{ role: 'user', content: 'Translate each English line' + String.fromCharCode(10, 10) + '["x"]' }] });
    eq('the rest of the app keeps the app key', calls.lastAuth, 'Bearer test-only');
    delete process.env.I18N_MODEL;

    // the paid key as a last resort for everything else
    const aiMod = require(path.join(REPO, 'Utils/aiProvider'));
    const ask = () => aiMod.chat({ messages: [{ role: 'user', content: 'Translate each English line' + String.fromCharCode(10, 10) + '["x"]' }] });
    const savedGroq = [process.env.GROQ_API_KEY, process.env.GROQ_API_KEY_2, process.env.GROQ_API_KEY_3];
    delete process.env.GROQ_API_KEY; delete process.env.GROQ_API_KEY_2; delete process.env.GROQ_API_KEY_3;
    aiMod._internals.reset();
    eq('with the free one fine, it answers', (await ask()).provider, 'rapidrouter');
    calls.freeDown = true;
    const fb = await ask();
    check('free down → the paid fallback answers', fb.fallback === true && calls.lastAuth === 'Bearer paid-test-only' && calls.lastModel === 'google/gemma-4-31b-it-turbo', JSON.stringify({ fb: fb.provider, auth: calls.lastAuth, model: calls.lastModel }));
    calls.freeHits = 0;
    await ask();
    eq('a failing free model rests — the next ask goes straight to paid', calls.freeHits, 0);
    eq('fallbacks are counted', aiMod.status().paid_fallback.used_today, 2);
    process.env.AI_FALLBACK_DAILY_CALLS = '2';
    let capped = null; try { await ask(); } catch (e) { capped = e; }
    check('the daily cap holds — no paid call past it', capped && capped.code === 'busy' && aiMod.status().paid_fallback.used_today === 2, capped && capped.message);
    await pipelineMod.translateBatch('te', [{ key: 'Done already', kind: 'label' }]);
    check('translation is not a fallback and is not capped', calls.lastAuth === 'Bearer paid-test-only' && aiMod.status().paid_fallback.used_today === 2);
    calls.freeDown = false; delete process.env.AI_FALLBACK_DAILY_CALLS; aiMod._internals.reset();
    savedGroq.forEach((k, i) => { const n = ['GROQ_API_KEY', 'GROQ_API_KEY_2', 'GROQ_API_KEY_3'][i]; if (k) process.env[n] = k; });
    delete process.env.I18N_RAPIDROUTER_API_KEY;

    fs.writeFileSync(fixtureStrings, savedStrings);
    fake.close();

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
