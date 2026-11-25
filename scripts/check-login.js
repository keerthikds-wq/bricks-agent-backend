/**
 * Is the whole sign-in chain alive? One command, no device.
 *
 * Mints a Firebase custom token with the admin SDK, exchanges it for a real ID
 * token, posts that to /api/auth/firebase, and calls the dashboard with the
 * session that comes back — for the builder and the owner.
 *
 * Written after an evening lost to guessing. Login spans Firebase, a Render
 * env var, a Mongo cluster and an Android build; when it breaks, the question
 * is always WHICH of those, and that is not answerable from the handset's
 * error message. This answers it in about four seconds.
 *
 * It also prints each role's finance keys, which is the cheapest way to see
 * that the owner is still being denied the builder's cost figures in
 * production rather than only in tests.
 *
 * The API key below is the CLIENT key from google-services.json — already
 * shipped in every APK, restricted by package name + SHA. Not a secret. The
 * admin credential it pairs with is read from the environment and is.
 */
require("dotenv").config();
const dns=require("dns");
const fb=require("../Utils/firebase");
const API_KEY="AIzaSyAS3NxS8nPI4XXr3-3eA4WAEZdSbl80a9w"; // client key from google-services.json
const BASE="https://bricks-agent-backend-oulg.onrender.com";

(async()=>{
  const app=fb.getApp();
  if(!app){console.log("no local firebase credential");return;}
  const auth=fb.getAuth();

  for (const phone of ["+919632433346","+917013553652"]) {
    let user;
    try { user = await auth.getUserByPhoneNumber(phone); }
    catch { user = await auth.createUser({ phoneNumber: phone }); console.log(`(created auth user for ${phone})`); }

    const custom = await auth.createCustomToken(user.uid);
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=${API_KEY}`,
      {method:"POST",headers:{"Content-Type":"application/json"},
       body:JSON.stringify({token:custom,returnSecureToken:true})});
    const j = await r.json();
    if(!j.idToken){ console.log(phone, "token exchange failed:", JSON.stringify(j.error&&j.error.message)); continue; }

    const lr = await fetch(`${BASE}/api/auth/firebase`,
      {method:"POST",headers:{"Content-Type":"application/json"},
       body:JSON.stringify({idToken:j.idToken})});
    const lj = await lr.json();
    console.log(`\n${phone}  ->  HTTP ${lr.status}`);
    console.log("  exist:", lj.exist, "| role:", lj.data&&lj.data.role, "| name:", lj.data&&lj.data.name);
    if(!lj.token){ console.log("  no session token:", lj.message); continue; }

    const dr = await fetch(`${BASE}/api/projects/dashboard`,{headers:{Authorization:"Bearer "+lj.token}});
    const dj = await dr.json();
    const d = dj.data||{};
    console.log("  dashboard:", dr.status, "| projects:", d.projects_count, "| approvals:", d.pending_approvals);
    console.log("  finance keys:", Object.keys(d.finance||{}).join(", "));
  }
})().catch(e=>{console.log("FAILED:",e.message);process.exit(1);});
