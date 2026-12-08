// =========================================================
// DR Tricogold — experiência principal
// GSAP + ScrollTrigger + SplitText · Lenis · Three.js (lazy)
// =========================================================
import Lenis from '../vendor/lenis.mjs';
import { PRODUCTS, DIGITALS, WHATSAPP } from './data.js';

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

/* ---------------- Render: produtos e digitais ---------------- */
function renderShop() {
  const grid = $('#shopGrid');
  grid.innerHTML = PRODUCTS.map((p) => {
    const variants = p.variants
      ? `<div class="pcard__opts" role="group" aria-label="Tamanho">${p.variants.map((v, i) => `<button type="button" data-variant="${i}" class="${i === 0 ? 'is-on' : ''}" aria-pressed="${i === 0}">${v.label}</button>`).join('')}</div>`
      : '';
    return `<article class="pcard" data-cat="${p.cat.join(' ')}" data-id="${p.id}">
      <div class="pcard__img"><img src="assets/img/produtos/${p.img}.jpg" alt="${p.name} — DR Tricogold" loading="lazy" width="218" height="218">${p.badge ? `<span class="pcard__badge">${p.badge}</span>` : ''}</div>
      <div class="pcard__body">
        <h3 class="pcard__name">${p.name}</h3>
        <p class="pcard__desc">${p.desc}</p>
        ${variants}
        <div class="pcard__row">
          <span class="pcard__price">${p.old ? `<s>${brl(p.old)}</s>` : ''}<span data-price>${brl(p.price)}</span></span>
          <button class="pcard__add" type="button" data-add="${p.id}" aria-label="Adicionar ${p.name} à sacola">+</button>
        </div>
      </div>
    </article>`;
  }).join('');

  grid.addEventListener('click', (e) => {
    const vb = e.target.closest('[data-variant]');
    if (!vb) return;
    const card = vb.closest('.pcard');
    const p = PRODUCTS.find((x) => x.id === card.dataset.id);
    $$('[data-variant]', card).forEach((b) => { b.classList.toggle('is-on', b === vb); b.setAttribute('aria-pressed', b === vb); });
    card.dataset.v = vb.dataset.variant;
    $('[data-price]', card).textContent = brl(p.variants[+vb.dataset.variant].price);
  });

  // filtros
  const chips = $$('#shopFilters .chip');
  chips.forEach((c) => c.addEventListener('click', () => {
    chips.forEach((x) => { x.classList.toggle('is-active', x === c); x.setAttribute('aria-pressed', x === c); });
    const f = c.dataset.filter;
    const cards = $$('.pcard', grid);
    cards.forEach((card) => card.classList.toggle('is-hidden', f !== 'todos' && !card.dataset.cat.split(' ').includes(f)));
    const shown = cards.filter((x) => !x.classList.contains('is-hidden'));
    if (animate) gsap.fromTo(shown, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out', overwrite: true });
    else shown.forEach((x) => { x.style.opacity = 1; });
    if (ScrollTrigger) ScrollTrigger.refresh();
  }));
}

function renderDigitals() {
  $('#digitalTrack').innerHTML = DIGITALS.map((d) => {
    const href = d.url || waLink(`Olá, Daisy! Quero comprar: ${d.name} (${brl(d.price)}).`);
    return `<article class="dcard">
      <img src="assets/img/digitais/${d.img}.jpg" alt="${d.name}" loading="lazy" width="218" height="218">
      <div><h4>${d.name}</h4><b>${brl(d.price)}</b><a class="link-arrow" href="${href}" target="_blank" rel="noopener">Comprar</a></div>
    </article>`;
  }).join('');
}

/* ---------------- Sacola (pedido via WhatsApp) ---------------- */
const cart = {
  items: store.get('drt-cart') || {},
  key(id, v) { return v == null ? id : `${id}|${v}`; },
  add(id, v) {
    const k = this.key(id, v);
    this.items[k] = (this.items[k] || 0) + 1;
    this.save();
  },
  set(k, q) { if (q <= 0) delete this.items[k]; else this.items[k] = q; this.save(); },
  save() { store.set('drt-cart', this.items); renderCart(); },
  lines() {
    return Object.entries(this.items).map(([k, q]) => {
      const [id, v] = k.split('|');
      const p = PRODUCTS.find((x) => x.id === id);
      if (!p) return null;
      const variant = p.variants && v != null ? p.variants[+v] : null;
      const price = variant ? variant.price : p.price;
      return { k, p, q, price, label: variant ? `${p.name} (${variant.label})` : p.name };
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
      <img src="assets/img/produtos/${l.p.img}.jpg" alt="" width="64" height="64">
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
      const card = add.closest('.pcard');
      const p = PRODUCTS.find((x) => x.id === id);
      const v = p?.variants ? (card?.dataset.v ?? 0) : null;
      cart.add(id, v);
      toast(`${p ? p.name : 'Produto'} adicionado à sacola`);
      if (animate) gsap.fromTo('#cartOpen', { scale: 1 }, { scale: 1.18, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' });
    }
    const q = e.target.closest('[data-q]');
    if (q) cart.set(q.dataset.k, (cart.items[q.dataset.k] || 0) + Number(q.dataset.q));
  });

  $('#checkout').addEventListener('click', () => {
    const lines = cart.lines();
    if (!lines.length) return;
    const total = lines.reduce((s, l) => s + l.q * l.price, 0);
    const msg = ['Olá, Daisy! Quero fazer um pedido pelo site:', '', ...lines.map((l) => `• ${l.q}x ${l.label} — ${brl(l.q * l.price)}`), '', `Total: ${brl(total)}`, '', 'Pode me passar as formas de pagamento e entrega?'].join('\n');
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
  ['jornada', 'tratamentos', 'resultados', 'produtos', 'cursos', 'contato'].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------------- Tabs de tratamentos ---------------- */
function setupTabs() {
  const tabs = $$('.tab');
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((t) => { const on = t === tab; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
    $$('.treat__panel').forEach((p) => {
      const on = p.id === tab.getAttribute('aria-controls');
      p.hidden = !on;
      p.classList.toggle('is-active', on);
      if (on) {
        const cards = $$('.tcard', p);
        if (animate) gsap.fromTo(cards, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out', overwrite: true });
        else cards.forEach((c) => { c.style.opacity = 1; });
      }
    });
    ScrollTrigger?.refresh();
  }));
}

/* ---------------- Comparador antes/depois ---------------- */
function setupCompare() {
  const frame = $('.compare__frame');
  const reveal = $('#compareReveal');
  const handle = $('#compareHandle');
  if (!frame) return;
  let pct = 50;
  const set = (p) => {
    pct = Math.max(2, Math.min(98, p));
    reveal.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    handle.style.left = `${pct}%`;
    handle.setAttribute('aria-valuenow', Math.round(pct));
  };
  const fromEvent = (e) => { const r = frame.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
  let dragging = false;
  frame.addEventListener('pointerdown', (e) => { dragging = true; frame.setPointerCapture(e.pointerId); fromEvent(e); });
  frame.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
  const end = () => { dragging = false; };
  frame.addEventListener('pointerup', end);
  frame.addEventListener('pointercancel', end);
  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { set(pct - 5); e.preventDefault(); }
    if (e.key === 'ArrowRight') { set(pct + 5); e.preventDefault(); }
  });
  set(50);
  if (animate) {
    const o = { p: 88 };
    gsap.to(o, { p: 50, duration: 1.8, ease: 'expo.inOut', onUpdate: () => set(o.p), scrollTrigger: { trigger: frame, start: 'top 75%', once: true } });
  }
}

/* ---------------- Carrossel touch ---------------- */
function setupCarousel(rootEl) {
  if (!rootEl) return;
  const track = $('.carousel__track', rootEl);
  const items = $$('.rcard', track);
  const dots = $('.carousel__dots', rootEl);
  dots.innerHTML = items.map(() => '<i></i>').join('');
  const dotEls = $$('i', dots);
  const step = () => (items[0]?.getBoundingClientRect().width || 300) + 18;
  const update = () => {
    const i = Math.round(track.scrollLeft / step());
    dotEls.forEach((d, k) => d.classList.toggle('is-on', k === Math.min(i, dotEls.length - 1)));
  };
  track.addEventListener('scroll', update, { passive: true });
  $$('.carousel__btn', rootEl).forEach((b) => b.addEventListener('click', () => track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: reduce ? 'auto' : 'smooth' })));
  if (finePointer) {
    let down = false, startX = 0, startL = 0, moved = false;
    track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; startX = e.clientX; startL = track.scrollLeft; });
    addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-dragging'); }
      track.scrollLeft = startL - dx;
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      track.classList.remove('is-dragging');
      if (moved) track.scrollTo({ left: Math.round(track.scrollLeft / step()) * step(), behavior: 'smooth' });
    });
  }
  update();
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
  $$('.magnetic').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.4); });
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
    const h = !!e.target.closest('a, button, summary, .compare__frame, .carousel__track');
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
  const batchSel = '.help__item, .protocol__list li, .treat__panel.is-active .tcard, .beauty__list li, .pcard, .ccard, .qa';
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

  // letra gigante "D"
  gsap.fromTo('.about__letter', { yPercent: 18, opacity: 0 }, { yPercent: -12, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });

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
    .from('.hero__photo', { opacity: 0, duration: 2.2, ease: 'power2.out' }, 0)
    .from('.hero__photo img', { scale: 1.3, xPercent: 4, duration: 2.8 }, 0)
    .to('.hero__lines path', { strokeDashoffset: 0, duration: 3, stagger: 0.25, ease: 'power2.inOut' }, 0.4)
    .from('.hero__tag', { opacity: 0, y: 20, duration: 1 }, 1)
    .from('.hero__lead, .hero__ctas > *', { opacity: 0, y: 26, duration: 1.1, stagger: 0.08 }, 0.6)
    .from('.hero__meta', { opacity: 0, duration: 1 }, 1.1)
    .from('.header', { autoAlpha: 0, duration: 1.2, clearProps: 'opacity,visibility' }, 0.3);
}

function heroMotion() {
  if (!animate) return;
  const heroEl = $('.hero');
  gsap.to('#heroPortrait', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { yPercent: 18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({ trigger: heroEl, start: 'top top', end: 'bottom top', onUpdate: (s) => hero3D?.setScroll(s.progress) });

  if (finePointer) {
    const portrait = $('#heroPortrait');
    gsap.set(portrait, { transformPerspective: 1200 });
    const rx = gsap.quickTo(portrait, 'rotationX', { duration: 1.2, ease: 'power3.out' });
    const ry = gsap.quickTo(portrait, 'rotationY', { duration: 1.2, ease: 'power3.out' });
    const ix = gsap.quickTo('.hero__photo img', 'x', { duration: 1.4, ease: 'power3.out' });
    heroEl.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      ry(nx * 3); rx(-ny * 2); ix(-nx * 18);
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

/* ---------------- Cine: imagem que se expande ---------------- */
function setupCine() {
  if (!animate) return;
  const mobile = innerWidth < 820;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.cine', pin: '#cinePin', start: 'top top', end: () => `+=${innerHeight * 1.6}`, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true }
  });
  tl.to('#cineFrame', { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, ease: 'power2.inOut' }, 0)
    .fromTo('#cineFrame img', { scale: 1.35 }, { scale: 1, duration: 1.2 }, 0)
    .from('.cine__text .eyebrow, .cine__title span, .cine__lead', { opacity: 0, y: 50, stagger: 0.12, duration: 0.5 }, mobile ? 0.55 : 0.5)
    .to({}, { duration: 0.35 });
  // parallax da textura no CTA final
  gsap.fromTo('.final__bg', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------------- Jornada do fio (pin + scrub) ---------------- */
function setupJourney() {
  const section = $('#jornada');
  const steps = $$('.jstep', section);
  const hair = $('#jHair');
  const len = hair.getTotalLength();
  hair.style.strokeDasharray = `${len}`;

  if (!animate) {
    section.classList.add('is-static');
    hair.style.strokeDashoffset = '0';
    return;
  }

  hair.style.strokeDashoffset = `${len}`;
  const bar = $('#journeyBar');
  const num = $('#journeyNum');
  let current = 0;
  const setStep = (i) => {
    if (i === current) return;
    current = i;
    steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
    num.textContent = String(i + 1).padStart(2, '0');
  };

  // partículas douradas
  const pWrap = $('#journeyParticles');
  pWrap.innerHTML = Array.from({ length: 14 }, () => '<i></i>').join('');
  const dots = $$('i', pWrap);
  dots.forEach((d) => gsap.set(d, { left: `${gsap.utils.random(35, 75)}%`, top: `${gsap.utils.random(15, 85)}%` }));

  const mobile = innerWidth < 820;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      pin: '#journeyPin',
      start: 'top top',
      end: () => `+=${innerHeight * (mobile ? 4.2 : 5)}`,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${0.2 + self.progress * 0.8})`;
        setStep(Math.min(4, Math.floor(self.progress * 5 * 0.999)));
      },
      onToggle: (self) => {
        if (self.isActive) gsap.to(dots, { opacity: () => gsap.utils.random(0.3, 0.9), y: () => gsap.utils.random(-80, -20), duration: () => gsap.utils.random(2, 4), repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.2, overwrite: true });
        else gsap.to(dots, { opacity: 0, duration: 0.4, overwrite: true });
      }
    }
  });

  // 01 — lente tricoscópica percorre a superfície
  tl.fromTo('#jLens', { x: 130, y: 300, opacity: 1 }, { x: 670, y: 300, duration: 0.9, ease: 'sine.inOut' }, 0)
    .to('#jLens', { x: 400, y: 300, scale: 1.25, duration: 0.3 }, 0.9)
  // 02 — higienização, ozônio e alta frequência
    .to('#jLens', { opacity: 0, scale: 1.6, duration: 0.3 }, 1.15)
    .fromTo('#jVapor', { opacity: 0, y: 30 }, { opacity: 0.55, y: -40, duration: 0.6 }, 1.1)
    .to('#jVapor', { opacity: 0, y: -110, duration: 0.4 }, 1.7)
    .to('#jSebum', { opacity: 0, duration: 0.6 }, 1.2)
    .to('#jSurface', { attr: { stroke: '#a3835a' }, duration: 0.5 }, 1.3)
  // 03 — zoom no folículo, caneta e ativos
    .to('#jCam', { scale: mobile ? 1.55 : 1.75, svgOrigin: '400 470', duration: 1, ease: 'power2.inOut' }, 2)
    .fromTo('#jPen', { opacity: 0, x: 60, y: -40 }, { opacity: 1, x: -60, y: 90, duration: 0.6 }, 2.05)
    .fromTo('#jDrops circle', { y: 0, opacity: 1 }, { y: 420, opacity: 0, duration: 0.7, stagger: 0.05, ease: 'power1.in' }, 2.25)
    .to('#jPen', { opacity: 0, y: 40, duration: 0.3 }, 2.75)
    .fromTo('#jBulbGlow', { opacity: 0 }, { opacity: 0.6, duration: 0.5 }, 2.5)
  // 04 — nutrição: o vaso acende e alimenta o bulbo
    .to('#jVesselGlow', { opacity: 1, duration: 0.3 }, 3)
    .fromTo('#jVesselGlow', { strokeDashoffset: 0 }, { strokeDashoffset: -280, duration: 1 }, 3)
    .to('#jBulb', { scale: 1.18, svgOrigin: '400 555', duration: 0.6, ease: 'power2.out' }, 3.2)
    .to('#jBulbGlow', { opacity: 1, duration: 0.6 }, 3.2)
  // 05 — LED e fio forte
    .to('#jCam', { scale: 1, svgOrigin: '400 470', duration: 0.9, ease: 'power2.inOut' }, 4)
    .to('#jLed', { opacity: 0.16, duration: 0.4 }, 4)
    .to('#jLed', { opacity: 0, duration: 0.4 }, 4.6)
    .to('#jHair', { strokeDashoffset: 0, duration: 0.9, ease: 'power1.out' }, 4.05)
    .to('#jHairThin', { opacity: 0, duration: 0.5 }, 4.3)
    .to('#jSide', { opacity: 0.9, duration: 0.6 }, 4.2)
    .to({}, { duration: 0.15 }); // respiro final
}

/* ---------------- Loader ---------------- */
function runLoader() {
  return new Promise((resolve) => {
    const loader = $('#loader');
    const pctEl = $('#loaderPct');
    const img = $('.hero__photo img');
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
  renderDigitals();
  initLenis();
  setupHeader();
  setupCart();
  setupTabs();
  setupMarquee();
  setupCine();
  setupJourney();
  setupReveals();
  setupCompare();
  setupCarousel($('#resultsCarousel'));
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
