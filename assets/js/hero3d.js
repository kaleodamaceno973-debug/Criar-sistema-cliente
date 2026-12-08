// =========================================================
// Hero 3D — gota de ácido hialurônico (pérola líquida)
// Three.js · shader próprio · pausa fora da tela · DPR máx. 2
// =========================================================
import {
  WebGLRenderer, Scene, PerspectiveCamera, IcosahedronGeometry, ShaderMaterial,
  Mesh, BufferGeometry, BufferAttribute, Points, AdditiveBlending
} from '../vendor/three.module.js';

const noise = /* glsl */`
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
    vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
    float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
    vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }`;

const dropVert = /* glsl */`
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vDisp;
  ${noise}
  float field(vec3 p){
    float t = uTime * 0.22;
    return snoise(p * 0.9 + vec3(t, t * 0.7, -t)) * 0.075 + snoise(p * 2.2 - t) * 0.018;
  }
  void main(){
    vec3 p = position;
    // forma de gota: base mais cheia, topo afinando
    float top = smoothstep(0.1, 1.0, p.y);
    p.xz *= 1.0 - top * top * 0.55;
    p.y *= 1.08 + top * 0.22;
    p.y -= 0.08;
    float d = field(normalize(position) + uPointer.xyx * 0.25);
    d += uScroll * 0.12 * snoise(position * 3.0 + uTime * 0.4);
    p += normal * d;
    // normal aproximada por diferenças finitas
    vec3 tng = normalize(cross(normal, vec3(0.0, 1.0, 0.0001)));
    vec3 btg = normalize(cross(normal, tng));
    float e = 0.02;
    vec3 pa = position + tng * e; vec3 pb = position + btg * e;
    vec3 na = pa + normal * field(normalize(pa) + uPointer.xyx * 0.25);
    vec3 nb = pb + normal * field(normalize(pb) + uPointer.xyx * 0.25);
    vec3 n0 = position + normal * field(normalize(position) + uPointer.xyx * 0.25);
    vec3 nrm = normalize(cross(na - n0, nb - n0));
    if (dot(nrm, normal) < 0.0) nrm = -nrm;
    vDisp = d;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * nrm);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;

const dropFrag = /* glsl */`
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vDisp;
  void main(){
    vec3 n = normalize(vNormal);
    float fres = pow(1.0 - max(dot(n, vView), 0.0), 2.4);
    vec3 deep = vec3(0.36, 0.23, 0.20);
    vec3 nude = vec3(0.89, 0.70, 0.62);
    vec3 champ = vec3(0.96, 0.88, 0.79);
    // película iridescente sutil (rosé → champanhe → lilás)
    float hue = fres * 2.2 + vDisp * 3.0 + uTime * 0.05;
    vec3 irid = 0.5 + 0.5 * cos(6.2831 * (hue + vec3(0.0, 0.08, 0.2)));
    irid = mix(nude, irid, 0.28);
    vec3 col = mix(deep, nude, smoothstep(0.0, 1.0, n.y * 0.5 + 0.5 + n.z * 0.25) * 0.8);
    col = mix(col, irid, fres * 0.9);
    // brilho de estúdio: uma luz principal e um recorte de janela
    vec3 L = normalize(vec3(-0.45, 0.75, 0.6));
    vec3 H = normalize(L + vView);
    float spec = pow(max(dot(n, H), 0.0), 140.0) * 1.2;
    float soft = pow(max(dot(n, normalize(vec3(0.7, 0.2, 0.5))), 0.0), 6.0) * 0.18;
    col += champ * (spec + soft);
    col += champ * fres * 0.25;
    gl_FragColor = vec4(col, 1.0);
  }`;

const dustVert = /* glsl */`
  attribute vec3 aSeed;
  uniform float uTime;
  uniform float uPixel;
  varying float vA;
  void main(){
    vec3 p = position;
    float t = uTime * (0.05 + aSeed.x * 0.06) + aSeed.y * 10.0;
    p.y = mod(p.y + t, 7.0) - 3.5;
    p.x += sin(t * 1.3 + aSeed.z * 6.0) * 0.15;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = (2.0 + aSeed.z * 5.0) * uPixel / -mv.z;
    vA = (0.25 + aSeed.x * 0.5) * smoothstep(3.5, 2.2, abs(p.y));
    gl_Position = projectionMatrix * mv;
  }`;
const dustFrag = /* glsl */`
  varying float vA;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vA;
    gl_FragColor = vec4(0.95, 0.83, 0.74, a);
  }`;

export function initHero3D(container, { reduce = false, small = false } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);
  document.documentElement.classList.add('has-webgl');

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 7);

  const uniforms = { uTime: { value: 0 }, uPointer: { value: [0, 0] }, uScroll: { value: 0 } };
  const drop = new Mesh(
    new IcosahedronGeometry(1.1, small ? 40 : 72),
    new ShaderMaterial({ vertexShader: dropVert, fragmentShader: dropFrag, uniforms })
  );
  scene.add(drop);

  const N = small ? 90 : 180;
  const pos = new Float32Array(N * 3);
  const seed = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 6;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 7;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 3 - 0.5;
    seed[i * 3] = Math.random(); seed[i * 3 + 1] = Math.random(); seed[i * 3 + 2] = Math.random();
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new BufferAttribute(pos, 3));
  dustGeo.setAttribute('aSeed', new BufferAttribute(seed, 3));
  const dustUni = { uTime: uniforms.uTime, uPixel: { value: 300 } };
  const dust = new Points(dustGeo, new ShaderMaterial({
    vertexShader: dustVert, fragmentShader: dustFrag, uniforms: dustUni,
    transparent: true, depthWrite: false, blending: AdditiveBlending
  }));
  scene.add(dust);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const state = { visible: true, raf: 0, last: performance.now(), t: 0, intro: 0, scroll: 0 };

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // mantém a gota inteira em telas estreitas
    const fit = w / h < 0.9 ? 1.6 : 1;
    camera.position.z = 7 * fit;
    camera.updateProjectionMatrix();
    dustUni.uPixel.value = h * renderer.getPixelRatio() * 0.012;
  }

  function render(now) {
    const dt = Math.min((now - state.last) / 1000, 0.05);
    state.last = now;
    state.t += dt;
    state.intro = Math.min(state.intro + dt / 1.8, 1);
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    uniforms.uTime.value = state.t;
    uniforms.uPointer.value = [pointer.x, pointer.y];
    uniforms.uScroll.value += (state.scroll - uniforms.uScroll.value) * 0.08;
    const e = 1 - Math.pow(1 - state.intro, 3);
    drop.scale.setScalar(0.6 + 0.4 * e);
    drop.rotation.y = state.t * 0.12 + pointer.x * 0.35;
    drop.rotation.x = -pointer.y * 0.25;
    drop.position.y = Math.sin(state.t * 0.6) * 0.06 + state.scroll * 0.6;
    renderer.render(scene, camera);
  }

  function loop(now) {
    if (!state.visible) { state.raf = 0; return; }
    render(now);
    state.raf = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  if (reduce) {
    state.intro = 1;
    render(performance.now());
    return { setScroll() {} };
  }

  window.addEventListener('pointermove', (ev) => {
    pointer.tx = (ev.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = -((ev.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting && !document.hidden;
    if (state.visible && !state.raf) { state.last = performance.now(); state.raf = requestAnimationFrame(loop); }
  }).observe(container);
  document.addEventListener('visibilitychange', () => {
    state.visible = !document.hidden;
    if (state.visible && !state.raf) { state.last = performance.now(); state.raf = requestAnimationFrame(loop); }
  });

  state.raf = requestAnimationFrame(loop);
  return { setScroll(v) { state.scroll = v; } };
}
