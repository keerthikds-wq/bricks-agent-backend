/**
 * Opening "Other messages and broadcasts" must never sign a builder out.
 *
 *   node tests/notifications_auth.test.js
 *
 * The bug: the one sign-in everyone uses now (password / phone) carries
 * isUser but not isBuilder. The old builder list answered such a token with a
 * 403 "Builders and masons only", and the app treated every 403 as an expired
 * session — it erased the login and went to the sign-in screen.
 *
 * What holds now: anyone signed in reads their own list and the broadcasts;
 * a bad or expired token is a 401 (sign in again), never a 403 (not allowed).
 */
const path = require('path');
const REPO = path.join(__dirname, '..');
process.env.TZ = 'UTC';

const { MongoMemoryServer } = require('mongodb-memory-server');
const request = require('supertest');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

let pass = 0, fail = 0;
const ok = (n) => { pass++; console.log(`  PASS  ${n}`); };
const bad = (n, d) => { fail++; console.log(`  FAIL  ${n}\n          -> ${d}`); };
const eq = (n, a, e) => (JSON.stringify(a) === JSON.stringify(e) ? ok(`${n} = ${JSON.stringify(e)}`) : bad(n, `got ${JSON.stringify(a)}`));

(async () => {
    console.log('\nNotifications never sign a builder out\n' + '='.repeat(60));
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = 'notif_secret';
    process.env.SESSION_SECRET = 'notif_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const BuilderNotification = require(path.join(REPO, 'Model/BuilderNotification'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);

    const builder = await User.create({ name: 'B', phone: '9300000011', pincode: '560001', role: 'builder' });
    const other = await User.create({ name: 'O', phone: '9300000012', pincode: '560001', role: 'builder' });
    await BuilderNotification.create({ userid: String(builder._id), title: 'Mine', body: 'for me', view: 'false' });
    await BuilderNotification.create({ userid: String(other._id), title: 'Not mine', body: 'for someone else', view: 'false' });
    // exactly what the server signs at password / phone sign-in (Controller/firebase_auth.js)
    const { signSession } = require(path.join(REPO, 'Controller/firebase_auth'));
    const auth = { Authorization: `Bearer ${signSession(builder)}` };

    const mine = await api.get('/api/prof-notifications/me').set(auth);
    eq('a builder with today\'s sign-in opens the older list', mine.status, 200);
    eq('and sees only their own', (mine.body.data || []).map((n) => n.title), ['Mine']);
    eq('mark all read works too', (await api.patch('/api/prof-notifications/mark-all-read').set(auth)).status, 200);
    eq('the broadcasts open', (await api.get('/api/push-notification/get-group-notification/builder').set(auth)).status, 200);

    const forged = { Authorization: `Bearer ${jwt.sign({ id: String(builder._id), isUser: true }, 'not-the-secret')}` };
    eq('a bad token is 401 (sign in again), not 403', (await api.get('/api/prof-notifications/me').set(forged)).status, 401);
    const expired = { Authorization: `Bearer ${jwt.sign({ id: String(builder._id), isUser: true }, process.env.SECRET, { expiresIn: -10 })}` };
    eq('an expired token is 401 too', (await api.get('/api/prof-notifications/me').set(expired)).status, 401);
    eq('no token is 401', (await api.get('/api/prof-notifications/me')).status, 401);

    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    await mongoose.disconnect();
    await mongo.stop();
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
