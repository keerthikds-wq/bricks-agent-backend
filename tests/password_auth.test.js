/**
 * The beta username + password door.
 *
 * What matters most is the last section: a phone number typed at password
 * sign-up is unverified, so it must never earn its owner somebody else's
 * project. The rest checks the ordinary contract — hashing, one error message
 * for unknown user and wrong password, lockout, and that the session works on
 * a real route.
 *
 *   node tests/password_auth.test.js
 */
const path = require('path');
const REPO = path.join(__dirname, '..');

const { MongoMemoryServer } = require('mongodb-memory-server');
const request = require('supertest');
const mongoose = require('mongoose');

let pass = 0, fail = 0;
const failures = [];
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; failures.push([n, d]); console.log(`  FAIL  ${n}\n          -> ${d}`); };
const check = (n, c, d = '') => (c ? ok(n) : bad(n, d));
const eq = (n, a, e) => check(`${n} = ${e}`, a === e, `got ${JSON.stringify(a)}, expected ${JSON.stringify(e)}`);

(async () => {
    const mongo = await MongoMemoryServer.create();
    process.env.URL = mongo.getUri();
    process.env.SECRET = 'pw_secret';
    process.env.SESSION_SECRET = 'pw_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);

    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    const pw = require(path.join(REPO, 'Controller/password_auth'));
    await User.init(); // build the unique indexes before relying on them
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const bearer = (t) => ({ Authorization: `Bearer ${t}` });

    console.log('\nPassword auth tests\n' + '='.repeat(60));

    console.log('\n--- Hashing ---');
    const h = pw.hashPassword('correct horse');
    check('stored as scrypt, not the password', h.startsWith('scrypt$') && !h.includes('correct horse'));
    check('the right password verifies', pw.verifyPassword('correct horse', h));
    check('a wrong one does not', !pw.verifyPassword('correct horsf', h));
    check('two hashes of one password differ (salted)', pw.hashPassword('x1234567') !== pw.hashPassword('x1234567'));
    check('garbage stored value is refused, not thrown', !pw.verifyPassword('a', 'nonsense'));

    console.log('\n--- Sign-up ---');
    const reg = await api.post('/api/auth/password/register').send({
        name: 'Ravi Kumar', username: 'Ravi.K', password: 'bricks2026', role: 'builder', phone: '98765 43210',
    });
    eq('creates the account', reg.status, 201);
    check('hands back a session', !!reg.body.token);
    eq('username is stored lower-case', reg.body.data?.username, 'ravi.k');
    check('the hash never leaves the server', reg.body.data && !('password_hash' in reg.body.data));
    eq('the phone is marked unverified', reg.body.data?.phone_verified, false);
    eq('builders start their trial', reg.body.data?.plan, 'trial');

    const dupUser = await api.post('/api/auth/password/register').send({
        name: 'Other', username: 'ravi.k', password: 'bricks2026', role: 'client', phone: '9000000001',
    });
    eq('a taken username is refused', dupUser.status, 409);
    const dupPhone = await api.post('/api/auth/password/register').send({
        name: 'Other', username: 'other', password: 'bricks2026', role: 'client', phone: '9876543210',
    });
    eq('a phone already in use is refused', dupPhone.status, 409);
    eq('short password refused', (await api.post('/api/auth/password/register').send({
        name: 'A', username: 'aaaa', password: 'short', role: 'client', phone: '9000000002' })).status, 400);
    eq('bad username refused', (await api.post('/api/auth/password/register').send({
        name: 'A', username: 'a b', password: 'longenough', role: 'client', phone: '9000000002' })).status, 400);
    eq('self-declared field staff refused', (await api.post('/api/auth/password/register').send({
        name: 'A', username: 'staffer', password: 'longenough', role: 'field_staff', phone: '9000000002' })).status, 400);

    console.log('\n--- The username index survives old data ---');
    // Marketplace-era accounts may carry username null or ''. A sparse unique
    // index would refuse to build over two of them; the partial one must not.
    let legacyOk = true;
    try {
        await User.collection.insertMany([
            { name: 'Legacy A', phone: '9333333331', pincode: '1', username: null },
            { name: 'Legacy B', phone: '9333333332', pincode: '1', username: null },
            { name: 'Legacy C', phone: '9333333333', pincode: '1', username: '' },
            { name: 'Legacy D', phone: '9333333334', pincode: '1', username: '' },
        ]);
    } catch (e) { legacyOk = false; }
    check('accounts with null or empty usernames coexist', legacyOk);
    let dupBlocked = false;
    try {
        await User.collection.insertOne({ name: 'Dup', phone: '9333333335', pincode: '1', username: 'ravi.k' });
    } catch (e) { dupBlocked = e.code === 11000; }
    check('the database itself refuses a second real ravi.k', dupBlocked);
    const idx = (await User.collection.indexes()).find((i) => i.key && i.key.username === 1);
    check('the username index is unique and partial', !!(idx && idx.unique && idx.partialFilterExpression),
        JSON.stringify(idx));

    console.log('\n--- Sign-in ---');
    const good = await api.post('/api/auth/password/login').send({ username: 'RAVI.K', password: 'bricks2026' });
    eq('right password signs in (username any case)', good.status, 200);
    check('with a session', !!good.body.token);
    const byPhone = await api.post('/api/auth/password/login').send({ username: '9876543210', password: 'bricks2026' });
    eq('the phone number works as the username', byPhone.status, 200);

    const wrong = await api.post('/api/auth/password/login').send({ username: 'ravi.k', password: 'nope-nope' });
    const ghost = await api.post('/api/auth/password/login').send({ username: 'nobody', password: 'nope-nope' });
    eq('wrong password refused', wrong.status, 401);
    eq('unknown user refused', ghost.status, 401);
    eq('with the same message, so usernames cannot be probed', wrong.body.message, ghost.body.message);

    // An account made by phone OTP has no password; the empty hash must not
    // let anything through.
    await User.create({ name: 'Otp Only', phone: '9111111111', pincode: '560001', role: 'client' });
    eq('a phone-OTP account with no password cannot be entered', (await api.post('/api/auth/password/login')
        .send({ username: '9111111111', password: '' })).status, 400);
    eq('...or with any guess', (await api.post('/api/auth/password/login')
        .send({ username: '9111111111', password: 'anything1' })).status, 401);

    const dash = await api.get('/api/projects/dashboard').set(bearer(good.body.token));
    check('the session opens a real route', dash.status === 200, `got ${dash.status}`);

    console.log('\n--- Lockout ---');
    pw._resetGuard();
    await api.post('/api/auth/password/register').send({
        name: 'Lock Me', username: 'lockme', password: 'rightpass1', role: 'client', phone: '9222222222' });
    let last;
    for (let i = 0; i < 5; i++) {
        last = await api.post('/api/auth/password/login').send({ username: 'lockme', password: `guess${i}xx` });
    }
    eq('the fifth wrong guess is still a plain refusal', last.status, 401);
    const locked = await api.post('/api/auth/password/login').send({ username: 'lockme', password: 'rightpass1' });
    eq('then even the right password waits', locked.status, 429);
    pw._resetGuard();

    console.log('\n--- An unverified phone earns no project ---');
    // A builder adds a project for their client's number. Someone else has
    // already signed up with that number by password. They must NOT be linked.
    const squat = await api.post('/api/auth/password/register').send({
        name: 'Squatter', username: 'squatter', password: 'squatter1', role: 'client', phone: '7013553652' });
    eq('the squatter can sign up', squat.status, 201);

    const builderTok = good.body.token;
    const proj = await api.post('/api/projects').set(bearer(builderTok)).send({
        name: 'Villa 9', client_phone: '7013553652', client_name: 'Real Owner',
        address: 'Plot 9', budget: 4000000,
    });
    check('the builder can create the project', proj.status === 200 || proj.status === 201,
        `got ${proj.status} ${JSON.stringify(proj.body).slice(0, 160)}`);
    const created = await Project.findOne({ name: 'Villa 9' }).lean();
    check('the project was not handed to the squatter',
        created && !created.client_id, `client_id=${created && created.client_id}`);

    // The same flow with a vouched number (admin-made, or legacy OTP) still links.
    await User.create({ name: 'Vouched', phone: '7333333333', pincode: '560001', role: 'client', phone_verified: true });
    await api.post('/api/projects').set(bearer(builderTok)).send({
        name: 'Villa 10', client_phone: '7333333333', client_name: 'Vouched', address: 'Plot 10', budget: 1000000 });
    const linked = await Project.findOne({ name: 'Villa 10' }).lean();
    check('a vouched number is still linked as before', linked && !!linked.client_id);

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) {
        console.log('\n  FAILURES:');
        failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`));
    }
    await mongoose.disconnect();
    await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
