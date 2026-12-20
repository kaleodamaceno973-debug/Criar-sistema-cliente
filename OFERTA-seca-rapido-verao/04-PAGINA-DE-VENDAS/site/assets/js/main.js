/* Seca Rápido Verão 2027 · interações da página
   Depende (opcional) de: gsap, ScrollTrigger, Lenis, SR3D. Sem eles, a página funciona estática. */
(function () {
  "use strict";
  var CFG = window.SR_CONFIG || {};
  var doc = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var HAS_GSAP = !!(window.gsap && window.ScrollTrigger);
  var ANIM = HAS_GSAP && !RM;

  /* ---------- Pixel da Meta ---------- */
  if (CFG.PIXEL_ID) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", CFG.PIXEL_ID); fbq("track", "PageView");
    fbq("track", "ViewContent", { content_name: "Seca Rápido Verão 2027", value: CFG.PRECO, currency: "BRL" });
  }

  /* ---------- Checkout (repassa UTMs) ---------- */
  var toast = $("#toast"), tt;
  function showToast(m) { toast.textContent = m; toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("on"); }, 3400); }
  function checkoutUrl() {
    var url = new URL(CFG.CHECKOUT, location.href), q = new URLSearchParams(location.search);
    q.forEach(function (v, k) { if (/^(utm_|src$|sck$|fbclid$|xcod$)/.test(k) && !url.searchParams.has(k)) url.searchParams.set(k, v); });
    return url.toString();
  }
  $$("[data-checkout]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (CFG.CHECKOUT) {
        if (window.fbq) fbq("track", "InitiateCheckout", { content_name: "Seca Rápido Verão 2027", value: CFG.PRECO, currency: "BRL" });
        location.href = checkoutUrl();
      } else {
        goTo("#oferta");
        showToast("As vendas abrem em breve. O link de pagamento ainda não foi configurado.");
      }
    });
  });

  /* ---------- Depoimentos (só reais, vindos da configuração) ---------- */
  var deps = CFG.DEPOIMENTOS || [];
  if (deps.length) {
    var track = $("#depoTrack");
    deps.forEach(function (d) {
      var el = document.createElement("article"); el.className = "depo-card";
      if (d.foto) { var im = document.createElement("img"); im.src = d.foto; im.alt = ""; im.loading = "lazy"; el.appendChild(im); }
      var p = document.createElement("p"); p.textContent = "“" + d.texto + "”"; el.appendChild(p);
      var b = document.createElement("b"); b.textContent = d.nome; el.appendChild(b);
      track.appendChild(el);
    });
    $("#depoimentos").hidden = false;
  }

  /* ---------- Scroll suave ---------- */
  var lenis = null;
  if (ANIM && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, touchMultiplier: 1.2 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  function goTo(sel) {
    var el = $(sel); if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -10, duration: 1.4 }); else el.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
  }
  $$('a[href^="#"]:not([data-checkout])').forEach(function (a) {
    a.addEventListener("click", function (e) { var h = a.getAttribute("href"); if (h.length > 1 && $(h)) { e.preventDefault(); goTo(h); } });
  });

  /* ---------- Loader ---------- */
  var loaded = false;
  function done() { if (loaded) return; loaded = true; doc.classList.add("loaded"); if (ANIM) intro(); }
  window.addEventListener("load", done);
  setTimeout(done, 2500);

  /* ---------- 3D do hero ---------- */
  var hero = $("#hero"), api = null;
  if (window.SR3D && !RM) {
    try {
      api = SR3D.init($("#hero3d"), {
        covers: ["assets/img/tx-m2.jpg", "assets/img/tx-m4.jpg", "assets/img/tx-m1.jpg", "assets/img/tx-m3.jpg", "assets/img/tx-b1.jpg"],
        mobile: !FINE, reduced: RM
      });
    } catch (e) { api = null; }
  }
  if (!api) { doc.classList.add("no-webgl"); $("#hero3d").style.display = "none"; }
  else {
    var onMove = function (x, y) { var r = hero.getBoundingClientRect(); api.pointer((x - r.left) / r.width * 2 - 1, (y - r.top) / r.height * 2 - 1); };
    hero.addEventListener("pointermove", function (e) { onMove(e.clientX, e.clientY); }, { passive: true });
    hero.addEventListener("touchmove", function (e) { var t = e.touches[0]; if (t) onMove(t.clientX, t.clientY); }, { passive: true });
    var heroVisible = true;
    var sync = function () { if (heroVisible && !document.hidden) api.start(); else api.stop(); };
    new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; sync(); }).observe(hero);
    document.addEventListener("visibilitychange", sync);
    var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { api.resize(); }, 150); });
    sync();
  }

  /* ---------- Sticky mobile ---------- */
  var sticky = $("#sticky"), heroIn = true, offerIn = false, revIn = false;
  var upd = function () { sticky.classList.toggle("on", !heroIn && !offerIn && !revIn); };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { heroIn = en[0].isIntersecting; upd(); }).observe(hero);
    new IntersectionObserver(function (en) { offerIn = en[0].isIntersecting; upd(); }, { threshold: .1 }).observe($("#oferta"));
    new IntersectionObserver(function (en) { revIn = en[0].isIntersecting; upd(); }, { threshold: .5 }).observe($(".reveal-stage"));
  }

  /* ---------- Sem animação: versão estática ---------- */
  if (!ANIM) {
    doc.classList.add("static-reveal");
    $$("[data-count]").forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
    return;
  }

  /* ================= ANIMAÇÕES (GSAP) ================= */
  gsap.registerPlugin(ScrollTrigger);
  doc.classList.add("anim");

  /* Texto por palavra com máscara */
  function splitWords(root) {
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(" ")); return; }
            var o = document.createElement("span"); o.className = "ln"; o.style.display = "inline-block";
            var i = document.createElement("span"); i.textContent = w; o.appendChild(i); frag.appendChild(o);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(root);
    return $$(".ln>span", root);
  }
  var heroWords = [];
  $$("[data-split]").forEach(function (el) {
    var w = splitWords(el);
    if (el.classList.contains("hero-h")) { heroWords = w; gsap.set(w, { yPercent: 110 }); return; }
    gsap.set(w, { yPercent: 110 });
    ScrollTrigger.create({ trigger: el, start: "top 85%", once: true,
      onEnter: function () { gsap.to(w, { yPercent: 0, duration: .9, ease: "power4.out", stagger: .035 }); } });
  });

  /* Entrada do hero */
  var heroRise = $$("[data-rise]", hero);
  function intro() {
    var tl = gsap.timeline({ delay: .15 });
    tl.to(heroRise[0], { opacity: 1, y: 0, duration: .7, ease: "power3.out" })
      .to(heroWords, { yPercent: 0, duration: 1, ease: "power4.out", stagger: .04 }, "-=.4")
      .to(heroRise.slice(1), { opacity: 1, y: 0, duration: .8, ease: "power3.out", stagger: .12 }, "-=.6");
  }
  if (loaded) intro();

  /* Revelar ao rolar (fora do hero) */
  var rise = $$("[data-rise]").filter(function (el) { return !hero.contains(el); });
  ScrollTrigger.batch(rise, {
    start: "top 88%", once: true,
    onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: .9, ease: "power3.out", stagger: .1, overwrite: true }); }
  });

  /* Parallax do hero ao rolar (3D se afasta) */
  ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", scrub: true,
    onUpdate: function (s) { if (api) api.progress(s.progress); } });
  gsap.to(".hero-in", { yPercent: -18, opacity: .2, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });

  /* Marquee com velocidade do scroll */
  var mq = $(".marquee-track");
  mq.style.animation = "none";
  var mqT = gsap.to(mq, { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
  ScrollTrigger.create({ trigger: ".marquee", start: "top bottom", end: "bottom top",
    onUpdate: function (s) { var v = Math.min(Math.abs(s.getVelocity()) / 300, 4); gsap.to(mqT, { timeScale: (s.direction < 0 ? -1 : 1) * (1 + v), duration: .3, overwrite: true }); } });

  /* Descoberta por scroll (seção fixa) */
  var cards = $$(".rcard"), steps = $$(".rstep"), num = $("#rcNum"), bar = $("#rcBar"), N = cards.length;
  gsap.set(cards, { xPercent: -50, transformPerspective: 1400 });
  var F = function (c) { return c.querySelectorAll(".face"); };
  gsap.set(cards.slice(1), { yPercent: 70, rotationX: -30 });
  gsap.set(cards[0], { yPercent: -50, rotationX: 0 });
  cards.slice(1).forEach(function (c) { gsap.set(F(c), { opacity: 0 }); });
  gsap.set(steps, { opacity: 0, y: 30 }); gsap.set(steps[0], { opacity: 1, y: 0 });
  var rtl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  cards.forEach(function (c, i) {
    var at = i * 2;
    if (i > 0) {
      rtl.to(cards[i - 1], { xPercent: -145, yPercent: -56, rotationY: 180 + 25, rotationZ: -8, scale: .7, duration: 1 }, at - .5)
        .fromTo(F(cards[i - 1]), { opacity: 1 }, { opacity: .3, duration: 1, immediateRender: false }, at - .5)
        .to(c, { yPercent: -50, rotationX: 0, duration: 1 }, at - .5)
        .fromTo(F(c), { opacity: 0 }, { opacity: 1, duration: 1, immediateRender: false }, at - .5)
        .to(steps[i - 1], { opacity: 0, y: -30, duration: .5 }, at - .5)
        .to(steps[i], { opacity: 1, y: 0, duration: .5 }, at);
    }
    rtl.to(c, { rotationY: 180, duration: 1 }, at + .4);
  });
  ScrollTrigger.create({
    trigger: ".reveal-sec", pin: ".reveal-pin", start: "top top",
    end: function () { return "+=" + (window.innerHeight * (N + .5)); },
    scrub: .7, animation: rtl, anticipatePin: 1, invalidateOnRefresh: true,
    onUpdate: function (s) {
      var i = Math.min(N - 1, Math.floor(s.progress * N * .999));
      var t = "0" + (i + 1); if (num.textContent !== t) num.textContent = t;
      bar.style.width = (20 + s.progress * 80) + "%";
    }
  });

  /* Linha dos 3 passos se desenhando */
  var lp = $("#linhaPassos");
  if (lp && lp.getTotalLength) {
    var L = lp.getTotalLength();
    gsap.fromTo(lp, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, ease: "none",
      scrollTrigger: { trigger: ".passos", start: "top 80%", end: "bottom 60%", scrub: true } });
  }

  /* Contadores */
  $$("[data-count]").forEach(function (el) {
    var o = { v: 0 }, to = +el.getAttribute("data-count");
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true,
      onEnter: function () { gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", onUpdate: function () { el.textContent = Math.round(o.v); } }); } });
  });

  /* Sol do CTA final subindo */
  gsap.fromTo(".final-sun", { yPercent: 30, scale: .8 }, { yPercent: -10, scale: 1, ease: "none",
    scrollTrigger: { trigger: ".final", start: "top bottom", end: "bottom bottom", scrub: true } });

  /* Tilt 3D nos cards (só mouse) */
  if (FINE) {
    $$(".tilt").forEach(function (el) {
      gsap.set(el, { transformPerspective: 900 });
      var rx = gsap.quickTo(el, "rotationX", { duration: .5, ease: "power3" }), ry = gsap.quickTo(el, "rotationY", { duration: .5, ease: "power3" });
      el.addEventListener("pointermove", function (e) { var r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 10); rx(-((e.clientY - r.top) / r.height - .5) * 10); });
      el.addEventListener("pointerleave", function () { rx(0); ry(0); });
    });
    /* Botões magnéticos */
    $$(".btn").forEach(function (b) {
      var x = gsap.quickTo(b, "x", { duration: .4, ease: "power3" }), y = gsap.quickTo(b, "y", { duration: .4, ease: "power3" });
      b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .15); y((e.clientY - r.top - r.height / 2) * .25); });
      b.addEventListener("pointerleave", function () { x(0); y(0); });
    });
  }

  /* FAQ muda altura da página: recalcula */
  $$("details").forEach(function (d) { d.addEventListener("toggle", function () { ScrollTrigger.refresh(); }); });
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
