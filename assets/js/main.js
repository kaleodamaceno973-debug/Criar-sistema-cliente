// =========================================================
// Dra. Jéssica Pacheco — experiência principal
// GSAP + ScrollTrigger + SplitText · Lenis · Three.js (lazy)
// =========================================================
import Lenis from '../vendor/lenis.mjs';
import { WHATSAPP, MENSAGEM_PADRAO, INSTAGRAM, RESULTADOS } from './data.js';

const root = document.documentElement;
root.classList.add('js');

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = matchMedia('(max-width: 980px)').matches;
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const SplitText = window.SplitText;
const animate = !!(gsap && ScrollTrigger) && !reduce;
if (animate) root.classList.add('anim'); else root.classList.add('no-anim');
if (gsap && ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (SplitText) gsap.registerPlugin(SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

// ---------- links de contato vindos de data.js ----------
const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM_PADRAO)}`;
$$('.js-wa').forEach((a) => { a.href = wa; });
$$('.js-ig').forEach((a) => { a.href = INSTAGRAM; });

// ---------- menu mobile ----------
const menuBtn = $('#menuBtn');
const nav = $('#nav');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.querySelector('.sr').textContent = open ? 'Fechar menu' : 'Abrir menu';
  nav.classList.toggle('is-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (lenis) open ? lenis.stop() : lenis.start();
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
$$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); } });

// ---------- procedimentos (acordeão) ----------
$$('.proc').forEach((item, i) => {
  const head = $('.proc__head', item);
  const body = $('.proc__body', item);
  body.id = `proc-${i}`;
  head.setAttribute('aria-controls', body.id);
  head.addEventListener('click', () => {
    const open = head.getAttribute('aria-expanded') !== 'true';
    head.setAttribute('aria-expanded', String(open));
    item.classList.toggle('is-open', open);
    if (ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 480);
  });
});

// ---------- resultados (antes e depois) ----------
const grid = $('#resultsGrid');
if (RESULTADOS.length) {
  $('#resultsEmpty').hidden = true;
  RESULTADOS.forEach((r) => {
    const fig = document.createElement('figure');
    fig.className = 'ba';
    fig.innerHTML = `
      <div class="ba__frame">
        <img src="${r.antes}" alt="${r.titulo}, antes" loading="lazy">
        <img class="ba__after" src="${r.depois}" alt="${r.titulo}, depois" loading="lazy">
        <input class="ba__range" type="range" min="0" max="100" value="50" aria-label="Comparar antes e depois: ${r.titulo}">
        <span class="ba__line" aria-hidden="true"></span>
      </div>
      <figcaption><strong>${r.titulo}</strong><span>Antes e depois</span></figcaption>`;
    const frame = $('.ba__frame', fig);
    $('.ba__range', fig).addEventListener('input', (e) => frame.style.setProperty('--pos', `${e.target.value}%`));
    grid.appendChild(fig);
  });
}

// ---------- scroll suave ----------
let lenis = null;
if (animate) {
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id.length > 1 ? $(id) : null;
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: id === '#topo' ? 0 : -60 });
    history.replaceState(null, '', id);
  }));
}

// ---------- header: some ao descer, volta ao subir ----------
const header = $('#header');
const progress = $('#progress');
const waFloat = $('.wa-float');
const visit = $('#visita');
let lastY = window.scrollY;
function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle('is-scrolled', y > 40);
  header.classList.toggle('is-hidden', y > lastY && y > innerHeight * 0.6 && !nav.classList.contains('is-open'));
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  const vr = visit.getBoundingClientRect();
  waFloat.classList.toggle('is-away', vr.top < innerHeight * 0.6 && vr.bottom > 0);
  lastY = y;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- 3D do hero (carrega depois do conteúdo) ----------
let hero3d = null;
const canvasHost = $('#heroCanvas');
const load3D = () => import('./hero3d.js')
  .then((m) => { hero3d = m.initHero3D(canvasHost, { reduce, small }); })
  .catch(() => {});
if ('requestIdleCallback' in window) requestIdleCallback(load3D, { timeout: 1200 }); else setTimeout(load3D, 300);

// ---------- animações ----------
if (animate) {
  // Entrada do hero: o único momento coreografado da página
  const title = $('.hero__title');
  const split = SplitText ? new SplitText(title, { type: 'lines', mask: 'lines', linesClass: 'line' }) : null;
  gsap.set(title, { visibility: 'visible' });
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 });
  const show = () => ({ autoAlpha: 1, y: 0, duration: 0.9 });
  tl.fromTo('.hero__place', { autoAlpha: 0, y: 12 }, show(), 0)
    .from(split ? split.lines : title, { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.1)
    .fromTo('.hero__lede', { autoAlpha: 0, y: 16 }, show(), 0.65)
    .fromTo('.hero__actions', { autoAlpha: 0, y: 16 }, show(), 0.8)
    .fromTo('.hero__sign', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 1.1)
    .from(canvasHost, { autoAlpha: 0, duration: 1.6, ease: 'power2.out' }, 0.2);

  // A gota reage à rolagem do hero
  ScrollTrigger.create({
    trigger: '.hero', start: 'top top', end: 'bottom top',
    onUpdate: (self) => hero3d && hero3d.setScroll(self.progress),
  });
  gsap.to('.hero__copy', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Manifesto: as palavras acendem conforme a leitura
  const manifesto = $('#manifesto');
  if (SplitText) {
    const words = new SplitText(manifesto, { type: 'words', wordsClass: 'word' }).words;
    gsap.to(words, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: manifesto, start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
    });
  }

  // Como funciona: rolagem horizontal no desktop
  const mm = gsap.matchMedia();
  mm.add('(min-width: 981px)', () => {
    const track = $('#stepsTrack');
    const viewport = $('#stepsViewport');
    const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
    gsap.to(track, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: '.steps', start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
    });
  });

  // Sobre: o monograma desliza devagar (parallax leve)
  gsap.fromTo('.about__mark', { yPercent: 12 }, { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
}
