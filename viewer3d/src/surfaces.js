// Finishes with grain, joints and sheen, painted by the graphics chip.
//
// Every surface here is a small shader run once at load: it draws the colour, the
// relief (as a normal map) and how polished each spot is, from the same pattern, so a
// tile's joint is dark, sunk and matt all at once. No picture is downloaded and nothing
// is borrowed: a 1024-pixel floor costs a few milliseconds and no data.
// Each is seamless, and sized in real feet.
import * as THREE from "three";

const COMMON = `precision highp float; varying vec2 vUv; uniform int mode; uniform vec3 base, base2; uniform vec2 texel; uniform float bump;
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h2(vec2 p){ float n = h1(p); return vec2(n, h1(p + n + 7.7)); }
// value noise that repeats every P cells, so the picture has no seam
float vn(vec2 p, vec2 P){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.0-15.0)+10.0);
  vec2 a = mod(i, P), b = mod(i + 1.0, P);
  return mix(mix(h1(a), h1(vec2(b.x, a.y)), f.x), mix(h1(vec2(a.x, b.y)), h1(b), f.x), f.y); }
float fbm(vec2 p, vec2 P){ float s = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { s += a * vn(p, P); p *= 2.0; P *= 2.0; a *= 0.5; } return s; }
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
`;
const MAIN = `
void main(){
  vec3 c; float h, r; surf(vUv, c, h, r);
  if (mode == 0) { gl_FragColor = vec4(lin(clamp(c, 0.0, 1.0)), 1.0); return; }
  if (mode == 2) { gl_FragColor = vec4(0.0, clamp(r, 0.03, 1.0), 0.0, 1.0); return; }
  vec3 c2; float hx, hy, r2; surf(vUv + vec2(texel.x, 0.0), c2, hx, r2); surf(vUv + vec2(0.0, texel.y), c2, hy, r2);
  vec3 n = normalize(vec3((h - hx) * bump, (h - hy) * bump, 1.0));
  gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);
}`;

/* each: vec2 p in 0–1 across the tile → colour (as you'd pick it), height, roughness */
export const SURF = {
  // a painted wall: roller stipple and the faint waviness of hand-floated plaster
  wall: `void surf(vec2 p, out vec3 c, out float h, out float r){
    float wave = fbm(p * 4.0, vec2(4.0)), stip = fbm(p * 90.0, vec2(90.0));
    h = wave * 0.9 + stip * 0.16; c = base * (0.975 + 0.05 * wave); r = 0.86 + 0.1 * stip; }`,
  // outside: sand-faced plaster, weathered a little
  render: `void surf(vec2 p, out vec3 c, out float h, out float r){
    float wave = fbm(p * 5.0, vec2(5.0)), grit = fbm(p * 120.0, vec2(120.0)), stain = fbm(p * vec2(9.0, 2.0) + 3.1, vec2(9.0, 2.0));
    h = wave * 0.5 + grit * 0.5; c = base * (0.93 + 0.08 * wave + 0.04 * grit - 0.05 * smoothstep(0.55, 0.8, stain)); r = 0.93; }`,
  // large polished stone: soft clouds and running veins, each slab cut from a different place, a 2 mm joint
  marble: `uniform vec3 opt; void surf(vec2 p, out vec3 c, out float h, out float r){
    float n = opt.x; vec2 g = p * n, id = floor(g), f = fract(g); vec2 o = floor(h2(mod(id, n) + 3.0) * 13.0);
    vec2 q = p * 6.0 + o; vec2 P = vec2(6.0);
    float w = fbm(q, P), w2 = fbm(q * 2.0 + 5.0, P * 2.0);
    float band = 0.5 + 0.5 * sin((p.y * 6.0 + o.y) * 6.2832 + w * 9.0 + w2 * 3.0);
    float vein = pow(1.0 - abs(2.0 * fbm(q + vec2(w * 1.6, w2), P) - 1.0), 14.0);
    c = mix(base, base2, 0.42 * band * w + 0.55 * vein * opt.y); c *= 0.97 + 0.05 * h1(id + 1.7);
    vec2 e = min(f, 1.0 - f) / n; float j = smoothstep(0.0009, 0.0022, min(e.x, e.y));
    c = mix(c * 0.62, c, j); h = j * 1.4 + 0.02 * w; r = mix(0.75, opt.z + 0.1 * w2, j); }`,
  // boards: long planks in broken bond, each with its own grain, a hairline gap
  planks: `void surf(vec2 p, out vec3 c, out float h, out float r){
    float n = 16.0; float row = floor(p.y * n); float sh = floor(h1(vec2(row, 4.0)) * 8.0) / 8.0; float x = p.x * 2.0 + sh * 2.0; float k = floor(x); vec2 id = vec2(mod(k, 2.0), row);
    vec2 f = vec2(fract(x), fract(p.y * n)); float rn = h1(id + 0.31);
    vec2 q = vec2(p.x * 3.0, p.y * 24.0) + floor(h2(id) * 9.0); vec2 P = vec2(3.0, 24.0);
    float fig = fbm(q + vec2(0.0, 0.9 * vn(q * vec2(1.0, 0.25), vec2(3.0, 6.0))), P);
    float ring = 0.5 + 0.5 * sin(fig * 34.0 + rn * 9.0); float pore = fbm(vec2(p.x * 12.0, p.y * 190.0), vec2(12.0, 190.0));
    c = mix(base, base2, 0.42 * ring * fig + 0.42 * smoothstep(0.52, 0.78, pore)); c *= 0.84 + 0.3 * rn;
    float e = min(min(f.y, 1.0 - f.y) / n, min(f.x, 1.0 - f.x) / 2.0); float j = smoothstep(0.0004, 0.0016, e);
    c *= mix(0.42, 1.0, j); h = j * 1.1 - 0.22 * pore + 0.1 * ring; r = mix(0.8, 0.34 + 0.2 * pore, j); }`,
  // veneer and joinery: one continuous grain, running up
  timber: `void surf(vec2 p, out vec3 c, out float h, out float r){
    vec2 q = vec2(p.x * 10.0, p.y * 2.0), P = vec2(10.0, 2.0); float w = fbm(q, P);
    float fig = fbm(q + vec2(1.1 * w, 0.0), P); float ring = 0.5 + 0.5 * sin(fig * 44.0); float pore = fbm(vec2(p.x * 150.0, p.y * 7.0), vec2(150.0, 7.0));
    c = mix(base, base2, 0.3 * ring * (0.4 + w) + 0.36 * smoothstep(0.5, 0.8, pore)); c *= 0.92 + 0.17 * w;
    h = 0.12 * ring - 0.3 * pore; r = 0.38 + 0.24 * pore; }`,
  // linen: warp over weft, slubs in the yarn
  weave: `uniform vec3 opt; void surf(vec2 p, out vec3 c, out float h, out float r){
    float n = opt.x; vec2 g = p * n; vec2 id = floor(g), f = fract(g) - 0.5; float over = mod(id.x + id.y, 2.0);
    float a = cos(f.x * 3.1416), b = cos(f.y * 3.1416); float slub = fbm(vec2(p.x * n * 0.25, p.y * 9.0), vec2(n * 0.25, 9.0)), slub2 = fbm(vec2(p.x * 9.0, p.y * n * 0.25) + 5.0, vec2(9.0, n * 0.25));
    float t = over > 0.5 ? a * (0.7 + 0.3 * b) : b * (0.7 + 0.3 * a); float tone = over > 0.5 ? slub : slub2;
    h = t * opt.y; c = mix(base2, base, 0.35 + 0.65 * t) * (0.93 + 0.13 * tone); r = 0.95; }`,
  leather: `void surf(vec2 p, out vec3 c, out float h, out float r){
    float m = 9.0; vec2 g = p * 46.0, i = floor(g), f = fract(g); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec2 q = o + h2(mod(i + o, 46.0)) - f; m = min(m, dot(q, q)); }
    float w = fbm(p * 5.0, vec2(5.0)); h = sqrt(m); c = mix(base2, base, 0.35 + 0.9 * w) * (0.86 + 0.2 * h); r = 0.36 + 0.24 * w + 0.1 * (1.0 - h); }`,
  // mown lawn seen from standing height: blades in all directions, drier and greener drifts
  lawn: `void surf(vec2 p, out vec3 c, out float h, out float r){
    float d = fbm(p * 5.0, vec2(5.0)), a = fbm(vec2(p.x * 160.0, p.y * 46.0), vec2(160.0, 46.0)), b = fbm(vec2(p.x * 52.0, p.y * 150.0) + 9.0, vec2(52.0, 150.0));
    h = max(a, b); float t = smoothstep(0.35, 0.72, h); c = mix(base2, base, t) * (0.86 + 0.24 * d); c = mix(c, vec3(0.52, 0.5, 0.26), 0.12 * smoothstep(0.55, 0.75, d)); r = 0.95; }`,
  // granite: tight crystals, black with gold and grey flecks, polished
  granite: `void surf(vec2 p, out vec3 c, out float h, out float r){
    float a = fbm(p * 60.0, vec2(60.0)), b = vn(p * 150.0, vec2(150.0)), d = vn(p * 110.0 + 5.0, vec2(110.0));
    c = base * (0.7 + 0.6 * a); c = mix(c, base2, smoothstep(0.78, 0.92, b)); c = mix(c, vec3(0.72, 0.58, 0.34), smoothstep(0.9, 0.97, d)); h = 0.0; r = 0.16 + 0.12 * a; }`,
  asphalt: `void surf(vec2 p, out vec3 c, out float h, out float r){
    float g = vn(p * 170.0, vec2(170.0)), s = fbm(p * 90.0, vec2(90.0)), w = fbm(p * 4.0, vec2(4.0));
    h = 0.6 * g + 0.4 * s; c = base * (0.87 + 0.1 * w + 0.35 * smoothstep(0.62, 0.95, g)); r = 0.93; }`,
  // paving: sawn stone or clay, a pillowed edge, sand in the joints
  paving: `uniform vec3 opt; void surf(vec2 p, out vec3 c, out float h, out float r){
    float n = opt.x; vec2 g = p * n; float row = floor(g.y); g.x += opt.y * mod(row, 2.0) * 0.5; vec2 id = mod(floor(g), n), f = fract(g);
    float w = fbm(p * 14.0, vec2(14.0)), s = fbm(p * 80.0, vec2(80.0)); vec2 e = min(f, 1.0 - f); float j = smoothstep(0.012, 0.05, min(e.x, e.y));
    c = mix(base, base2, h1(id + 2.2) * 0.6 + 0.3 * w) * (0.88 + 0.22 * s); c = mix(vec3(0.42, 0.38, 0.33), c, j); h = j * 0.9 + 0.22 * s; r = mix(0.95, opt.z, j); }`,
  // a hand-tufted rug: loops in rows, a border worked into the pattern by the maker (geometry carries the border)
  rug: `void surf(vec2 p, out vec3 c, out float h, out float r){
    vec2 g = vec2(p.x * 64.0, p.y * 90.0); vec2 id = floor(g); g.x += 0.5 * mod(id.y, 2.0); vec2 f = fract(g) - 0.5; float l = 1.0 - dot(f, f) * 2.6;
    float t = h1(floor(g) + 0.4), w = fbm(p * 6.0, vec2(6.0)); h = l * (0.8 + 0.3 * t); c = mix(base2, base, clamp(0.25 + 0.6 * l, 0.0, 1.0)) * (0.84 + 0.2 * t + 0.14 * w); r = 1.0; }`,
};

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const qScene = new THREE.Scene(); qScene.add(quad);
const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

/**
 * Every painted picture, and how to paint it again: a phone may take the graphics memory back
 * while the app is away, and what was drawn there is lost with it.
 */
const PAINTED = [];
export function repaint(renderer) { for (const again of PAINTED) again(renderer); }
/** Paint one surface: { map, normalMap, roughnessMap } sized so one copy covers `ft` feet. */
export function paint(renderer, name, { base, base2 = base, ft, size = 512, bump = 1, opt = [0, 0, 0], maps = 7 }) {
  const brush = () => new THREE.ShaderMaterial({
    uniforms: { mode: { value: 0 }, base: { value: hex(base) }, base2: { value: hex(base2) }, texel: { value: new THREE.Vector2(1 / size, 1 / size) }, bump: { value: bump * (size / 100) }, opt: { value: new THREE.Vector3(...opt) } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: COMMON + SURF[name] + MAIN, depthTest: false, depthWrite: false, toneMapped: false,
  });
  const out = {}, done = [];
  const make = (mode, sz, srgb) => {
    const rt = new THREE.WebGLRenderTarget(sz, sz, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()), colorSpace: srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace });
    rt.texture.repeat.set(1 / ft, 1 / ft);
    done.push([mode, rt]);
    return rt.texture;
  };
  if (maps & 1) out.map = make(0, size, true);
  if (maps & 2) out.normalMap = make(1, size, false);
  if (maps & 4) out.roughnessMap = make(2, size >> 1, false);
  const go = (R) => {
    const mat = brush(), was = R.getRenderTarget();
    quad.material = mat;
    for (const [mode, rt] of done) { mat.uniforms.mode.value = mode; R.setRenderTarget(rt); R.render(qScene, qCam); }
    R.setRenderTarget(was); mat.dispose();
  };
  go(renderer); PAINTED.push(go);
  return out;
}
function hex(c) { const v = new THREE.Color(c); v.convertLinearToSRGB(); return new THREE.Vector3(v.r, v.g, v.b); }

/** Relief for a finish that was drawn as a picture (brick, stone, clay tiles): dark joints sink, light faces stand. */
export function relief(renderer, tex, size, bump) {
  const brush = () => new THREE.ShaderMaterial({
    uniforms: { t: { value: tex }, texel: { value: new THREE.Vector2(1 / size, 1 / size) }, bump: { value: bump * (size / 100) } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: "precision highp float; varying vec2 vUv; uniform sampler2D t; uniform vec2 texel; uniform float bump; float H(vec2 p){ float s = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += dot(texture2D(t, p + vec2(float(x), float(y)) * texel).rgb, vec3(0.33)); return s / 9.0; } void main(){ float h = H(vUv); vec3 n = normalize(vec3((h - H(vUv + vec2(texel.x * 1.5, 0.0))) * bump, (h - H(vUv + vec2(0.0, texel.y * 1.5))) * bump, 1.0)); gl_FragColor = vec4(n * 0.5 + 0.5, 1.0); }",
    depthTest: false, depthWrite: false, toneMapped: false,
  });
  const rt = new THREE.WebGLRenderTarget(size, size, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 4 });
  rt.texture.repeat.copy(tex.repeat);
  const go = (R) => { const mat = brush(), was = R.getRenderTarget(); quad.material = mat; R.setRenderTarget(rt); R.render(qScene, qCam); R.setRenderTarget(was); mat.dispose(); };
  go(renderer); PAINTED.push(go);
  return rt.texture;
}
