// Helpers compartilhados pelos 3 vídeos (timeline GSAP pausada, controlada por window.seek)
var IMG = "../../04-PAGINA-DE-VENDAS/site/assets/img/";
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
  tl.from(sel + " .w", {y: 70, opacity: 0, scale: .7, duration: .35, stagger: gap || .07, ease: "back.out(2.2)"}, t);
}
// cartão final (preço real, garantia, chamada) – igual nos 3 vídeos
function endCard(t, dur) {
  var s = document.getElementById("end");
  s.innerHTML =
    '<div class="ray"></div>' +
    '<div class="logo e0" style="left:465px;top:190px">' + LOGO + '</div>' +
    '<p class="big e1" style="top:380px;color:#fff;font-size:96px">Seca Rápido<br><span class="hl">Verão 2027</span></p>' +
    '<div class="card e2" style="left:330px;top:640px;width:420px;transform:rotate(-4deg)"><img src="' + IMG + 'c.webp"></div>' +
    '<div class="abs e3" style="left:0;right:0;top:1290px;text-align:center;color:#fff"><span style="font-size:44px;font-weight:600;opacity:.85">Tudo isso por só</span><br><span style="font-size:170px;font-weight:800;letter-spacing:-.05em;line-height:1">R$ 27</span></div>' +
    '<p class="sm e4" style="top:1530px;color:#fff">Pagamento único · acesso na hora<br>7 dias de garantia</p>' +
    '<div class="btn e5" style="top:1690px">' + (window.CTA || 'Toque em Comprar ➜') + '</div>';
  show("#end", t);
  tl.from("#end .ray", {rotation: -40, duration: dur, ease: "none"}, t);
  tl.from("#end .e0", {scale: 0, rotation: -120, duration: .6, ease: "back.out(2)"}, t);
  tl.from("#end .e1", {y: -80, opacity: 0, duration: .5}, t + .1);
  tl.from("#end .e2", {y: 400, rotation: 15, opacity: 0, duration: .7, ease: "back.out(1.4)"}, t + .25);
  tl.from("#end .e3", {scale: .4, opacity: 0, duration: .6, ease: "back.out(2.4)"}, t + .7);
  tl.from("#end .e4", {opacity: 0, y: 30, duration: .4}, t + 1.1);
  tl.from("#end .e5", {y: 260, duration: .6, ease: "back.out(1.8)"}, t + 1.3);
  tl.to("#end .e5", {scale: 1.06, duration: .4, yoyo: true, repeat: 7, ease: "sine.inOut"}, t + 2);
}
function finish(total) {
  tl.fromTo(".bar", {scaleX: 0}, {scaleX: 1, duration: total, ease: "none"}, 0);
  tl.to({}, {duration: .01}, total);
  window.DUR = tl.duration();
  window.seek = function (t) { tl.seek(t, false); };
}
