/* Baú de Férias: interações da página de vendas
   GSAP + ScrollTrigger + Lenis (arquivos locais em assets/js). Sem dependência de CDN. */
(function () {
  "use strict";
  var CFG = window.BAU_CONFIG || {};
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Pixel da Meta (opcional) ---------- */
  if (CFG.PIXEL_ID) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", CFG.PIXEL_ID); fbq("track", "PageView");
  }

  /* ---------- Checkout ---------- */
  var toast = $("#toast"), tt;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add("on");
    clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("on"); }, 3200);
  }
  function checkoutUrl() {
    var url = new URL(CFG.CHECKOUT, location.href);
    var q = new URLSearchParams(location.search);
    q.forEach(function (v, k) {
      if (/^(utm_|src$|sck$|fbclid$|xcod$)/.test(k) && !url.searchParams.has(k)) url.searchParams.set(k, v);
    });
    return url.toString();
  }
  $$("[data-checkout]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (CFG.CHECKOUT) {
        e.preventDefault();
        if (window.fbq) fbq("track", "InitiateCheckout", { value: 27.0, currency: "BRL" });
        location.href = checkoutUrl();
      } else {
        e.preventDefault();
        scrollToEl("#oferta");
        showToast("As vendas abrem em breve. O link de pagamento ainda não foi configurado.");
      }
    });
  });

  /* ---------- Rolagem suave ---------- */
  var lenis = null;
  function scrollToEl(sel) {
    var el = $(sel); if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -10, duration: 1.2 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  $$('a[href^="#"]:not([data-checkout])').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var h = a.getAttribute("href"); if (h.length < 2) return;
      e.preventDefault(); scrollToEl(h);
    });
  });

  /* ---------- CTA fixo no celular ---------- */
  var sticky = $("#sticky");
  if ("IntersectionObserver" in window) {
    var heroIn = true, offerIn = false;
    var upd = function () { sticky.classList.toggle("on", !heroIn && !offerIn); };
    new IntersectionObserver(function (en) { heroIn = en[0].isIntersecting; upd(); }).observe($(".hero"));
    new IntersectionObserver(function (en) { offerIn = en[0].isIntersecting; upd(); }, { threshold: .15 }).observe($("#oferta"));
  }

  /* ---------- Confete de papel (canvas 2D leve) ---------- */
  function confetti() {
    var cv = $("#confete"); if (!cv || reduce) return;
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, parts = [], on = true;
    var cols = ["#FFC531", "#FF5A5F", "#1E9BD7", "#3DBE7A", "#ffffff"];
    function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); window.addEventListener("resize", size);
    var n = W < 700 ? 18 : 34;
    for (var i = 0; i < n; i++) parts.push({ x: Math.random() * W, y: Math.random() * H, w: 6 + Math.random() * 8, h: 10 + Math.random() * 10, r: Math.random() * 6.28, vr: (Math.random() - .5) * .05, vy: .25 + Math.random() * .6, sw: Math.random() * 6.28, c: cols[i % cols.length] });
    new IntersectionObserver(function (en) { on = en[0].isIntersecting; if (on) loop(); }).observe(cv);
    function loop() {
      if (!on) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i]; p.y += p.vy; p.sw += .02; p.r += p.vr; var x = p.x + Math.sin(p.sw) * 14;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        ctx.save(); ctx.translate(x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.abs(Math.cos(p.sw * 1.5)) * .8 + .2);
        ctx.fillStyle = p.c; ctx.strokeStyle = "#1D2433"; ctx.lineWidth = 1.5;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      }
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* ---------- Animações ---------- */
  function fanPositions() {
    var st = $(".hero-stage"), w = st.clientWidth, h = st.clientHeight, mob = w < 520;
    var dx = mob ? w * .19 : w * .17, up = mob ? -h * .3 : -h * .34;
    return [
      { x: -dx * 1.9, y: up * .55, rotation: -20 },
      { x: -dx, y: up * .9, rotation: -9 },
      { x: 0, y: up * 1.1, rotation: 0 },
      { x: dx, y: up * .9, rotation: 9 },
      { x: dx * 1.9, y: up * .55, rotation: 20 }
    ];
  }

  function staticLayout() {
    // sem GSAP ou com movimento reduzido: tudo visível, folhas já em leque
    root.classList.remove("js"); root.classList.add("no-anim");
    var pos = fanPositions();
    $$(".sheet").forEach(function (s, i) {
      var p = pos[i];
      s.style.opacity = 1;
      s.style.transform = "translate(calc(-50% + " + p.x + "px)," + p.y + "px) rotate(" + p.rotation + "deg)";
    });
    var lid = $(".chest .lid"); if (lid) lid.style.transform = "translate(0,-16px) rotate(-9deg)";
    var g = $(".chest .glow"); if (g) g.style.opacity = 1;
  }

  function animate() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);

    if (window.Lenis) {
      lenis = new Lenis({ lerp: .1, smoothWheel: true });
      lenis.on("scroll", ST.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    /* HERO: o baú abre e as folhas saem */
    var sheets = $$(".sheet"), pos = fanPositions();
    gsap.set(sheets, { xPercent: -50, yPercent: 40, x: 0, y: 0, scale: .4, opacity: 0, rotation: 0 });
    gsap.set(".chest", { y: 60, scale: .9, opacity: 0, transformOrigin: "50% 100%" });
    var tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: .15 });
    tl.to(".hx", { opacity: 1, y: 0, duration: .8, stagger: .12, startAt: { y: 24 } })
      .to(".chest", { y: 0, scale: 1, opacity: 1, duration: .7, ease: "back.out(1.6)" }, .2)
      .to(".chest", { rotation: -3, duration: .08, yoyo: true, repeat: 5, ease: "none", transformOrigin: "50% 100%" }, ">-.05")
      .set(".chest", { rotation: 0 })
      .to(".chest .lid", { y: -16, rotation: -9, duration: .7, ease: "back.out(2)" }, ">")
      .to(".chest .glow", { opacity: 1, duration: .6 }, "<")
      .to(sheets, {
        opacity: 1, scale: 1, yPercent: 0, duration: 1.1, ease: "expo.out", stagger: .09,
        x: function (i) { return pos[i].x; }, y: function (i) { return pos[i].y; }, rotation: function (i) { return pos[i].rotation; }
      }, "<.05")
      .from(".stamp", { scale: 0, rotation: -60, duration: .6, ease: "back.out(2.5)" }, "-=.6");
    tl.add(function () {
      sheets.forEach(function (s, i) {
        gsap.to(s, { y: "+=" + (8 + i % 3 * 4), rotation: "+=" + (i % 2 ? 2 : -2), duration: 2.2 + i * .25, yoyo: true, repeat: -1, ease: "sine.inOut" });
      });
    });

    // parallax ao rolar para fora do hero
    gsap.to(".hero-stage", { yPercent: -14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-sky .sun", { y: 120, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    /* Revelações */
    ST.batch(".rv", {
      start: "top 88%", once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: .8, stagger: .1, ease: "power3.out", overwrite: true }); }
    });

    /* CENA PINADA: dia 1 → 30 */
    var cards = $$(".card"), dayNum = $("#dayNum"), bar = $("#dayBar");
    var n = cards.length;
    cards.forEach(function (c, i) {
      gsap.set(c, { xPercent: -50, yPercent: -50, x: (n - 1 - i) * -6, y: (n - 1 - i) * 6, rotation: ((i * 37) % 9) - 4, zIndex: i + 1 });
    });
    var ptl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: {
        trigger: ".pin", start: "top top", end: "+=" + (window.innerHeight * 2.4), pin: ".pin-inner", scrub: .6, anticipatePin: 1,
        onUpdate: function (self) {
          var d = 1 + Math.round(self.progress * 29);
          if (dayNum.textContent != d) dayNum.textContent = d;
          bar.style.width = (d / 30 * 100) + "%";
        }
      }
    });
    for (var i = n - 1; i > 0; i--) {
      ptl.to(cards[i], { x: (i % 2 ? 1 : -1) * window.innerWidth * .7, y: -120, rotation: (i % 2 ? 1 : -1) * 28, opacity: 0, duration: 1 })
         .to(cards.slice(0, i), { x: "+=6", y: "-=6", duration: .4 }, "<.3");
    }
    ptl.to(cards[0], { scale: 1.06, rotation: 0, duration: .6 })
       .from(".tag-play", { scale: 0, rotation: -20, duration: .5, ease: "back.out(2)" }, "<");

    /* Galeria: entrada lateral */
    gsap.from(".gallery figure", { x: 120, opacity: 0, duration: .9, stagger: .07, ease: "power3.out", scrollTrigger: { trigger: ".gallery", start: "top 85%", once: true } });

    /* Preço "pulsando" quando entra */
    gsap.from(".to", { scale: .6, opacity: 0, duration: .8, ease: "back.out(2)", scrollTrigger: { trigger: ".offer", start: "top 70%", once: true } });

    window.addEventListener("load", function () { ST.refresh(); });
    window.__bauReady = true;
  }

  function start() {
    confetti();
    if (reduce || !window.gsap || !window.ScrollTrigger) { staticLayout(); window.__bauReady = true; return; }
    try { animate(); } catch (err) { console.error(err); staticLayout(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
