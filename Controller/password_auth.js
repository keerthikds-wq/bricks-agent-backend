/**
 * Username + password sign-in, for the beta.
 *
 * ── Why this exists alongside Firebase phone sign-in ─────────────────────────
 *
 * Phone sign-in is the long-term door, but it needs Firebase test numbers,
 * SHA keys and SMS quota sorted before strangers can use it. For a beta with a
 * known group of testers, a password is enough and has no moving parts. The
 * Firebase door is untouched; the app simply stops showing it for now.
 *
 * ── The rule this file must not break ────────────────────────────────────────
 *
 * A phone number typed into this sign-up is UNVERIFIED. Nothing proves the
 * person owns it. So an account made here is stored with phone_verified:false,
 * and the two places that hand a project to whoever holds a phone number —
 * Firebase register's pending-project backfill and project creation's
 * auto-link — must not treat it as proof. Otherwise anyone could register a
 * home owner's number and be attached to their builder's contract, payments
 * and site photos. That is the exact hole firebase_auth.js was written to
 * close; this door must not reopen it.
 *
 * Clients made here reach their project through the builder's invite link, or
 * an admin creates their account with scripts/beta_account.js (which vouches
 * for the number).
 *
 * ── Passwords ────────────────────────────────────────────────────────────────
 *
 * scrypt from Node's own crypto, salted per user, compared in constant time.
 * No dependency to install on the server, and nothing reversible is stored —
 * the earlier projects' mistake was AES "passwords" that could be decrypted.
 */
const crypto = require("crypto");
const User = require("../Model/User");
const { signSession } = require("./firebase_auth");

const fail = (res, code, message) =>
    res.status(code).send({ status: code, data: null, message, error: true });

const MIN_PASSWORD = 8;
const USERNAME = /^[a-z0-9._]{3,24}$/;
const SCRYPT = { N: 16384, r: 8, p: 1, keylen: 64 };

function hashPassword(plain) {
    const salt = crypto.randomBytes(16);
    const hash = crypto.scryptSync(String(plain), salt, SCRYPT.keylen, {
        N: SCRYPT.N, r: SCRYPT.r, p: SCRYPT.p,
    });
    return ["scrypt", SCRYPT.N, SCRYPT.r, SCRYPT.p,
        salt.toString("base64"), hash.toString("base64")].join("$");
}

function verifyPassword(plain, stored) {
    if (!stored || typeof stored !== "string") return false;
    const parts = stored.split("$");
    if (parts.length !== 6 || parts[0] !== "scrypt") return false;
    const [, N, r, p, saltB64, hashB64] = parts;
    const expected = Buffer.from(hashB64, "base64");
    const got = crypto.scryptSync(String(plain), Buffer.from(saltB64, "base64"),
        expected.length, { N: +N, r: +r, p: +p });
    return got.length === expected.length && crypto.timingSafeEqual(got, expected);
}

// A hash of nothing, compared against when the account does not exist, so an
// unknown username costs the same time as a wrong password.
const DUMMY = hashPassword(crypto.randomBytes(12).toString("hex"));

const normaliseUsername = (u) => String(u || "").trim().toLowerCase();
const digitsOnly = (s) => String(s || "").replace(/\D/g, "");

/* ── Brute-force guard ───────────────────────────────────────────────────────
 *
 * 5 wrong passwords for one account from one address locks that pair for 15
 * minutes; 25 wrong from one address (any accounts) locks the address. In
 * memory, so it resets on restart and is per instance — fine for one Render
 * instance and a beta, and on top of the 20-per-10-minutes /api/auth limiter.
 */
const WINDOW = 15 * 60 * 1000;
const misses = new Map(); // key -> { n, until }

function lockedFor(keys) {
    const now = Date.now();
    let wait = 0;
    for (const k of keys) {
        const m = misses.get(k);
        if (m && m.until > now) wait = Math.max(wait, m.until - now);
    }
    return Math.ceil(wait / 60000);
}

function recordMiss(pairKey, ipKey) {
    const now = Date.now();
    for (const [k, limit] of [[pairKey, 5], [ipKey, 25]]) {
        const m = misses.get(k);
        const fresh = !m || m.reset < now;
        const n = fresh ? 1 : m.n + 1;
        misses.set(k, {
            n,
            reset: fresh ? now + WINDOW : m.reset,
            until: n >= limit ? now + WINDOW : 0,
        });
    }
}

exports._resetGuard = () => misses.clear(); // tests only

/**
 * POST /api/auth/password/login   { username, password }
 *
 * `username` may also be the account's ten-digit phone number, so people who
 * signed up with phone OTP and were given a password can use what they know.
 */
exports.passwordLogin = async (req, res) => {
    try {
        const id = normaliseUsername(req.body?.username);
        const password = req.body?.password;
        if (!id || !password) return fail(res, 400, "Enter your username and password");

        const ip = req.ip || "unknown";
        const pairKey = `p:${id}|${ip}`;
        const ipKey = `i:${ip}`;
        const wait = lockedFor([pairKey, ipKey]);
        if (wait > 0) {
            return fail(res, 429,
                `Too many wrong attempts. Try again in ${wait} minute${wait === 1 ? "" : "s"}.`);
        }

        const phone = digitsOnly(id);
        const query = /^\d{10}$/.test(phone) && phone === id
            ? { phone, is_delete: 0 }
            : { username: id, is_delete: 0 };
        const user = await User.findOne(query).select("+password_hash");

        const ok = verifyPassword(password, user?.password_hash || DUMMY) && !!user?.password_hash;
        if (!ok) {
            recordMiss(pairKey, ipKey);
            // One message for both, so the form cannot be used to find out
            // which usernames exist.
            return fail(res, 401, "Wrong username or password");
        }
        misses.delete(pairKey);

        const data = user.toObject();
        delete data.password_hash;
        return res.send({
            status: 200, data, exist: true,
            token: signSession(user),
            message: "Signed in", error: false,
        });
    } catch (err) {
        console.error("passwordLogin error:", err);
        return fail(res, 500, "Server error");
    }
};

/**
 * POST /api/auth/password/register
 *   { name, username, password, role: builder|client, phone, email? }
 *
 * Phone is required because the rest of the app keys people by it (and the
 * schema demands one), but it is stored as unverified — see the header.
 */
exports.passwordRegister = async (req, res) => {
    try {
        const b = req.body || {};
        const name = String(b.name || "").trim();
        const username = normaliseUsername(b.username);
        const password = String(b.password || "");
        const phone = digitsOnly(b.phone);

        if (!name) return fail(res, 400, "Name is required");
        if (!USERNAME.test(username)) {
            return fail(res, 400,
                "Username must be 3 to 24 characters: letters, numbers, dot or underscore");
        }
        if (password.length < MIN_PASSWORD) {
            return fail(res, 400, `Password must be at least ${MIN_PASSWORD} characters`);
        }
        if (!/^\d{10}$/.test(phone)) return fail(res, 400, "Enter a 10-digit phone number");
        if (!["builder", "client"].includes(b.role)) {
            return fail(res, 400, "Choose whether you are a builder or a home owner");
        }

        if (await User.exists({ username })) {
            return fail(res, 409, "That username is taken. Try another.");
        }
        if (await User.exists({ phone })) {
            return fail(res, 409,
                "An account already uses this phone number. Sign in, or ask us to set a password for it.");
        }

        const user = await User.create({
            name,
            username,
            password_hash: hashPassword(password),
            phone,
            phone_verified: false,
            email: b.email || undefined,
            pincode: "000000",
            role: b.role,
            active: 1,
            ...(b.role === "builder" ? { plan: "trial", trial_started_at: new Date() } : {}),
        });

        const data = user.toObject();
        delete data.password_hash;
        return res.status(201).send({
            status: 201, data, exist: true,
            token: signSession(user),
            message: "Account created", error: false,
        });
    } catch (err) {
        if (err && err.code === 11000) {
            return fail(res, 409, "That username or phone number is already in use");
        }
        console.error("passwordRegister error:", err);
        return fail(res, 500, "Server error");
    }
};

module.exports.hashPassword = hashPassword;
module.exports.verifyPassword = verifyPassword;
module.exports.USERNAME = USERNAME;
module.exports.MIN_PASSWORD = MIN_PASSWORD;
