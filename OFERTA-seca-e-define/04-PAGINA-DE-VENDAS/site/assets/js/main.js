/* Marmita Leve: página de vendas (sem dependências) */
(function () {
  "use strict";
  var CFG = window.ML_CONFIG || {};
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  document.documentElement.classList.add("js");

  /* Pixel da Meta */
  if (CFG.PIXEL_ID) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", CFG.PIXEL_ID); fbq("track", "PageView");
    fbq("track", "ViewContent", { content_name: "Marmita Leve", value: CFG.PRECO, currency: "BRL" });
  }

  /* Checkout com UTMs repassadas */
  var toast = $("#toast"), tt;
  function showToast(m) { toast.textContent = m; toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("on"); }, 3200); }
  function checkoutUrl() {
    var url = new URL(CFG.CHECKOUT, location.href), q = new URLSearchParams(location.search);
    q.forEach(function (v, k) { if (/^(utm_|src$|sck$|fbclid$|xcod$)/.test(k) && !url.searchParams.has(k)) url.searchParams.set(k, v); });
    return url.toString();
  }
  $$("[data-checkout]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (CFG.CHECKOUT) {
        if (window.fbq) fbq("track", "InitiateCheckout", { content_name: "Marmita Leve", value: CFG.PRECO, currency: "BRL" });
        location.href = checkoutUrl();
      } else {
        $("#oferta").scrollIntoView({ behavior: "smooth" });
        showToast("As vendas abrem em breve. O link de pagamento ainda não foi configurado.");
      }
    });
  });

  /* Revelar ao rolar */
  var rv = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x, i) { if (x.isIntersecting) { setTimeout(function () { x.target.classList.add("in"); }, i * 80); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    rv.forEach(function (el) { io.observe(el); });
    var sticky = $("#sticky"), heroIn = true, offerIn = false;
    var upd = function () { sticky.classList.toggle("on", !heroIn && !offerIn); };
    new IntersectionObserver(function (en) { heroIn = en[0].isIntersecting; upd(); }).observe($(".hero"));
    new IntersectionObserver(function (en) { offerIn = en[0].isIntersecting; upd(); }, { threshold: .15 }).observe($("#oferta"));
  } else { rv.forEach(function (el) { el.classList.add("in"); }); }
})();
