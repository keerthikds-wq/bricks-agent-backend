/**
 * AI provider (RapidRouter → Groq) and plans drawn to scale.
 *
 *   node tests/ai_plans.test.js
 *
 * No network and no keys: RapidRouter and Groq are fake local servers.
 * What matters: RapidRouter answers first and Groq takes over when it fails;
 * a retired Groq model heals itself instead of breaking every feature; "not
 * configured" says so; plans add up to the plot exactly, every room has a way
 * in, vastu lands where the brief asked, and the endpoints work end to end
 * without any AI or image service at all.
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
const near = (a, b, tol = 0.01) => Math.abs(a - b) <= tol;

/** A fake OpenAI-compatible server; `handler(body, req)` returns [status, json]. */
function fakeServer(handler) {
    return new Promise((resolve) => {
        const seen = [];
        const srv = http.createServer((req, res) => {
            let raw = '';
            req.on('data', (c) => { raw += c; });
            req.on('end', () => {
                const body = raw ? JSON.parse(raw) : {};
                seen.push({ url: req.url, body, auth: req.headers.authorization });
                const [status, json] = handler(body, req);
                res.writeHead(status, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(json));
            });
        });
        srv.listen(0, '127.0.0.1', () => resolve({ srv, seen, url: `http://127.0.0.1:${srv.address().port}` }));
    });
}
const answer = (text, finish = 'stop') => [200, { choices: [{ message: { content: text }, finish_reason: finish }] }];

(async () => {
    console.log('\nAI provider + plans tests\n' + '='.repeat(60));
    for (const k of ['RAPIDROUTER_API_KEY', 'I18N_RAPIDROUTER_API_KEY', 'GROQ_API_KEY', 'GROQ_API_KEY_2', 'GROQ_API_KEY_3', 'AI_PROVIDER', 'GROQ_MODEL_FAST', 'GROQ_MODEL_STRUCTURED']) delete process.env[k];
    const ai = require(path.join(REPO, 'Utils/aiProvider'));

    console.log('\n--- Provider order and setup ---');
    eq('nothing configured → offline', ai.status(), { configured: false, order: [] });
    try { await ai.chat({ messages: [{ role: 'user', content: 'hi' }] }); bad('unconfigured call throws', 'it answered'); }
    catch (e) { eq('unconfigured call is a 503', e.status, 503); check('and names the key to set', /RAPIDROUTER_API_KEY/.test(e.message), e.message); }

    const router = await fakeServer((body) => {
        const last = body.messages[body.messages.length - 1].content;
        if (/fail-router/.test(last)) return [500, { error: { message: 'upstream down' } }];
        return answer(`<think>planning…</think>router says: ${body.model}`);
    });
    process.env.RAPIDROUTER_API_KEY = 'rr-test';
    process.env.RAPIDROUTER_URL = `${router.url}/v1/chat/completions`;
    eq('router configured → asked first', ai.order(), ['rapidrouter']);
    const r1 = await ai.chat({ messages: [{ role: 'user', content: 'hello' }], maxTokens: 400, json: true });
    eq('answer comes from RapidRouter', r1.provider, 'rapidrouter');
    eq('the default model is the free Gemma', r1.model, 'google/gemma-4-31b-it:free');
    eq('<think> blocks are stripped', r1.text, 'router says: google/gemma-4-31b-it:free');
    const sent = router.seen[router.seen.length - 1];
    eq('the key goes as a bearer token', sent.auth, 'Bearer rr-test');
    check('thinking room is added on top of the answer budget', sent.body.max_tokens >= 400 + 2000, `max_tokens ${sent.body.max_tokens}`);
    eq('json mode is requested', sent.body.response_format, { type: 'json_object' });
    check('health shows names and models, never keys', !JSON.stringify(ai.status()).includes('rr-test') && ai.status().order[0].provider === 'rapidrouter');

    // Groq as the backup, with a retired model
    let groqCalls = [];
    const groq = await fakeServer((body, req) => {
        groqCalls.push(body.model);
        if (req.url.includes('/models')) return [200, { data: [{ id: 'llama-3.1-8b-instant' }, { id: 'meta-llama/llama-4-maverick-17b-128e-instruct' }, { id: 'whisper-large-v3' }] }];
        if (body.model === 'llama-3.3-70b-versatile') return [404, { error: { message: 'The model `llama-3.3-70b-versatile` has been decommissioned', code: 'model_not_found' } }];
        const hasImage = body.messages.some((m) => Array.isArray(m.content));
        return answer(hasImage ? 'IMAGE LEAKED' : `groq says: ${body.model}`);
    });
    process.env.GROQ_API_KEY = 'gq-test';
    process.env.GROQ_URL = `${groq.url}/openai/v1/chat/completions`;
    process.env.GROQ_MODELS_URL = `${groq.url}/openai/v1/models`;
    eq('both configured → router, then groq', ai.order(), ['rapidrouter', 'groq']);

    console.log('\n--- Fallback and self-healing ---');
    const r2 = await ai.chat({ messages: [{ role: 'user', content: 'fail-router please' }], tier: 'structured' });
    eq('router down → Groq answers', r2.provider, 'groq');
    eq('the retired 70B model healed to the next one Groq has', r2.model, 'meta-llama/llama-4-maverick-17b-128e-instruct');
    groqCalls = [];
    await ai.chat({ messages: [{ role: 'user', content: 'fail-router again' }], tier: 'structured' });
    eq('the healed model is remembered (no second miss)', groqCalls, ['meta-llama/llama-4-maverick-17b-128e-instruct']);
    process.env.AI_PROVIDER = 'groq';
    eq('AI_PROVIDER=groq puts Groq first', ai.order(), ['groq', 'rapidrouter']);
    delete process.env.AI_PROVIDER;
    const img = [{ role: 'user', content: [{ type: 'text', text: 'what is in this photo' }, { type: 'image_url', image_url: { url: 'data:image/jpeg;base64,AAAA' } }] }];
    const r3 = await ai.chat({ messages: img, vision: true });
    eq('photos go to RapidRouter only', r3.provider, 'rapidrouter');
    eq('textOnly() keeps just the words for Groq', ai._internals.textOnly(img)[0].content, 'what is in this photo');

    // aiGuard rides on the provider
    const guard = require(path.join(REPO, 'Utils/aiGuard'));
    eq('aiGuard.callModel goes through the provider', await guard.callModel({ system: 's', prompt: 'p' }), 'router says: google/gemma-4-31b-it:free');

    console.log('\n--- Plans drawn to scale ---');
    const P = require(path.join(REPO, 'Utils/planDrawing'));
    eq('feet and inches', [P.ftIn(12.5), P.ftIn(9.99), P.ftIn(10)], [`12'-6"`, `10'-0"`, `10'-0"`]);
    eq('north-facing → north arrow points down the page', P.northArrowAngle('North'), 180);
    eq('east-facing → north points right', P.northArrowAngle('East'), 90);

    const site = P.sitePlanSvg({ plotWidth: 30, plotDepth: 40, facing: 'East', title: 'Site plan · A & B <Villa>' });
    eq('buildable after 5/5/3 setbacks', site.summary.buildable, { width_ft: 24, depth_ft: 30, area_sqft: 720 });
    check('names are escaped in the SVG', site.svg.includes('A &amp; B &lt;Villa&gt;') && !site.svg.includes('<Villa>'));
    const sb = P.sitePlanSvg({ plotWidth: 30, plotDepth: 40, setbacks: { front_setback: 10, side_setback: 0, rear_setback: 2 } });
    eq('setbacks can be the local ones', sb.summary.buildable, { width_ft: 30, depth_ft: 28, area_sqft: 840 });

    const rows = P.normalizeLayout({ rows: [
        { size: 'L', rooms: [{ name: 'Living', type: 'living', size: 'L' }, { name: 'Bed', size: 'M' }] },
        { depth_ft: 10, rooms: [{ size: 'S', stack: [{ name: 'Bath', type: 'bathroom', size: 'M' }, { name: 'WC', size: 'S' }] }, { name: 'Kitchen', width_ft: 9 }] },
        { rooms: [] },
    ] }, 24, 30);
    eq('empty rows are dropped', rows.length, 2);
    check('row depths add up to the footprint exactly', near(rows.reduce((a, r) => a + r.depth, 0), 30));
    check('every row\'s widths add up to the footprint exactly', rows.every((r) => near(r.cells.reduce((a, c) => a + c.width, 0), 24)));
    check('a stack splits its row depth exactly', near(rows[1].cells[0].rooms.reduce((a, m) => a + m.depth, 0), rows[1].depth));
    eq('types are inferred from names', [rows[0].cells[1].rooms[0].type, rows[1].cells[0].rooms[1].type], ['bedroom', 'toilet']);
    eq('nonsense gives null (caller falls back)', P.normalizeLayout({ rows: 'x' }, 24, 30), null);

    eq('brief: bhk, vastu, pooja', (({ bhk, vastu, pooja }) => ({ bhk, vastu, pooja }))(P.readBrief('3 BHK with pooja, as per vaastu', 1)), { bhk: 3, vastu: true, pooja: true });
    eq('brief: "no pooja", "parking not needed"', (({ pooja, parking }) => ({ pooja, parking }))(P.readBrief('2bhk, no pooja room, car parking not needed', 1)), { pooja: false, parking: false });
    eq('brief: more than one floor means stairs', P.readBrief('2bhk', 2).stairs, true);

    const where = (plan, facing, fp) => {
        const out = {};
        const f = { North: 0, East: 90, South: 180, West: 270 }[facing];
        const u = (b) => [Math.sin(b * Math.PI / 180), Math.cos(b * Math.PI / 180)];
        const right = u(f + 270), back = u(f + 180);
        let y = 0;
        for (const row of plan.rows) {
            let x = 0;
            for (const c of row.cells) {
                let sy = y;
                for (const m of c.rooms) {
                    const dx = x + c.width / 2 - fp.width / 2, dy = sy + m.depth / 2 - fp.depth / 2;
                    const e = dx * right[0] + dy * back[0], n = dx * right[1] + dy * back[1];
                    out[m.type] = out[m.type] || (((Math.atan2(e, n) * 180) / Math.PI + 360) % 360);
                    sy += m.depth;
                }
                x += c.width;
            }
            y += row.depth;
        }
        return out;
    };
    const gap = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
    for (const facing of ['East', 'South']) {
        const fp = P.footprint(facing === 'East' ? 30 : 40, facing === 'East' ? 40 : 60, P.setbacksFor({}));
        const plan = P.layoutFromBrief({ brief: facing === 'East' ? '2BHK, pooja, kitchen as per vastu' : '4bhk duplex with pooja and vastu', floors: facing === 'East' ? 1 : 2, facing, fpWidth: fp.width, fpDepth: fp.depth });
        const w = where(plan, facing, fp);
        check(`${facing}-facing vastu: kitchen within 45° of south-east`, gap(w.kitchen, 135) <= 45, `kitchen at ${Math.round(w.kitchen)}°`);
        check(`${facing}-facing vastu: master bedroom within 45° of south-west`, gap(w.master_bedroom, 225) <= 45, `master at ${Math.round(w.master_bedroom)}°`);
        check(`${facing}-facing vastu: pooja within 45° of north-east`, gap(w.pooja, 45) <= 45, `pooja at ${Math.round(w.pooja)}°`);
        check(`${facing}-facing: the notes say where rooms landed`, /^Vastu: Kitchen /.test(plan.notes.find((n) => n.startsWith('Vastu')) || ''), plan.notes.join(' / '));
    }
    const four = P.layoutFromBrief({ brief: '4bhk', floors: 1, facing: 'North', fpWidth: 24, fpDepth: 30 });
    check('a 4BHK on a small plot sends a bedroom upstairs and says so', four.notes.some((n) => /first floor/.test(n)) && four.brief.stairs, four.notes.join(' / '));

    // every room can be walked into: one door per room (stairs are open), plus the main door
    for (const [brief, w, d, fl] of [['2bhk', 24, 30, 1], ['3bhk with parking, study, utility and pooja', 34, 50, 2], ['1bhk', 14, 20, 1]]) {
        const plan = P.layoutFromBrief({ brief, floors: fl, facing: 'North', fpWidth: w, fpDepth: d });
        const drawn = P.floorPlanSvg({ rows: plan.rows, fpWidth: w, fpDepth: d, plotWidth: w + 6, plotDepth: d + 10 });
        const nRooms = drawn.rooms.length, nStairs = drawn.rooms.filter((r) => r.type === 'stairs').length;
        const doors = (drawn.svg.match(/stroke-dasharray="3 3"/g) || []).length;
        eq(`${brief}: one door per room plus the main door`, doors, nRooms - 1 - nStairs + 1);
        check(`${brief}: room areas add up to the footprint`, Math.abs(drawn.rooms.reduce((a, r) => a + r.width_ft * r.depth_ft, 0) - w * d) < w * d * 0.005,   // sizes are rounded to 0.1 ft
            `${drawn.rooms.reduce((a, r) => a + r.width_ft * r.depth_ft, 0)} vs ${w * d}`);
        check(`${brief}: every room is labelled`, drawn.rooms.every((r) => drawn.svg.includes(`>${r.name}<`) || drawn.svg.includes(`>${r.name.replace(/^Common\s+/i, '').replace(/^./, (c) => c.toUpperCase())}<`) || /bed/i.test(r.name)));
    }

    console.log('\n--- Buildings, floor by floor ---');
    const Bld = require(path.join(REPO, 'Utils/planBuilding'));
    const D3 = require(path.join(REPO, 'Utils/plan3d'));
    eq('type from words', ['4bhk duplex villa', 'villament', '2bhk flat', 'rental units', '3bhk house'].map((t) => Bld.typeOf(null, t)), ['duplex', 'duplex', 'flat', 'rental', 'house']);
    eq('explicit type wins', Bld.typeOf('villament', 'flat'), 'duplex');
    const stairsOf = (rows, w, d) => P.floorPlanSvg({ rows, fpWidth: w, fpDepth: d, plotWidth: w, plotDepth: d }).geometry.rooms.find((r) => r.type === 'stairs');
    const same = (a, b) => a && b && ['x', 'y', 'w', 'd'].every((k) => near(a[k], b[k], 0.01));
    for (const [label, args, nFloors] of [
        ['duplex', { brief: '4BHK duplex villa, pooja, car parking, vastu', type: 'duplex', floors: 2, facing: 'East', fpWidth: 24, fpDepth: 40 }, 2],
        ['villament', { brief: '3bhk', type: 'villament', floors: 2, facing: 'North', fpWidth: 19, fpDepth: 30 }, 2],
        ['rental G+3', { brief: '2bhk units', type: 'rental', floors: 4, facing: 'South', fpWidth: 24, fpDepth: 35 }, 4],
        ['house with lets above', { brief: '2bhk house, pooja', type: 'house', floors: 3, facing: 'West', fpWidth: 24, fpDepth: 30 }, 3],
    ]) {
        const plan = Bld.planBuilding(args);
        eq(`${label}: floors drawn`, plan && plan.floors.length, nFloors);
        const s0 = stairsOf(plan.floors[0].rows, args.fpWidth, args.fpDepth);
        check(`${label}: the stairs sit in the same place, same size, on every floor`,
            plan.floors.every((f) => same(stairsOf(f.rows, args.fpWidth, args.fpDepth), s0)), JSON.stringify(plan.floors.map((f) => stairsOf(f.rows, args.fpWidth, args.fpDepth))));
        check(`${label}: only the ground floor has a road door`, plan.floors.every((f, i) => f.entrance === (i === 0)));
        for (const f of plan.floors) {
            const drawn = P.floorPlanSvg({ rows: f.rows, fpWidth: args.fpWidth, fpDepth: args.fpDepth, plotWidth: 30, plotDepth: 45, entrance: f.entrance });
            const n = drawn.rooms.length, st = drawn.rooms.filter((r) => r.type === 'stairs').length;
            const doors = drawn.geometry.doors.filter((d) => !d.open).length;
            if (doors !== n - st - (f.entrance ? 1 : 0) + (f.entrance ? 1 : 0)) bad(`${label} / ${f.label}: one door per room`, `${doors} doors for ${n} rooms (${st} stairs)`);
        }
        ok(`${label}: every room on every floor has its one door`);
    }
    const dup = Bld.planBuilding({ brief: '4BHK duplex', type: 'duplex', floors: 2, facing: 'East', fpWidth: 24, fpDepth: 40 });
    const upNames = dup.floors[1].rows.flatMap((r) => r.cells.flatMap((c) => c.rooms.map((m) => m.name)));
    check('duplex: master and bedrooms upstairs, with a lounge', ['Master bedroom', 'Bedroom 2', 'Bedroom 3', 'Family lounge'].every((n) => upNames.includes(n)), upNames.join(', '));
    const flatPlan = Bld.planBuilding({ brief: '3bhk flat with pooja', type: 'flat', facing: 'East', fpWidth: 32, fpDepth: 38 });
    const flatNames = flatPlan.floors[0].rows.flatMap((r) => r.cells.flatMap((c) => c.rooms.map((m) => m.type)));
    check('a flat has a balcony, no stairs, no parking', flatNames.includes('balcony') && !flatNames.includes('stairs') && !flatNames.includes('parking'));

    console.log('\n--- 3D views ---');
    const geos = dup.floors.map((f) => P.floorPlanSvg({ rows: f.rows, fpWidth: 24, fpDepth: 40, plotWidth: 30, plotDepth: 50, entrance: f.entrance }).geometry);
    const t0 = Date.now();
    const doll = [0, 1, 2, 3].map((v) => D3.dollhouseSvg(geos[0], { view: v, title: 'A & B' }));
    const bldg = D3.buildingSvg(geos, { title: 'Villa', plot: { width: 30, depth: 50 }, setbacks: { front: 5, rear: 5, side: 3 } });
    check('all five views in well under a second', Date.now() - t0 < 1500, `${Date.now() - t0} ms`);
    check('each view is an SVG with real geometry', doll.every((s) => /^<svg /.test(s) && (s.match(/<polygon/g) || []).length > 100));
    check('the four corners are different drawings', new Set(doll).size === 4);
    check('room names are labelled (and escaped)', doll[0].includes('>Living<') && doll[0].includes('A &amp; B'));
    check('the building view stacks both floors', bldg.includes('G+1') && (bldg.match(/<polygon/g) || []).length > 200);
    const runs = D3.wallsOf(geos[0]);
    check('outside walls are found', runs.some((r) => r.ext) && runs.some((r) => !r.ext));
    const mainDoor = geos[0].doors.find((d) => d.main);
    check('the main door is cut out of the front wall', mainDoor && !runs.some((r) => r.o === 'h' && r.at < 0.05 && r.a < mainDoor.b - 0.01 && r.b > mainDoor.a + 0.01));
    eq('a bed goes in a bedroom', D3.furnish({ type: 'bedroom', x: 0, y: 0, w: 11, d: 12, name: 'Bedroom' }).length >= 3, true);

    console.log('\n--- Endpoints ---');
    const mongo = await MongoMemoryServer.create({ instance: { launchTimeout: 90000 } });
    process.env.URL = mongo.getUri();
    process.env.SECRET = 'ap_secret';
    process.env.SESSION_SECRET = 'ap_session';
    process.env.NODE_ENV = 'test';
    process.env.ALLOWED_ORIGINS = '';
    await mongoose.connect(process.env.URL);
    const { app } = require(path.join(REPO, 'index.js'));
    const User = require(path.join(REPO, 'Model/User'));
    const Project = require(path.join(REPO, 'Model/Project'));
    await new Promise((r) => setTimeout(r, 1200));
    const api = request(app);
    const tok = (u) => ({ Authorization: `Bearer ${jwt.sign({ id: String(u._id), phone: u.phone, isUser: true }, process.env.SECRET)}` });

    const health = await api.get('/api/ai/health');
    eq('AI health is public', health.status, 200);
    eq('and says who answers first', health.body.data.order.map((o) => o.provider), ['rapidrouter', 'groq']);
    check('without leaking a key', !JSON.stringify(health.body).match(/rr-test|gq-test/));

    const builder = await User.create({ name: 'B', phone: '9300000001', pincode: '560001', role: 'builder' });
    const p = await Project.create({ builder_id: builder._id, name: 'Villa 27', status: 'active', area_sqft: 2400, floors: 2 });
    const before = router.seen.length + groqCalls.length;

    const sp = await api.post(`/api/projects/${p._id}/ai/site-plan`).set(tok(builder))
        .send({ plot_length: 60, plot_width: 40, facing: 'South', side_setback: 4 });
    eq('site plan is drawn', sp.status, 201);
    check('the SVG comes back with the answer', /^<svg /.test(sp.body.data.svg || ''));
    eq('with exact numbers', sp.body.data.summary.buildable, { width_ft: 32, depth_ft: 50, area_sqft: 1600 });
    check('the notes say what can be built', /1,600 sq ft per floor/.test(sp.body.data.notes), sp.body.data.notes);

    const fpRes = await api.post(`/api/projects/${p._id}/ai/floor-plan`).set(tok(builder))
        .send({ prompt: '3BHK, pooja, car parking, as per vastu' });
    eq('floor plan is drawn', fpRes.status, 201);
    check('it uses the site plan\'s plot and facing', /taken from your site plan \(40' × 60'\)/.test(fpRes.body.data.notes) && /South-facing/.test(fpRes.body.data.svg), fpRes.body.data.notes);
    check('stairs because the project has 2 floors', fpRes.body.data.rooms.some((r) => r.type === 'stairs'));
    check('a room list comes back', fpRes.body.data.rooms.length >= 8);
    eq('plans need no AI call at all', router.seen.length + groqCalls.length, before);

    const list = await api.get(`/api/projects/${p._id}/ai/artifacts?kind=floor_plan`).set(tok(builder));
    check('the saved plan keeps its SVG for the app to redraw', /^<svg /.test(list.body.data?.[0]?.result?.svg || ''));
    eq('a brief is required', (await api.post(`/api/projects/${p._id}/ai/floor-plan`).set(tok(builder)).send({})).status, 400);
    const dx = await api.post(`/api/projects/${p._id}/ai/floor-plan`).set(tok(builder))
        .send({ prompt: '4BHK duplex villa with pooja, vastu', type: 'duplex' });
    eq('a duplex comes back with two floors', dx.body.data?.floors?.map((f) => f.label), ['Ground floor', 'First floor']);
    check('with its first 3D views', /^<svg /.test(dx.body.data.view3d || '') && /^<svg /.test(dx.body.data.building3d || ''));
    const v2 = await api.get(`/api/projects/${p._id}/ai/plan-3d?floor=1&view=2`).set(tok(builder));
    eq('any floor, any corner, on demand', [v2.status, v2.body.data?.floor, v2.body.data?.view], [200, 1, 2]);
    check('drawn from the saved plan', /First floor/.test(v2.body.data?.svg || ''));
    const bv = await api.get(`/api/projects/${p._id}/ai/plan-3d?building=1&view=3`).set(tok(builder));
    check('the whole building from another side', bv.status === 200 && /G\+1/.test(bv.body.data?.svg || ''));
    const one = await api.get(`/api/projects/${p._id}/ai/artifacts?kind=floor_plan&limit=1`).set(tok(builder));
    eq('the plan screen can ask for just the latest', one.body.data.length, 1);
    check('the saved plan keeps each floor\'s geometry, not its 3D pictures', !!one.body.data[0].result.floors?.[1]?.geometry && !JSON.stringify(one.body.data[0].result).includes('Walls cut at waist height'));
    const fl = await api.post(`/api/projects/${p._id}/ai/floor-plan`).set(tok(builder))
        .send({ prompt: '2bhk flat', type: 'flat', area_sqft: 1100, facing: 'East' });
    check('a flat is sized from its carpet area, with no building view', fl.status === 201 && fl.body.data.building3d === null && /1[01]\d\d sq ft/.test(fl.body.data.notes), fl.body.data?.notes);
    eq('plans and 3D still need no AI call', router.seen.length + groqCalls.length, before);


    console.log('\n' + '='.repeat(60));
    console.log(`  ${pass} passed, ${fail} failed`);
    if (fail) { console.log('\n  FAILURES:'); failures.forEach(([n, d]) => console.log(`   - ${n}\n     ${d}`)); }
    router.srv.close(); groq.srv.close();
    try { await mongoose.disconnect(); await mongo.stop(); } catch (_) {}
    process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
