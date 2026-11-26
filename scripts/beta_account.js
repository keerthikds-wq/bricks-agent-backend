/**
 * Beta accounts: create one, or give an existing account a username + password.
 *
 *   node scripts/beta_account.js create --name "Ravi Kumar" --username ravi \
 *        --phone 9876543210 --role builder
 *   node scripts/beta_account.js set-password --phone 9632433346 --username keerthik
 *   node scripts/beta_account.js set-password --username ravi
 *   node scripts/beta_account.js list
 *
 * The password is generated and printed ONCE, here, for you to hand to the
 * tester. It is never passed on the command line (where it would sit in shell
 * history) and never stored anywhere but as a scrypt hash.
 *
 * Accounts made here are marked phone_verified: true — you are vouching that
 * the number belongs to this person, which is what lets a home owner be linked
 * to the project their builder created with that number. Accounts people make
 * themselves in the app are not, and are never linked by phone.
 *
 * set-password also raises session_epoch, so a reset signs the account out
 * of every device.
 *
 * Reads the database from URL in .env, like the server.
 */
require("dotenv").config();
const dns = require("dns");
const crypto = require("crypto");
const mongoose = require("mongoose");
const User = require("../Model/User");
const { hashPassword, USERNAME } = require("../Controller/password_auth");

function args() {
    const [cmd, ...rest] = process.argv.slice(2);
    const o = { cmd };
    for (let i = 0; i < rest.length; i += 2) {
        if (!rest[i].startsWith("--")) throw new Error(`Unexpected argument: ${rest[i]}`);
        o[rest[i].slice(2)] = rest[i + 1];
    }
    return o;
}

// 12 characters a person can read aloud: no 0/O, 1/l/I.
function newPassword() {
    const abc = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const bytes = crypto.randomBytes(12);
    let s = "";
    for (const b of bytes) s += abc[b % abc.length];
    return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
}

async function connect() {
    const uri = process.env.URL;
    if (!uri) throw new Error("URL is not set in .env");
    if (uri.startsWith("mongodb+srv://")) {
        const host = uri.split("@")[1].split("/")[0];
        try { await dns.promises.resolveSrv(`_mongodb._tcp.${host}`); }
        catch { dns.setServers(["8.8.8.8", "1.1.1.1"]); }
    }
    await mongoose.connect(uri);
}

function printCredentials(user, password) {
    console.log("\n  Give these to the tester (shown once):");
    console.log(`    Username  ${user.username}`);
    console.log(`    Password  ${password}`);
    console.log(`    Account   ${user.name} · ${user.role} · ${user.phone}\n`);
}

async function create(o) {
    const username = String(o.username || "").trim().toLowerCase();
    const phone = String(o.phone || "").replace(/\D/g, "");
    if (!o.name) throw new Error("--name is required");
    if (!USERNAME.test(username)) throw new Error("--username: 3-24 of a-z 0-9 . _");
    if (!/^\d{10}$/.test(phone)) throw new Error("--phone: 10 digits");
    if (!["builder", "client"].includes(o.role)) throw new Error("--role builder|client");
    if (await User.exists({ username })) throw new Error(`Username ${username} is taken`);
    if (await User.exists({ phone })) {
        throw new Error(`An account already has ${phone}. Use set-password --phone ${phone} --username ${username}`);
    }
    const password = newPassword();
    const user = await User.create({
        name: o.name.trim(),
        username,
        password_hash: hashPassword(password),
        phone,
        phone_verified: true,
        pincode: "000000",
        role: o.role,
        active: 1,
        ...(o.role === "builder" ? { plan: "trial", trial_started_at: new Date() } : {}),
    });
    printCredentials(user, password);
}

async function setPassword(o) {
    const username = o.username ? String(o.username).trim().toLowerCase() : null;
    const phone = o.phone ? String(o.phone).replace(/\D/g, "") : null;
    const user = phone
        ? await User.findOne({ phone, is_delete: 0 })
        : username ? await User.findOne({ username, is_delete: 0 }) : null;
    if (!user) throw new Error("No account found. Pass --phone or --username of an existing account.");

    if (username && username !== user.username) {
        if (!USERNAME.test(username)) throw new Error("--username: 3-24 of a-z 0-9 . _");
        const other = await User.findOne({ username, _id: { $ne: user._id } }).select("_id");
        if (other) throw new Error(`Username ${username} belongs to another account`);
        user.username = username;
    }
    if (!user.username) throw new Error("This account has no username yet. Pass --username.");

    const password = newPassword();
    user.password_hash = hashPassword(password);
    user.session_epoch = (user.session_epoch || 0) + 1;
    await user.save();
    printCredentials(user, password);
}

async function list() {
    const users = await User.find({ username: { $exists: true }, is_delete: 0 })
        .select("name username role phone phone_verified createdAt").sort({ createdAt: -1 }).lean();
    if (!users.length) return console.log("  No password accounts yet.");
    for (const u of users) {
        console.log(`  ${u.username.padEnd(18)} ${String(u.role).padEnd(8)} ${u.phone}  ` +
            `${u.phone_verified === false ? "phone unverified" : "phone vouched"}  ${u.name}`);
    }
}

(async () => {
    const o = args();
    const run = { create, "set-password": setPassword, list }[o.cmd];
    if (!run) {
        console.log("Usage: node scripts/beta_account.js create|set-password|list [--name --username --phone --role]");
        process.exit(1);
    }
    try {
        await connect();
        await run(o);
    } catch (e) {
        console.error(`  ${e.message}`);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
})();
