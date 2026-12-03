/**
 * Site inspections: checklists, curing and cube tests.
 *
 *   node tests/site_checks.test.js
 *
 * What matters here: the IS rules are applied as written (curing days,
 * stripping times, the cube limits — including that a result above fck − 4
 * is not the same as the concrete being its grade), days are IST days, a
 * failed item must say why, and only the builder and site staff can write.
 */
const path = require('path');
const REPO = path.join(__dirname, '..');
process.env.TZ = 'UTC'; // prod runs in UTC; the IST logic must hold there.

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
    process.env.SECRET = 'sc_secret';
    process.env.SESSION_SECRET = 'sc_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);

    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    const ProjectMember = require(path.join(REPO, 'Model/ProjectMember'));
    const rules = require(path.join(REPO, 'data/siteChecks'));
    const { istDay } = require(path.join(REPO, 'Controller/site_checks'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    console.log('\nSite checks tests\n' + '='.repeat(60));

    console.log('\n--- IS rules ---');
    eq('OPC cures 7 days (IS 456 13.5.1)', rules.curingDays('opc', false), 7);
    eq('PPC cures 10 days', rules.curingDays('ppc', false), 10);
    eq('OPC in hot weather 10 days', rules.curingDays('opc', true), 10);
    eq('PSC in hot weather 14 days', rules.curingDays('psc', true), 14);
    eq('slab up to 4.5 m: props 7 days', rules.strippingPlan('slab', 4).map((s) => s.days), [3, 7]);
    eq('slab over 4.5 m: props 14 days', rules.strippingPlan('slab', 5).map((s) => s.days), [3, 14]);
    eq('beam over 6 m: props 21 days', rules.strippingPlan('beam', 7).map((s) => s.days || s.hours), [24, 7, 21]);
    eq('M20 at 25 passes', rules.cubeVerdict('M20', 28, [25, 24, 26]).status, 'pass');
    eq('M20 at 17 is watch, NOT pass', rules.cubeVerdict('M20', 28, [17, 18, 16]).status, 'watch');
    eq('M20 at 15 fails', rules.cubeVerdict('M20', 28, [15, 16, 14]).status, 'fail');
    eq('M15 uses ±3', rules.cubeVerdict('M15', 28, [12.5, 12.5, 12.5]).status, 'watch');
    check('7-day result is marked indicative', rules.cubeVerdict('M20', 7, [14, 14, 14]).indicative === true);
    check('cube spread over 15% is flagged', rules.cubeVerdict('M20', 28, [30, 20, 25]).spreadOk === false);
    check('every template item has a label and a how', rules.TEMPLATES.every((t) => t.items.every((i) => i.label && i.how)));

    console.log('\n--- IST days on a UTC server ---');
    eq('20:00 UTC is the next IST day', istDay(new Date('2026-12-02T20:00:00Z')), '2026-12-03');
    eq('17:00 UTC is still the same IST day', istDay(new Date('2026-12-02T17:00:00Z')), '2026-12-02');

    // People and a project.
    const builder = await User.create({ name: 'B', phone: '9100000001', pincode: '560001', role: 'builder' });
    const owner = await User.create({ name: 'O', phone: '9100000002', pincode: '560001', role: 'client' });
    const stranger = await User.create({ name: 'S', phone: '9100000003', pincode: '560001', role: 'builder' });
    const project = await Project.create({ builder_id: builder._id, name: 'Villa 9', client_id: owner._id });
    await ProjectMember.create({ project_id: project._id, user_id: owner._id, role: 'client', status: 'active' });
    const base = `/api/projects/${project._id}`;

    console.log('\n--- Checklists ---');
    const ov = await api.get(`${base}/checks`).set(tok(builder));
    eq('overview loads', ov.status, 200);
    eq('one stage per one-off checklist', ov.body.data.stages.length, rules.TEMPLATES.filter((t) => !t.repeats).length);

    const run = await api.post(`${base}/checks`).set(tok(builder)).send({ template_key: 'structure', location: 'First floor slab' });
    eq('starts a run', run.status, 201);
    const rid = run.body.data._id;
    const again = await api.post(`${base}/checks`).set(tok(builder)).send({ template_key: 'structure' });
    eq('a second start returns the open run, not a copy', String(again.body.data._id), String(rid));

    const failNoNote = await api.patch(`${base}/checks/${rid}/items/cover_slab`).set(tok(builder)).send({ result: 'fail' });
    eq('a fail without a note is refused', failNoNote.status, 400);
    const failed = await api.patch(`${base}/checks/${rid}/items/cover_slab`).set(tok(builder)).send({ result: 'fail', note: 'No cover blocks near the stair' });
    eq('a fail with a note is kept', failed.body.data.counts.critical_fail, 1);
    const early = await api.patch(`${base}/checks/${rid}/complete`).set(tok(builder));
    eq('cannot close with unanswered items', early.status, 400);
    for (const it of run.body.data.items) {
        if (it.key === 'cover_slab') continue;
        await api.patch(`${base}/checks/${rid}/items/${it.key}`).set(tok(builder)).send({ result: it.key === 'conduits' ? 'na' : 'pass' });
    }
    const done = await api.patch(`${base}/checks/${rid}/complete`).set(tok(builder));
    eq('closes once every item is answered', done.body.data.status, 'done');
    eq('counts are right', [done.body.data.counts.pass, done.body.data.counts.fail, done.body.data.counts.na], [6, 1, 1]);

    const wf = await api.get(`${base}/workflow`).set(tok(builder));
    const insp = (wf.body.data.stages || []).find((s) => s.key === 'inspection');
    check('a closed checklist marks the workflow\'s inspection step done', insp && insp.done === true, JSON.stringify(insp));

    console.log('\n--- Site update photos ---');
    const badPhoto = await api.post(`${base}/updates`).set(tok(builder)).send({ title: 'Slab cast', photos: ['not-an-image'] });
    eq('a photo that is not an image is refused', badPhoto.status, 400);
    const tiny = 'data:image/jpeg;base64,/9j/4AAQ';
    const tooMany = await api.post(`${base}/updates`).set(tok(builder)).send({ title: 'Slab cast', photos: [tiny, tiny, tiny, tiny, tiny] });
    eq('more than four photos is refused', tooMany.status, 400);
    const plain = await api.post(`${base}/updates`).set(tok(builder)).send({ title: 'Slab cast' });
    eq('an update without photos still posts', plain.status, 201);

    const ownerWrite = await api.post(`${base}/checks`).set(tok(owner)).send({ template_key: 'brickwork' });
    eq('the owner cannot write checks', ownerWrite.status, 403);
    const ownerRead = await api.get(`${base}/checks`).set(tok(owner));
    eq('the owner can read them', ownerRead.status, 200);
    const strangerRead = await api.get(`${base}/checks`).set(tok(stranger));
    check('someone unlinked cannot read them', strangerRead.status === 403 || strangerRead.status === 404, `got ${strangerRead.status}`);

    console.log('\n--- Curing ---');
    const pouredMs = Date.now() - 3 * 24 * 3600 * 1000; // poured 3 days ago
    const cl = await api.post(`${base}/curing`).set(tok(builder)).send({
        element: 'First floor slab', element_type: 'slab', span_m: 4.2, cement: 'ppc', grade: 'M20', poured_on: new Date(pouredMs).toISOString(),
    });
    eq('curing log created', cl.status, 201);
    eq('PPC slab needs 10 days', cl.body.data.required_days, 10);
    eq('it is day 4', cl.body.data.day_number, 4);
    eq('three past days are missed', cl.body.data.missed.length, 3);
    const lid = cl.body.data._id;

    const w1 = await api.post(`${base}/curing/${lid}/water`).set(tok(builder)).send({});
    const w2 = await api.post(`${base}/curing/${lid}/water`).set(tok(builder)).send({});
    eq('watering twice in a day counts once', w2.body.data.days_watered, 1);
    check('watered today is true', w1.body.data.watered_today === true);
    const back = await api.post(`${base}/curing/${lid}/water`).set(tok(builder)).send({ date: new Date(pouredMs).toISOString() });
    eq('a past day can be filled in', back.body.data.days_watered, 2);
    const future = await api.post(`${base}/curing/${lid}/water`).set(tok(builder)).send({ date: new Date(Date.now() + 3 * 86400000).toISOString() });
    eq('a future day is refused', future.status, 400);

    const cube = await api.post(`${base}/curing/${lid}/cubes`).set(tok(builder)).send({ age: 7, mpa: [14, 15, 13] });
    eq('7-day cube stored', cube.body.data.cubes[0].done, true);
    eq('7-day verdict is indicative', cube.body.data.cubes[0].verdict.indicative, true);

    const due = await api.get(`${base}/checks`).set(tok(builder));
    check('nothing due for watering once watered today', !due.body.data.due.some((d) => d.kind === 'water'));

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`)); }
    // A slow machine can take longer than the driver allows to stop mongod;
    // that is not a test failure, so it must not decide the exit code.
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
