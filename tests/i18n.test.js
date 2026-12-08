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
    const { t } = require(path.join(REPO, 'Utils/i18n'));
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
    check('status counts what is served', st.body.data.languages.te.served === 3, JSON.stringify(st.body.data.languages.te));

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

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
