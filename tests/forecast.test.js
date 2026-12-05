/**
 * Cash flow, the next weeks.
 *
 *   node tests/forecast.test.js
 *
 * What matters: money asked for lands in its due week (overdue = now); a
 * planned stage counts only if its phase should finish in the window at this
 * site's own pace; wages owed are "now", the wage run-rate repeats weekly;
 * unpaid bills land by due date; the shortfall week is named; the AI advice
 * can never show a number the figures don't contain.
 */
const path = require('path');
const http = require('http');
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

let advice = '';
const fake = () => new Promise((resolve) => {
    const srv = http.createServer((req, res) => { req.on('data', () => {}); req.on('end', () => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ choices: [{ message: { content: advice }, finish_reason: 'stop' }] })); }); });
    srv.listen(0, '127.0.0.1', () => resolve({ srv, url: `http://127.0.0.1:${srv.address().port}` }));
});

(async () => {
    const f = await fake();
    for (const k of ['GROQ_API_KEY', 'AI_PROVIDER']) delete process.env[k];
    process.env.RAPIDROUTER_API_KEY = 'rr-test';
    process.env.RAPIDROUTER_URL = `${f.url}/v1/chat/completions`;
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = 'fc_secret';
    process.env.SESSION_SECRET = 'fc_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    const ProjectPayment = require(path.join(REPO, 'Model/ProjectPayment'));
    const LedgerEntry = require(path.join(REPO, 'Model/LedgerEntry'));
    const Worker = require(path.join(REPO, 'Model/Worker'));
    const Attendance = require(path.join(REPO, 'Model/Attendance'));
    const { paceOf } = require(path.join(REPO, 'Controller/forecast'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log('\nForecast tests\n' + '='.repeat(60));
    const DAY = 864e5, now = Date.now();
    const B = await User.create({ name: 'B', phone: '9800000001', pincode: '560001', role: 'builder' });
    const O = await User.create({ name: 'O', phone: '9800000002', pincode: '560001', role: 'client' });
    // started 60 days ago, two phases done 20 days apart → pace 20 days; Structure in progress
    const phases = ['Planning & Design', 'Foundation', 'Structure', 'Brickwork & Walls', 'Roofing'].map((n, i) => ({
        name: n, status: i < 2 ? 'completed' : i === 2 ? 'in_progress' : 'pending', completed_at: i < 2 ? new Date(now - (40 - i * 20) * DAY) : undefined,
    }));
    const P = await Project.create({ builder_id: B._id, name: 'Villa 27', status: 'active', start_date: new Date(now - 60 * DAY), phases });
    eq('pace = average days per finished phase at this site', paceOf(P.toObject()).days, 20);

    const { mirrorProjectPayment } = require(path.join(REPO, 'Controller/ledger'));
    const asked = await ProjectPayment.create({ project_id: P._id, amount: 450000, purpose: 'Foundation', stage_name: 'Foundation & plinth', kind: 'stage', status: 'pending', due_date: new Date(now - 3 * DAY) });
    await mirrorProjectPayment(asked, P);   // what the app does when a payment is asked for
    const soon = await ProjectPayment.create({ project_id: P._id, amount: 200000, purpose: 'Advance top-up', kind: 'advance', status: 'pending', due_date: new Date(now + 9 * DAY) });
    await mirrorProjectPayment(soon, P);
    await ProjectPayment.create({ project_id: P._id, amount: 900000, purpose: 'Structure', stage_name: 'Structure — slab', kind: 'stage', status: 'scheduled', phase_index: 2 });
    await ProjectPayment.create({ project_id: P._id, amount: 600000, purpose: 'Roof', stage_name: 'Roof slab', kind: 'stage', status: 'scheduled', phase_index: 4 });
    await LedgerEntry.create({ project_id: P._id, builder_id: B._id, direction: 'out', category: 'material_bill', amount_paise: 100000000, amount: 1000000, status: 'pending', occurred_on: new Date(), due_date: new Date(now + 2 * DAY), party_name: 'Sri Cement' });
    await LedgerEntry.create({ project_id: P._id, builder_id: B._id, direction: 'out', category: 'material_bill', amount_paise: 2000000, amount: 20000, status: 'pending', occurred_on: new Date(), party_name: 'Hardware shop' });
    await LedgerEntry.create({ project_id: P._id, builder_id: B._id, direction: 'out', category: 'labour_wage', amount_paise: 3500000, amount: 35000, status: 'pending', occurred_on: new Date(), source: 'attendance', accrued_paise: 3500000 });
    const w = await Worker.create({ builder_id: B._id, name: 'Raju', trade: 'mason', daily_rate: 1000, project_ids: [P._id] });
    for (let i = 1; i <= 24; i++) await Attendance.create({ project_id: P._id, builder_id: B._id, worker_id: w._id, date: new Date(now - i * DAY), status: 'present', amount_paise: 100000 });

    eq("the owner can't see the builder's cash flow", (await api.get('/api/finance/forecast').set(tok(O))).status, 403);
    const r = await api.get('/api/finance/forecast?weeks=4').set(tok(B));
    eq('forecast loads, 4 weeks', [r.status, r.body.data.weeks.length], [200, 4]);
    const D = r.body.data, W = D.weeks;
    const all = (dir) => W.flatMap((x) => x[dir]);

    console.log("\n--- firm money follows the Cash flow screen's rules ---");
    check('the overdue Foundation payment is NOT put on a week (it has already happened)', !all('in').some((x) => x.what === 'Foundation'), JSON.stringify(all('in')));
    eq('…it is reported as overdue, by stage', [D.overdue.in_paise, D.overdue.in[0]?.what], [45000000, 'Foundation']);
    check('a payment asked for, due in 9 days, lands in week 2 as firm', W[1].in.some((x) => x.what === 'Advance top-up' && x.layer === 'firm'));
    check('the cement bill lands in its due week (week 1), firm', W[0].out.some((x) => x.what === 'Sri Cement' && x.layer === 'firm'));
    eq('undated money (shop bill + wages earned) is kept off the weeks', D.unscheduled.out_paise, 2000000 + 3500000);
    const cf = await api.get('/api/finance/cashflow?weeks=4').set(tok(B));
    eq('firm in/out per week = the Cash flow screen, to the paisa', W.map((x) => [x.firm_in_paise, x.firm_out_paise]), cf.body.data.series.map((x) => [x.in_paise, x.out_paise]));
    eq('…and overdue/undated totals match it too', [D.overdue.in_paise, D.unscheduled.out_paise], [cf.body.data.overdue.incoming_paise, cf.body.data.unscheduled.outgoing_paise]);

    console.log('\n--- likely money says why it is there ---');
    const structure = all('in').find((x) => x.what === 'Structure — slab');
    check('the Structure stage is likely "if work keeps pace"', structure && structure.layer === 'likely' && structure.sure === 'if work keeps pace', JSON.stringify(all('in')));
    check('the Roof stage (2 phases away) is beyond 4 weeks — not counted', !all('in').some((x) => x.what === 'Roof slab'));
    const runRate = W[2].out.find((x) => x.what.startsWith('Wages for the week'));
    eq('wage run-rate = last 4 weeks ÷ 4, likely', [runRate?.amount_paise, runRate?.layer], [Math.round((24 * 100000) / 4), 'likely']);
    check("a week's in = firm + likely", W.every((x) => x.in_paise === x.firm_in_paise + x.likely_in_paise && x.out_paise === x.firm_out_paise + x.likely_out_paise));
    check('a shortfall week is named, and says it counts likely money', D.insights.some((i) => i.kind === 'short' && /likely/.test(i.text)), JSON.stringify(D.insights));
    check('…the overdue owner payment to chase', D.insights.some((i) => i.kind === 'chase' && /Foundation/.test(i.text)));
    check('…the biggest stage within reach', D.insights.some((i) => i.kind === 'lever' && /Structure/.test(i.text)));
    check('…and wages earned but unpaid', D.insights.some((i) => i.kind === 'wages' && /35,000/.test(i.text)));
    const withCash = await api.get('/api/finance/forecast?weeks=4&cash_in_hand=500000').set(tok(B));
    eq('cash in hand moves every balance by exactly that', withCash.body.data.weeks[3].closing_paise - W[3].closing_paise, 50000000);
    eq('bad cash_in_hand is refused, not guessed', (await api.get('/api/finance/forecast?cash_in_hand=abc').set(tok(B))).status, 400);

    advice = 'Chase the Foundation payment of ₹4,50,000 first. Also take a loan of ₹9,99,999 to be safe. Hold the cement bill until the slab is cast.';
    const a = await api.get('/api/finance/forecast?weeks=4&advice=1').set(tok(B));
    check('advice keeps sentences with known amounts', /₹4,50,000/.test(a.body.data.advice || ''), a.body.data.advice);
    check('…and drops one with an amount the figures don\'t contain', !/9,99,999/.test(a.body.data.advice || ''), a.body.data.advice);
    check('…keeping the sentences with no amounts', /Hold the cement bill/.test(a.body.data.advice || ''), a.body.data.advice);

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, x]) => console.log(`   - ${n}\n     ${x}`)); }
    f.srv.close();
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
