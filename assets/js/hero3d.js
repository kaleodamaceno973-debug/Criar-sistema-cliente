// =========================================================
// Hero 3D — fios dourados em movimento + poeira de luz
// Three.js · shaders leves · pausa fora da tela · DPR máx. 2
// =========================================================
import {
  WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute,
  ShaderMaterial, LineSegments, Points, AdditiveBlending, Color
} from '../vendor/three.module.js';

const strandVert = /* glsl */`
  attribute float aT;
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform float uAspect;
  varying float vT;
  varying float vAlpha;
  void main(){
    float t = aT;
    float s = aSeed.x;
    float ph = aSeed.y * 6.28318;
    float len = mix(5.5, 9.0, aSeed.z);
    float depth = aSeed.w;

    vec3 p;
    // fios fluem da esquerda-baixo para a direita-cima, como cabelo ao vento
    p.x = mix(-7.5, 6.5, s) * uAspect * 0.62 + (t - 0.35) * len * 0.95;
    p.y = -4.2 + t * len * 0.55 + sin(s * 5.0 + ph) * 0.35;
    p.z = mix(-4.0, 1.8, depth);

    float w = uTime * 0.32 + ph;
    p.x += sin(t * 3.1 + w + s * 4.0) * 0.55 * t + sin(t * 8.0 + w * 1.9) * 0.05;
    p.y += cos(t * 2.4 + w * 0.8) * 0.42 * t;
    p.z += sin(t * 3.6 + w * 1.2) * 0.35;

    // vento do mouse / toque (age mais nas pontas)
    float tip = t * t;
    p.x += uPointer.x * 1.4 * tip;
    p.y += uPointer.y * 0.9 * tip;

    // scroll: os fios sobem e se abrem
    p.y += uScroll * 3.2 * t;
    p.x += uScroll * 1.2 * (s - 0.5) * t;

    vT = t;
    float fade = smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.78, 1.0, t));
    vAlpha = fade * mix(0.18, 0.85, depth) * (1.0 - uScroll * 0.55);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const strandFrag = /* glsl */`
  uniform vec3 uGoldA;
  uniform vec3 uGoldB;
  varying float vT;
  varying float vAlpha;
  void main(){
    vec3 c = mix(uGoldA, uGoldB, smoothstep(0.2, 0.9, vT));
    gl_FragColor = vec4(c * vAlpha, vAlpha);
  }
`;

const dustVert = /* glsl */`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uScroll;
  uniform float uDpr;
  uniform vec2 uPointer;
  varying float vA;
  void main(){
    vec3 p = position;
    float sp = 0.15 + aSeed.x * 0.35;
    p.y = mod(p.y + uTime * sp + 6.0, 12.0) - 6.0;
    p.x += sin(uTime * 0.4 + aSeed.y * 6.28) * 0.35 + uPointer.x * 0.4 * aSeed.z;
    p.y += uScroll * 2.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.55 + 0.45 * sin(uTime * (1.2 + aSeed.w * 2.5) + aSeed.y * 20.0);
    vA = tw * (0.35 + aSeed.z * 0.65);
    gl_PointSize = (2.0 + aSeed.z * 5.0) * uDpr * (6.0 / -mv.z);
  }
`;

const dustFrag = /* glsl */`
  uniform vec3 uColor;
  varying float vA;
  void main(){
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    gl_FragColor = vec4(uColor * a * vA, a * vA);
  }
`;

export function initHero(canvas, { mobile = false } = {}) {
  let renderer;
  try {
    // sem MSAA: com DPR >= 1.5 as linhas já ficam suaves e o custo de preenchimento cai bastante
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance', premultipliedAlpha: true, stencil: false, depth: false });
  } catch (e) {
    return null;
  }
  if (!renderer.getContext()) return null;

  // DPR máximo 2, começando em 1.5: o custo cresce com o quadrado do DPR
  const maxDpr = Math.min(window.devicePixelRatio || 1, 2);
  let dpr = Math.min(maxDpr, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const lowPower = mobile || (navigator.hardwareConcurrency || 8) <= 4;
  const STRANDS = lowPower ? 70 : 150;
  const SEGS = lowPower ? 36 : 56;
  const DUST = lowPower ? 140 : 320;

  // ---- fios (LineSegments: pares de vértices por segmento) ----
  const vCount = STRANDS * SEGS * 2;
  const aT = new Float32Array(vCount);
  const aSeed = new Float32Array(vCount * 4);
  const pos = new Float32Array(vCount * 3);
  let k = 0;
  for (let i = 0; i < STRANDS; i++) {
    const seed = [Math.random(), Math.random(), Math.random(), Math.pow(Math.random(), 0.7)];
    for (let j = 0; j < SEGS; j++) {
      for (let e = 0; e < 2; e++) {
        aT[k] = (j + e) / SEGS;
        aSeed.set(seed, k * 4);
        k++;
      }
    }
  }
  const sGeo = new BufferGeometry();
  sGeo.setAttribute('position', new BufferAttribute(pos, 3));
  sGeo.setAttribute('aT', new BufferAttribute(aT, 1));
  sGeo.setAttribute('aSeed', new BufferAttribute(aSeed, 4));
  const uniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uPointer: { value: { x: 0, y: 0 } },
    uAspect: { value: 1 },
    uGoldA: { value: new Color('#8c6a2e') },
    uGoldB: { value: new Color('#f3dfa6') }
  };
  const sMat = new ShaderMaterial({ vertexShader: strandVert, fragmentShader: strandFrag, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const strands = new LineSegments(sGeo, sMat);
  strands.frustumCulled = false;
  scene.add(strands);

  // ---- poeira dourada ----
  const dPos = new Float32Array(DUST * 3);
  const dSeed = new Float32Array(DUST * 4);
  for (let i = 0; i < DUST; i++) {
    dPos[i * 3] = (Math.random() - 0.5) * 16;
    dPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    dPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    dSeed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
  }
  const dGeo = new BufferGeometry();
  dGeo.setAttribute('position', new BufferAttribute(dPos, 3));
  dGeo.setAttribute('aSeed', new BufferAttribute(dSeed, 4));
  const dUniforms = { uTime: uniforms.uTime, uScroll: uniforms.uScroll, uPointer: uniforms.uPointer, uDpr: { value: dpr }, uColor: { value: new Color('#ecd8a3') } };
  const dMat = new ShaderMaterial({ vertexShader: dustVert, fragmentShader: dustFrag, uniforms: dUniforms, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const dust = new Points(dGeo, dMat);
  dust.frustumCulled = false;
  scene.add(dust);

  // ---- tamanho ----
  const resize = () => {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    uniforms.uAspect.value = Math.max(0.6, Math.min(1.6, camera.aspect));
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  // ---- loop com pausa fora da tela + qualidade adaptativa ----
  let last = performance.now();
  let elapsed = 0;
  let running = false;
  const target = { x: 0, y: 0 };
  const pointer = uniforms.uPointer.value;
  let scrollTarget = 0;
  // mede o tempo médio de frame; se passar do orçamento, reduz DPR e depois a quantidade de fios
  let acc = 0, n = 0, level = 0;
  const strandVerts = sGeo.attributes.position.count;
  const dustCount = dGeo.attributes.position.count;
  const degrade = () => {
    level++;
    if (level === 1 && dpr > 1) { dpr = 1; renderer.setPixelRatio(dpr); dUniforms.uDpr.value = dpr; resize(); }
    else if (level === 2) { sGeo.setDrawRange(0, Math.floor(strandVerts * 0.55 / (SEGS * 2)) * SEGS * 2); dGeo.setDrawRange(0, Math.floor(dustCount * 0.5)); }
    else if (level === 3) { sGeo.setDrawRange(0, Math.floor(strandVerts * 0.3 / (SEGS * 2)) * SEGS * 2); dGeo.setDrawRange(0, Math.floor(dustCount * 0.3)); }
  };

  const frame = (now) => {
    const dtMs = now - last;
    last = now;
    const dt = Math.min(dtMs / 1000, 0.05);
    if (level < 3) {
      acc += dtMs; n++;
      if (n === 45) { if (acc / n > 24) degrade(); acc = 0; n = 0; }
    }
    elapsed += dt;
    uniforms.uTime.value = elapsed;
    pointer.x += (target.x - pointer.x) * 0.045;
    pointer.y += (target.y - pointer.y) * 0.045;
    uniforms.uScroll.value += (scrollTarget - uniforms.uScroll.value) * 0.1;
    camera.position.x = pointer.x * 0.35;
    camera.position.y = pointer.y * 0.25;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };
  const start = () => { if (running) return; running = true; last = performance.now(); acc = 0; n = 0; renderer.setAnimationLoop(frame); };
  const stop = () => { if (!running) return; running = false; renderer.setAnimationLoop(null); };

  let inView = true;
  let scrolledAway = false;
  const sync = () => { if (inView && !scrolledAway && !document.hidden) start(); else stop(); };
  const io = new IntersectionObserver(([en]) => { inView = en.isIntersecting; sync(); }, { threshold: 0 });
  io.observe(canvas);
  const onVis = () => sync();
  document.addEventListener('visibilitychange', onVis);

  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); canvas.classList.remove('is-ready'); }, { once: true });

  sync();

  return {
    setPointer(x, y) { target.x = x; target.y = y; },
    setScroll(p) {
      scrollTarget = p;
      // quase fora da tela: para de renderizar antes do IntersectionObserver
      const away = p > 0.7;
      if (away !== scrolledAway) { scrolledAway = away; sync(); }
    },
    dispose() {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      sGeo.dispose(); sMat.dispose(); dGeo.dispose(); dMat.dispose();
      renderer.dispose();
    }
  };
}
