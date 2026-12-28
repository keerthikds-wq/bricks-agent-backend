/**
 * What stands in the rooms: where it goes (layout), its plan symbol (draw), and its solids for
 * the cutaway view (sheets/axo). Only to show that a room works; nothing here is measured from.
 */
const U = require("../model/units");
const { box, hits, grow, inside } = require("../model/geom");
const { C, L } = require("../drawing/sheet");
const { vehicles } = require("../../Utils/parkingBays");
const IN = (v) => U.inch(v);

/**
 * keep = boxes nothing may stand in. Each piece: { kind, room, b, side, extra } where side is the
 * wall behind it (b, t, l, r) and `extra` marks what may be left out to make room for a label.
 */
function layout(rooms, cols, doors, swingOf, more = []) {
    const keep = [...cols.map((c) => grow(c, IN(1))), ...doors.map((d) => { const s = swingOf(d); return s ? s.b : null; }).filter(Boolean), ...doors.map((d) => grow(d, IN(d.swing === "open" ? 18 : 14))), ...more], out = [];
    const free = (b, r) => inside(b, r) && !keep.some((k) => hits(k, b));
    const add = (kind, room, b, side, o = {}) => { keep.push(o.pad ? grow(b, IN(o.pad)) : b); const p = { kind, room, b, side, ...o }; out.push(p); return p; };
    // against a wall: w along it, d out from it
    const put = (kind, r, w, d, sides, o = {}) => {
        for (const side of sides) {
            const along = side === "b" || side === "t", LL = along ? r.x1 - r.x0 : r.y1 - r.y0, DD = along ? r.y1 - r.y0 : r.x1 - r.x0;
            if (LL < w || DD < d + IN(o.walk ?? 18)) continue;
            for (const at of o.corner ? [0, LL - w] : [(LL - w) / 2, 0, LL - w, (LL - w) / 4, (3 * (LL - w)) / 4]) {
                const a = Math.round(at), b = side === "b" ? box(r.x0 + a, r.y0, r.x0 + a + w, r.y0 + d) : side === "t" ? box(r.x0 + a, r.y1 - d, r.x0 + a + w, r.y1) : side === "l" ? box(r.x0, r.y0 + a, r.x0 + d, r.y0 + a + w) : box(r.x1 - d, r.y0 + a, r.x1, r.y0 + a + w);
                if (free(b, r)) return add(kind, r, b, side, o);
            }
        }
        return null;
    };
    const facing = { l: "r", r: "l", t: "b", b: "t" };
    /** Standing free in the room, tried from the middle outwards. */
    const stand = (kind, r, sizes, clear, o = {}) => {
        const [cx, cy] = o.at || [(r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2];
        for (const [w, d] of sizes) {
            const tries = [];
            for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) tries.push([(r.x0 + r.x1) / 2 + ((r.x1 - r.x0 - w) / 2) * (i / 5), (r.y0 + r.y1) / 2 + ((r.y1 - r.y0 - d) / 2) * (j / 5)]);
            tries.sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy));
            for (const [x, y] of tries) { const b = box(Math.round(x - w / 2), Math.round(y - d / 2), Math.round(x + w / 2), Math.round(y + d / 2)); if (free(grow(b, IN(clear)), r)) return add(kind, r, b, w >= d ? "b" : "l", { ...o, pad: clear }); }
        }
        return null;
    };
    for (const r of rooms) {
        const t = r.type, w = r.x1 - r.x0, d = r.y1 - r.y0, big = Math.min(w, d) > IN(106), both = /dining/i.test(r.name) && /living|hall/i.test(r.name);
        if (/bedroom/.test(t)) {
            const bed = put("bed", r, IN(w * d > IN(120) * IN(120) ? 66 : 48), IN(78), ["l", "r", "t", "b"]);
            put("wardrobe", r, IN(72), IN(24), ["t", "b", "r", "l"], { corner: true, walk: 24 }) || put("wardrobe", r, IN(48), IN(24), ["t", "b", "r", "l"], { corner: true, walk: 24 });
            if (bed) for (const s of [-1, 1]) { const hz = bed.side === "l" || bed.side === "r", b = bed.b, q = IN(17), n = hz ? box(bed.side === "l" ? b.x0 : b.x1 - q, s < 0 ? b.y0 - q - IN(2) : b.y1 + IN(2), bed.side === "l" ? b.x0 + q : b.x1, s < 0 ? b.y0 - IN(2) : b.y1 + q + IN(2)) : box(s < 0 ? b.x0 - q - IN(2) : b.x1 + IN(2), bed.side === "b" ? b.y0 : b.y1 - q, s < 0 ? b.x0 - IN(2) : b.x1 + q + IN(2), bed.side === "b" ? b.y0 + q : b.y1); if (free(n, r)) add("bedside", r, n, bed.side, { extra: 1 }); }
        } else if (t === "living" || t === "lounge") {
            const sofa = put("sofa", r, IN(80), IN(34), ["l", "r", "t", "b"], { pad: 2 }) || put("sofa", r, IN(58), IN(32), ["l", "r", "t", "b"], { pad: 2 });
            if (sofa) {
                const hz = sofa.side === "l" || sofa.side === "r", s = sofa.b, m = hz ? (s.y0 + s.y1) / 2 : (s.x0 + s.x1) / 2, g = IN(14), sg = sofa.side === "l" || sofa.side === "b" ? 1 : -1, e = sofa.side === "l" ? s.x1 : sofa.side === "r" ? s.x0 : sofa.side === "b" ? s.y1 : s.y0;
                const tb = hz ? box(e + sg * g, m - IN(20), e + sg * (g + IN(20)), m + IN(20)) : box(m - IN(20), e + sg * g, m + IN(20), e + sg * (g + IN(20)));
                if (free(tb, r)) add("table", r, tb, sofa.side, { extra: 2 });
                if (both) stand("dining", r, d >= w ? [[IN(32), IN(54)], [IN(32), IN(42)]] : [[IN(54), IN(32)], [IN(42), IN(32)]], 17, { extra: 4, at: [(r.x0 + r.x1) / 2, r.y0 + d * 0.2] });
                put("tv", r, IN(54), IN(14), [facing[sofa.side]], { extra: 1 });
                put("chair", r, IN(30), IN(30), ["t", "b", "l", "r"].filter((q) => q !== sofa.side && q !== facing[sofa.side]), { extra: 3 });
            }
        } else if (t === "dining") {
            stand("dining", r, w >= d ? [[IN(66), IN(36)], [IN(54), IN(34)], [IN(42), IN(32)]] : [[IN(36), IN(66)], [IN(34), IN(54)], [IN(32), IN(42)]], 17);
        } else if (t === "kitchen") {
            for (const side of w >= d ? ["t", "b", "r"] : ["l", "r", "t"]) {
                const LL = side === "t" || side === "b" ? w : d;
                if (put("counter", r, Math.round(LL * 0.96), IN(24), [side], { corner: true, walk: 30 }) || put("counter", r, Math.round(LL * 0.75), IN(24), [side], { corner: true, walk: 30 }) || put("counter", r, Math.round(LL * 0.55), IN(24), [side], { corner: true, walk: 30 })) break;
            }
            put("fridge", r, IN(27), IN(27), ["t", "b", "r", "l"], { corner: true, walk: 26, extra: 1 });
        } else if (t === "bathroom" || t === "toilet") {
            put("wc", r, IN(16), IN(27), ["t", "b", "r", "l"], { corner: true, walk: 12, pad: 3 });
            put("basin", r, IN(20), IN(16), ["r", "l", "t", "b"], { walk: 12, pad: 1 });
            if (t === "bathroom" && w * d > IN(48) * IN(66)) put("shower", r, IN(33), IN(33), ["t", "b"], { corner: true, walk: 14, extra: 1 });
        } else if (t === "utility" || /utility|wash/i.test(r.name)) put("washer", r, IN(24), IN(24), ["t", "b", "l", "r"], { corner: true, walk: 18, extra: 1 });
        else if (t === "pooja") put("pooja", r, Math.min(w, d, IN(40)) - IN(4), IN(16), ["t", "r", "l", "b"], { walk: 14, extra: 1 });
        else if (t === "study" || t === "office") { const k = put("desk", r, IN(48), IN(24), ["t", "r", "l", "b"], { extra: 1 }); if (!k && big) put("desk", r, IN(40), IN(22), ["t", "r", "l", "b"], { extra: 1 }); }
        else if (t === "store") put("shelf", r, Math.round(Math.max(w, d) * 0.8), IN(15), w >= d ? ["t", "b"] : ["l", "r"], { walk: 18, extra: 1 });
        else if (t === "parking" && /stilt/i.test(r.name)) {
            // the same cars the floor plan shows, between the columns
            const ft = U.toFeet, posts = cols.map((c) => ({ x: ft((c.x0 + c.x1) / 2), y: ft((c.y0 + c.y1) / 2), b: ft(c.x1 - c.x0), d: ft(c.y1 - c.y0) }));
            for (const q of vehicles({ name: r.name, type: t, x: ft(r.x0), y: ft(r.y0), w: ft(w), d: ft(d) }, posts)) {
                const m = box(U.feet(q.x - q.w / 2), U.feet(q.y - q.d / 2), U.feet(q.x + q.w / 2), U.feet(q.y + q.d / 2));
                if (inside(m, r)) add("car", r, m, "b", { pad: 2 });
            }
        } else if (t === "parking" && !/two-wheeler/i.test(r.name)) {
            const along = d >= IN(180) ? "y" : "x", [cw, cl] = [IN(70), IN(168)], n = Math.min(2, Math.floor((along === "y" ? w : d) / IN(100))), shifts = [];   // towards the walls, so the way between them stays free
            for (let a = -8; a <= 8; a++) for (let b = -4; b <= 4; b++) shifts.push([IN(a * 4), IN(b * 5)]);
            shifts.sort((p, q) => Math.hypot(...p) - Math.hypot(...q));
            for (let i = 0; i < n; i++) {
                for (const [sx, sy] of shifts) {
                const all = along === "y" ? w : d, c = n === 2 ? (i ? all - cw / 2 - IN(20) : cw / 2 + IN(20)) : all / 2, m0 = along === "y" ? box(r.x0 + c - cw / 2, (r.y0 + r.y1 - cl) / 2, r.x0 + c + cw / 2, (r.y0 + r.y1 + cl) / 2) : box((r.x0 + r.x1 - cl) / 2, r.y0 + c - cw / 2, (r.x0 + r.x1 + cl) / 2, r.y0 + c + cw / 2);
                const m = box(m0.x0 + sx, m0.y0 + sy, m0.x1 + sx, m0.y1 + sy);
                if (inside(m, r) && !keep.some((q) => hits(q, m))) { add("car", r, m, along === "y" ? "b" : "l", { pad: 14 }); break; }
                }
            }
        }
    }
    return out;
}

/** A piece's own frame: u along its wall, v out from it, both from 0. → the building's. */
function frameOf(p) {
    const { b, side } = p, along = side === "b" || side === "t", W = along ? b.x1 - b.x0 : b.y1 - b.y0, D = along ? b.y1 - b.y0 : b.x1 - b.x0;
    const P = (u, v) => (side === "b" ? [b.x0 + u, b.y0 + v] : side === "t" ? [b.x1 - u, b.y1 - v] : side === "l" ? [b.x0 + v, b.y1 - u] : [b.x1 - v, b.y0 + u]);
    return { W, D, P, R: (u0, v0, u1, v1) => box(...P(u0, v0), ...P(u1, v1)) };
}
/** The corners of a rounded rectangle, in the piece's frame. */
function round(u0, v0, u1, v1, r) {
    const rs = Array.isArray(r) ? r : [r, r, r, r], pts = [];
    [[u0, v0, 180, 1, 1], [u1, v0, 270, -1, 1], [u1, v1, 0, -1, -1], [u0, v1, 90, 1, -1]].forEach(([x, y, a0, sx, sy], i) => {
        const q = Math.min(rs[i], (u1 - u0) / 2, (v1 - v0) / 2), n = q ? 5 : 0;
        for (let k = 0; k <= n; k++) { const a = ((a0 + (n ? (90 * k) / n : 0)) * Math.PI) / 180; pts.push(q ? [x + sx * q + q * Math.cos(a), y + sy * q + q * Math.sin(a)] : [x, y]); }
    });
    return pts;
}

const F = { w: 0.13, c: "#8A7964", layer: "FURNITURE" }, H = { ...F, w: L.hair }, SOFT = "#F6F1E8", WOOD = "#EFE4D2", WET = "#EAF2F7", STEEL = "#EEF1F3";
function draw(v, p) {
    const { W, D, P, R } = frameOf(p), poly = (pts, o) => v.poly(pts.map(([a, b]) => P(a, b)), o), line = (a, b, c, d, o = H) => { const s = P(a, b), e = P(c, d); v.line(s[0], s[1], e[0], e[1], o); }, i = IN;
    const rr = (u0, v0, u1, v1, r, o) => poly(round(u0, v0, u1, v1, r), o), dot = (a, b, r, o) => { const q = P(a, b); v.circle(q[0], q[1], r, o); };
    switch (p.kind) {
        case "bed": {
            rr(0, 0, W, D, i(2), { ...F, fill: SOFT }); line(0, i(3), W, i(3));
            const n = W > i(56) ? 2 : 1, w = (W - i(4) * (n + 1)) / n;
            for (let k = 0; k < n; k++) rr(i(4) + k * (w + i(4)), i(6), i(4) + k * (w + i(4)) + w, i(20), i(3), { ...H, fill: "#FFFFFF" });
            poly([[0, i(27)], [W, i(27)], [W, D], [0, D]], { ...H, fill: WOOD }); poly([[W, i(27)], [W, i(45)], [W - i(20), i(27)]], { ...H, fill: SOFT });
            break;
        }
        case "bedside": rr(0, 0, W, D, i(1), { ...F, fill: WOOD }); dot(W / 2, D / 2, i(4), H); break;
        case "wardrobe": {
            rr(0, 0, W, D, 0, { ...F, fill: WOOD }); line(0, D - i(2), W, D - i(2)); line(W / 2, 0, W / 2, D); line(i(2), D / 2, W - i(2), D / 2);
            for (let a = i(6); a < W - i(3); a += i(6)) if (Math.abs(a - W / 2) > i(2)) line(a - i(1.5), i(5), a + i(1.5), D - i(6)); break;
        }
        case "sofa": {
            const n = W > i(70) ? 3 : 2, arm = i(6), w = (W - 2 * arm) / n;
            rr(0, 0, W, D, i(4), { ...F, fill: SOFT }); line(arm, i(9), W - arm, i(9)); line(arm, i(2), arm, D); line(W - arm, i(2), W - arm, D);
            for (let k = 0; k < n; k++) rr(arm + k * w + i(0.7), i(9.7), arm + (k + 1) * w - i(0.7), D - i(1), i(2.5), { ...H, fill: "#FFFFFF" }); break;
        }
        case "chair": rr(0, 0, W, D, i(4), { ...F, fill: SOFT }); rr(i(5), i(7), W - i(5), D - i(1), i(3), { ...H, fill: "#FFFFFF" }); break;
        case "table": rr(0, 0, W, D, i(3), { ...F, fill: WOOD }); rr(i(2), i(2), W - i(2), D - i(2), i(2), H); break;
        case "tv": rr(0, 0, W, D, i(1), { ...F, fill: WOOD }); poly([[i(6), i(4)], [W - i(6), i(4)], [W - i(8), i(7)], [i(8), i(7)]], { ...H, fill: "#5B6470" }); break;
        case "dining": {
            const n = W >= i(52) ? 2 : 1;
            for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const c = (W * (k + 0.5)) / n; rr(c - i(8.5), s < 0 ? -i(13) : D - i(3), c + i(8.5), s < 0 ? i(3) : D + i(13), i(4), { ...H, fill: SOFT }); }
            rr(0, 0, W, D, i(4), { ...F, fill: WOOD }); break;
        }
        case "counter": {
            rr(0, 0, W, D, 0, { ...F, fill: STEEL }); line(0, i(1), W, i(1));
            const hob = W * (W > i(80) ? 0.3 : 0.27), sink = W * (W > i(80) ? 0.72 : 0.72);
            rr(hob - i(14), i(3), hob + i(14), D - i(3), i(1.5), { ...F, fill: "#FFFFFF" });
            for (const a of [-7, 7]) for (const [q, z] of [[i(3.8), 0], [i(1.8), 0]]) dot(hob + i(a), D / 2 + z, q, H);
            rr(sink - i(11), i(4), sink + i(11), D - i(3), i(3), { ...F, fill: WET }); dot(sink, D / 2 + i(1), i(1.2), H); line(sink, i(2), sink, i(8), F); break;
        }
        case "fridge": rr(0, 0, W, D, i(2), { ...F, fill: "#FFFFFF" }); line(0, D - i(3), W, D - i(3)); line(i(4), D - i(1.5), i(12), D - i(1.5), F); break;
        case "wc": {
            rr(0, 0, W, i(7), i(1.5), { ...F, fill: "#FFFFFF" }); const e = [], g = []; for (let k = 0; k < 24; k++) { const a = (k * Math.PI) / 12; e.push([W / 2 + i(7) * Math.cos(a), i(17) + i(10) * Math.sin(a)]); g.push([W / 2 + i(4.6) * Math.cos(a), i(17.5) + i(7) * Math.sin(a)]); }
            poly(e, { ...F, fill: "#FFFFFF" }); poly(g, H); break;
        }
        case "basin": rr(0, 0, W, D, [0, 0, i(5), i(5)], { ...F, fill: "#FFFFFF" }); { const e = []; for (let k = 0; k < 20; k++) { const a = (k * Math.PI) / 10; e.push([W / 2 + i(7) * Math.cos(a), D * 0.56 + i(5) * Math.sin(a)]); } poly(e, { ...H, fill: WET }); } line(W / 2, i(1), W / 2, i(5), F); break;
        case "shower": rr(0, 0, W, D, 0, { ...H, dash: [1, 0.6], fill: WET }); for (const [a, b, c, d] of [[0, 0, W, D], [W, 0, 0, D]]) line(a, b, c, d); dot(W / 2, D / 2, i(2), { ...H, fill: "#FFFFFF" }); break;
        case "washer": rr(0, 0, W, D, i(2), { ...F, fill: "#FFFFFF" }); dot(W / 2, D / 2 + i(1), i(8), H); dot(W / 2, D / 2 + i(1), i(5), H); break;
        case "pooja": rr(0, 0, W, D, 0, { ...F, fill: WOOD }); rr(i(4), i(3), W - i(4), D - i(4), 0, H); break;
        case "desk": rr(0, 0, W, D, i(1), { ...F, fill: WOOD }); rr(W / 2 - i(9), D - i(4), W / 2 + i(9), D + i(12), i(4), { ...H, fill: SOFT }); break;
        case "shelf": rr(0, 0, W, D, 0, { ...F, fill: WOOD }); for (let k = 1; k < 4; k++) line((W * k) / 4, 0, (W * k) / 4, D); break;
        case "car": {
            // seen from above, nose at the road
            for (const s of [0, 1]) rr(s ? W - i(1) : -i(5), i(50), s ? W + i(5) : i(1), i(56), i(2), { ...H, fill: "#FFFFFF" });
            rr(0, 0, W, D, [i(18), i(18), i(12), i(12)], { ...F, w: 0.2, fill: "#F2F4F6" });
            poly([[i(8), i(60)], [W / 2, i(50)], [W - i(8), i(60)], [W - i(12), i(74)], [i(12), i(74)]], { ...H, fill: "#C9D3DC" });
            rr(i(12), i(76), W - i(12), D - i(38), i(5), { ...H, fill: "#FFFFFF" });
            poly([[i(13), D - i(36)], [W - i(13), D - i(36)], [W - i(9), D - i(20)], [i(9), D - i(20)]], { ...H, fill: "#C9D3DC" });
            for (const s of [i(6), W - i(6)]) { line(s, i(66), s + (s < W / 2 ? i(3) : -i(3)), D - i(30)); }
            line(i(14), i(12), i(20), i(46)); line(W - i(14), i(12), W - i(20), i(46)); break;
        }
    }
}
/** The boxes a piece is made of, with heights in building units, for the cutaway. */
function solids(p) {
    const { W, D, R } = frameOf(p), i = IN, B = (u0, v0, u1, v1, z0, z1, c) => ({ ...R(u0, v0, u1, v1), z0: i(z0), z1: i(z1), c });
    const wood = "#D9BE97", soft = "#E9E1D3", white = "#F7F7F5", cloth = "#C9D2DB";
    switch (p.kind) {
        case "bed": return [B(0, 0, W, i(3), 0, 36, wood), B(0, i(3), W, D, 0, 12, wood), B(i(1), i(3), W - i(1), D - i(1), 12, 20, white), B(i(5), i(5), W - i(5), i(18), 20, 24, soft), B(i(1), i(27), W - i(1), D - i(1), 20, 21, cloth)];
        case "bedside": return [B(0, 0, W, D, 0, 20, wood)];
        case "wardrobe": return [B(0, 0, W, D, 0, 46, wood)];
        case "sofa": return [B(0, 0, W, i(9), 0, 32, cloth), B(0, i(9), i(6), D, 0, 24, cloth), B(W - i(6), i(9), W, D, 0, 24, cloth), B(i(6), i(9), W - i(6), D, 0, 17, "#DCE3E9")];
        case "chair": return [B(0, 0, W, i(7), 0, 32, cloth), B(0, i(7), W, D, 0, 17, "#DCE3E9")];
        case "table": return [B(0, 0, W, D, 0, 16, wood)];
        case "tv": return [B(0, 0, W, D, 0, 18, wood), B(i(6), i(4), W - i(6), i(6), 18, 44, "#4A525D")];
        case "dining": { const n = W >= i(52) ? 2 : 1, out = []; for (const s of [0, 1]) for (let k = 0; k < n; k++) { const c = (W * (k + 0.5)) / n; out.push(B(c - i(8), s ? D + i(1) : -i(13), c + i(8), s ? D + i(13) : -i(1), 0, 18, soft)); } return [...out, B(0, 0, W, D, 0, 30, wood)]; }
        case "counter": return [B(0, 0, W, D, 0, 32, white), B(0, 0, W, D, 32, 34, "#6B737E"), B(W * 0.3 - i(13), i(4), W * 0.3 + i(13), D - i(4), 34, 36, "#3A414B"), B(W * 0.72 - i(10), i(5), W * 0.72 + i(10), D - i(4), 34, 34.6, "#BFD3E0")];
        case "fridge": return [B(0, 0, W, D, 0, 46, "#E3E7EA")];
        case "wc": return [B(0, 0, W, i(7), 0, 30, white), B(i(2), i(7), W - i(2), D, 0, 16, white)];
        case "basin": return [B(0, 0, W, D, 0, 33, white)];
        case "shower": return [B(0, 0, W, D, 0, 1.5, "#CFE0EA")];
        case "washer": return [B(0, 0, W, D, 0, 34, white)];
        case "pooja": return [B(0, 0, W, D, 0, 30, wood)];
        case "desk": return [B(0, 0, W, D, 0, 30, wood), B(W / 2 - i(8), D + i(1), W / 2 + i(8), D + i(12), 0, 18, soft)];
        case "shelf": return [B(0, 0, W, D, 0, 46, wood)];
        case "car": return [B(i(4), i(4), W - i(4), D - i(4), 3, 11, "#4A525D"), B(i(1), 0, W - i(1), D, 11, 29, "#D3DAE1"), { ...B(i(5), i(50), W - i(5), D - i(16), 29, 46, "#7F93A5"), t: { ...R(i(12), i(74), W - i(12), D - i(34)), c: "#DEE4E9" } }];
    }
    return [];
}
module.exports = { layout, draw, solids, frameOf, round };
