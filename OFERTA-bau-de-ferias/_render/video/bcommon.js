// Helpers compartilhados pelos 3 vídeos (timeline GSAP pausada, controlada por window.seek)

var LOGO = '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0B3D2E" stroke="#FBBF24" stroke-width="2"/><circle cx="32" cy="27" r="11" fill="#FBBF24"/><g stroke="#FBBF24" stroke-width="3.5" stroke-linecap="round"><path d="M32 8v5M14 27h5M45 27h5M19 14l3.5 3.5M45 14l-3.5 3.5"/></g><path d="M14 44c10-8 26-8 36 0-10 8-26 8-36 0z" fill="#16A34A"/></svg>';
var tl = gsap.timeline({paused: true, defaults: {ease: "power3.out"}});
function show(id, t) { tl.set(id, {visibility: "visible"}, t); }
function hide(id, t) { tl.set(id, {visibility: "hidden"}, t); }
// corte com "flash" branco rápido (dá ritmo de vídeo viral)
function flash(t) { tl.fromTo("#flash", {opacity: .85}, {opacity: 0, duration: .22, ease: "none", immediateRender: false}, t); }
// zoom lento contínuo na cena inteira (efeito Ken Burns)
function drift(id, t, d) { tl.fromTo(id + " .z", {scale: 1}, {scale: 1.08, duration: d, ease: "none"}, t); }
// texto que entra palavra por palavra
function words(sel, t, gap) {
  document.querySelectorAll(sel).forEach(function wrap(el) {
    Array.from(el.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
          var sp = document.createElement("span"); sp.className = "w"; sp.style.display = "inline-block"; sp.textContent = w; f.appendChild(sp);
        });
        n.replaceWith(f);
      } else if (n.nodeType === 1 && n.tagName !== "BR") { wrap(n); }
    });
  });
  tl.from(sel + " .w", {y: 70, opacity: 0, scale: .6, duration: .35, stagger: gap || .07, ease: "back.out(2.2)"}, t);
}
// cartão final do Baú (preço real R$ 27, garantia, chamada)
var PG = "../pages/";
function endCard(t, dur) {
  var s = document.getElementById("end"), cols = ["#FFC531","#FF5A5F","#1E9BD7","#3DBE7A","#fff"], c = "";
  for (var i = 0; i < 26; i++) c += '<i class="conf" style="left:' + ((i * 397) % 1040) + 'px;top:' + (-80 - (i * 131) % 700) + 'px;background:' + cols[i % 5] + ';transform:rotate(' + (i * 47) % 360 + 'deg)"></i>';
  s.innerHTML = '<div class="dots"></div>' + c +
    '<p class="big e1" style="top:170px;font-size:124px">Baú de Férias</p>' +
    '<p class="mid e2" style="top:330px;font-size:50px">30 dias de atividades prontas<br>para imprimir · 3 a 8 anos</p>' +
    '<div class="pg e3" style="left:300px;top:540px;width:480px;transform:rotate(-4deg)"><img src="' + PG + 'capa.jpg"></div>' +
    '<div class="seal e4" style="left:700px;top:500px;width:300px;height:300px"><span style="font-size:48px;line-height:1">só</span><span style="font-size:64px;line-height:1">R$27</span></div>' +
    '<div class="btnv e5" style="top:1360px">' + (window.CTA || 'Toque em Saiba mais') + '</div>' +
    '<p class="sm e6" style="top:1560px">Acesso na hora · Pix ou cartão<br>Garantia de 7 dias</p>';
  show("#end", t);
  tl.from("#end .e1", {y: -120, opacity: 0, duration: .5}, t);
  tl.from("#end .e2", {y: -60, opacity: 0, duration: .4}, t + .15);
  tl.from("#end .e3", {y: 600, rotation: 12, duration: .7, ease: "back.out(1.4)"}, t + .2);
  tl.from("#end .e4", {scale: 0, rotation: -120, duration: .6, ease: "back.out(2.2)"}, t + .7);
  tl.from("#end .e5", {y: 300, duration: .6, ease: "back.out(1.8)"}, t + .9);
  tl.from("#end .e6", {opacity: 0, duration: .4}, t + 1.2);
  tl.to("#end .e5", {scale: 1.06, duration: .4, yoyo: true, repeat: 7, ease: "sine.inOut"}, t + 1.6);
  tl.to("#end .conf", {y: "+=2400", rotation: "+=300", duration: dur, ease: "none", stagger: .05}, t);
}
function finish(total) {
  tl.fromTo(".bar", {scaleX: 0}, {scaleX: 1, duration: total, ease: "none"}, 0);
  tl.to({}, {duration: .01}, total);
  window.DUR = tl.duration();
  window.seek = function (t) { tl.seek(t, false); };
}
