/**
 * A 3D frame of beams and columns, solved by the stiffness method.
 *
 * Axes: x across, y back from the road, z up; kN and metres. Each floor's slab holds its
 * columns together, so all the joints of a level slide and turn in plan as one (a rigid
 * diaphragm): three movements for the level, and three for each joint (up-down, two turns).
 *
 *   const f = new Frame();
 *   f.node(id, x, y, z, { fixed, level });  f.member(id, i, j, { E, A, Iy, Iz, J });
 *   f.load(caseName, …);  f.solve();  f.forces(member, case) → { N, V, M } along it
 *
 * A member's local axis 1 runs i → j. For a beam, axis 2 is level and axis 3 is up; Iv is its
 * stiffness for up-and-down bending. For a column, Ix bends it along x, Iy along y.
 */
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const GP = [[-0.8611363115940526, 0.3478548451374538], [-0.3399810435848563, 0.6521451548625461], [0.3399810435848563, 0.6521451548625461], [0.8611363115940526, 0.3478548451374538]];

class Frame {
    constructor() { this.nodes = new Map(); this.members = new Map(); this.levels = new Map(); this.cases = new Map(); }
    node(id, x, y, z, o = {}) { this.nodes.set(id, { id, x, y, z, ...o }); }
    level(id, cx, cy) { this.levels.set(id, { id, cx, cy }); }
    member(id, i, j, sec) {
        const a = this.nodes.get(i), b = this.nodes.get(j), v = [b.x - a.x, b.y - a.y, b.z - a.z], L = Math.hypot(...v), e1 = v.map((q) => q / L);
        const up = Math.abs(e1[2]) > 0.99;
        // columns: axis 2 along x, axis 3 along y; beams: axis 3 up
        const e3 = up ? [0, 1, 0] : [0, 0, 1], e2 = [e3[1] * e1[2] - e3[2] * e1[1], e3[2] * e1[0] - e3[0] * e1[2], e3[0] * e1[1] - e3[1] * e1[0]];
        this.members.set(id, { id, i, j, L, R: [e1, e2, e3], sec, up, load: new Map() });
    }
    case(c) { if (!this.cases.has(c)) this.cases.set(c, { node: [], level: [] }); return this.cases.get(c); }
    /** Downward load on a beam: spread { a, b, w1, w2 } or point { x, P } (metres from i, kN). */
    beamLoad(c, id, l) { this.case(c); const m = this.members.get(id); if (!m.load.has(c)) m.load.set(c, []); m.load.get(c).push(l); }
    nodeLoad(c, id, Fz) { this.case(c).node.push([id, Fz]); }
    /** Push on a whole level at its centre, kN, and a twist about it, kNm. */
    levelLoad(c, id, Fx, Fy, T = 0) { this.case(c).level.push([id, Fx, Fy, T]); }

    /** Fixed-end forces of downward loads on a member: [V1, M1, V2, M2] (up, and anticlockwise in the 1-3 plane). */
    static fixedEnd(loads, L) {
        let V1 = 0, M1 = 0, V2 = 0, M2 = 0;
        const point = (x, P) => { const a = x, b = L - x; V1 += (P * b * b * (3 * a + b)) / L ** 3; V2 += (P * a * a * (a + 3 * b)) / L ** 3; M1 += (P * a * b * b) / (L * L); M2 -= (P * a * a * b) / (L * L); };
        for (const l of loads) {
            if (l.P != null) { point(l.x, l.P); continue; }
            const h = (l.b - l.a) / 2, c = (l.a + l.b) / 2;
            for (const [g, w] of GP) { const x = c + h * g; point(x, (l.w1 + ((l.w2 - l.w1) * (x - l.a)) / (l.b - l.a)) * w * h); }
        }
        return [V1, M1, V2, M2];
    }
    /** Local stiffness, 12 × 12: at each end moves 1, 2, 3 then turns about 1, 2, 3. */
    static stiffness({ E, A, I2, I3, J }, L) {
        const G = E / 2.4, k = Array.from({ length: 12 }, () => new Float64Array(12));
        const put = (i, j, v) => { k[i][j] = v; k[j][i] = v; };
        put(0, 0, (E * A) / L); put(6, 6, (E * A) / L); put(0, 6, (-E * A) / L);
        put(3, 3, (G * J) / L); put(9, 9, (G * J) / L); put(3, 9, (-G * J) / L);
        const bend = (I, d, r, s) => {     // d: move, r: turn; s: sign linking them
            const a = (12 * E * I) / L ** 3, b = (6 * E * I) / L ** 2, c = (4 * E * I) / L, e = (2 * E * I) / L;
            put(d, d, a); put(d + 6, d + 6, a); put(d, d + 6, -a);
            put(r, r, c); put(r + 6, r + 6, c); put(r, r + 6, e);
            put(d, r, s * b); put(d, r + 6, s * b); put(d + 6, r, -s * b); put(d + 6, r + 6, -s * b);
        };
        bend(I3, 1, 5, 1);                 // sideways, along 2, turns about 3
        bend(I2, 2, 4, -1);                // up and down, along 3, turns about 2
        return k;
    }
    solve() {
        // number the unknowns; a joint's own movement in terms of them
        let n = 0;
        for (const l of this.levels.values()) { l.dof = n; n += 3; }
        for (const q of this.nodes.values()) {
            if (q.fixed) { q.map = Array.from({ length: 6 }, () => []); continue; }
            if (q.level != null) {
                const l = this.levels.get(q.level), d = l.dof;
                q.map = [[[d, 1], [d + 2, -(q.y - l.cy)]], [[d + 1, 1], [d + 2, q.x - l.cx]], [[n, 1]], [[n + 1, 1]], [[n + 2, 1]], [[d + 2, 1]]];
                n += 3;
            } else { q.map = [0, 1, 2, 3, 4, 5].map((i) => [[n + i, 1]]); n += 6; }
        }
        const K = Array.from({ length: n }, () => new Float64Array(n)), cs = [...this.cases.keys()], F = cs.map(() => new Float64Array(n));
        for (const m of this.members.values()) {
            const k = Frame.stiffness(m.sec, m.L), a = this.nodes.get(m.i), b = this.nodes.get(m.j);
            // each local movement as a list of [unknown, share]
            m.T = [];
            for (const q of [a, b]) for (const off of [0, 3]) for (let r = 0; r < 3; r++) {
                const row = new Map();
                for (let g = 0; g < 3; g++) if (m.R[r][g]) for (const [d, c] of q.map[off + g]) row.set(d, (row.get(d) || 0) + m.R[r][g] * c);
                m.T.push([...row]);
            }
            m.k = k;
            for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) {
                const v = k[i][j];
                if (v) for (const [p, cp] of m.T[i]) for (const [q, cq] of m.T[j]) K[p][q] += cp * cq * v;
            }
            for (const [c, loads] of m.load) {
                // a downward load on a beam (axis 3 is up): the joints feel the opposite of the fixed ends
                const [V1, M1, V2, M2] = Frame.fixedEnd(loads, m.L), f = F[cs.indexOf(c)], fe = [[2, V1], [4, -M1], [8, V2], [10, -M2]];
                m.fe = m.fe || new Map(); m.fe.set(c, fe);
                for (const [i, v] of fe) for (const [p, cp] of m.T[i]) f[p] -= cp * v;
            }
        }
        cs.forEach((c, ci) => {
            const l = this.cases.get(c), f = F[ci];
            for (const [id, Fz] of l.node) for (const [d, s] of this.nodes.get(id).map[2]) f[d] += s * Fz;
            for (const [id, Fx, Fy, T] of l.level) { const d = this.levels.get(id).dof; f[d] += Fx; f[d + 1] += Fy; f[d + 2] += T; }
        });
        // L·D·Lᵀ, then every case
        const Dg = new Float64Array(n);
        for (let j = 0; j < n; j++) {
            const Kj = K[j];
            for (let i = 0; i < j; i++) {
                const Ki = K[i]; let s = Kj[i];
                for (let q = 0; q < i; q++) s -= Kj[q] * Ki[q];
                Kj[i] = s;                                       // still times D
            }
            let d = Kj[j];
            for (let i = 0; i < j; i++) { const v = Kj[i] / Dg[i]; d -= v * Kj[i]; Kj[i] = v; }
            if (!(d > 1e-9)) throw new Error("the frame is not stable");
            Dg[j] = d;
        }
        this.u = new Map();
        cs.forEach((c, ci) => {
            const x = F[ci];
            for (let i = 0; i < n; i++) for (let q = 0; q < i; q++) x[i] -= K[i][q] * x[q];
            for (let i = 0; i < n; i++) x[i] /= Dg[i];
            for (let i = n - 1; i >= 0; i--) for (let q = i + 1; q < n; q++) x[i] -= K[q][i] * x[q];
            this.u.set(c, x);
        });
        for (const m of this.members.values()) {
            m.end = new Map();
            for (const c of cs) {
                const u = this.u.get(c), d = m.T.map((row) => row.reduce((s, [p, cp]) => s + cp * u[p], 0)), f = m.k.map((r) => { let s = 0; for (let j = 0; j < 12; j++) s += r[j] * d[j]; return s; });
                for (const [i, v] of (m.fe && m.fe.get(c)) || []) f[i] += v;
                m.end.set(c, f);
            }
        }
        return this;
    }
    /** How a joint moves in a case: [x, y, z]. */
    move(id, c) { const u = this.u.get(c); return this.nodes.get(id).map.slice(0, 3).map((r) => r.reduce((s, [d, k]) => s + k * u[d], 0)); }
    /** What the ground pushes back with at a fixed foot: { Fz, Mx (bending along x), My (along y) }. */
    reaction(id, c) {
        let Fz = 0, Mx = 0, My = 0, Fx = 0, Fy = 0;
        for (const m of this.members.values()) for (const [n, o] of [[m.i, 0], [m.j, 6]]) {
            if (n !== id) continue;
            const f = m.end.get(c), g = [0, 1, 2].map((a) => m.R[0][a] * f[o] + m.R[1][a] * f[o + 1] + m.R[2][a] * f[o + 2]), t = [0, 1, 2].map((a) => m.R[0][a] * f[o + 3] + m.R[1][a] * f[o + 4] + m.R[2][a] * f[o + 5]);
            Fx += g[0]; Fy += g[1]; Fz += g[2]; My += t[0]; Mx += t[1];
        }
        return { Fx, Fy, Fz, Mx, My };
    }
    /** A beam's bending moment (sagging +) and shear at `parts` + 1 even points. */
    beam(id, c, parts = 20) {
        const m = this.members.get(id), f = m.end.get(c), loads = m.load.get(c) || [], M = [], V = [];
        for (let i = 0; i <= parts; i++) {
            const x = (m.L * i) / parts;
            let v = f[2], b = f[4] + f[2] * x;                    // start: up force f3, moment about 2
            for (const l of loads) {
                if (l.P != null) { if (l.x < x) { v -= l.P; b -= l.P * (x - l.x); } continue; }
                const e = Math.min(x, l.b);
                if (e <= l.a) continue;
                const we = l.w1 + ((l.w2 - l.w1) * (e - l.a)) / (l.b - l.a), n = e - l.a, W = ((l.w1 + we) / 2) * n;
                const c0 = l.w1 + we ? (n * (l.w1 + 2 * we)) / (3 * (l.w1 + we)) : n / 2;
                v -= W; b -= W * (x - l.a - c0);
            }
            V.push(v); M.push(b);
        }
        return { M, V };
    }
    /** A column's axial load (squeeze +) and its bending along x and along y, at the foot and the head. */
    column(id, c) {
        const f = this.members.get(id).end.get(c);
        return [{ N: f[0], Mx: f[5], My: f[4] }, { N: -f[6], Mx: f[11], My: f[10] }];
    }
}
module.exports = { Frame, dot };
