/**
 * One builder, several sites running at once.
 *
 *   node tests/multi_site.test.js
 *
 * What matters: a worker's day cannot be paid twice across sites; a shared
 * bill splits to the paisa and only across the builder's own sites; the app
 * can tell which site is near and who owes what; Finance reports each site
 * on its own and can be scoped to one.
 */
const path = require('path');
const REPO = path.join(__dirname, '..');
process.env.TZ = 'UTC';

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
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = 'ms_secret';
    process.env.SESSION_SECRET = 'ms_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);

    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    const Worker = require(path.join(REPO, 'Model/Worker'));
    const LedgerEntry = require(path.join(REPO, 'Model/LedgerEntry'));
    const { metresBetween } = require(path.join(REPO, 'Controller/site_context'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log('\nMulti-site tests\n' + '='.repeat(60));

    const builder = await User.create({ name: 'B', phone: '9200000001', pincode: '560001', role: 'builder' });
    const other = await User.create({ name: 'Other', phone: '9200000002', pincode: '560001', role: 'builder' });
    // Two sites ~1.1 km apart in Bengaluru, and one with no saved location.
    const a = await Project.create({ builder_id: builder._id, name: 'Villa 12', status: 'active', budget: 100000,
        client_name: 'Ramesh', client_phone: '9811111111', location: { type: 'Point', coordinates: [77.6000, 12.9000] } });
    const b = await Project.create({ builder_id: builder._id, name: 'Villa 15', status: 'active', budget: 100000,
        location: { type: 'Point', coordinates: [77.6100, 12.9000] } });
    const c = await Project.create({ builder_id: builder._id, name: 'Shop block', status: 'planning' });
    const done = await Project.create({ builder_id: builder._id, name: 'Old house', status: 'completed' });
    const foreign = await Project.create({ builder_id: other._id, name: 'Not mine', status: 'active' });
    const mason = await Worker.create({ builder_id: builder._id, name: 'Raju', trade: 'mason', project_ids: [a._id, b._id] });

    const today = new Date().toISOString().slice(0, 10);
    const mark = (p, status) => api.post(`/api/projects/${p._id}/attendance`).set(tok(builder))
        .send({ date: today, entries: [{ worker_id: mason._id, status }] });

    console.log('\n--- One worker, one day ---');
    eq('present at Villa 12', (await mark(a, 'present')).status, 201);
    const twice = await mark(b, 'present');
    eq('present at Villa 15 too is refused', twice.status, 409);
    check('the refusal names the other site', /Villa 12/.test(twice.body.message || ''), twice.body.message);
    eq('and lists the clash', twice.body.conflicts?.[0]?.name, 'Raju');
    eq('a half day at Villa 15 is still refused (12 took the whole day)', (await mark(b, 'half_day')).status, 409);
    eq('make Villa 12 a half day', (await mark(a, 'half_day')).status, 201);
    eq('now a half day at Villa 15 is fine', (await mark(b, 'half_day')).status, 201);
    const sheetC = await api.get(`/api/projects/${c._id}/attendance?date=${today}`).set(tok(builder));
    const row = sheetC.body.data.sheet.find((r) => String(r.worker_id) === String(mason._id));
    eq('the third site sees him used for the day', row.day_left, 0);
    eq('and where', row.elsewhere.map((e) => e.project_name).sort(), ['Villa 12', 'Villa 15']);
    eq('absent anywhere is always allowed', (await mark(c, 'absent')).status, 201);

    console.log('\n--- Shared bills ---');
    const eqSplit = await api.post('/api/finance/split-entry').set(tok(builder)).send({
        direction: 'out', category: 'material_bill', amount: 1000.01, status: 'settled',
        party_name: 'Sri Cement', description: 'Cement truck',
        equal_between: [a._id, b._id, c._id],
    });
    eq('an equal split of 3 is saved', eqSplit.status, 201);
    const shares = eqSplit.body.data.entries.map((e) => e.amount_paise);
    eq('shares add to the bill to the paisa', shares.reduce((x, y) => x + y, 0), 100001);
    eq('the odd paisa goes to the first site', shares, [33334, 33334, 33333]);
    const grp = await LedgerEntry.find({ split_group: eqSplit.body.data.split_group }).lean();
    check('every part carries the group and the whole bill', grp.length === 3 && grp.every((g) => g.split_total_paise === 100001));

    const mismatch = await api.post('/api/finance/split-entry').set(tok(builder)).send({
        direction: 'out', category: 'expense', amount: 900,
        splits: [{ project_id: a._id, amount: 500 }, { project_id: b._id, amount: 300 }],
    });
    eq('shares that do not add up are refused', mismatch.status, 400);
    const stated = await api.post('/api/finance/split-entry').set(tok(builder)).send({
        direction: 'out', category: 'labour_wage', amount: 30000, status: 'settled', description: 'Supervisor, November',
        splits: [{ project_id: a._id, amount: 20000 }, { project_id: b._id, amount: 10000 }],
    });
    eq('stated shares are saved', stated.status, 201);
    const notMine = await api.post('/api/finance/split-entry').set(tok(builder)).send({
        direction: 'out', category: 'expense', amount: 200, equal_between: [a._id, foreign._id],
    });
    eq('a split onto another builder\'s site is refused', notMine.status, 403);
    const single = await api.post('/api/finance/split-entry').set(tok(builder)).send({
        direction: 'out', category: 'expense', amount: 200, equal_between: [a._id],
    });
    eq('a one-site "split" is refused', single.status, 400);

    // The owner of Villa 12 still owes a stage payment.
    await api.post(`/api/projects/${a._id}/ledger`).set(tok(builder)).send({
        direction: 'in', category: 'client_payment', amount: 420000, status: 'pending', party_name: 'Ramesh',
    });

    console.log('\n--- Which site is this for? ---');
    eq('distance helper: 0.01° of longitude at 12.9°N ≈ 1.08 km', Math.round(metresBetween([77.6, 12.9], [77.61, 12.9]) / 10) * 10, 1080);
    const ctx = await api.get('/api/projects/site-context?lat=12.9001&lng=77.6001').set(tok(builder));
    eq('site context loads', ctx.status, 200);
    const sites = ctx.body.data.sites;
    eq('only running sites are offered', sites.map((s) => s.name).sort(), ['Shop block', 'Villa 12', 'Villa 15']);
    const s12 = sites.find((s) => s.name === 'Villa 12');
    check('Villa 12 is the near one', s12.distance_m !== null && s12.distance_m < 50, `got ${s12.distance_m}`);
    eq('a site with no saved location has no distance', sites.find((s) => s.name === 'Shop block').distance_m, null);
    eq('what the owner of Villa 12 owes', s12.receivable_paise, 42000000);
    eq('who the owner is', s12.client_name, 'Ramesh');
    check('when I last recorded money there', !!s12.last_money_at);
    check('when I last marked attendance there', !!s12.last_attendance_at);
    const otherCtx = await api.get('/api/projects/site-context').set(tok(other));
    eq('another builder sees only their own', otherCtx.body.data.sites.map((s) => s.name), ['Not mine']);

    console.log('\n--- Finance, site by site ---');
    const fin = await api.get('/api/finance/overview').set(tok(builder));
    eq('overview loads', fin.status, 200);
    const byP = fin.body.data.by_project;
    check('every site of mine is listed', ['Villa 12', 'Villa 15', 'Shop block', 'Old house'].every((n) => byP.some((p) => p.name === n)));
    const f12 = byP.find((p) => p.name === 'Villa 12');
    eq('Villa 12 paid out = its cement share + its supervisor share (wages still owed)', f12.paid_paise, 33334 + 2000000);
    eq('Villa 12 is still owed', f12.receivable_paise, 42000000);
    const one = await api.get(`/api/finance/overview?project_id=${b._id}`).set(tok(builder));
    eq('one-site view lists only that site', one.body.data.by_project.map((p) => p.name), ['Villa 15']);
    const nope = await api.get(`/api/finance/overview?project_id=${foreign._id}`).set(tok(builder));
    eq('one-site view of someone else\'s site is not found', nope.status, 404);

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
