/**
 * Labour money: advances, the Saturday settlement, piece-rate work.
 *
 *   node tests/labour.test.js
 *
 * What matters: a worker's balance is earned − paid, the same on his statement
 * as on the builder's screen; paying wages never counts them twice in a site's
 * books; the oldest unpaid days are paid first; a settlement for a mason who
 * worked on two sites is split by what he earned on each; the builder decides
 * how much advance to recover; piece-rate work earns qty × rate; mistakes undo.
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
    process.env.SECRET = 'lb_secret';
    process.env.SESSION_SECRET = 'lb_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);

    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    const Worker = require(path.join(REPO, 'Model/Worker'));
    const LedgerEntry = require(path.join(REPO, 'Model/LedgerEntry'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log('\nLabour tests\n' + '='.repeat(60));
    const B = await User.create({ name: 'B', phone: '9500000001', pincode: '560001', role: 'builder' });
    const staff = await User.create({ name: 'S', phone: '9500000002', pincode: '560001', role: 'field_staff' });
    const A = await Project.create({ builder_id: B._id, name: 'Villa A', status: 'active' });
    const C = await Project.create({ builder_id: B._id, name: 'Villa C', status: 'active' });
    const raju = await Worker.create({ builder_id: B._id, name: 'Raju', trade: 'mason', daily_rate: 1000, project_ids: [A._id, C._id] });
    const sita = await Worker.create({ builder_id: B._id, name: 'Sita', trade: 'helper', daily_rate: 600, project_ids: [A._id] });
    const ravi = await Worker.create({ builder_id: B._id, name: 'Ravi Mestri', trade: 'mestri', project_ids: [] });

    const mark = (p, date, entries) => api.post(`/api/projects/${p._id}/attendance`).set(tok(B)).send({ date, entries });
    const pos = async (p) => (await api.get(`/api/projects/${p._id}/ledger/summary`).set(tok(B))).body.data;

    console.log('\n--- A week of work ---');
    eq('Mon at A', (await mark(A, '2026-11-30', [{ worker_id: raju._id, status: 'present' }, { worker_id: sita._id, status: 'present' }])).status, 201);
    await mark(A, '2026-12-01', [{ worker_id: raju._id, status: 'present' }, { worker_id: sita._id, status: 'present' }]);
    await mark(C, '2026-12-02', [{ worker_id: raju._id, status: 'present' }]);
    await mark(A, '2026-12-02', [{ worker_id: sita._id, status: 'half_day' }]);
    let sA = await pos(A);
    const posA = sA.position || sA;
    eq('wages due at A before paying (2×1000 + 2×600 + 300)', posA.wages_due_paise ?? posA.wages_due * 100, 350000);

    console.log('\n--- Advance mid-week ---');
    eq('only the builder can give advances', (await api.post('/api/labour/advance').set(tok(staff)).send({ worker_id: raju._id, project_id: A._id, amount: 500 })).status, 403);
    eq('an advance needs a site', (await api.post('/api/labour/advance').set(tok(B)).send({ worker_id: raju._id, amount: 500 })).status, 400);
    const adv = await api.post('/api/labour/advance').set(tok(B)).send({ worker_id: raju._id, project_id: A._id, amount: 1500, date: '2026-12-02', note: 'Room rent' });
    eq('advance saved', adv.status, 201);
    eq('Raju\'s balance = 3 days earned − advance', adv.body.data.balance_paise, 300000 - 150000);
    sA = await pos(A);
    const pA = sA.position || sA;
    eq('site A: wages due fell by the advance, oldest days first', pA.wages_due_paise ?? pA.wages_due * 100, 350000 - 150000);
    const labourAtA = await LedgerEntry.find({ project_id: A._id, category: 'labour_wage', is_delete: 0 }).lean();
    const sumOut = labourAtA.reduce((t, e) => t + e.amount_paise, 0);
    eq('site A labour cost is still exactly what was earned (no double count)', sumOut, 350000);
    const monday = labourAtA.find((e) => e.source === 'attendance' && e.occurred_on.toISOString().startsWith('2026-11-30'));
    eq('the advance pays the oldest day first: Monday ₹1,600 − ₹1,500 leaves ₹100 unpaid', [monday.status, monday.amount_paise, monday.accrued_paise], ['pending', 10000, 160000]);
    const manual = await api.patch(`/api/projects/${A._id}/ledger/${labourAtA.find((e) => e.status === 'pending' && e.source === 'attendance')._id}/settle`).set(tok(B)).send({});
    check('ticking a wage day settled by hand is redirected to labour pay', manual.status === 409 && /Labour/.test(manual.body.message), manual.body.message);

    console.log('\n--- Saturday settlement ---');
    const prev = await api.get('/api/labour/settlement?from=2026-11-30&to=2026-12-05').set(tok(B));
    eq('preview loads', prev.status, 200);
    const rr = prev.body.data.rows.find((r) => r.name === 'Raju');
    const rs = prev.body.data.rows.find((r) => r.name === 'Sita');
    eq('Raju: earned 3 days, paid ₹1,500 in the week, due ₹1,500', [rr.earned_paise, rr.paid_in_period_paise, rr.due_paise, rr.days], [300000, 150000, 150000, 3]);
    eq('Raju earned on two sites', rr.by_project.map((x) => [x.project_name, x.earned_paise]).sort(), [['Villa A', 200000], ['Villa C', 100000]]);
    eq('Sita due 2.5 days', [rs.due_paise, rs.days], [150000, 2.5]);
    eq('nothing to pay is refused', (await api.post('/api/labour/settle').set(tok(B)).send({ from: '2026-11-30', to: '2026-12-05', payments: [] })).status, 400);
    // Raju: builder keeps ₹500 back (pays 1000 of 1500); Sita paid in full
    const st = await api.post('/api/labour/settle').set(tok(B)).send({
        from: '2026-11-30', to: '2026-12-05', date: '2026-12-05', mode: 'cash',
        payments: [{ worker_id: raju._id, amount: 1000, note: 'Rest next week' }, { worker_id: sita._id, amount: '1500' }],
    });
    eq('settlement saved', st.status, 201);
    eq('what was due, paid and carried — both workers', st.body.data.paid.map((x) => [x.name, x.due_paise, x.paid_paise, x.carried_paise]),
        [['Raju', 150000, 100000, 50000], ['Sita', 150000, 150000, 0]]);
    const WP = require(path.join(REPO, 'Model/WorkerPayment'));
    const rajuSplit = await WP.find({ worker_id: raju._id, kind: 'settlement' }).lean();
    eq('Raju\'s ₹1,000 split by what he earned per site (2:1)', rajuSplit.map((p) => p.amount_paise).sort((a, b) => a - b), [33333, 66667]);
    const pC = (await pos(C)).position || (await pos(C));
    eq('site C: Raju\'s day partly paid (₹333.33 of ₹1,000)', pC.wages_due_paise ?? pC.wages_due * 100, 100000 - 33333);

    console.log('\n--- Statements both sides can read ---');
    const sum = await api.get('/api/labour/summary').set(tok(B));
    const raj = sum.body.data.workers.find((w) => w.name === 'Raju');
    eq('summary: Raju earned / paid / still owed', [raj.earned_paise, raj.paid_paise, raj.balance_paise], [300000, 250000, 50000]);
    eq('summary: Sita square', sum.body.data.workers.find((w) => w.name === 'Sita').balance_paise, 0);
    const stm = await api.get(`/api/labour/workers/${raju._id}/statement?from=2026-11-30&to=2026-12-06`).set(tok(B));
    eq('statement opens at zero and closes at ₹500', [stm.body.data.opening_paise, stm.body.data.closing_paise], [0, 50000]);
    eq('every line is there: 3 work days, the advance, 2 settlement parts', stm.body.data.lines.map((l) => l.kind), ['work', 'work', 'work', 'advance', 'settlement', 'settlement']);
    check('lines name the site', stm.body.data.lines.every((l) => l.project_name));
    eq('running balance ends where the summary does', stm.body.data.lines.at(-1).balance_paise, 50000);
    const later = await api.get(`/api/labour/workers/${raju._id}/statement?from=2026-12-07&to=2026-12-13`).set(tok(B));
    eq('next week opens with the ₹500 carried', later.body.data.opening_paise, 50000);

    console.log('\n--- Advance bigger than earnings ---');
    await api.post('/api/labour/advance').set(tok(B)).send({ worker_id: sita._id, project_id: A._id, amount: 2000, date: '2026-12-05' });
    const s2 = (await api.get('/api/labour/summary').set(tok(B))).body.data.workers.find((w) => w.name === 'Sita');
    eq('Sita now owes an advance of ₹2,000 (balance negative)', s2.balance_paise, -200000);
    const pA2 = (await pos(A)).position || (await pos(A));
    eq('site A wages due never go below zero', pA2.wages_due_paise ?? pA2.wages_due * 100, 0);
    await mark(A, '2026-12-07', [{ worker_id: sita._id, status: 'present' }]);
    const pA3 = (await pos(A)).position || (await pos(A));
    eq('her next day is covered by the advance', pA3.wages_due_paise ?? pA3.wages_due * 100, 0);

    console.log('\n--- Piece-rate (mestri) ---');
    const bad1 = await api.post('/api/labour/contracts').set(tok(B)).send({ project_id: A._id, worker_id: ravi._id, work: 'Brickwork', unit: 'bags', rate: 38 });
    check('unknown unit refused, naming the right ones', bad1.status === 400 && /sqft/.test(bad1.body.message));
    const ct = await api.post('/api/labour/contracts').set(tok(B)).send({ project_id: A._id, worker_id: ravi._id, work: 'Brickwork — ground floor', unit: 'sqft', rate: '38.50', est_qty: 2000 });
    eq('contract saved', ct.status, 201);
    const m1 = await api.post(`/api/labour/contracts/${ct.body.data._id}/measurements`).set(tok(B)).send({ qty: 412, date: '2026-12-04', note: 'East + south walls' });
    eq('measured: 412 sq ft × ₹38.50', m1.body.data.measurement.amount_paise, 1586200);
    eq('progress shown', [m1.body.data.contract.done_qty, m1.body.data.contract.progress_pct], [412, 21]);
    const ravis = (await api.get('/api/labour/summary').set(tok(B))).body.data.workers.find((w) => w.name === 'Ravi Mestri');
    eq('the mestri is owed what was measured', ravis.balance_paise, 1586200);
    eq('rate is fixed once work is measured', (await api.patch(`/api/labour/contracts/${ct.body.data._id}`).set(tok(B)).send({ rate: 40 })).status, 409);
    await api.post('/api/labour/settle').set(tok(B)).send({ from: '2026-11-30', to: '2026-12-06', payments: [{ worker_id: ravi._id, amount: 10000 }] });
    const ravi2 = (await api.get('/api/labour/summary').set(tok(B))).body.data.workers.find((w) => w.name === 'Ravi Mestri');
    eq('part-payment to the mestri leaves the rest owed', ravi2.balance_paise, 1586200 - 1000000);
    const rm = await api.delete(`/api/labour/measurements/${m1.body.data.measurement._id}`).set(tok(B));
    eq('a wrong measurement can be removed', rm.status, 200);
    const ravi3 = (await api.get('/api/labour/summary').set(tok(B))).body.data.workers.find((w) => w.name === 'Ravi Mestri');
    eq('…and the payment shows as an advance until work is measured again', ravi3.balance_paise, -1000000);

    console.log('\n--- Undo a payment ---');
    const advId = adv.body.data.payment._id;
    eq('remove the mid-week advance', (await api.delete(`/api/labour/payments/${advId}`).set(tok(B))).status, 200);
    const raj2 = (await api.get('/api/labour/summary').set(tok(B))).body.data.workers.find((w) => w.name === 'Raju');
    eq('Raju is now owed ₹2,000', raj2.balance_paise, 200000);
    eq('its ledger entry is gone', await LedgerEntry.countDocuments({ source: 'wage_payment', source_ref: advId, is_delete: 0 }), 0);
    const proj = await Project.findById(A._id).lean();
    const settledOut = (await LedgerEntry.find({ project_id: A._id, direction: 'out', status: 'settled', is_delete: 0 }).lean()).reduce((t, e) => t + e.amount_paise, 0);
    eq('project "spent" equals settled outgoings', Math.round(proj.spent * 100), settledOut);

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
