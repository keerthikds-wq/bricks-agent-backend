/**
 * Site material stock, cash with staff, and getting paid by the owner.
 *
 *   node tests/site_money.test.js
 *
 * What matters:
 *   materials — stock is the history; use is checked against what the work
 *     should take; a bill (builder only) lands in the books; moves keep both
 *     sites right; short stock asks before it goes ahead.
 *   cash — only spends reach a site's books; balance = given − spent − returned
 *     ± counted difference; the holder spends, only the builder gives/reviews.
 *   billing — a planned stage isn't owed until raised; completing its phase
 *     raises it; extras ride with the next stage; receipts are numbered;
 *     older apps never see planned items as paid; the bank letter has what a
 *     bank asks for.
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
    process.env.SECRET = 'sm_secret';
    process.env.SESSION_SECRET = 'sm_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);

    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    const ProjectMember = require(path.join(REPO, 'Model/ProjectMember'));
    const LedgerEntry = require(path.join(REPO, 'Model/LedgerEntry'));
    const ProjectUpdate = require(path.join(REPO, 'Model/ProjectUpdate'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    const B = await User.create({ name: 'Suresh', phone: '9600000001', pincode: '560001', role: 'builder' });
    const S = await User.create({ name: 'Manju', phone: '9600000002', pincode: '560001', role: 'field_staff' });
    const O = await User.create({ name: 'Ramesh', phone: '9600000003', pincode: '560001', role: 'client' });
    const other = await User.create({ name: 'Other', phone: '9600000004', pincode: '560001', role: 'builder' });
    const A = await Project.create({ builder_id: B._id, name: 'Villa A', status: 'active', budget: 0, client_id: O._id, client_name: 'Ramesh', client_phone: '98450 12345', address: '12, 4th Cross, HSR Layout' });
    const C = await Project.create({ builder_id: B._id, name: 'Villa C', status: 'active' });
    const X = await Project.create({ builder_id: other._id, name: 'Not mine', status: 'active' });
    await ProjectMember.create({ project_id: A._id, user_id: S._id, role: 'field_staff', status: 'active', ...ProjectMember.defaultCapabilities('field_staff') });
    await ProjectMember.create({ project_id: A._id, user_id: O._id, role: 'client', status: 'active', ...ProjectMember.defaultCapabilities('client') });
    const P = `/api/projects/${A._id}`;

    console.log('\nSite money tests\n' + '='.repeat(60));
    console.log('\n--- Material stock ---');
    const r1 = await api.post(`${P}/materials/receive`).set(tok(S)).send({ material: 'cement', qty: 100, date: '2026-12-01', party: 'Sri Cement', challan_no: 'DC-881' });
    eq('the supervisor records a delivery', [r1.status, r1.body.data?.in_stock], [201, 100]);
    eq('…but not the bill (money is the builder\'s)', (await api.post(`${P}/materials/receive`).set(tok(S)).send({ material: 'cement', qty: 10, bill: { amount: 4000 } })).status, 403);
    const r2 = await api.post(`${P}/materials/receive`).set(tok(B)).send({ material: 'steel', qty: 500, party: 'TMT Traders', bill: { rate: 66 } });
    eq('the builder adds the bill: 500 kg × ₹66', r2.status, 201);
    const bill = await LedgerEntry.findOne({ source: 'material_receipt', source_ref: r2.body.data.move._id }).lean();
    eq('…as an unpaid material bill with the line item', [bill.category, bill.status, bill.amount_paise, bill.line_items[0].qty], ['material_bill', 'pending', 3300000, 500]);
    eq('an unknown material needs a name and unit', (await api.post(`${P}/materials/receive`).set(tok(B)).send({ material: 'zzz', qty: 4 })).status, 400);
    eq('a named material is fine', (await api.post(`${P}/materials/receive`).set(tok(B)).send({ material: 'other', label: 'Binding wire', unit: 'kg', qty: 25 })).status, 201);

    const est = await api.post(`${P}/materials/estimate`).set(tok(S)).send({ type: 'concrete', grade: 'M20', element: 'slab', volume_cum: 10 });
    eq('estimate: 10 m³ of M20 slab', est.body.data.expected, { cement: 80.6, sand: 148.3, aggregate: 296.6, steel: 800 });
    const u1 = await api.post(`${P}/materials/use`).set(tok(S)).send({ date: '2026-12-03', work: { type: 'concrete', grade: 'M20', element: 'slab', volume_cum: 10 }, items: [{ material: 'cement', qty: 95 }, { material: 'steel', qty: 780 }] });
    eq('use is recorded against the slab', u1.status, 409);
    check('…steel above stock asks first (only 500 kg on record)', u1.body.needs_confirm === 'confirm_short_stock' && /500 kg/.test(u1.body.message), u1.body.message);
    const u2 = await api.post(`${P}/materials/use`).set(tok(S)).send({ date: '2026-12-03', work: { type: 'concrete', grade: 'M20', element: 'slab', volume_cum: 10 }, items: [{ material: 'cement', qty: 95 }, { material: 'steel', qty: 480 }] });
    eq('within stock it saves', u2.status, 201);
    const cc = u2.body.data.checks.find((c) => c.material === 'cement');
    eq('95 bags against ~81 expected is flagged', [cc.status, cc.over_pct], ['over', 18]);
    eq('480 kg steel against ~800 is "under" (maybe not all placed yet)', u2.body.data.checks.find((c) => c.material === 'steel').status, 'under');
    const mv = await api.post(`${P}/materials/move`).set(tok(B)).send({ to_project_id: C._id, items: [{ material: 'cement', qty: 5 }] });
    eq('5 bags moved to Villa C', mv.status, 201);
    check('…saying the cost stays on Villa A', /cost stays on Villa A/.test(mv.body.data.note));
    eq('can\'t move to someone else\'s site', (await api.post(`${P}/materials/move`).set(tok(B)).send({ to_project_id: X._id, items: [{ material: 'cement', qty: 1 }] })).status, 400);
    eq('can\'t move more than is there', (await api.post(`${P}/materials/move`).set(tok(B)).send({ to_project_id: C._id, items: [{ material: 'cement', qty: 50 }] })).status, 409);
    eq('wastage beyond what is on record is refused', (await api.post(`${P}/materials/adjust`).set(tok(S)).send({ material: 'cement', qty: 2, kind: 'wasted', note: 'Set hard in rain' })).status, 409);
    const ov = await api.get(`${P}/materials`).set(tok(B));
    const cem = ov.body.data.stock.find((s) => s.material === 'cement');
    eq('cement stock = 100 − 95 used − 5 moved', cem.in_stock, 0);
    const cStock = (await api.get(`/api/projects/${C._id}/materials`).set(tok(B))).body.data.stock.find((s) => s.material === 'cement');
    eq('Villa C has the 5 bags', cStock.in_stock, 5);
    eq('the overview shows cement over-use across checked work', ov.body.data.usage.find((u) => u.material === 'cement').over_pct, 18);
    const del = await api.delete(`${P}/materials/moves/${r2.body.data.move._id}`).set(tok(B));
    check('removing a wrong delivery removes its unpaid bill too', del.status === 200 && /removed too/.test(del.body.data.bill));
    eq('the owner can\'t see stock', (await api.get(`${P}/materials`).set(tok(O))).status, 403);

    console.log('\n--- Cash with staff ---');
    eq('field staff can\'t give out cash', (await api.post('/api/cash/floats').set(tok(S)).send({ holder_name: 'Manju' })).status, 403);
    const fl = await api.post('/api/cash/floats').set(tok(B)).send({ holder_name: 'Manju', holder_user_id: S._id });
    eq('a float for the supervisor', fl.status, 201);
    const F = `/api/cash/floats/${fl.body.data.id}`;
    eq('the builder gives ₹20,000', (await api.post(`${F}/give`).set(tok(B)).send({ amount: 20000, mode: 'upi' })).status, 201);
    eq('the supervisor can\'t give himself more', (await api.post(`${F}/give`).set(tok(S)).send({ amount: 5000 })).status, 403);
    eq('a spend needs what it was for', (await api.post(`${F}/spend`).set(tok(S)).send({ amount: 450, project_id: A._id })).status, 400);
    eq('…and one of the builder\'s sites', (await api.post(`${F}/spend`).set(tok(S)).send({ amount: 450, project_id: X._id, note: 'x' })).status, 400);
    const sp = await api.post(`${F}/spend`).set(tok(S)).send({ amount: 450, project_id: A._id, category: 'material_bill', note: 'Binding wire 5 kg' });
    eq('the supervisor logs a spend', [sp.status, sp.body.data.float.balance_paise], [201, 2000000 - 45000]);
    const led = await LedgerEntry.findOne({ source: 'petty_cash', source_ref: sp.body.data.move._id }).lean();
    eq('it lands in Villa A\'s books at once, paid in cash', [led.direction, led.status, led.amount_paise, led.payment_mode], ['out', 'settled', 45000, 'cash']);
    eq('waiting for the builder to look', sp.body.data.move.review.status, 'pending');
    const big = await api.post(`${F}/spend`).set(tok(S)).send({ amount: 25000, project_id: A._id, note: 'Lorry unloading + JCB' });
    check('spending past the float is allowed but flagged', big.status === 201 && /in minus/.test(big.body.data.warning || ''), big.body.data?.warning);
    const list = await api.get('/api/cash/floats').set(tok(B));
    eq('the builder sees 2 spends to check and the balance', [list.body.data.to_review, list.body.data.floats[0].balance_paise], [2, 2000000 - 45000 - 2500000]);
    eq('the supervisor sees only his own float', (await api.get('/api/cash/floats').set(tok(S))).body.data.floats.length, 1);
    eq('a query needs a question', (await api.patch(`/api/cash/moves/${big.body.data.move._id}/review`).set(tok(B)).send({ status: 'query' })).status, 400);
    eq('the builder asks about the JCB', (await api.patch(`/api/cash/moves/${big.body.data.move._id}/review`).set(tok(B)).send({ status: 'query', note: 'JCB for how many hours?' })).status, 200);
    eq('the supervisor can\'t review', (await api.patch(`/api/cash/moves/${sp.body.data.move._id}/review`).set(tok(S)).send({ status: 'ok' })).status, 404);
    await api.post(`${F}/give`).set(tok(B)).send({ amount: 10000 });
    const cnt = await api.post(`${F}/count`).set(tok(S)).send({ counted: 4500 });
    eq('counting: book ₹4,550, counted ₹4,500 → ₹50 short, recorded', [cnt.body.data.book_paise, cnt.body.data.difference_paise], [455000, -5000]);
    const stm = await api.get(F).set(tok(S));
    eq('the statement ends at what was counted', stm.body.data.float.balance_paise, 450000);
    eq('the supervisor can\'t take cash back to himself', (await api.post(`${F}/return`).set(tok(S)).send({ amount: 100 })).status, 403);
    eq('can\'t return more than is held', (await api.post(`${F}/return`).set(tok(B)).send({ amount: 9999 })).status, 409);
    eq('the supervisor can remove his own unchecked spend', (await api.delete(`/api/cash/moves/${big.body.data.move._id}`).set(tok(S))).status, 200);
    eq('…and its book entry goes with it', await LedgerEntry.countDocuments({ source: 'petty_cash', source_ref: big.body.data.move._id, is_delete: 0 }), 0);

    console.log('\n--- Getting paid: the plan ---');
    eq('a plan by percent needs a contract value', (await api.put(`${P}/payment-plan`).set(tok(B)).send({ items: [{ stage_name: 'Plinth', percent: 10 }] })).status, 400);
    const tpl = (await api.get(`${P}/payment-plan`).set(tok(B))).body.data.template;
    eq('the standard plan adds to 100%', tpl.reduce((t, x) => t + x.percent, 0), 100);
    const plan = await api.put(`${P}/payment-plan`).set(tok(B)).send({ contract_value: '45,00,000', items: tpl });
    eq('plan saved for ₹45 lakh', [plan.status, plan.body.data.contract_paise], [201, 450000000]);
    eq('the booking advance is due now, the rest planned', [plan.body.data.totals.due_paise, plan.body.data.totals.scheduled_paise], [45000000, 405000000]);
    check('a WhatsApp message is ready for the owner', /wa\.me\/919845012345/.test(plan.body.data.whatsapp.url) && /Booking advance/.test(plan.body.data.whatsapp.text));
    const posBefore = (await api.get(`${P}/ledger/summary`).set(tok(B))).body.data;
    const recv = (posBefore.position || posBefore).receivable_paise;
    eq('only the raised advance is owed in the books', recv, 45000000);
    const ownerList = await api.get(`${P}/payments`).set(tok(O));
    eq('an older app\'s payments list never sees planned stages', ownerList.body.data.map((p) => p.status), ['pending']);
    eq('…a newer one can ask for them', (await api.get(`${P}/payments?include=scheduled`).set(tok(O))).body.data.length, 10);
    eq('the plan can\'t exceed the contract', (await api.put(`${P}/payment-plan`).set(tok(B)).send({ items: [{ stage_name: 'X', amount: '46,00,000' }] })).status, 400);

    console.log('\n--- A phase completes ---');
    const ph = await api.patch(`${P}/stages/plinth`).set(tok(B)).send({ status: 'completed' });
    eq('completing the plinth raises the foundation payment', ph.body.data.raised?.length, 1);
    const plan2 = (await api.get(`${P}/payment-plan`).set(tok(B))).body.data;
    eq('₹6.75 lakh now due for the plinth', plan2.items.find((i) => i.stage_name === 'Foundation & plinth').status, 'pending');

    console.log('\n--- Extra work ---');
    const ap = await api.post(`${P}/approvals`).set(tok(B)).send({ title: 'Premium bathroom tiles', category: 'cost', cost_delta: 85000, bill_with: 'next_stage', days_delta: 3 });
    eq('builder raises priced extra work', ap.status, 201);
    const dec = await api.patch(`${P}/approvals/${ap.body.data._id}/decide`).set(tok(O)).send({ decision: 'approved' });
    eq('the owner approves', dec.status, 200);
    check('it becomes a planned extra linked to the approval', !!dec.body.data.payment_id);
    eq('the contract grows by it', (await Project.findById(A._id).lean()).budget, 4585000);
    const ph2 = await api.patch(`${P}/stages/slab_0`).set(tok(B)).send({ status: 'completed' });
    eq('the next stage raises the extra with it', ph2.body.data.raised?.length, 2);
    const slabName = ph2.body.data.stages.find((s) => s.key === 'slab_0').name;

    console.log('\n--- Received, receipt, bank letter ---');
    const adv = plan.body.data.items.find((i) => i.stage_name === 'Booking advance');
    const paid = await api.patch(`${P}/payments/${adv._id}/mark-paid`).set(tok(B)).send({ paid_on: '2026-12-04', mode: 'bank_transfer', reference: 'UTR 4471' });
    eq('the advance is received', paid.status, 200);
    const rc = await api.get(`${P}/payments/${adv._id}/receipt`).set(tok(O));
    eq('receipt #1, in words, with the reference', [rc.body.data.receipt_no, rc.body.data.amount_words, rc.body.data.reference, rc.body.data.mode],
        [1, 'Rupees Four Lakh Fifty Thousand Only', 'UTR 4471', 'bank_transfer']);
    eq('…and the balance on the contract', rc.body.data.balance_paise, 458500000 - 45000000);
    check('the letterhead falls back to the builder\'s name', rc.body.data.letterhead.name === 'Suresh');
    const plinth = plan2.items.find((i) => i.stage_name === 'Foundation & plinth');
    await api.patch(`${P}/payments/${plinth._id}/mark-paid`).set(tok(B)).send({});
    eq('the next receipt is #2', (await api.get(`${P}/payments/${plinth._id}/receipt`).set(tok(B))).body.data.receipt_no, 2);
    eq('no receipt before the money comes in', (await api.get(`${P}/payments/${dec.body.data.payment_id}/receipt`).set(tok(B))).status, 409);
    eq('the letterhead can be set', (await api.put('/api/business-profile').set(tok(B)).send({ name: 'Suresh Constructions', address: 'Sarjapur Road, Bengaluru', gstin: '29abcde1234f1z5' })).body.data.gstin, '29ABCDE1234F1Z5');
    eq('a bad GSTIN is refused', (await api.put('/api/business-profile').set(tok(B)).send({ gstin: '12' })).status, 400);
    await ProjectUpdate.create({ project_id: A._id, author_id: B._id, title: 'Slab cast', text: 'Slab cast', images: ['https://res.cloudinary.com/x/slab1.jpg', 'https://res.cloudinary.com/x/slab2.jpg'] }).catch((e) => console.log('   (update create:', e.message, ')'));
    let lt = await api.get(`${P}/stage-letter`).set(tok(O));
    check('the bank letter says what is missing', lt.body.data.missing.includes('the bank\'s name') && lt.body.data.missing.includes('the loan account number'), JSON.stringify(lt.body.data.missing));
    eq('the owner adds the bank details', (await api.put(`${P}/bank`).set(tok(O)).send({ name: 'SBI', branch: 'HSR Layout', loan_account: '3884 2210 019' })).status, 200);
    lt = await api.get(`${P}/stage-letter`).set(tok(B));
    eq('letter: stage reached, letterhead, nothing missing', [lt.body.data.stage_reached, lt.body.data.letterhead.name, lt.body.data.missing.length], [slabName, 'Suresh Constructions', 0]);
    check('it claims the stage now due, in words', /Lakh/.test(lt.body.data.claim?.amount_words || ''), JSON.stringify(lt.body.data.claim));
    eq('with site photos', lt.body.data.photos.length, 2);

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
