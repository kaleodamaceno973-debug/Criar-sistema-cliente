// =========================================================
// Hero 3D — argolas douradas flutuando + brilhos
// Three.js · metal com ambiente gerado (sem textura externa)
// pausa fora da tela · DPR máx. 2 · qualidade adaptativa
// =========================================================
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, TorusGeometry, IcosahedronGeometry,
  SphereGeometry, MeshStandardMaterial, MeshBasicMaterial, BackSide, PMREMGenerator,
  DirectionalLight, Color, BufferGeometry, BufferAttribute, ShaderMaterial, Points,
  NormalBlending, InstancedMesh, Object3D, SRGBColorSpace, ACESFilmicToneMapping
} from '../vendor/three.module.js';

function makeEnvironment(renderer) {
  // estúdio claro e quente: o metal reflete creme, rosa e pontos de luz
  const env = new Scene();
  const geo = new SphereGeometry(10, 32, 16);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const top = new Color('#fff8ec'), mid = new Color('#f1d9c9'), low = new Color('#7a5a3a');
  const c = new Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 10;
    if (y > 0) c.copy(mid).lerp(top, y); else c.copy(mid).lerp(low, -y);
    colors.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new BufferAttribute(colors, 3));
  env.add(new Mesh(geo, new MeshBasicMaterial({ vertexColors: true, side: BackSide })));
  // painéis de luz (softboxes)
  const panel = new MeshBasicMaterial({ color: new Color(6, 5.6, 5) });
  [[4, 3, 6, 0.6], [-6, 2, 3, -0.8], [0, 7, -2, 0]].forEach(([x, y, z, r]) => {
    const m = new Mesh(new SphereGeometry(1.6, 12, 8), panel);
    m.position.set(x, y, z); m.rotation.y = r; env.add(m);
  });
  const pmrem = new PMREMGenerator(renderer);
  const tex = pmrem.fromScene(env, 0.04).texture;
  pmrem.dispose();
  env.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return tex;
}

const sparkVert = /* glsl */`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uDpr;
  varying float vA;
  void main(){
    vec3 p = position;
    p.y += sin(uTime * (0.3 + aSeed.x * 0.4) + aSeed.y * 6.28) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = pow(max(0.0, sin(uTime * (0.8 + aSeed.w * 1.6) + aSeed.y * 30.0)), 6.0);
    vA = tw;
    gl_PointSize = (6.0 + aSeed.z * 10.0) * uDpr * (7.0 / -mv.z);
  }
`;
const sparkFrag = /* glsl */`
  uniform vec3 uColor;
  varying float vA;
  void main(){
    vec2 c = gl_PointCoord - 0.5;
    // estrela de 4 pontas
    float star = max(0.0, 1.0 - (abs(c.x) * 14.0 + abs(c.y) * 2.2)) + max(0.0, 1.0 - (abs(c.y) * 14.0 + abs(c.x) * 2.2));
    float core = smoothstep(0.12, 0.0, length(c));
    float a = clamp(star + core, 0.0, 1.0) * vA;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;

export function initHero(canvas, { mobile = false } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, depth: true, powerPreference: 'high-performance', stencil: false });
  } catch (e) { return null; }
  if (!renderer.getContext()) return null;

  const maxDpr = Math.min(window.devicePixelRatio || 1, 2);
  let dpr = Math.min(maxDpr, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  scene.environment = makeEnvironment(renderer);
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 12);
  const key = new DirectionalLight(0xfff1dc, 1.4);
  key.position.set(3, 5, 6);
  scene.add(key);

  const gold = new MeshStandardMaterial({ color: new Color('#e6bf78'), metalness: 1, roughness: 0.22 });
  const silver = new MeshStandardMaterial({ color: new Color('#e9e6e2'), metalness: 1, roughness: 0.2 });
  const crystal = new MeshStandardMaterial({ color: new Color('#ffffff'), metalness: 0.15, roughness: 0.02, emissive: new Color('#fff4e6'), emissiveIntensity: 0.25 });

  const SEG = mobile ? 48 : 72;
  const rings = [];
  const group = new Group();
  scene.add(group);
  const layout = mobile
    ? [[-2.2, 3.6, 0, 0.75, gold, true], [2.4, 2.6, -1, 0.6, silver, false], [-2.6, -3.2, 0.5, 0.55, gold, false], [2.2, -3.8, -0.5, 0.8, gold, true]]
    : [[-6.4, 2.6, -1, 0.9, gold, true], [-4.2, -2.8, 0.6, 0.62, silver, false], [5.6, 3.2, -1.6, 0.7, gold, false], [6.4, -2.4, 0, 0.95, gold, true], [1.4, 4.2, -3, 0.5, gold, false], [-1, -4.4, -2, 0.55, silver, true]];
  const dummy = new Object3D();
  layout.forEach(([x, y, z, r, mat, gems]) => {
    const g = new Group();
    const torus = new Mesh(new TorusGeometry(r, r * 0.085, 12, SEG), mat);
    g.add(torus);
    if (gems) {
      // cristais cravejados em metade da argola (uma única chamada de desenho)
      const n = 11;
      const inst = new InstancedMesh(new IcosahedronGeometry(r * 0.085, 0), crystal, n);
      for (let i = 0; i < n; i++) {
        const a = -Math.PI * 0.05 + (i / (n - 1)) * Math.PI * 1.1;
        dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, r * 0.07);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      g.add(inst);
    }
    g.position.set(x, y, z);
    g.rotation.set(Math.random() * 1.2 - 0.6, Math.random() * 1.2 - 0.6, Math.random() * Math.PI);
    g.userData = { base: g.position.clone(), rot: g.rotation.clone(), sp: 0.2 + Math.random() * 0.3, ph: Math.random() * 6.28 };
    group.add(g);
    rings.push(g);
  });

  // brilhos (estrelinhas de 4 pontas)
  const N = mobile ? 40 : 70;
  const sp = new Float32Array(N * 3), seed = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) {
    sp.set([(Math.random() - 0.5) * 18, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 4], i * 3);
    seed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
  }
  const sGeo = new BufferGeometry();
  sGeo.setAttribute('position', new BufferAttribute(sp, 3));
  sGeo.setAttribute('aSeed', new BufferAttribute(seed, 4));
  const sUni = { uTime: { value: 0 }, uDpr: { value: dpr }, uColor: { value: new Color('#c89b4e') } };
  const sparks = new Points(sGeo, new ShaderMaterial({ vertexShader: sparkVert, fragmentShader: sparkFrag, uniforms: sUni, transparent: true, depthWrite: false, blending: NormalBlending }));
  sparks.frustumCulled = false;
  scene.add(sparks);

  const resize = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let last = performance.now(), t = 0, running = false;
  const target = { x: 0, y: 0 }, pointer = { x: 0, y: 0 };
  let scroll = 0, scrollTarget = 0;
  let acc = 0, n = 0, level = 0;
  const degrade = () => {
    level++;
    if (level === 1 && dpr > 1) { dpr = 1; renderer.setPixelRatio(dpr); sUni.uDpr.value = dpr; resize(); }
    else if (level === 2) { rings.slice(Math.ceil(rings.length / 2)).forEach((r) => { r.visible = false; }); sGeo.setDrawRange(0, Math.floor(N / 2)); }
  };

  const frame = (now) => {
    const dtMs = now - last; last = now;
    if (level < 2) { acc += dtMs; n++; if (n === 45) { if (acc / n > 24) degrade(); acc = 0; n = 0; } }
    t += Math.min(dtMs / 1000, 0.05);
    sUni.uTime.value = t;
    pointer.x += (target.x - pointer.x) * 0.05;
    pointer.y += (target.y - pointer.y) * 0.05;
    scroll += (scrollTarget - scroll) * 0.1;
    for (const g of rings) {
      const u = g.userData;
      g.position.y = u.base.y + Math.sin(t * u.sp + u.ph) * 0.25 + scroll * 3 * (u.base.y > 0 ? 1 : -1);
      g.position.x = u.base.x + pointer.x * 0.35 * (1 + u.base.z * -0.2);
      g.rotation.x = u.rot.x + Math.sin(t * u.sp * 0.8 + u.ph) * 0.35 + pointer.y * 0.3;
      g.rotation.y = u.rot.y + t * u.sp * 0.6 + pointer.x * 0.4;
    }
    group.rotation.y = pointer.x * 0.08;
    renderer.render(scene, camera);
  };
  const start = () => { if (running) return; running = true; last = performance.now(); acc = 0; n = 0; renderer.setAnimationLoop(frame); };
  const stop = () => { if (!running) return; running = false; renderer.setAnimationLoop(null); };

  let inView = true, scrolledAway = false;
  const sync = () => { if (inView && !scrolledAway && !document.hidden) start(); else stop(); };
  const io = new IntersectionObserver(([en]) => { inView = en.isIntersecting; sync(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); canvas.classList.remove('is-ready'); }, { once: true });
  sync();

  return {
    setPointer(x, y) { target.x = x; target.y = y; },
    setScroll(p) {
      scrollTarget = p;
      const away = p > 0.7;
      if (away !== scrolledAway) { scrolledAway = away; sync(); }
    },
    dispose() { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', sync); renderer.dispose(); }
  };
}
