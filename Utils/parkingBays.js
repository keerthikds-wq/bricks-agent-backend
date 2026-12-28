/**
 * Where the vehicles stand under a building on stilts: the plan, the 3D and the notes all ask
 * here, so they always show and say the same number.
 * A car only stands where no column does and it can drive straight out; the columns come with the
 * room (`columns`, or the second argument): [{ x, y, b, d }] centres and sizes in feet.
 * → [{ k: "car" | "scooter", x, y, w, d, across }] centres in feet; `across`: parked along x.
 */
const isTwoWheeler = (r) => r.type === "parking" && /two-wheeler/i.test(r.name);
const isStiltBay = (r) => r.type === "parking" && /stilt/i.test(r.name);
const r2 = (v) => Math.round(v * 100) / 100;
const CAR = { w: 5.7, d: 13.2 }, BIKE = { w: 2.2, d: 5.9, bay: 3 };

function vehicles(r, columns = r.columns || []) {
    const y0 = r.y !== undefined ? r.y : r.z, out = [];
    if (isTwoWheeler(r)) {
        const across = r.w <= r.d, run = across ? r.d : r.w, deep = across ? r.w : r.d;
        if (deep < BIKE.d + 0.6) return out;
        for (let i = 0, n = Math.floor((run - 0.6) / BIKE.bay); i < n; i++) {
            const at = 0.3 + ((run - 0.6) * (i + 0.5)) / n;
            out.push({ k: "scooter", x: r2(across ? r.x + r.w / 2 : r.x + at), y: r2(across ? y0 + at : y0 + r.d / 2), w: BIKE.w, d: BIKE.d, across });
        }
        return out;
    }
    if (!isStiltBay(r) || r.w < 7.5) return out;
    const clear = (x0, x1, y0, y1) => !columns.some((c) => c.x + c.b / 2 > x0 - 0.25 && c.x - c.b / 2 < x1 + 0.25 && c.y + c.d / 2 > y0 && c.y - c.d / 2 < y1);
    // lanes from the road back: each as many cars deep as it goes before a column or the end
    const lanes = [];
    for (let x = r.x + 0.5; x + CAR.w <= r.x + r.w - 0.5 + 1e-6; x = r2(x + 0.25)) {
        let n = 0;
        while (0.6 + (n + 1) * CAR.d + n * 1.2 <= r.d - 0.1 && clear(x, x + CAR.w, y0, y0 + 0.6 + (n + 1) * CAR.d + n * 1.2)) n++;
        if (n) lanes.push({ x, n });
    }
    // the most cars with room to open a door between them; then spread out
    let best = [];
    const count = (l) => l.reduce((t, q) => t + q.n, 0), GAP = 1.6;
    const edge = (l) => Math.min(l[0].x - r.x, r.x + r.w - l[l.length - 1].x - CAR.w, ...l.slice(1).map((q, i) => q.x - l[i].x - CAR.w));
    const take = (l, from) => {
        if (l.length && (count(l) > count(best) || (count(l) === count(best) && edge(l) > edge(best) + 0.01))) best = l;
        if (l.length < 4) for (let i = from; i < lanes.length; i++) if (!l.length || lanes[i].x - l[l.length - 1].x >= CAR.w + GAP - 1e-6) take([...l, lanes[i]], i + 1);
    };
    take([], 0);
    for (const q of best) for (let j = 0; j < q.n; j++) out.push({ k: "car", x: r2(q.x + CAR.w / 2), y: r2(y0 + 0.6 + CAR.d / 2 + j * (CAR.d + 1.2)), w: CAR.w, d: CAR.d, across: false });
    return out;
}
module.exports = { vehicles, isTwoWheeler, isStiltBay };
