// Walking a dog-leg (Utils/stairDesign): where you are on it, how high, and
// which moves are possible. Pure functions — the viewer uses them, and the
// node tests (tests/dollhouse.test.js) check them against the server's design.
//
// Local frame: u ACROSS the bay (0…A), v along the RUN (0…L); v = 0 is the end
// you step on (floor below) and step off (floor above).
//   FOOT  floor below, before the first step (lane 1 v < arr0, lane 2 v < va)
//   F1    flight 1, lane 1 (u ≤ w), rising with v
//   LND   the mid landing, both lanes (v ≥ L − Ld)
//   F2    flight 2, lane 2 (u ≥ w + gap), rising as v falls back towards 0
//   HEAD  floor above, the arrival landing (v < va)
// Between the flights is the well (and its railing): you only change lanes on the landing.

export function toLocal(S, x, pz) {
  const f = S.frame;
  const uu = f.alongZ ? x - f.x0 : pz - f.z0, vv = f.alongZ ? pz - f.z0 : x - f.x0;
  return { u: f.flipU ? f.A - uu : uu, v: f.flipV ? f.L - vv : vv };
}

export function toPlan(S, u, v) {
  const f = S.frame;
  const uu = f.flipU ? f.A - u : u, vv = f.flipV ? f.L - v : v;
  return f.alongZ ? [f.x0 + uu, f.z0 + vv] : [f.x0 + vv, f.z0 + uu];
}

const inLane1 = (S, u) => u >= 0 && u <= S.w;
const inLane2 = (S, u) => u >= S.w + S.gap && u <= S.frame.A;

/** Which part of the stair (u, v) is on, for someone ON the stair (not on a floor). */
export function stairPart(S, u, v) {
  const L = S.frame.L, A = S.frame.A, land = L - S.Ld;
  if (u < -0.01 || u > A + 0.01 || v > L + 0.01) return null;
  if (v >= land) return "LND";
  if (inLane1(S, u) && v >= S.arr0) return "F1";
  if (inLane2(S, u) && v >= S.va) return "F2";
  return null;
}

/** Height of the walking surface on the stair (a smooth ramp over the nosings). */
export function heightOn(S, part, v) {
  const yL = S.base + S.n1 * S.r, land = S.frame.L - S.Ld;
  if (part === "LND") return yL;
  if (part === "F1") return S.base + Math.min(1, Math.max(0, (v - S.arr0) / (land - S.arr0))) * (yL - S.base);
  if (part === "F2") return yL + Math.min(1, Math.max(0, (land - v) / (land - S.va))) * (S.base + S.H - yL);
  return S.base;
}

/**
 * One step of movement. `level` is where the walker is now: "below" (the floor
 * the stair starts on), "stair", or "above". Returns the new level and height,
 * or null when the move is not allowed by the stair (the floor grid decides
 * moves that stay on a floor).
 */
export function stairMove(S, level, from, to) {
  const a = toLocal(S, from[0], from[1]), b = toLocal(S, to[0], to[1]);
  const pa = level === "stair" ? stairPart(S, a.u, a.v) : null;
  const pb = stairPart(S, b.u, b.v);
  if (level === "below") {
    // from the foot area onto the first flight, walking up it
    if (pb === "F1" && a.v < S.arr0 + 0.3 && a.u <= S.w + S.gap) return { level: "stair", y: heightOn(S, "F1", b.v) };
    return null;
  }
  if (level === "above") {
    // from the arrival landing onto the top flight, going down
    if (pb === "F2" && a.v < S.va + 0.3 && inLane2(S, a.u)) return { level: "stair", y: heightOn(S, "F2", b.v) };
    return null;
  }
  // on the stair
  if (pb && (pb === pa || pb === "LND" || pa === "LND")) return { level: "stair", y: heightOn(S, pb, b.v) };
  // off the bottom of flight 1, onto the floor below
  if (pa === "F1" && inLane1(S, b.u) && b.v < S.arr0) return { level: "below", y: S.base };
  // off the top of flight 2, onto the arrival landing above
  if (pa === "F2" && inLane2(S, b.u) && b.v < S.va) return { level: "above", y: S.base + S.H };
  return { blocked: true };
}

/** A walk from the foot to the head (or back): local waypoints, centre of each lane, turning on the landing. */
export function climbPath(S, up = true) {
  const A = S.frame.A, L = S.frame.L, land = L - S.Ld;
  const m1 = S.w / 2, m2 = (S.w + S.gap + A) / 2;
  const pts = [
    [m1, Math.max(0.2, S.arr0 * 0.4)], [m1, S.arr0 + 0.05], [m1, land - 0.1],
    [m1, land + S.Ld * 0.45], [(m1 + m2) / 2, land + S.Ld * 0.6], [m2, land + S.Ld * 0.45],
    [m2, land - 0.1], [m2, S.va - 0.05], [m2, Math.max(0.2, S.va * 0.45)],
  ];
  // step off into the hall you arrive into, facing it (and, going down, start from there)
  if (S.exit === "side") pts.push([A + 1.6, Math.max(0.2, S.va * 0.45)]);
  else if (S.exit === "front") pts.push([m2, -1.6]);
  return up ? pts : pts.slice().reverse();
}
