// The sky and the garden: what a window looks out on, and what a house stands in.
//
// Clouds are drawn by the graphics chip; trees, palms, broad-leaved borders and the lawn
// are grown from a few rules, never two alike, and drawn many-at-once so a phone hardly
// notices them. The same sky lights the house (as an environment), so what shines in a
// polished floor is what is really outside.
import * as THREE from "three";
import { Pour, bar, turned } from "./kit.js";
import { foliage } from "./furniture.js";
import { street } from "./street.js";

const rand = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

/** Where the house is, and how far round it the view is kept open (below 0: trees stay put, for walking). */
export const ASIDE = { uHouse: { value: new THREE.Vector3() }, uClear: { value: -1 }, uOut: { value: 1 } };
// uOut: an eye opened up for a room still sees the street through its window. A camera burns it
// white, so what stands outside gives most of that brightness back (main.js, adapt).
export const DIM = (sh) => { sh.uniforms.uOut = ASIDE.uOut; sh.fragmentShader = "uniform float uOut;\n" + sh.fragmentShader.replace("#include <opaque_fragment>", "outgoingLight *= uOut;\n#include <opaque_fragment>"); };
/** Trees painted as pictures don't feel the sun: dim them with the hour. */
export const farLight = (c) => { if (mats) mats.far.color.copy(c); };

export const SKY = {
  top: { value: new THREE.Color("#3f78b8") }, horizon: { value: new THREE.Color("#d9e4ea") }, bottom: { value: new THREE.Color("#a9a58f") },
  sunDir: { value: new THREE.Vector3(0.4, 0.8, 0.5) }, sunC: { value: new THREE.Color("#fff0d6") }, cloud: { value: 0.55 }, cloudLit: { value: new THREE.Color("#ffffff") }, cloudShade: { value: new THREE.Color("#93a5ba") }, disc: { value: 1 }, gain: { value: 1 },
};
export const skyMaterial = () => new THREE.ShaderMaterial({
  uniforms: SKY, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `precision highp float; varying vec3 vP; uniform vec3 top, horizon, bottom, sunDir, sunC, cloudLit, cloudShade; uniform float cloud, disc, gain;
    float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float s = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6); for (int i = 0; i < 6; i++) { s += a * vn(p); p = m * p; a *= 0.5; } return s; }
    void main(){
      vec3 d = normalize(vP); float h = d.y;
      vec3 c = h > 0.0 ? mix(horizon * 0.96, top, pow(h, 0.62) * smoothstep(0.0, 0.09, h)) : mix(horizon * 0.96, bottom, smoothstep(0.14, 0.6, -h));
      float s = max(dot(d, sunDir), 0.0);
      c += sunC * (0.16 * pow(s, 8.0) + 0.35 * pow(s, 90.0)) * disc;
      if (h > 0.015) {
        vec2 p = d.xz / (h + 0.16) * 1.35 + vec2(3.1, 1.7);
        float base = fbm(p), n = fbm(p * 2.6 + base * 1.4);
        float dens = smoothstep(1.0 - cloud, 1.0 - cloud + 0.26, base * 0.78 + n * 0.3);
        float lit = clamp(0.55 + 2.4 * (base * 0.78 + n * 0.3 - fbm((p + sunDir.xz * 0.16)) * 0.78 - 0.13), 0.0, 1.0);
        vec3 cc = mix(cloudShade, cloudLit, lit) + sunC * 0.25 * pow(s, 6.0) * disc;
        c = mix(c, cc, dens * smoothstep(0.04, 0.26, h) * 0.92);
      }
      c += sunC * smoothstep(0.9993, 0.9998, dot(d, sunDir)) * 12.0 * disc;
      gl_FragColor = vec4(c * gain, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

/** A spray of small leaves on their twigs, drawn once, for tree crowns and hedges. */
function sprigTexture() {
  const N = 512, c = document.createElement("canvas"); c.width = c.height = N;
  const x = c.getContext("2d"), r = rand(17);
  x.fillStyle = "rgba(70,84,46,0)"; x.fillRect(0, 0, N, N);
  for (let t = 0; t < 30; t++) {
    // a twig, and leaves either side of it, the inner ones in shade
    let a = r() * 6.283, d = Math.sqrt(r()) * 150, px = N / 2 + Math.cos(a) * d * 0.7, py = N / 2 + Math.sin(a) * d * 0.7, h = a + (r() - 0.5) * 1.6;
    for (let k = 0; k < 17; k++) {
      const nx = px + Math.cos(h) * 8.5, ny = py + Math.sin(h) * 8.5; if (Math.hypot(nx - N / 2, ny - N / 2) > 236) break;
      x.strokeStyle = "rgb(96,84,60)"; x.lineWidth = 1.6; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke();
      for (const q of [-1, 1]) {
        const L = 19 + r() * 13, g = (0.5 + 0.5 * Math.min(1, Math.hypot(nx - N / 2, ny - N / 2) / 200)) * (0.72 + 0.28 * r()), y = r() < 0.06;
        x.save(); x.translate(nx, ny); x.rotate(h + q * (0.75 + r() * 0.5)); x.fillStyle = `rgb(${Math.round((y ? 250 : 214) * g)},${Math.round(236 * g)},${Math.round((y ? 120 : 178) * g)})`;
        x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.5, -L * 0.26, L, 0); x.quadraticCurveTo(L * 0.5, L * 0.26, 0, 0); x.fill(); x.restore();
      }
      px = nx; py = ny; h += (r() - 0.5) * 0.5;
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
/** Two whole trees painted leaf by leaf, lit from above, for the countryside beyond the plot. */
function treeTexture() {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
  const x = c.getContext("2d"), r = rand(91); x.scale(2, 2);
  for (const o of [0, 256]) {
    x.fillStyle = "#4b3e2f"; x.beginPath(); x.moveTo(o + 122, 256); x.lineTo(o + 125, 150); x.lineTo(o + 132, 150); x.lineTo(o + 136, 256); x.fill();
    const lobes = []; for (let i = 0; i < 30; i++) { const a = r() * 6.283, d = Math.sqrt(r()); lobes.push([o + 128 + Math.cos(a) * d * (o ? 62 : 80), (o ? 112 : 134) + Math.sin(a) * d * (o ? 84 : 66), 11 + r() * 23]); }
    lobes.sort((p, q) => p[1] - q[1]); lobes.reverse();
    for (const [lx, ly, R] of lobes) for (let i = 0; i < R * 22; i++) {
      const a = r() * 6.283, d = Math.pow(r(), 0.42) * R * (0.8 + 0.34 * r()), px = lx + Math.cos(a) * d, py = ly + Math.sin(a) * d * 0.85, up = (ly - py) / R, g = Math.max(0.42, 0.74 + 0.34 * up + 0.16 * (r() - 0.5) - 0.12 * ((px - o - 128) / 100));
      x.fillStyle = `rgb(${Math.round(118 * g)},${Math.round(130 * g)},${Math.round(80 * g)})`; x.beginPath(); x.ellipse(px, py, 1.5 + r() * 1.3, 0.9 + r() * 0.8, r() * 3.1, 0, 7); x.fill();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

let mats = null;
function materials() {
  if (mats) return mats;
  // leaves let light through: lit from behind they glow, not go black
  const leafy = (o) => { const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.62, ...o }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n reflectedLight.indirectDiffuse += diffuseColor.rgb * (iblIrradiance * vec3(0.07, 0.09, 0.025) + 0.002);").replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n #ifdef DOUBLE_SIDED\n normal *= faceDirection; \n #endif"); }; return m; };
  const crown = leafy({ map: sprigTexture(), alphaTest: 0.3, color: "#ffffff", roughness: 0.78 }), soft = crown.onBeforeCompile;
  crown.onBeforeCompile = (sh) => {
    soft(sh); DIM(sh);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aOut; varying float vDeep;").replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\n transformedNormal = normalize(normalMatrix * aOut.xyz); vDeep = aOut.w;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vDeep;").replace(/#include <normal_fragment_begin>[\s\S]*?#endif/, "float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <map_fragment>", "#include <map_fragment>\n diffuseColor.rgb *= vDeep;");
  };
  crown.customProgramCacheKey = () => "crown";
  mats = {
    crown,
    far: new THREE.MeshBasicMaterial({ map: treeTexture(), alphaTest: 0.45, side: THREE.DoubleSide }),
    leaf: leafy({ vertexColors: true }), bark: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), blade: leafy({ color: "#ffffff", roughness: 0.9 }),
  };
  // far trees sink out of the way when they would stand between you and the house
  mats.far.onBeforeCompile = (sh) => { DIM(sh); Object.assign(sh.uniforms, ASIDE); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform vec3 uHouse; uniform float uClear;").replace("#include <begin_vertex>", "#include <begin_vertex>\n#ifdef USE_INSTANCING\n vec3 ip = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; vec2 to = uHouse.xz - cameraPosition.xz; float d = max(length(to), 0.001); float along = dot(ip.xz - cameraPosition.xz, to / d); transformed *= uClear < 0.0 ? 1.0 : smoothstep(d + uClear - 14.0, d + uClear, along);\n#endif"); };
  return mats;
}
const card = () => { const g = new THREE.PlaneGeometry(1, 1); return g; };

/** One tree: a trunk that forks, and leaf sprays round the ends of its branches. Returns spray placements. */
function tree(K, x, z, h, spread, r, tint) {
  const sprays = [], D = new THREE.Color();
  const grow = (p, dir, len, rad, depth) => {
    const q = [p[0] + dir[0] * len, p[1] + dir[1] * len, p[2] + dir[2] * len];
    K.add("bark", ["#6d5a44", "#7a664d", "#5f4d3a"][depth % 3], bar(p, q, rad, rad * 0.66, depth ? 6 : 9));
    if (depth >= 3) { const n = 9; for (let i = 0; i < n; i++) { const a = r() * 6.28, e = r() * 1.2 - 0.35, R = spread * (0.06 + 0.22 * r()); sprays.push([q[0] + Math.cos(a) * R, q[1] + e * R + 0.2, q[2] + Math.sin(a) * R, spread * (0.2 + 0.13 * r()), D.set(tint).offsetHSL((r() - 0.5) * 0.035, 0, (r() - 0.5) * 0.07).clone()]); } return; }
    const n = depth === 0 ? 4 : 3, off = r() * 6.28;
    for (let i = 0; i < n; i++) { const a = off + (i / n) * 6.283 + (r() - 0.5) * 0.7, t = 0.5 + 0.35 * r(), v = [dir[0] * 0.5 + Math.cos(a) * t, dir[1] * 0.62 + 0.35 + 0.2 * r(), dir[2] * 0.5 + Math.sin(a) * t], l = Math.hypot(...v); grow(q, v.map((k) => k / l), len * (0.6 + 0.16 * r()), rad * 0.6, depth + 1); }
  };
  grow([x, 0, z], [(r() - 0.5) * 0.18, 1, (r() - 0.5) * 0.18], h * 0.34, 0.032 * h, 0);
  // which way each spray faces out of the crown, and how deep in it lies
  const c = [0, 0, 0]; for (const q of sprays) for (let i = 0; i < 3; i++) c[i] += q[i] / sprays.length;
  let far = 0.1; for (const q of sprays) far = Math.max(far, Math.hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2]));
  for (const q of sprays) { const v = [q[0] - c[0], (q[1] - c[1]) + far * 0.25, q[2] - c[2]], l = Math.hypot(...v) || 1, out = Math.hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2]) / far; q.push([v[0] / l, v[1] / l, v[2] / l, 0.42 + 0.58 * Math.min(1, out * 0.75 + 0.35 * (q[1] - c[1]) / far + 0.18)]); }
  return sprays;
}
/** A coconut palm: a leaning ringed trunk and arching fronds of real leaflets. */
function palm(K, x, z, h, r) {
  const lean = (r() - 0.5) * 0.22, la = r() * 6.28; let p = [x, 0, z];
  for (let i = 0; i < 9; i++) { const t = (i + 1) / 9, q = [x + Math.cos(la) * lean * h * t * t, h * t, z + Math.sin(la) * lean * h * t * t]; K.add("bark", i % 2 ? "#8a7760" : "#7b6852", bar(p, q, 0.42 - 0.2 * (i / 9), 0.4 - 0.2 * t, 9)); p = q; }
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4 + r(), up = 0.75 - (i / 17) * 1.15, L = 6.2 + r() * 1.6, g = ["#56683a", "#66743f", "#485a32"][i % 3];
    const at = (t) => { const d = L * t, y = up * d - 0.115 * d * d * (0.8 + 0.4 * (i / 17)); return [p[0] + Math.cos(a) * d * 0.92, p[1] + y, p[2] + Math.sin(a) * d * 0.92]; };
    const P = { pos: [], nor: [], uv: [], idx: [] }, n = 20, sx = -Math.sin(a), sz = Math.cos(a);
    for (let k = 1; k < n; k++) for (const s of [-1, 1]) { const t = k / n, o = at(t), o2 = at(Math.min(1, t + 0.045)), l = 1.5 * Math.sin(Math.PI * (0.16 + 0.8 * t)) + 0.2, b = P.pos.length / 3, dx = Math.cos(a) * l * 0.42, dz = Math.sin(a) * l * 0.42; P.pos.push(...o, ...o2, o[0] + s * sx * l + dx, o[1] - 0.42 * l, o[2] + s * sz * l + dz); for (let q = 0; q < 3; q++) { P.nor.push(s * sx * 0.35, 0.9, s * sz * 0.35); P.uv.push(0, 0); } P.idx.push(b, b + 1, b + 2); }
    K.add("leaf", g, P);
  }
  for (let i = 0; i < 6; i++) K.add("bark", "#7d8a3c", turned([[0, -0.42], [0.26, -0.25], [0.3, 0], [0, 0.3]], 10), p[0] + Math.cos(i) * 0.42, p[1] - 0.35, p[2] + Math.sin(i) * 0.42);
}

/** Everything that grows on and around the plot. `quick` thins it for a phone. */
export function garden(S, quick, HM) {
  const g = new THREE.Group(), M = materials(), r = rand(4711), K = new Pour(), K2 = new Pour(), outer = [];
  g.name = "garden";
  const lawn = S.site.boxes.find((b) => b[6] === "grass"), W = S.footprint.width, D = S.footprint.depth;
  const sprays = [];
  // the road goes on past the plot, both ways, into the haze
  for (const b of S.site.boxes) {
    if (b[6] !== "road" && !(b[6] === "paver" && b[3] - b[0] > W && b[5] < 0)) continue;
    const L = 900, w = b[5] - b[2];
    for (const [x0, x1] of [[b[0] - L, b[0]], [b[3], b[3] + L]]) {
      const geo = new THREE.PlaneGeometry(L, w); geo.rotateX(-Math.PI / 2); geo.translate((x0 + x1) / 2, b[4] - 0.002, -(b[2] + b[5]) / 2);
      const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getZ(i));
      const m = new THREE.Mesh(geo, HM[b[6]]); m.receiveShadow = true; m.userData.far = true; m.name = "road"; g.add(m);
    }
  }
  if (lawn) {
    const [x0, , z0, x1, , z1] = lawn;
    const paths = S.site.boxes.filter((b) => b[6] === "paver" || b[6] === "plinth").concat(S.floors[0].walls.front.filter((b) => b[1] < 1)), solid = (x, z, m = 0.35) => (x > -1 - m && x < W + 1 + m && z > -1 - m && z < D + 1 + m && (x > -0.4 - m && x < W + 0.4 + m && z > -0.4 - m && z < D + 0.4 + m)) || paths.some((b) => x > b[0] - m && x < b[3] + m && z > b[2] - m && z < b[5] + m);
    // trees where the plan left room for them
    for (const s of S.site.shapes.filter((q) => q.m === "trunk")) sprays.push(...(s.y1 < 4 ? tree(K, s.x, -s.z, 7 + r(), 3.6, r, "#86975c") : tree(K, s.x, -s.z, 11 + r() * 3, 8, r, "#8fa067")));
    // a border of broad leaves and low clumps along the walls, clear of the paths and doors
    const step = quick ? 2.5 : 1.9, spots = [];
    for (let x = x0 + 1.3; x < x1 - 1; x += step) spots.push([x, z0 + 1.25], [x, z1 - 1.25]);
    for (let z = z0 + 3; z < z1 - 2; z += step) spots.push([x0 + 1.2, z], [x1 - 1.2, z]);
    if (z0 < -5) for (let x = 0.8; x < W; x += step) spots.push([x, -1.15]);
    for (const [x, z] of spots) { if (solid(x, z, 0.55) || r() < 0.12) continue; const big = r() < 0.55; K.at(x + (r() - 0.5) * 0.7, 0, -z - (r() - 0.5) * 0.4, r() * 360); foliage(K, big ? 2.6 + r() : 1.3 + r() * 0.5, big ? 1.5 : 0.8, big ? 10 : 8, Math.floor(r() * 90), 0); }
    K.at(0, 0, 0);
    // the lawn's edge catches the light: tufts of real blades over the painted turf
    const spotsG = [], want = quick ? 2600 : 6500; let tries = 0;
    while (spotsG.length < want && tries++ < want * 6) { const x = x0 + 0.6 + r() * (x1 - x0 - 1.2), z = z0 + 0.6 + r() * (z1 - z0 - 1.2); if (!solid(x, z, 0.12)) spotsG.push([x, z]); }
    const tuft = { pos: [], nor: [], uv: [], idx: [] };
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3, b = tuft.pos.length / 3, l = 0.09 + 0.05 * (i % 3), px = Math.cos(a * 2.1) * 0.07, pz = Math.sin(a * 1.7) * 0.07, h = 0.17 + 0.05 * (i % 2); tuft.pos.push(px - Math.sin(a) * 0.014, 0, pz + Math.cos(a) * 0.014, px + Math.sin(a) * 0.014, 0, pz - Math.cos(a) * 0.014, px + Math.cos(a) * l, h, pz + Math.sin(a) * l); for (let q = 0; q < 3; q++) tuft.nor.push(0, 1, 0); tuft.uv.push(0, 0, 0, 0, 0, 1); tuft.idx.push(b, b + 1, b + 2); }
    const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(tuft.pos, 3)); tg.setAttribute("normal", new THREE.Float32BufferAttribute(tuft.nor, 3)); tg.setIndex(tuft.idx);
    const im = new THREE.InstancedMesh(tg, M.blade, spotsG.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    spotsG.forEach(([x, z], i) => { const s = 0.8 + r() * 0.7; im.setMatrixAt(i, m.compose(new THREE.Vector3(x, 0, -z), q.setFromAxisAngle(up, r() * 6.28), new THREE.Vector3(s, s, s))); im.setColorAt(i, c.set("#6d7f45").offsetHSL((r() - 0.5) * 0.05, 0, (r() - 0.5) * 0.12)); });
    im.receiveShadow = true; im.name = "blades"; g.add(im);
    // over the back wall and on the empty plot next door: a neighbour's coconut palm, a neem
    palm(K2, x1 + 6, -(z1 + 9), 23 + r() * 3, r);
    outer.push(...tree(K2, x0 - 20, -(z1 - 7), 17, 13, r, "#7d8f58"));
  }
  // nothing hangs across the way in
  const gate = S.site.boxes.find((b) => b[6] === "paver" && b[5] <= 0.01 && b[5] > -0.5 && b[3] - b[0] < 12);
  const top = S.heights.plinth + S.floors.length * S.heights.floor + 6;
  for (let i = sprays.length - 1; i >= 0; i--) { const [x, y, z, k] = sprays[i], m = k * 0.8 + 0.6; if (x > -m && x < W + m && -z > -m && -z < D + m && y < top) sprays.splice(i, 1); }
  if (gate) for (let i = sprays.length - 1; i >= 0; i--) { const q = sprays[i]; if (q[0] > gate[0] - q[3] && q[0] < gate[3] + q[3] && q[2] > -1 && q[1] - q[3] < 11) sprays.splice(i, 1); }
  // the layout it stands in: neighbours, roads, poles (street.js), with a tree here and there
  const road = S.site.boxes.find((b) => b[6] === "road"), plot = lawn ? [lawn[0], lawn[2], lawn[3], lawn[5]] : [-6, -10, W + 6, D + 6];
  const town = street(plot, road ? [road[2], road[5]] : [plot[1] - 17, plot[1] - 1], quick, HM.road);
  for (const m of [...town.group.children]) g.add(m);
  const cx = (plot[0] + plot[2]) / 2, cz = -plot[3] / 2;
  // the ones near enough to look at are grown like our own; the rest are pictures
  const near = town.trees.filter(([x, z]) => z > 14 && Math.hypot(x - cx, -z - cz) < 125 && (x < plot[0] - 6 || x > plot[2] + 2 || z > plot[3] + 3)).sort((a, b) => Math.hypot(a[0] - cx, -a[1] - cz) - Math.hypot(b[0] - cx, -b[1] - cz)).slice(0, quick ? 5 : 8);
  const belt = town.trees.filter((t) => !near.includes(t)).map(([x, z, k]) => [x, -z, 21 * k, r() * 6.28]);
  near.forEach(([x, z, k], i) => outer.push(...tree(K2, x, -z, 15 * k + 2, 10 * k + 2, r, ["#84955c", "#73854f", "#8c9a62"][i % 3])));
  // and where the houses end, the tree line on the horizon
  const n = quick ? 150 : 240; for (let i = 0; i < n; i++) { const a = i * 2.39996, d = town.edge + 40 + r() * 260; belt.push([cx + Math.cos(a) * d, cz + Math.sin(a) * d, 24 + r() * 14, a]); }
  for (const flip of [0, 1]) {
    const list = belt.filter((_, i) => i % 2 === flip), geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, 0.47, 0);
    const uv = geo.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, uv.getX(i) * 0.5 + flip * 0.5);
    const bm = new THREE.InstancedMesh(geo, M.far, list.length), m2 = new THREE.Matrix4(), q2 = new THREE.Quaternion(), e2 = new THREE.Euler(), c2 = new THREE.Color();
    list.forEach(([x, z, s, a], i) => { q2.setFromEuler(e2.set(0, -a - Math.PI / 2 + (r() - 0.5) * 0.5, 0)); bm.setMatrixAt(i, m2.compose(new THREE.Vector3(x, -0.3, z), q2, new THREE.Vector3(s * (r() < 0.5 ? 1 : -1), s * (0.7 + 0.5 * r()), s))); bm.setColorAt(i, c2.setRGB(0.92 + 0.16 * r(), 0.95, 0.84).multiplyScalar(0.8 + 0.45 * r())); });
    bm.name = "belt"; bm.userData.far = true; g.add(bm);
  }
  // what grows outside the plot goes with the street: from above, over the rooms, only the plot is shown
  for (const [kit, far] of [[K, false], [K2, true]]) for (const { slot, geometry } of kit.meshes(false)) { const mesh = new THREE.Mesh(geometry, slot === "leaf" ? M.leaf : M.bark); mesh.castShadow = true; mesh.receiveShadow = true; mesh.name = `garden-${slot}`; mesh.userData.far = far; g.add(mesh); }
  for (const [list, far] of [[sprays, false], [outer, true]]) if (list.length) {
    const im = new THREE.InstancedMesh(card(), M.crown, list.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    list.forEach(([x, y, z, s, c], i) => { q.setFromEuler(e.set((r() - 0.5) * 2.2, r() * 6.28, (r() - 0.5) * 1.4)); im.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(s * 1.5, s * 1.5, s * 1.5))); im.setColorAt(i, c); });
    im.castShadow = im.receiveShadow = true; im.name = "crowns"; im.userData.far = far;
    im.geometry.setAttribute("aOut", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((q) => q[5])), 4)); g.add(im);
  }
  return g;
}
