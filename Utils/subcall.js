/**
 * Run an existing route handler in-process, as the same caller on the same project.
 *
 * "Close today" saves attendance, the daily log, steps, material and advances in one
 * go. Rather than copy each of those handlers' rules (validation, wage accrual, the
 * feed mirror, notifications), it calls them: the child request inherits everything
 * the parent's middleware attached (user, project, membership, role) and gets its own
 * params/body/query; the response is captured instead of sent.
 *
 *   const r = await subcall(collab.addDailyLog, req, { body: { work_done: "…" } });
 *   r.status // 201      r.body // the handler's JSON
 */
module.exports = function subcall(handler, req, { params = {}, body = {}, query = {} } = {}) {
    return new Promise((resolve) => {
        const child = Object.create(req);
        child.params = { ...(req.params || {}), ...params };
        child.body = body;
        child.query = query;

        let done = false;
        const finish = (status, payload) => {
            if (done) return;
            done = true;
            resolve({ status, body: payload });
        };
        const res = {
            statusCode: 200,
            status(c) { this.statusCode = c; return this; },
            json(o) { finish(this.statusCode, o); return this; },
            send(o) { finish(this.statusCode, o); return this; },
            end() { finish(this.statusCode, null); return this; },
            set() { return this; },
            setHeader() { return this; },
            type() { return this; },
        };
        Promise.resolve()
            .then(() => handler(child, res, (err) => finish(err ? 500 : 404, { message: err ? String(err.message || err) : "Not found" })))
            .catch((err) => finish(500, { message: String((err && err.message) || err) }));
    });
};
