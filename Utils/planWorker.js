/**
 * Planning a floor plan off the main thread. The search tries thousands of layouts and
 * takes seconds; run in the server's own thread it stops every other request meanwhile.
 *
 *   planInWorker(args) → the same result as planBuilding(args)
 *
 * One plan at a time per worker, a fresh worker each time (they are rare, and it leaves
 * nothing behind). If a worker can't start or dies, the plan is made here instead.
 */
const { Worker, isMainThread, parentPort, workerData } = require("worker_threads");

if (!isMainThread && workerData && workerData.planArgs) {
    const { planBuilding } = require("./planBuilding");
    parentPort.postMessage({ planned: JSON.parse(JSON.stringify(planBuilding(workerData.planArgs) || null)) });
}

const MAX_MS = 45000;

function planInWorker(args) {
    const here = () => require("./planBuilding").planBuilding(args);
    return new Promise((resolve, reject) => {
        let done = false, timer = null;
        const finish = (fn) => { if (done) return; done = true; clearTimeout(timer); try { fn(); } catch (e) { reject(e); } };
        let w;
        try { w = new Worker(__filename, { workerData: { planArgs: args } }); } catch (e) { console.error("plan worker (planned here instead):", e.message); return finish(() => resolve(here())); }
        timer = setTimeout(() => finish(() => { w.terminate(); reject(Object.assign(new Error("This plan is taking too long — try again, or ask for fewer rooms."), { status: 503 })); }), MAX_MS);
        w.once("message", (m) => finish(() => { resolve(m.planned); w.terminate(); }));
        w.once("error", (e) => { console.error("plan worker (planned here instead):", e.message); finish(() => resolve(here())); });
        w.once("exit", (code) => { if (code) finish(() => resolve(here())); });
    });
}

module.exports = { planInWorker };
