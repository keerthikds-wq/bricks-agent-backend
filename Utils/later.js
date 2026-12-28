/**
 * A package loaded the first time it is used, not when the server starts.
 *
 * The host puts this server to sleep when it is quiet and starts it afresh for the next
 * builder, on a small share of a processor, with that builder waiting. Every file read at
 * start is part of their wait. The picture store, push, email, payments and the like are
 * about a third of the work of starting, and opening the app needs none of them.
 *
 *   const cloudinary = later(() => require("cloudinary").v2);
 */
module.exports = (load) => {
    let it;
    const get = () => (it === undefined ? (it = load()) : it);
    return new Proxy({}, {
        get(_, k) { const m = get(), v = m[k]; return typeof v === "function" && !v.prototype ? v.bind(m) : v; },
        set(_, k, v) { get()[k] = v; return true; },
        has: (_, k) => k in get(),
    });
};
