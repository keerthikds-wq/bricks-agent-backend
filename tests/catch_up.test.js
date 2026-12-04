/**
 * Bringing a half-built site into the app.
 *
 *   node tests/catch_up.test.js
 *
 * What matters: a site already under way can be brought in with one catch-up;
 * every rupee lands in the same books (balances right from day one) but stays
 * out of the monthly charts; the workflow stops asking for an approved plan on a
 * half-built house; typos are caught; the whole thing can be undone; only the
 * builder can do it.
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
    process.env.SECRET = 'cu_secret';
    process.env.SESSION_SECRET = 'cu_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);

    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    const ProjectMember = require(path.join(REPO, 'Model/ProjectMember'));
    const LedgerEntry = require(path.join(REPO, 'Model/LedgerEntry'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log('\nCatch-up tests\n' + '='.repeat(60));
    const builder = await User.create({ name: 'B', phone: '9400000001', pincode: '560001', role: 'builder' });
    const owner = await User.create({ name: 'Ramesh', phone: '9400000002', pincode: '560001', role: 'client' });
    const p = await Project.create({ builder_id: builder._id, client_id: owner._id, client_name: 'Ramesh', name: 'Villa 9', status: 'planning', budget: 0 });
    await ProjectMember.create({ project_id: p._id, user_id: owner._id, role: 'client', status: 'active', ...ProjectMember.defaultCapabilities('client') });


    console.log('\n--- What the screen needs ---');
    const st = await api.get(`/api/projects/${p._id}/catch-up`).set(tok(builder));
    eq('catch-up status loads', st.status, 200);
    eq('it lists the phases', st.body.data.project.phases.length, 10);
    check('and the steps that may have been done before', st.body.data.stages.some((s) => s.key === 'site_plan') && !st.body.data.stages.some((s) => s.key === 'daily_logs'));
    eq('and spending categories', st.body.data.categories.map((c) => c.key).length, 7);
    eq('the client cannot open it', (await api.get(`/api/projects/${p._id}/catch-up`).set(tok(owner))).status, 403);

    console.log('\n--- Mistakes are caught before anything is saved ---');
    const future = new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10);
    const bad1 = await api.post(`/api/projects/${p._id}/catch-up`).set(tok(builder)).send({ as_of: future, received: [{ amount: 100 }] });
    eq('a future date is refused', bad1.status, 400);
    const bad2 = await api.post(`/api/projects/${p._id}/catch-up`).set(tok(builder)).send({ spent: [{ category: 'cement', amount: 5000 }] });
    check('an unknown category is refused, naming the right ones', bad2.status === 400 && /material_bill/.test(bad2.body.message), bad2.body.message);
    const bad3 = await api.post(`/api/projects/${p._id}/catch-up`).set(tok(builder)).send({ owe: [{ amount: 5000 }] });
    check('"who is owed" is required', bad3.status === 400 && /who is owed/.test(bad3.body.message), bad3.body.message);
    const bad4 = await api.post(`/api/projects/${p._id}/catch-up`).set(tok(builder)).send({ received: [{ amount: '12.345' }] });
    eq('a third decimal is refused', bad4.status, 400);
    const typo = await api.post(`/api/projects/${p._id}/catch-up`).set(tok(builder)).send({ contract_value: 4000000, received: [{ amount: 40000000 }] });
    check('received ten times the contract asks to confirm', typo.status === 409 && typo.body.needs_confirm === 'confirm_over_contract', typo.body.message);
    eq('nothing was written by any of those', await LedgerEntry.countDocuments({ project_id: p._id }), 0);
    eq('an empty catch-up is refused', (await api.post(`/api/projects/${p._id}/catch-up`).set(tok(builder)).send({})).status, 400);

    console.log('\n--- A half-built villa comes in ---');
    const rec = await api.post(`/api/projects/${p._id}/catch-up`).set(tok(builder)).send({
        as_of: '2026-11-30', start_date: '2026-03-10', contract_value: '4500000',
        current_phase: 'Brickwork & Walls',
        stages_done: ['location', 'plot', 'site_plan', 'floor_plan', 'boq', 'daily_logs'],
        received: [{ amount: 1000000, date: '2026-03-12', mode: 'bank_transfer', note: 'Advance' }, { amount: '800000', date: '2026-07-01', mode: 'cheque' }],
        spent: [
            { category: 'material_bill', amount: 900000 }, { category: 'labour_wage', amount: 450000 },
            { category: 'permit_fee', amount: 60000, party: 'BBMP', note: 'Plan sanction' },
        ],
        owe: [{ party: 'Sri Cement', amount: 85000, category: 'material_bill', due_date: '2026-12-15' }, { party: 'Raju (mason)', amount: 12000, category: 'labour_wage' }],
        client_due: [{ purpose: 'Slab stage payment', amount: 500000, due_date: '2026-12-05' }],
    });
    eq('the catch-up is saved', rec.status, 201);
    eq('it counts what was recorded', rec.body.data.recorded, { received: 2, spent: 3, owed: 2, client_due: 1 });
    eq('received so far', rec.body.data.opening.received_paise, 180000000);
    eq('spent so far', rec.body.data.opening.spent_paise, 141000000);
    eq('still owed to others', rec.body.data.opening.owed_paise, 9700000);
    eq('client owes now', rec.body.data.opening.client_due_paise, 50000000);
    eq('cash in hand on the day = received − spent', rec.body.data.in_hand_paise, 39000000);

    const after = await Project.findById(p._id).lean();
    eq('the contract becomes the budget', after.budget, 4500000);
    eq('the project is active', after.status, 'active');
    eq('phases before brickwork are complete, brickwork in progress',
        after.phases.slice(0, 5).map((x) => x.status), ['completed', 'completed', 'completed', 'in_progress', 'pending']);
    eq('progress follows the phase', after.progress, 35);
    eq('start date kept', after.start_date.toISOString().slice(0, 10), '2026-03-10');
    eq('spent on the project = everything settled out', after.spent, 1410000);
    check('only steps that can be done before are kept (not daily logs)', after.catch_up.prior_stages.includes('site_plan') && !after.catch_up.prior_stages.includes('daily_logs'));
    check('construction counts as started', after.catch_up.prior_stages.includes('construction'));

    const wf = await api.get(`/api/projects/${p._id}/workflow`).set(tok(builder));
    const sp = wf.body.data.stages.find((s) => s.key === 'site_plan');
    check('the workflow no longer asks for a site plan', sp.done && sp.done_before, JSON.stringify(sp));
    check('nor for construction to start', wf.body.data.stages.find((s) => s.key === 'construction').done);
    check('it points at what is next on a running site', !['site_plan', 'floor_plan', 'boq', 'location', 'plot'].includes(wf.body.data.next_action?.stage), wf.body.data.next_action?.stage);

    console.log('\n--- Books and charts ---');
    const entries = await LedgerEntry.find({ project_id: p._id, opening: true, is_delete: 0 }).lean();
    eq('every catch-up rupee is marked as before the app', entries.length, 7);
    check('entries keep their own dates', entries.some((e) => e.occurred_on.toISOString().startsWith('2026-03-12')));
    const fin = await api.get('/api/finance/overview?months=12').set(tok(builder));
    const site = fin.body.data.by_project.find((x) => x.name === 'Villa 9');
    eq('site-by-site finance includes it: received', site.received_paise, 180000000);
    eq('and still owed to others', site.payable_paise, 9700000);
    eq('and the client\'s due', site.receivable_paise, 50000000);
    const inSeries = fin.body.data.series.reduce((a, m) => a + (m.income_paise ?? m.in_paise ?? m.income ?? 0), 0);
    eq('but the monthly chart does not show it as income', inSeries, 0);
    eq('the screen can say what came before the app', fin.body.data.before_app, { received_paise: 180000000, spent_paise: 141000000 });
    const pays = await api.get(`/api/projects/${p._id}/payments`).set(tok(owner));
    check('the client sees the slab payment due', (pays.body.data || []).some((x) => x.purpose === 'Slab stage payment' && x.status === 'pending'), JSON.stringify(pays.body).slice(0, 200));

    console.log('\n--- Forgot something, then undo ---');
    const more = await api.post(`/api/projects/${p._id}/catch-up`).set(tok(builder)).send({ spent: [{ category: 'transport', amount: 25000 }] });
    eq('a second catch-up adds to the first', more.body.data.opening.spent_paise, 141000000 + 2500000);
    const undo = await api.delete(`/api/projects/${p._id}/catch-up/${more.body.data.catch_up_id}`).set(tok(builder));
    eq('undo removes just that one', [undo.status, undo.body.data.removed_entries, undo.body.data.opening.spent_paise], [200, 1, 141000000]);
    const undo1 = await api.delete(`/api/projects/${p._id}/catch-up/${rec.body.data.catch_up_id}`).set(tok(builder));
    eq('undoing the first removes its money and the client due', [undo1.body.data.removed_entries, undo1.body.data.removed_client_dues], [7, 1]);
    eq('books are back to zero', (await Project.findById(p._id).lean()).spent, 0);
    eq('undo twice is a clear 404', (await api.delete(`/api/projects/${p._id}/catch-up/${rec.body.data.catch_up_id}`).set(tok(builder))).status, 404);

    console.log('\n--- Papers ---');
    const doc = await api.post(`/api/projects/${p._id}/documents`).set(tok(builder)).send({ name: 'Approved plan', doc_type: 'approved_plan', file: 'data:text/plain;base64,aGVsbG8=' });
    check('only photos and PDFs are accepted', doc.status === 400 && /photo|PDF/.test(doc.body.message), doc.body.message);
    const big = await api.post(`/api/projects/${p._id}/documents`).set(tok(builder)).send({ name: 'x', file: 'data:application/pdf;base64,' + 'A'.repeat(8.5 * 1024 * 1024) });
    check('a huge file is refused with words, not a crash', [400, 413].includes(big.status), String(big.status));
    const linked = await api.post(`/api/projects/${p._id}/documents`).set(tok(builder)).send({ name: 'Approved plan', doc_type: 'approved_plan', file_url: 'https://example.com/plan.pdf' });
    eq('an approved plan is a document type', [linked.status, linked.body.data?.doc_type], [201, 'approved_plan']);

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
