// The camera's lens: from the light in the scene to the picture on the glass.
//
// The house is drawn once, in real light values, with clean edges. From that one drawing:
//   contact shade  what makes a sofa sit on its floor: worked out from depth alone, at half
//                  size (the old way drew the whole house a second time for it)
//   glow           a bright window spills a little over its frame, as it does in any photograph
//   the print      exposure, film curve, a touch of sharpening, a breath of vignette, dither
//
// How sharp the house is drawn can change from one frame to the next without rebuilding a
// single material: every mode, fast phone or slow, goes through here.
import * as THREE from "three";

const tri = new THREE.Mesh(new THREE.BufferGeometry());
tri.geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
tri.frustumCulled = false;
const flat = new THREE.Scene(); flat.add(tri);
const eyeCam = new THREE.Camera();
const VERT = "varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";
const pass = (uniforms, frag) => new THREE.ShaderMaterial({ uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, v]) => [k, { value: v }])), vertexShader: VERT, fragmentShader: "precision highp float; varying vec2 vUv;\n" + frag, depthTest: false, depthWrite: false, toneMapped: false });

const DEPTH = `uniform sampler2D tDepth; uniform vec2 clip, tanHalf;
float zOf(vec2 uv){ float d = texture2D(tDepth, uv).r; return clip.x * clip.y / (clip.y - d * (clip.y - clip.x)); }
`;
const SHADE = DEPTH + `uniform vec2 px; uniform float radius, turn;
vec3 at(vec2 uv, float z){ return vec3((uv * 2.0 - 1.0) * tanHalf * z, -z); }
void main(){
  float z = zOf(vUv);
  if (z > 160.0) { gl_FragColor = vec4(1.0); return; }
  vec3 p = at(vUv, z);
  float zl = zOf(vUv - vec2(px.x, 0.0)), zr = zOf(vUv + vec2(px.x, 0.0)), zd = zOf(vUv - vec2(0.0, px.y)), zu = zOf(vUv + vec2(0.0, px.y));
  vec3 dx = abs(zl - z) < abs(zr - z) ? p - at(vUv - vec2(px.x, 0.0), zl) : at(vUv + vec2(px.x, 0.0), zr) - p;
  vec3 dy = abs(zd - z) < abs(zu - z) ? p - at(vUv - vec2(0.0, px.y), zd) : at(vUv + vec2(0.0, px.y), zu) - p;
  vec3 n = normalize(cross(dx, dy));
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + turn);
  vec2 reach = min(vec2(radius) / (tanHalf * z) * 0.5, vec2(0.22));
  float sum = 0.0;
  for (int i = 0; i < SAMPLES; i++) {
    float k = (float(i) + 0.5) / float(SAMPLES), a = (float(i) * 2.39996 + noise * 6.28318);
    vec2 uv = vUv + vec2(cos(a), sin(a)) * reach * (0.12 + 0.88 * k);
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) continue;
    vec3 v = at(uv, zOf(uv)) - p; float d2 = dot(v, v), fall = max(0.0, 1.0 - d2 / (radius * radius));
    sum += fall * max(0.0, dot(v, n) - 0.012 * z * 0.12 - 0.012) / sqrt(d2 + 0.0004);
  }
  gl_FragColor = vec4(clamp(1.0 - 2.1 * sum / float(SAMPLES), 0.0, 1.0));
}`;
const SOFTEN = DEPTH + `uniform sampler2D tMap; uniform vec2 dir;
void main(){ float z = zOf(vUv), w = 1.0, s = texture2D(tMap, vUv).r;
  for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 uv = vUv + dir * float(i); float k = exp(-float(i * i) * 0.16) * max(0.0, 1.0 - abs(zOf(uv) - z) * 7.0 / (0.35 + 0.05 * z)); s += texture2D(tMap, uv).r * k; w += k; }
  gl_FragColor = vec4(s / w); }`;
const BRIGHT = `uniform sampler2D tMap; uniform vec2 px; uniform float exposure;
void main(){ vec3 c = vec3(0.0); float w = 0.0;
  for (int j = -1; j <= 1; j += 2) for (int i = -1; i <= 1; i += 2) { vec3 q = min(texture2D(tMap, vUv + px * vec2(float(i), float(j))).rgb * exposure, vec3(24.0)); float k = 1.0 / (1.0 + max(q.r, max(q.g, q.b))); c += q * k; w += k; }
  c /= w; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.85, 2.6, l), 1.0); }`;
const DOWN = `uniform sampler2D tMap; uniform vec2 px; void main(){ vec3 c = texture2D(tMap, vUv).rgb * 4.0; c += texture2D(tMap, vUv + px).rgb + texture2D(tMap, vUv - px).rgb + texture2D(tMap, vUv + vec2(px.x, -px.y)).rgb + texture2D(tMap, vUv - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(c / 8.0, 1.0); }`;
const UP = `uniform sampler2D tMap, tOwn; uniform vec2 px; uniform float mixIn; void main(){ vec2 o = px; vec3 c = texture2D(tMap, vUv + vec2(-o.x * 2.0, 0.0)).rgb + texture2D(tMap, vUv + vec2(o.x * 2.0, 0.0)).rgb + texture2D(tMap, vUv + vec2(0.0, o.y * 2.0)).rgb + texture2D(tMap, vUv - vec2(0.0, o.y * 2.0)).rgb
  + 2.0 * (texture2D(tMap, vUv + o).rgb + texture2D(tMap, vUv - o).rgb + texture2D(tMap, vUv + vec2(o.x, -o.y)).rgb + texture2D(tMap, vUv - vec2(o.x, -o.y)).rgb); gl_FragColor = vec4(texture2D(tOwn, vUv).rgb + mixIn * c / 12.0, 1.0); }`;
// The film: bright windows roll off to white without turning lurid (AgX), then a print's
// contrast and a little of the colour back.
const PRINT = DEPTH + `uniform sampler2D tMap, tShade, tGlow; uniform vec2 px, spx; uniform float exposure, shade, glow, sharp, vig, seed;
vec3 agx(vec3 c){
  const mat3 I = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
  const mat3 O = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
  const mat3 A = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956)), B = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
  c = I * (A * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0.0, 1.0);
  vec3 x2 = c * c, x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + 0.4298 * x2 + 0.1191 * c - 0.00232;
  return clamp(B * pow(max(O * c, vec3(0.0)), vec3(2.2)), 0.0, 1.0);
}
float lum(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  vec3 c = texture2D(tMap, vUv).rgb;
  if (sharp > 0.0) {
    vec3 a = texture2D(tMap, vUv + vec2(px.x, 0.0)).rgb, b = texture2D(tMap, vUv - vec2(px.x, 0.0)).rgb, d = texture2D(tMap, vUv + vec2(0.0, px.y)).rgb, e = texture2D(tMap, vUv - vec2(0.0, px.y)).rgb;
    float l = lum(c) * exposure, hi = max(l, max(max(lum(a), lum(b)), max(lum(d), lum(e))) * exposure);
    c = max(vec3(0.0), c + (c - (a + b + d + e) * 0.25) * sharp / (1.0 + 2.0 * hi));
  }
  if (shade > 0.0) {
    // the shade was worked out at half size: take it only from neighbours at this depth
    float z = zOf(vUv), w = 1e-4, s = 0.0; vec2 f = vUv / spx - 0.5, i = floor(f); f -= i;
    for (int k = 0; k < 4; k++) { vec2 o = vec2(float(k == 1 || k == 3), float(k > 1)), uv = (i + o + 0.5) * spx; float q = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y) / (0.02 + abs(zOf(uv) - z)); s += texture2D(tShade, uv).r * q; w += q; }
    float ao = mix(1.0, s / w, shade);
    // light finds its way back into a corner of a bright room, warmed by the walls
    vec3 al = clamp(c / (0.35 + max(c.r, max(c.g, c.b))), 0.0, 0.85); c *= ao / (1.0 - al * (1.0 - ao) * 0.7);
  }
  c = c * exposure + texture2D(tGlow, vUv).rgb * glow;
  vec2 q = vUv - 0.5; c *= 1.0 - vig * smoothstep(0.12, 0.72, dot(q, q) * 1.5);
  c = agx(c);
  c = pow(c, vec3(1.32)) * 1.16; float l = lum(c); c = clamp(mix(vec3(l), c, 1.06), 0.0, 1.0);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c += (fract(52.9829189 * fract(dot(gl_FragCoord.xy + seed, vec2(0.06711056, 0.00583715)))) - 0.5) / 220.0;
  gl_FragColor = vec4(c, 1.0);
}`;

export class Lens {
  constructor(renderer, { phone = false } = {}) {
    this.r = renderer; this.w = this.h = 1; this.scale = 1; this.shade = true; this.glow = true;
    const rt = (o = {}) => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o });
    this.main = rt({ depthBuffer: true, samples: 4, depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType) });
    this.ao = [rt({ type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), rt({ type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter })];
    this.down = [0, 1, 2, 3].map(() => rt()); this.up = [0, 1, 2].map(() => rt());
    const V2 = () => new THREE.Vector2(), D = { tDepth: null, clip: V2(), tanHalf: V2() };
    this.p = {
      shade: pass({ ...D, px: V2(), radius: 1.35, turn: 0 }, SHADE.replace(/SAMPLES/g, phone ? "9" : "14")),
      soften: pass({ ...D, tMap: null, dir: V2() }, SOFTEN),
      bright: pass({ tMap: null, px: V2(), exposure: 1 }, BRIGHT), down: pass({ tMap: null, px: V2() }, DOWN), up: pass({ tMap: null, tOwn: null, px: V2(), mixIn: 1 }, UP),
      print: pass({ ...D, tMap: null, tShade: null, tGlow: null, px: V2(), spx: V2(), exposure: 1, shade: 0, glow: 0, sharp: 0, vig: 0, seed: 0 }, PRINT),
    };
    for (const m of Object.values(this.p)) if (m.uniforms.clip) { m.uniforms.clip.value = this.p.shade.uniforms.clip.value; m.uniforms.tanHalf.value = this.p.shade.uniforms.tanHalf.value; }
    this.black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.black.needsUpdate = true;
  }
  /** The canvas's size in its own pixels, and how much of that the house is drawn at. */
  size(w, h, scale = this.scale) {
    w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h));
    const a = Math.max(1, Math.round(w * scale)), b = Math.max(1, Math.round(h * scale));
    this.w = w; this.h = h; this.scale = scale;
    if (this.main.width === a && this.main.height === b) return;
    this.main.setSize(a, b);
    for (const t of this.ao) t.setSize(Math.max(1, a >> 1), Math.max(1, b >> 1));
    this.down.forEach((t, i) => t.setSize(Math.max(1, a >> (i + 2)), Math.max(1, b >> (i + 2))));
    this.up.forEach((t, i) => t.setSize(Math.max(1, a >> (i + 2)), Math.max(1, b >> (i + 2))));
  }
  _go(mat, to) { tri.material = mat; this.r.setRenderTarget(to); this.r.render(flat, eyeCam); }
  render(scene, camera, { exposure = 1, shade = 0.7, glow = 0.05, vig = 0.16 } = {}) {
    const R = this.r, P = this.p, m = this.main, flatView = !camera.isPerspectiveCamera, was = R.shadowMap.enabled, clip = R.clippingPlanes;
    R.setRenderTarget(m); R.render(scene, camera);
    // the passes are pictures, not the house: no shadows, no cut
    const redraw = R.shadowMap.needsUpdate; R.shadowMap.needsUpdate = false; R.clippingPlanes = [];
    const u = P.shade.uniforms, dep = m.depthTexture, aoOn = this.shade && !flatView && shade > 0, glowOn = this.glow && !flatView && glow > 0;
    if (!flatView) { u.clip.value.set(camera.near, camera.far); const t = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / camera.zoom; u.tanHalf.value.set(t * camera.aspect, t); }
    if (aoOn) {
      const [a, b] = this.ao; u.tDepth.value = dep; u.px.value.set(1 / m.width, 1 / m.height); this._go(P.shade, a);
      const s = P.soften.uniforms; s.tDepth.value = dep; s.tMap.value = a.texture; s.dir.value.set(1 / a.width, 0); this._go(P.soften, b); s.tMap.value = b.texture; s.dir.value.set(0, 1 / a.height); this._go(P.soften, a);
    }
    if (glowOn) {
      const d = this.down, U = this.up, b = P.bright.uniforms, q = P.down.uniforms, v = P.up.uniforms;
      b.tMap.value = m.texture; b.px.value.set(1 / m.width, 1 / m.height); b.exposure.value = exposure; this._go(P.bright, d[0]);
      for (let i = 1; i < d.length; i++) { q.tMap.value = d[i - 1].texture; q.px.value.set(1 / d[i - 1].width, 1 / d[i - 1].height); this._go(P.down, d[i]); }
      let from = d[3]; for (let i = 2; i >= 0; i--) { v.tMap.value = from.texture; v.tOwn.value = d[i].texture; v.px.value.set(0.5 / from.width, 0.5 / from.height); this._go(P.up, U[i]); from = U[i]; }
    }
    const f = P.print.uniforms;
    f.tMap.value = m.texture; f.tDepth.value = dep; f.tShade.value = this.ao[0].texture; f.tGlow.value = glowOn ? this.up[0].texture : this.black;
    f.px.value.set(1 / m.width, 1 / m.height); f.spx.value.set(1 / this.ao[0].width, 1 / this.ao[0].height);
    f.exposure.value = exposure; f.shade.value = aoOn ? shade : 0; f.glow.value = glowOn ? glow : 0; f.vig.value = flatView ? 0 : vig;
    f.sharp.value = flatView ? 0 : 0.35 + 0.9 * Math.max(0, 1 - this.scale); f.seed.value = (f.seed.value + 5.588238) % 64;
    this._go(P.print, null);
    R.shadowMap.needsUpdate = redraw; R.clippingPlanes = clip; void was;
  }
  dispose() { for (const t of [this.main, ...this.ao, ...this.down, ...this.up]) t.dispose(); for (const m of Object.values(this.p)) m.dispose(); }
}
