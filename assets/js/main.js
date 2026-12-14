// =========================================================
// DR Tricogold — experiência principal
// GSAP + ScrollTrigger + SplitText · Lenis · Three.js (lazy)
// =========================================================
import Lenis from '../vendor/lenis.mjs';
import { JEWELS, REGIONS, WHATSAPP } from './data.js';

const root = document.documentElement;
root.classList.add('js');

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
const reduce = mqReduce.matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const SplitText = window.SplitText;
const animate = !!(gsap && ScrollTrigger) && !reduce;
if (!animate) root.classList.add('no-anim');
if (gsap && ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (SplitText) gsap.registerPlugin(SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem storage */ } }
};

/* ---------------- WhatsApp links ---------------- */
function bindWhatsApp(scope = document) {
  $$('[data-wa]', scope).forEach((a) => {
    a.setAttribute('href', waLink(a.dataset.wa));
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });
}

/* ---------------- Render: joias ---------------- */
const img = (id, cls = '') => `<picture><source type="image/webp" srcset="assets/img/joias/${id}.webp"><img ${cls} src="assets/img/joias/${id}.jpg" alt="" loading="lazy" decoding="async" width="218" height="218"></picture>`;
let filterTo = null;
function renderShop() {
  const grid = $('#shopGrid');
  grid.innerHTML = JEWELS.map((p) => `<article class="pcard" data-cat="${p.regions.join(' ')}" data-id="${p.id}">
      <div class="pcard__img">${img(p.id).replace('alt=""', `alt="${p.name} em titânio — Tainá Batista"`)}${p.badge ? `<span class="pcard__badge">${p.badge}</span>` : ''}</div>
      <div class="pcard__body">
        <h3 class="pcard__name">${p.name}</h3>
        <p class="pcard__desc">${p.desc}</p>
        <div class="pcard__regions">${p.regions.map((r) => `<span>${REGIONS[r]}</span>`).join('')}</div>
        <div class="pcard__row">
          <span class="pcard__price">${brl(p.price)}</span>
          <button class="pcard__add" type="button" data-add="${p.id}" aria-label="Adicionar ${p.name} à sacola">+</button>
        </div>
      </div>
    </article>`).join('');

  const chips = $$('#shopFilters .chip');
  const apply = (f, animateIn = true) => {
    chips.forEach((x) => { const on = x.dataset.filter === f; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on); });
    const cards = $$('.pcard', grid);
    cards.forEach((card) => card.classList.toggle('is-hidden', f !== 'todas' && !card.dataset.cat.split(' ').includes(f)));
    const shown = cards.filter((x) => !x.classList.contains('is-hidden'));
    if (animate && animateIn) gsap.fromTo(shown, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.03, ease: 'power3.out', overwrite: true });
    else shown.forEach((x) => { x.style.opacity = 1; x.style.transform = 'none'; });
    ScrollTrigger?.refresh();
  };
  filterTo = apply;
  chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter)));
  // botões do mapa da orelha: filtram a loja e rolam até ela
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter-go]');
    if (!b) return;
    apply(b.dataset.filterGo, false);
    const target = $('#joias');
    if (lenis) lenis.scrollTo(target, { offset: -($('#header').offsetHeight - 2), duration: 1.4 }); else target.scrollIntoView();
  });
}

function renderEarJewels() {
  $$('.estep__jewels').forEach((box) => {
    box.innerHTML = box.dataset.jewels.split(',').map((id) => {
      const j = JEWELS.find((x) => x.id === id);
      return j ? `<button type="button" class="ej" data-add="${j.id}" aria-label="Adicionar ${j.name} à sacola">${img(j.id)}<span>${j.name}</span><b>${brl(j.price)}</b></button>` : '';
    }).join('');
  });
}

/* ---------------- Sacola (pedido via WhatsApp) ---------------- */
const cart = {
  items: store.get('tb-cart') || {},
  key(id, v) { return v == null ? id : `${id}|${v}`; },
  add(id, v) {
    const k = this.key(id, v);
    this.items[k] = (this.items[k] || 0) + 1;
    this.save();
  },
  set(k, q) { if (q <= 0) delete this.items[k]; else this.items[k] = q; this.save(); },
  save() { store.set('tb-cart', this.items); renderCart(); },
  lines() {
    return Object.entries(this.items).map(([k, q]) => {
      const [id, v] = k.split('|');
      const p = JEWELS.find((x) => x.id === id);
      if (!p) return null;
      return { k, p, q, price: p.price, label: p.name };
    }).filter(Boolean);
  }
};

function renderCart() {
  const lines = cart.lines();
  const count = lines.reduce((s, l) => s + l.q, 0);
  const total = lines.reduce((s, l) => s + l.q * l.price, 0);
  const countEl = $('#cartCount');
  countEl.textContent = count;
  countEl.classList.toggle('has', count > 0);
  $('#drawerItems').innerHTML = lines.map((l) => `<li class="drawer__item">
      <img src="assets/img/joias/${l.p.id}.jpg" alt="" width="64" height="64">
      <div><h4>${l.label}</h4><small>${brl(l.price)}</small>
        <div class="qty"><button type="button" data-q="-1" data-k="${l.k}" aria-label="Diminuir">−</button><span>${l.q}</span><button type="button" data-q="1" data-k="${l.k}" aria-label="Aumentar">+</button></div>
      </div>
      <b>${brl(l.q * l.price)}</b></li>`).join('');
  $('#drawerEmpty').hidden = lines.length > 0;
  $('#drawerTotal').textContent = brl(total);
  $('#checkout').disabled = lines.length === 0;
}

let lenis = null;
function setupCart() {
  const drawer = $('#drawer');
  $('#drawerItems').setAttribute('data-lenis-prevent', '');
  const open = () => { drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); lenis?.stop(); setTimeout(() => $('.drawer__close', drawer).focus(), 50); };
  const close = () => { drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); lenis?.start(); $('#cartOpen').focus(); };
  $('#cartOpen').addEventListener('click', open);
  $$('[data-close]', drawer).forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) close(); });

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const id = add.dataset.add;
      const p = JEWELS.find((x) => x.id === id);
      cart.add(id, null);
      toast(`${p ? p.name : 'Joia'} adicionada à sacola`);
      if (animate) gsap.fromTo('#cartOpen', { scale: 1 }, { scale: 1.18, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' });
    }
    const q = e.target.closest('[data-q]');
    if (q) cart.set(q.dataset.k, (cart.items[q.dataset.k] || 0) + Number(q.dataset.q));
  });

  $('#checkout').addEventListener('click', () => {
    const lines = cart.lines();
    if (!lines.length) return;
    const total = lines.reduce((s, l) => s + l.q * l.price, 0);
    const msg = ['Olá, Tainá! Quero fazer um pedido de joias pelo site:', '', ...lines.map((l) => `• ${l.q}x ${l.label} — ${brl(l.q * l.price)}`), '', `Total: ${brl(total)}`, '', 'Pode me passar disponibilidade, pagamento e horários para a perfuração?'].join('\n');
    const url = waLink(msg);
    const w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
  });
  renderCart();
}

let toastTimer;
function toast(text) {
  const t = $('#toast');
  t.textContent = text;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2200);
}

/* ---------------- Header, menu, âncoras ---------------- */
function setupHeader() {
  const header = $('#header');
  const burger = $('#burger');
  const nav = $('#nav');
  let lastY = 0, scrolled = null, hidden = null;
  const bar = $('#scrollProgress');
  const onScroll = (y) => {
    const s = y > 30;
    if (s !== scrolled) { scrolled = s; header.classList.toggle('is-scrolled', s); }
    const delta = y - lastY;
    if (Math.abs(delta) > 4) {
      const h = delta > 0 && y > 400 && !nav.classList.contains('is-open');
      if (h !== hidden) { hidden = h; header.classList.toggle('is-hidden', h); }
      lastY = y;
    }
    if (bar) bar.style.transform = `scaleX(${Math.min(1, y / (document.documentElement.scrollHeight - innerHeight || 1))})`;
  };
  if (lenis) lenis.on('scroll', ({ scroll }) => onScroll(scroll));
  else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  const closeMenu = () => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menu'); };
  burger.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    const offset = id === '#topo' ? 0 : -($('#header').offsetHeight - 2);
    if (lenis) lenis.scrollTo(target, { offset, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  // link atual
  const links = $$('.nav a');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('is-current', l.getAttribute('href') === `#${en.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['servicos', 'mapa', 'bebes', 'joias', 'contato'].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------------- Tilt 3D + brilho do cursor ---------------- */
function setupTilt() {
  if (!finePointer || !animate) return;
  $$('.tilt').forEach((el) => {
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    gsap.set(el, { transformPerspective: 900 });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      ry((x - 0.5) * 10);
      rx((0.5 - y) * 8);
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
  if (finePointer) $$('.magnetic').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.4); });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* ---------------- Cursor dourado ---------------- */
function setupCursor() {
  if (!finePointer || !animate) return;
  const el = $('#cursor');
  root.classList.add('has-cursor');
  gsap.set(el, { x: innerWidth / 2, y: innerHeight / 2 });
  const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
  const ring = $('span', el);
  addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); }, { passive: true });
  let hovering = false;
  document.addEventListener('pointerover', (e) => {
    const h = !!e.target.closest('a, button, summary');
    if (h === hovering) return;
    hovering = h;
    el.classList.toggle('is-hover', h);
    gsap.to(ring, { scale: h ? 1.8 : 1, duration: 0.45, ease: 'power3.out', overwrite: true });
  });
  document.addEventListener('pointerleave', () => gsap.to(el, { autoAlpha: 0, duration: 0.3 }));
  document.addEventListener('pointerenter', () => gsap.to(el, { autoAlpha: 1, duration: 0.3 }));
}

/* ---------------- Marquee fluido ---------------- */
function setupMarquee() {
  const track = $('#marquee');
  if (!track) return;
  track.innerHTML += track.innerHTML; // duplica para loop contínuo
  if (!animate) return;
  const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
  // a velocidade do scroll acelera o letreiro; um único ticker suaviza de volta (sem criar tweens por frame)
  let boost = 0;
  const decay = () => {
    boost *= 0.92;
    loop.timeScale(1 + boost);
    if (boost < 0.01) { boost = 0; loop.timeScale(1); gsap.ticker.remove(decay); }
  };
  ScrollTrigger.create({
    trigger: '.marquee', start: 'top bottom', end: 'bottom top',
    onUpdate: (self) => {
      const v = Math.min(4, Math.abs(self.getVelocity()) / 400);
      if (v > boost) { boost = v; gsap.ticker.remove(decay); gsap.ticker.add(decay); }
    },
    onToggle: (self) => (self.isActive ? loop.play() : loop.pause())
  });
}

/* ---------------- Reveals de texto e cards ---------------- */
function setupReveals() {
  if (!animate) return;
  // títulos por linha com máscara
  $$('.split').forEach((el) => {
    if (!SplitText) { gsap.from(el, { opacity: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } }); return; }
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'sline', autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, { yPercent: 115, duration: 1.15, stagger: 0.09, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
      }
    });
  });

  // imagens com máscara + parallax interno
  $$('.reveal-img').forEach((wrap) => {
    const img = $('img', wrap);
    gsap.timeline({ scrollTrigger: { trigger: wrap, start: 'top 82%', once: true } })
      .to(wrap, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.4, ease: 'expo.inOut' })
      .from(img, { scale: 1.3, duration: 1.8, ease: 'expo.out' }, 0);
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // cards em lote
  const batchSel = '.scard, .pcard, .qa';
  gsap.set(batchSel, { y: 36 });
  ScrollTrigger.batch(batchSel, {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out', overwrite: true })
  });

  // eyebrows
  ScrollTrigger.batch('.section .eyebrow, .location .eyebrow', {
    start: 'top 92%', once: true,
    onEnter: (els) => gsap.from(els, { opacity: 0, x: -24, duration: 0.9, ease: 'power3.out', stagger: 0.05 })
  });

  // contadores
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v); }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  // bebês: anéis giram devagar com o scroll e o brinco brilha
  gsap.to('.bb-ring--2', { rotation: 120, svgOrigin: '150 150', ease: 'none', scrollTrigger: { trigger: '.babies', start: 'top bottom', end: 'bottom top', scrub: true } });
  const ear = $('.bb-ear'); const L = ear.getTotalLength(); ear.style.strokeDasharray = L; ear.style.strokeDashoffset = L;
  gsap.timeline({ scrollTrigger: { trigger: '.babies', start: 'top 70%', once: true } })
    .to(ear, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
    .from('.bb-gem', { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(3)' }, '-=0.2')
    .from('.bb-stars path', { scale: 0, rotation: -45, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.12, ease: 'back.out(2)' }, '-=0.3');

  // CTA final: brilho que sobe
  gsap.from('.final__inner .btn', { scale: 0.85, opacity: 0, duration: 1, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.final', start: 'top 70%', once: true } });
}

/* ---------------- Hero: intro, parallax e 3D ---------------- */
let hero3D = null;
function heroIntro() {
  if (!animate) return;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero__title .line:not(.line--script) > span', { yPercent: 120, duration: 1.5, stagger: 0.11 })
    // "cuidado." é escrito da esquerda para a direita, como caligrafia
    .fromTo('#heroScript', { clipPath: 'inset(-20% 100% -20% 0%)', x: -12 }, { clipPath: 'inset(-20% -6% -20% 0%)', x: 0, duration: 1.9, ease: 'power2.inOut' }, 0.55)
    .from('.hero__eyebrow', { opacity: 0, y: 20, duration: 1 }, 0.2)
    .from('.hero__arch', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 26px 26px)', duration: 1.8, ease: 'expo.inOut' }, 0)
    .from('.hero__arch img', { scale: 1.35, duration: 2.4 }, 0)
    .from('.hero__arch-line', { opacity: 0, scale: 0.94, duration: 1.6 }, 0.6)
    .from('.hero__sign', { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.6, ease: 'power2.inOut' }, 1)
    .from('.hero__lead, .hero__ctas > *', { opacity: 0, y: 26, duration: 1.1, stagger: 0.08 }, 0.6)
    .from('.hero__meta', { opacity: 0, duration: 1 }, 1.1)
    .from('.header', { autoAlpha: 0, duration: 1.2, clearProps: 'opacity,visibility' }, 0.3);
}

function heroMotion() {
  if (!animate) return;
  const heroEl = $('.hero');
  gsap.to('#heroPortrait', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: true } });
  if (innerWidth > 820) gsap.to('.hero__content', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({ trigger: heroEl, start: 'top top', end: 'bottom top', onUpdate: (s) => hero3D?.setScroll(s.progress) });

  if (finePointer) {
    const portrait = $('#heroPortrait');
    gsap.set(portrait, { transformPerspective: 1200 });
    const rx = gsap.quickTo(portrait, 'rotationX', { duration: 1.2, ease: 'power3.out' });
    const ry = gsap.quickTo(portrait, 'rotationY', { duration: 1.2, ease: 'power3.out' });
    const ix = gsap.quickTo('.hero__arch img', 'x', { duration: 1.4, ease: 'power3.out' });
    heroEl.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      ry(nx * 7); rx(-ny * 5); ix(-nx * 10);
      hero3D?.setPointer(nx * 2, -ny * 2);
    });
    heroEl.addEventListener('pointerleave', () => { rx(0); ry(0); ix(0); hero3D?.setPointer(0, 0); });
  } else {
    // toque: o dedo "sopra" os fios
    heroEl.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      hero3D?.setPointer((t.clientX / innerWidth - 0.5) * 2, -(t.clientY / innerHeight - 0.5) * 2);
    }, { passive: true });
    heroEl.addEventListener('touchend', () => hero3D?.setPointer(0, 0), { passive: true });
  }
}

async function loadHero3D() {
  if (reduce) return;
  const canvas = $('#heroGL');
  try {
    const mod = await import('./hero3d.js');
    hero3D = mod.initHero(canvas, { mobile: !finePointer || innerWidth < 820 });
    if (hero3D) requestAnimationFrame(() => canvas.classList.add('is-ready'));
  } catch (err) {
    console.warn('[hero3d] usando fallback', err);
  }
}

/* ---------------- Mapa da orelha (pin + scrub) ---------------- */
function setupEarMap() {
  const section = $('#mapa');
  const steps = $$('.estep', section);
  const points = $$('.ep', section);
  const paths = $$('.ear-path', section);
  paths.forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = animate ? L : 0; p.dataset.len = L; });
  const setPoint = (i) => points.forEach((p, k) => p.classList.toggle('is-on', k === i));
  if (!animate) { section.classList.add('is-static'); points.forEach((p) => p.classList.add('is-on')); return; }

  const bar = $('#earBar');
  const num = $('#earNum');
  let current = -1;
  const setStep = (i) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
    setPoint(i);
    num.textContent = String(i + 1).padStart(2, '0');
  };
  setStep(0);
  const mobile = innerWidth < 820;
  const pos = [[178, 462], [110, 132], [184, 112], [208, 300], [244, 246]];
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section, pin: '#earPin', start: 'top top',
      end: () => `+=${innerHeight * (mobile ? 3.6 : 4.2)}`,
      scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${0.2 + self.progress * 0.8})`;
        setStep(Math.min(4, Math.floor(Math.max(0, self.progress - 0.08) / 0.92 * 5 * 0.999)));
      }
    }
  });
  // a orelha se desenha
  tl.to(paths, { strokeDashoffset: 0, duration: 0.45, stagger: 0.05, ease: 'power1.inOut' }, 0)
    .from('#earPoints .ep', { scale: 0, transformOrigin: '50% 50%', duration: 0.2, stagger: 0.05 }, 0.45);
  // a câmera passeia de ponto em ponto
  pos.forEach(([x, y], i) => {
    tl.to('#earSvg', { attr: { viewBox: `${x - 150} ${y - 200} 300 400` }, duration: 0.8, ease: 'power2.inOut' }, 0.6 + i * 1);
  });
  tl.to('#earSvg', { attr: { viewBox: '0 0 400 540' }, duration: 0.8, ease: 'power2.inOut' }, 5.6)
    .to('#earChain', { opacity: 1, duration: 0.3 }, 5.9)
    .fromTo('#earChain', { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 0.6 }, 5.9)
    .to({}, { duration: 0.2 });
}

/* ---------------- Loader ---------------- */
function runLoader() {
  return new Promise((resolve) => {
    const loader = $('#loader');
    const pctEl = $('#loaderPct');
    const img = $('.hero__arch img');
    const start = performance.now();
    let pct = 0;
    let doneFlag = false;
    const waitImg = img.complete ? Promise.resolve() : new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); });
    const waitFonts = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    Promise.all([waitImg, waitFonts]).then(() => { doneFlag = true; });
    const tick = () => {
      const elapsed = performance.now() - start;
      const targetPct = doneFlag ? 100 : Math.min(90, elapsed / 18);
      pct += (targetPct - pct) * 0.18;
      pctEl.textContent = String(Math.round(pct)).padStart(2, '0');
      const finished = (doneFlag && pct > 99 && elapsed > 900) || elapsed > 3200;
      if (finished) {
        pctEl.textContent = '100';
        loader.classList.add('is-done');
        document.body.classList.remove('is-loading');
        resolve();
      } else requestAnimationFrame(tick);
    };
    if (reduce) { loader.classList.add('is-done'); document.body.classList.remove('is-loading'); resolve(); return; }
    requestAnimationFrame(tick);
  });
}

/* ---------------- Boot ---------------- */
function initLenis() {
  if (!animate) return;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1, anchors: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

async function boot() {
  $('#year').textContent = new Date().getFullYear();
  bindWhatsApp();
  renderShop();
  renderEarJewels();
  initLenis();
  setupHeader();
  setupCart();
  setupMarquee();
  setupEarMap();
  setupReveals();
  setupTilt();
  setupCursor();
  heroMotion();

  await runLoader();
  heroIntro();
  loadHero3D();
  ScrollTrigger?.refresh();

  // refresh quando imagens tardias carregarem
  addEventListener('load', () => ScrollTrigger?.refresh(), { once: true });
}

boot();
