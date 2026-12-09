/**
 * The site's journey (Controller/project_workflow) and the editable estimate.
 *
 *   node tests/workflow.test.js
 *
 * What matters: each step is done the moment its record exists (photos on an
 * update, a supplier on the list — both were stuck before), the next step moves
 * on by itself, the builder can set a step aside or mark it done and bring it
 * back, set-aside steps leave the count, the detail lines carry the site's own
 * facts, and the estimate takes the builder's own rates and margin.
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
    process.env.SECRET = 'wf_secret';
    process.env.SESSION_SECRET = 'wf_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);

    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    const ProjectMember = require(path.join(REPO, 'Model/ProjectMember'));
    const ProjectUpdate = require(path.join(REPO, 'Model/ProjectUpdate'));
    const DailyLog = require(path.join(REPO, 'Model/DailyLog'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log('\nSite journey tests\n' + '='.repeat(60));

    const builder = await User.create({ name: 'B', phone: '9200000001', pincode: '560001', role: 'builder' });
    const owner = await User.create({ name: 'O', phone: '9200000002', pincode: '560001', role: 'client' });
    const project = await Project.create({ builder_id: builder._id, name: 'Villa 7', client_id: owner._id });
    await ProjectMember.create({ project_id: project._id, user_id: owner._id, role: 'client', status: 'active' });
    const base = `/api/projects/${project._id}`;
    const wf = async (u = builder) => (await api.get(`${base}/workflow`).set(tok(u))).body.data;
    const step = (w, k) => w.stages.find((s) => s.key === k);

    console.log('\n--- A fresh site ---');
    let w = await wf();
    eq('starts at the location', w.next_action.stage, 'location');
    eq('the next step is marked next', step(w, 'location').status, 'next');
    check('every step says something', w.stages.every((s) => typeof s.detail === 'string' && s.detail.length > 10));
    eq('five phases', w.phases.map((p) => p.key), ['planning', 'design', 'money', 'buying', 'building']);
    check('upcoming lists what follows', w.upcoming.length > 0 && w.upcoming[0].key !== 'location', JSON.stringify(w.upcoming));
    eq('site plan waits on location and plot', step(w, 'site_plan').status, 'waiting');
    check('and says what it waits on', (step(w, 'site_plan').after || []).includes('Where the site is'));

    console.log('\n--- It moves on by itself ---');
    await api.patch(base).set(tok(builder)).send({ address: '12 MG Road, Indiranagar, Bengaluru', pincode: '560038', area_sqft: 1200, floors: 2 });
    w = await wf();
    check('location done and carries the place', step(w, 'location').done && /Indiranagar/.test(step(w, 'location').detail), step(w, 'location').detail);
    check('plot detail carries the size', /1,200 sq ft a floor · G\+1 · 2,400 sq ft built/.test(step(w, 'plot').detail), step(w, 'plot').detail);
    eq('next is the site photos', w.next_action.stage, 'site_visit');
    eq('next action has the step number', w.next_action.step_no, 3);

    // the bug: photos were posted and nothing moved
    await ProjectUpdate.create({ project_id: project._id, title: 'Site photos', images: ['https://res.cloudinary.com/x/a.jpg', 'https://res.cloudinary.com/x/b.jpg'], author_id: builder._id });
    w = await wf();
    check('photos on an update finish the step', step(w, 'site_visit').done, JSON.stringify(step(w, 'site_visit')));
    eq('and the step shows them', step(w, 'site_visit').photos.length, 2);
    check('detail counts them', /^2 photos · latest/.test(step(w, 'site_visit').detail), step(w, 'site_visit').detail);
    eq('next is the site plan', w.next_action.stage, 'site_plan');
    eq('last done is the photos', w.last_done && w.last_done.key, 'site_visit');

    // the bug: suppliers were added and the step never ticked
    const v1 = await api.post('/api/vendors').set(tok(builder)).send({ name: 'Ramesh Traders', phone: '9811111111', supplies: ['cement'] });
    eq('supplier added', v1.status, 201);
    await api.post('/api/vendors').set(tok(builder)).send({ name: 'Sri Steel', phone: '9822222222', supplies: ['steel'] });
    w = await wf();
    check('two suppliers finish the step', step(w, 'vendors').done, JSON.stringify(step(w, 'vendors')));
    check('detail names them', /2 suppliers — Ramesh Traders, Sri Steel/.test(step(w, 'vendors').detail), step(w, 'vendors').detail);

    // the loose link: a request for prices raised from the site never reached the site
    const other = await User.create({ name: 'X', phone: '9200000009', pincode: '560001', role: 'builder' });
    const theirs = await api.post('/api/rfq').set(tok(other)).send({ material_name: 'Cement', quantity: 10, unit: 'bags', delivery_location: 'x', project_id: String(project._id) });
    eq('someone else\'s request cannot claim this site', theirs.body.data.project_id, null);
    const rq = await api.post('/api/rfq').set(tok(builder)).send({ material_name: 'OPC 53 cement', quantity: 200, unit: 'bags', delivery_location: 'Indiranagar', project_id: String(project._id) });
    eq('request raised', rq.status, 201);
    w = await wf();
    check('a request raised from the site finishes its step', step(w, 'rfq').done && /1 request · 0 prices received · OPC 53 cement/.test(step(w, 'rfq').detail), step(w, 'rfq').detail);

    console.log('\n--- The builder decides what this site needs ---');
    let r = await api.patch(`${base}/workflow/site_plan`).set(tok(builder)).send({ state: 'skip' });
    eq('set aside works', r.status, 200);
    w = r.body.data;
    eq('site plan is set aside', step(w, 'site_plan').status, 'skipped');
    eq('the journey moves on', w.next_action.stage, 'floor_plan');
    eq('set-aside steps leave the count', w.total_count, 12);
    eq('and are counted apart', w.skipped_count, 1);
    r = await api.patch(`${base}/workflow/floor_plan`).set(tok(builder)).send({ state: 'done' });
    w = r.body.data;
    check('marked done counts as done', step(w, 'floor_plan').done && step(w, 'floor_plan').marked);
    eq('next is the estimate', w.next_action.stage, 'boq');
    r = await api.patch(`${base}/workflow/site_plan`).set(tok(builder)).send({ state: 'reset' });
    w = r.body.data;
    eq('brought back, it is next again', w.next_action.stage, 'site_plan');
    eq('owner cannot change the journey', (await api.patch(`${base}/workflow/site_plan`).set(tok(owner)).send({ state: 'skip' })).status, 403);
    eq('unknown step refused', (await api.patch(`${base}/workflow/nope`).set(tok(builder)).send({ state: 'skip' })).status, 400);
    eq('unknown state refused', (await api.patch(`${base}/workflow/site_plan`).set(tok(builder)).send({ state: 'maybe' })).status, 400);

    console.log('\n--- Steps that come back ---');
    for (const k of ['site_plan', 'boq', 'payment_plan', 'rfq', 'inspection', 'reports']) await api.patch(`${base}/workflow/${k}`).set(tok(builder)).send({ state: 'skip' });
    await DailyLog.create({ project_id: project._id, author_id: builder._id, log_date: new Date(Date.now() - 3 * 86400000), work_done: 'Footings' });
    w = await wf();
    eq('an old log is due again', step(w, 'daily_logs').status, 'due');
    eq('and it is the next action', w.next_action.stage, 'daily_logs');
    check('detail says how long ago', /last 3 days ago — post today's/.test(step(w, 'daily_logs').detail), step(w, 'daily_logs').detail);
    await DailyLog.create({ project_id: project._id, author_id: builder._id, log_date: new Date(), work_done: 'Plinth beam' });
    w = await wf();
    eq('today\'s log clears it', step(w, 'daily_logs').status, 'done');
    eq('everything needed is done', w.next_action.stage, 'complete');
    eq('100% of what this site needs', w.progress_pct, 100);

    console.log('\n--- The owner sees decisions, not the plan ---');
    const ow = await wf(owner);
    eq('owner is pointed at the feed', ow.next_action.stage, 'watch');

    console.log('\n--- The estimate takes the builder\'s own numbers ---');
    const e1 = await api.post(`${base}/estimate`).set(tok(builder)).send({});
    eq('estimate made', e1.status, 200);
    const std1 = e1.body.data.estimate.tiers.standard;
    const cement = std1.lines.find((l) => /cement/i.test(l.material));
    check('has a cement line', !!cement);
    const e2 = await api.post(`${base}/estimate`).set(tok(builder)).send({ margin_pct: 15, overrides: { rates: { [cement.material]: 999 }, qtys: { [cement.material]: 500 }, labour_per_sqft: 700 } });
    const std2 = e2.body.data.estimate.tiers.standard;
    const c2 = std2.lines.find((l) => l.material === cement.material);
    eq('your rate is used', c2.rate, 999);
    eq('your quantity is used', c2.qty, 500);
    eq('and labelled as yours', c2.source, 'you set');
    eq('your labour rate', std2.labour.per_sqft, 700);
    eq('your margin', e2.body.data.estimate.basis.margin_pct, 15);
    check('the overrides are kept for next time', e2.body.data.estimate.overrides && e2.body.data.estimate.overrides.rates[cement.material] === 999);
    const junk = await api.post(`${base}/estimate`).set(tok(builder)).send({ overrides: { rates: { 'Gold bars': 5, [cement.material]: -3 } } });
    eq('nonsense overrides are ignored', junk.body.data.estimate.overrides, null);

    const adopt = await api.post(`${base}/estimate/adopt`).set(tok(builder)).send({ id: e2.body.data.id, tier: 'standard' });
    eq('adopted', adopt.status, 200);
    const prof = await api.get(`${base}/profit`).set(tok(builder));
    const est = prof.body.data.estimate;
    check('profit carries the adopted estimate', est && est.tier === 'standard' && est.total_inr === std2.total_cost_inr, JSON.stringify(est));
    eq('with its four parts', est.parts.map((p) => p.key), ['materials', 'labour', 'equipment', 'other']);
    eq('owner cannot see it', (await api.get(`${base}/profit`).set(tok(owner))).status, 403);
    await api.patch(`${base}/workflow/boq`).set(tok(builder)).send({ state: 'reset' });
    w = await wf();
    check('the estimate step reads the budget', /^Standard build · ₹[\d.]+L budget/.test(step(w, 'boq').detail), step(w, 'boq').detail);

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`)); }
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
