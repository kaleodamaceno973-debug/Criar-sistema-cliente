"""Gera os 3 criativos em vídeo (HTML + timeline GSAP pausada). Renderize com: node render_video.js <nome>"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from assets import produto, img, CHEST, confetes  # noqa: E402

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(AQUI, "video")
os.makedirs(OUT, exist_ok=True)

CHEST_ANIM = '''<svg class="chestA" viewBox="0 0 320 250" style="overflow:visible"><g stroke="#1D2433" stroke-width="8" stroke-linejoin="round">
<path d="M26 120h268v106a12 12 0 0 1-12 12H38a12 12 0 0 1-12-12z" fill="#FFC531"/><path d="M96 120v118M224 120v118" fill="none"/>
<rect x="140" y="114" width="40" height="44" rx="8" fill="#fff"/><circle cx="160" cy="134" r="6" fill="#1D2433" stroke="none"/></g>
<g class="lidA" stroke="#1D2433" stroke-width="8" stroke-linejoin="round">
<path d="M26 120c0-56 38-86 134-86s134 30 134 86z" fill="#FF5A5F"/><path d="M96 40v80M224 40v80" fill="none"/>
<path d="M60 74c18-16 48-24 76-26" stroke="#fff" stroke-opacity=".55" stroke-width="9" fill="none" stroke-linecap="round"/></g></svg>'''

HEAD = """<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Fredoka;font-weight:600;src:url(../Fredoka-600.ttf)}
@font-face{font-family:Fredoka;font-weight:700;src:url(../Fredoka-700.ttf)}
@font-face{font-family:Nunito;font-weight:700;src:url(../Nunito-700.ttf)}
@font-face{font-family:Nunito;font-weight:800;src:url(../Nunito-800.ttf)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden;background:#1D2433}
body{font-family:Nunito,sans-serif;color:#1D2433;position:relative;font-size:10px}
.sc{position:absolute;inset:0;visibility:hidden;overflow:hidden}
.abs{position:absolute}
.f,h1,h2{font-family:Fredoka;line-height:1.02;letter-spacing:-.01em}
.big{position:absolute;left:80px;right:80px;text-align:center;font-family:Fredoka;font-weight:700;font-size:112px;line-height:1.02}
.mid{position:absolute;left:90px;right:90px;text-align:center;font-family:Fredoka;font-weight:600;font-size:62px;line-height:1.12}
.pg{position:absolute;border:.22em solid #1D2433;border-radius:.5em;background:#fff;box-shadow:.4em .4em 0 #1D2433}
.chest{position:absolute;overflow:visible}
.seal{position:absolute;border-radius:50%;background:#FF5A5F;color:#fff;border:.25em solid #1D2433;display:grid;place-content:center;text-align:center;font-family:Fredoka;font-weight:700;box-shadow:.3em .3em 0 #1D2433}
.conf{position:absolute;border:.1em solid #1D2433}
.pill{position:absolute;font-family:Fredoka;font-weight:600;font-size:44px;border:6px solid #1D2433;border-radius:999px;padding:16px 36px;box-shadow:8px 8px 0 #1D2433;background:#fff;white-space:nowrap}
.btnv{position:absolute;left:190px;right:190px;height:140px;border-radius:999px;background:#FF5A5F;color:#fff;border:7px solid #1D2433;box-shadow:10px 10px 0 #1D2433;display:grid;place-content:center;font:700 56px Fredoka}
.lidA{transform-origin:26px 120px;transform-box:view-box}
mark{background:linear-gradient(transparent 58%,#FFC531 58%);color:inherit}
</style></head><body>
"""

FOOT = """<script src="../../04-PAGINA-DE-VENDAS/site/assets/js/gsap.min.js"></script>
<script>
const tl = gsap.timeline({paused:true, defaults:{ease:"power3.out"}});
const show = (s, t) => { tl.set(s, {visibility:"visible"}, t); };
const hide = (s, t) => { tl.set(s, {visibility:"hidden"}, t); };
%s
window.DUR = tl.duration();
window.seek = t => tl.seek(t, false);
</script></body></html>"""

SUN = "background:radial-gradient(circle at 50% 40%,#FFE48A 0,#FFC531 55%,#F7B20F 100%)"


def endcard(sid="end"):
    return f'''<div class="sc" id="{sid}" style="{SUN}">
{confetes(21, 30, 1080, 1920, 26)}
<h1 class="abs e1" style="left:60px;right:60px;top:250px;text-align:center;font-size:118px">Baú de Férias</h1>
<p class="abs e2 f" style="left:80px;right:80px;top:390px;text-align:center;font-size:52px;font-weight:600">30 dias de atividades prontas<br>para imprimir · 3 a 8 anos</p>
<div class="abs e3" style="left:90px;top:560px;width:900px;height:900px">{produto(900, 0, 0, seal=False)}</div>
<div class="seal e4" style="left:740px;top:520px;width:270px;height:270px;font-size:12px"><span style="font-size:46px;line-height:1">só</span><span style="font-size:86px;line-height:1">R$27</span></div>
<div class="btnv e5" style="top:1420px">Toque em Saiba mais</div>
<p class="abs e6" style="left:60px;right:60px;top:1600px;text-align:center;font:800 40px Nunito">Acesso imediato · Pix ou cartão · Garantia de 7 dias</p>
</div>'''


def endcard_tl(sid, t):
    return f'''
show("#{sid}", {t});
tl.from("#{sid} .e1", {{y:-120, opacity:0, duration:.6}}, {t});
tl.from("#{sid} .e2", {{y:-60, opacity:0, duration:.5}}, {t}+.15);
tl.from("#{sid} .e3", {{scale:.6, opacity:0, duration:.8, ease:"back.out(1.5)"}}, {t}+.2);
tl.from("#{sid} .e4", {{scale:0, rotation:-90, duration:.6, ease:"back.out(2.2)"}}, {t}+.7);
tl.from("#{sid} .e5", {{y:200, opacity:0, duration:.6, ease:"back.out(1.8)"}}, {t}+.9);
tl.from("#{sid} .e6", {{opacity:0, duration:.5}}, {t}+1.2);
tl.to("#{sid} .e5", {{scale:1.06, duration:.45, yoyo:true, repeat:5, ease:"sine.inOut"}}, {t}+1.6);
tl.to("#{sid} .conf", {{y:"+=260", rotation:"+=140", duration:5, ease:"none", stagger:{{each:.02}}}}, {t});
'''


def opener_chest(sid, title, sub):
    """Cena: o baú abre e as folhas saem em leque."""
    sheets = "".join(img(s, style=f"left:390px;top:880px;height:430px;font-size:10px", cls=f"pg sh sh{i}")
                     for i, s in enumerate(["labirinto", "caca", "capa", "sudoku", "letra"]))
    return f'''<div class="sc" id="{sid}" style="background:linear-gradient(180deg,#BFE8FB 0,#E4F5FD 60%,#FFF4D6 60.1%)">
<h1 class="abs t1" style="left:60px;right:60px;top:250px;text-align:center;font-size:104px">{title}</h1>
<div class="abs" style="left:0;top:0;width:1080px;height:1920px">{sheets}</div>
<div class="abs ch" style="left:240px;top:1080px;width:600px">{CHEST_ANIM}</div>
<p class="abs t2 f" style="left:60px;right:60px;top:1560px;text-align:center;font-size:54px;font-weight:600">{sub}</p>
</div>'''


def opener_tl(sid, t):
    pos = [(-330, -360, -20), (-170, -470, -9), (0, -520, 0), (170, -470, 9), (330, -360, 20)]
    js = f'''
show("#{sid}", {t});
tl.from("#{sid} .t1", {{y:-100, opacity:0, duration:.6}}, {t});
tl.from("#{sid} .ch", {{y:300, scale:.8, opacity:0, duration:.7, ease:"back.out(1.6)"}}, {t}+.1);
tl.to("#{sid} .ch", {{rotation:-3, duration:.07, yoyo:true, repeat:5, ease:"none", transformOrigin:"50% 100%"}}, {t}+.8);
tl.to("#{sid} .lidA", {{rotation:-12, y:-24, duration:.6, ease:"back.out(2)"}}, {t}+1.25);
tl.set("#{sid} .sh", {{opacity:0, scale:.4}}, {t});
'''
    for i, (x, y, r) in enumerate(pos):
        js += f'tl.to("#{sid} .sh{i}", {{opacity:1, scale:1, x:{x}, y:{y}, rotation:{r}, duration:1, ease:"expo.out"}}, {t}+1.35+{i}*.08);\n'
    js += f'tl.from("#{sid} .t2", {{y:60, opacity:0, duration:.5}}, {t}+1.9);\n'
    js += f'tl.to("#{sid} .sh", {{y:"+=14", duration:1.2, yoyo:true, repeat:1, ease:"sine.inOut", stagger:.1}}, {t}+2.4);\n'
    return js


def write(name, body, js):
    with open(os.path.join(OUT, f"{name}.html"), "w") as f:
        f.write(HEAD + body + FOOT % js)


# =========================== VÍDEO 1: DOR ===========================
v1 = f'''
<div class="sc" id="a" style="background:#1D2433;color:#fff">
  <p class="big a1" style="top:520px;color:#FFC531">Dia 3 de férias.</p>
  <p class="big a2" style="top:700px">9h40 da manhã.</p>
  <p class="big a3" style="top:960px;font-size:96px">“Mãe, tô<br>entediado.”</p>
</div>
<div class="sc" id="b" style="background:#F1F3F7">
  <div class="abs" style="left:80px;right:80px;top:330px;height:140px;background:#fff;border:6px solid #1D2433;border-radius:999px;box-shadow:8px 8px 0 #1D2433;display:flex;align-items:center;padding:0 50px;gap:26px">
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#1D2433" stroke-width="3"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
    <span class="typed f" style="font-size:52px;font-weight:600"></span><i class="caret" style="width:5px;height:60px;background:#1D2433;display:inline-block"></i>
  </div>
  {"".join(f'<div class="abs loose l{i}" style="left:{x}px;top:{y}px;width:300px;height:400px;background:#fff;border:5px solid #9aa1b2;border-radius:10px;transform:rotate({r}deg)"><div style="margin:30px;height:24px;background:#d9dde6;border-radius:6px"></div><div style="margin:0 30px;height:220px;background:repeating-linear-gradient(#eef0f4 0 26px,#fff 26px 46px)"></div></div>' for i, (x, y, r) in enumerate([(70, 640, -12), (400, 600, 8), (720, 680, -5), (180, 1000, 14), (560, 1040, -10), (360, 1300, 4)]))}
  <p class="mid b2" style="top:1540px;background:#FF5A5F;color:#fff;border:6px solid #1D2433;border-radius:26px;padding:24px;box-shadow:8px 8px 0 #1D2433">40 minutos procurando…<br>e ele termina em 5.</p>
</div>
<div class="sc" id="c" style="background:#0E1220;color:#fff">
  <div class="abs phone" style="left:340px;top:560px;width:400px;height:760px;border-radius:60px;border:14px solid #2b3246;background:radial-gradient(circle at 50% 40%,#5BC0F8,#1E3A8A);box-shadow:0 0 160px 40px rgba(91,192,248,.35)"></div>
  <p class="big c1" style="top:300px;font-size:92px">E no fim…<br>a tela de novo.</p>
</div>
<div class="sc" id="d" style="{SUN}">
  <p class="big d1" style="top:700px;font-size:118px">E se o dia<br>já viesse<br><mark>pronto?</mark></p>
</div>
{opener_chest("e", "Baú de Férias", "30 dias · 3 folhas por dia<br>2 turmas: 3–5 e 6–8 anos")}
<div class="sc" id="f" style="background:#FFF4D6">
  <p class="mid f0" style="top:280px;font-size:70px;font-weight:700">É só abrir o dia,<br>imprimir e entregar.</p>
  <div class="abs f1" style="left:140px;top:560px;width:800px">{img("calendario", style="position:relative;width:800px;height:auto;font-size:12px")}</div>
  <div class="abs f2 f" style="left:0;right:0;top:1520px;text-align:center;font-size:72px;font-weight:700">Dia <span class="dn" style="font-size:150px;color:#FF5A5F;-webkit-text-stroke:5px #1D2433">1</span> de 30</div>
</div>
{endcard("end")}
'''
j1 = '''
show("#a", 0);
tl.from("#a .a1", {y:80, opacity:0, duration:.5}, .1);
tl.from("#a .a2", {y:80, opacity:0, duration:.5}, .8);
tl.from("#a .a3", {scale:.6, opacity:0, duration:.6, ease:"back.out(2)"}, 1.6);
hide("#a", 3.4);
show("#b", 3.4);
const q = "atividade para imprimir"; const o = {n:0};
tl.to(o, {n:q.length, duration:1.3, ease:"none", onUpdate:()=>{document.querySelector("#b .typed").textContent=q.slice(0,Math.round(o.n));}}, 3.5);
tl.from("#b .loose", {y:-900, rotation:"+=60", opacity:0, duration:.7, stagger:.12, ease:"bounce.out"}, 4.9);
tl.from("#b .b2", {scale:.5, opacity:0, duration:.5, ease:"back.out(2)"}, 6.4);
tl.to("#b .loose", {x:()=>gsap.utils.random(-30,30), rotation:"+=8", duration:.3, yoyo:true, repeat:3}, 6.6);
hide("#b", 8.6);
show("#c", 8.6);
tl.from("#c .phone", {scale:.7, opacity:0, duration:.8}, 8.7);
tl.from("#c .c1", {y:60, opacity:0, duration:.6}, 9.0);
tl.to("#c .phone", {boxShadow:"0 0 260px 90px rgba(91,192,248,.55)", duration:1, yoyo:true, repeat:1}, 9.3);
hide("#c", 11.2);
show("#d", 11.2);
tl.from("#d .d1", {scale:1.5, opacity:0, duration:.6, ease:"expo.out"}, 11.25);
hide("#d", 13.2);
''' + opener_tl("e", 13.2) + '''
hide("#e", 18.4);
show("#f", 18.4);
tl.from("#f .f0", {y:-60, opacity:0, duration:.5}, 18.45);
tl.from("#f .f1", {y:200, opacity:0, rotation:-4, duration:.7}, 18.6);
const dd = {n:1};
tl.to(dd, {n:30, duration:2.6, ease:"power1.in", onUpdate:()=>{document.querySelector("#f .dn").textContent=Math.round(dd.n);}}, 19.2);
tl.from("#f .f2", {opacity:0, duration:.3}, 19.0);
hide("#f", 22.2);
''' + endcard_tl("end", 22.2) + '''
tl.to({}, {duration:.01}, 27.5);
'''
write("video1-dor", v1, j1)

# =========================== VÍDEO 2: DESEJO ===========================
v2 = f'''
<div class="sc" id="a" style="background:linear-gradient(180deg,#FFD9A0,#FFF4D6)">
  <div class="abs sunr" style="left:340px;top:1180px;width:400px;height:400px;border-radius:50%;background:#FFC531;border:8px solid #1D2433;box-shadow:0 0 0 40px rgba(255,197,49,.3),0 0 0 90px rgba(255,197,49,.15)"></div>
  <div class="abs" style="left:0;right:0;top:1380px;bottom:0;background:#E8B47E;border-top:8px solid #1D2433"></div>
  <p class="big a1" style="top:330px;font-size:100px">Imagine acordar<br>e as férias de hoje<br><mark>já estarem prontas.</mark></p>
</div>
<div class="sc" id="b" style="background:#CDEBFA">
  <div class="pill b0" style="left:80px;top:290px;background:#FFC531">1 · Abra o dia</div>
  <div class="abs b1" style="left:110px;top:470px;width:860px">{img("calendario", style="position:relative;width:860px;height:auto;font-size:12px")}</div>
  <div class="abs ring" style="left:478px;top:676px;width:190px;height:178px;border:12px solid #FF5A5F;border-radius:30px"></div>
</div>
<div class="sc" id="c" style="background:#FFF4D6">
  <div class="pill c0" style="left:80px;top:290px;background:#FFC531">2 · Imprima 3 folhas</div>
  <div class="abs" style="left:150px;top:520px;width:780px;height:300px;background:#E9ECF2;border:8px solid #1D2433;border-radius:40px;box-shadow:10px 10px 0 #1D2433;z-index:3"><div style="margin:200px 60px 0;height:26px;background:#1D2433;border-radius:20px"></div></div>
  {"".join(img(s, style=f"left:{300 + i * 10}px;top:560px;height:640px;font-size:12px;z-index:{2 - i}", cls=f"pg pr pr{i}") for i, s in enumerate(["numero", "labirinto", "sequencia"]))}
</div>
<div class="sc" id="d" style="background:#E8B47E">
  <div class="pill d0" style="left:80px;top:290px;background:#FFC531">3 · Entregue</div>
  {img("labirinto", style="left:120px;top:560px;height:760px;font-size:12px", cls="pg dd0")}
  {"".join(f'<div class="abs pen pen{k}" style="left:{560 + k * 30}px;top:{1300 + k * 40}px;width:420px;height:46px;background:{c};border:6px solid #1D2433;border-radius:10px 40px 40px 10px;transform:rotate({r}deg)"></div>' for k, (c, r) in enumerate([("#1E9BD7", -20), ("#3DBE7A", -10), ("#FF5A5F", -2)]))}
  <p class="mid d1" style="top:1560px;font-size:66px;font-weight:700;background:#fff;border:6px solid #1D2433;border-radius:30px;padding:26px;box-shadow:8px 8px 0 #1D2433">Ele resolve. Você toma<br>seu café quente. ☕</p>
</div>
<div class="sc" id="e" style="background:#E9F8F0">
  <p class="mid e0" style="top:260px;font-size:72px;font-weight:700">No fim do dia,<br>uma estrela no quadro.</p>
  <div class="abs e1" style="left:130px;top:560px;width:820px">{img("b3q", style="position:relative;width:820px;height:auto;font-size:12px")}</div>
  <svg class="abs star" style="left:380px;top:860px" width="200" height="200" viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="#FFC531" stroke="#1D2433" stroke-width="1.4" stroke-linejoin="round"/></svg>
</div>
{opener_chest("f", "Isso é o Baú de Férias", "180 atividades em 30 dias<br>+ 4 bônus · 3 a 8 anos")}
{endcard("end")}
'''
j2 = '''
show("#a", 0);
tl.from("#a .sunr", {y:500, duration:2.2, ease:"power2.out"}, 0);
tl.from("#a .a1", {y:60, opacity:0, duration:.7}, .2);
hide("#a", 3.3);
show("#b", 3.3);
tl.from("#b .b0", {x:-600, duration:.5, ease:"back.out(1.6)"}, 3.35);
tl.from("#b .b1", {y:300, opacity:0, duration:.7}, 3.5);
tl.from("#b .ring", {scale:2.4, opacity:0, duration:.5, ease:"back.out(2)"}, 4.4);
tl.to("#b .b1", {scale:1.25, x:-80, y:120, duration:1.2, ease:"power2.inOut"}, 5.0);
tl.to("#b .ring", {opacity:0, duration:.3}, 5.0);
hide("#b", 6.6);
show("#c", 6.6);
tl.from("#c .c0", {x:-600, duration:.5, ease:"back.out(1.6)"}, 6.65);
tl.set("#c .pr", {y:-420}, 6.6);
tl.to("#c .pr0", {y:0, duration:.8, ease:"power2.out"}, 7.0);
tl.to("#c .pr1", {y:120, x:-200, rotation:-8, duration:.8, ease:"power2.out"}, 7.5);
tl.to("#c .pr2", {y:160, x:200, rotation:8, duration:.8, ease:"power2.out"}, 8.0);
tl.to("#c .pr0", {y:220, duration:.6}, 8.0);
hide("#c", 9.6);
show("#d", 9.6);
tl.from("#d .d0", {x:-600, duration:.5, ease:"back.out(1.6)"}, 9.65);
tl.from("#d .dd0", {y:-800, rotation:-20, duration:.8, ease:"power3.out"}, 9.7);
tl.from("#d .pen", {x:700, duration:.6, stagger:.12, ease:"back.out(1.4)"}, 10.2);
tl.from("#d .d1", {scale:.6, opacity:0, duration:.5, ease:"back.out(2)"}, 11.0);
hide("#d", 13.0);
show("#e", 13.0);
tl.from("#e .e0", {y:-60, opacity:0, duration:.5}, 13.05);
tl.from("#e .e1", {y:300, opacity:0, duration:.7}, 13.2);
tl.from("#e .star", {scale:0, rotation:-180, duration:.7, ease:"back.out(3)"}, 14.0);
tl.to("#e .star", {scale:1.15, duration:.3, yoyo:true, repeat:3}, 14.8);
hide("#e", 16.0);
''' + opener_tl("f", 16.0) + '''
hide("#f", 21.0);
''' + endcard_tl("end", 21.0) + '''
tl.to({}, {duration:.01}, 26.3);
'''
write("video2-desejo", v2, j2)

# =========================== VÍDEO 3: PRODUTO / VALOR ===========================
flip = [("numero", "Números"), ("letra", "Vogais"), ("labirinto", "Labirintos"), ("ligue", "Ligue os pontos"), ("sequencia", "Sequências"),
        ("caca", "Caça-palavras"), ("sudoku", "Sudoku"), ("codigo", "Código secreto"), ("completa", "Complete a palavra")]
v3 = f'''
<div class="sc" id="a" style="background:#1D2433;color:#fff">
  <p class="big a0" style="top:440px;font-size:80px;color:#FFC531">Menos de</p>
  <p class="big a1" style="top:560px;font-size:250px;color:#fff">R$ 1</p>
  <p class="big a2" style="top:860px;font-size:90px">por dia de férias.</p>
  <p class="mid a3" style="top:1140px;color:#c5cad6">30 dias de atividades<br>prontas para imprimir</p>
</div>
<div class="sc" id="b" style="background:#FFF4D6">
  <p class="mid" style="top:250px;font-size:74px;font-weight:700"><span class="cnt" style="color:#FF5A5F">0</span> atividades</p>
  {"".join(img(s, style=f"left:190px;top:420px;height:990px;font-size:14px", cls=f"pg fp fp{i}") for i, (s, _) in enumerate(flip))}
  {"".join(f'<div class="pill fl fl{i}" style="left:50%;top:1490px;transform:translateX(-50%);background:#FFC531">{t}</div>' for i, (_, t) in enumerate(flip))}
</div>
<div class="sc" id="c" style="background:#CDEBFA">
  <p class="mid c0" style="top:280px;font-size:76px;font-weight:700">2 turmas por idade</p>
  <div class="abs c1" style="left:70px;top:520px;width:450px">{img("numero", style="position:relative;width:450px;height:auto;font-size:10px;transform:rotate(-4deg)")}<div class="pill" style="position:relative;margin-top:40px;display:inline-block;background:#FFC531;font-size:40px">Pequenos 3–5</div></div>
  <div class="abs c2" style="left:560px;top:520px;width:450px">{img("codigo", style="position:relative;width:450px;height:auto;font-size:10px;transform:rotate(4deg)")}<div class="pill" style="position:relative;margin-top:40px;display:inline-block;background:#fff;font-size:40px">Grandes 6–8</div></div>
  <p class="mid c3" style="top:1430px">Calendário de 30 dias<br>+ gabarito</p>
</div>
<div class="sc" id="d" style="background:#E9F8F0">
  <p class="mid d0" style="top:260px;font-size:84px;font-weight:700">+ 4 bônus</p>
  {"".join(f'<div class="abs bo bo{i}" style="left:{90 + (i % 2) * 470}px;top:{440 + (i // 2) * 600}px;width:430px">{img(s, style="position:relative;width:300px;height:auto;font-size:10px;margin:0 auto")}<p class="f" style="text-align:center;font-size:38px;font-weight:600;margin-top:22px">{t}</p></div>' for i, (s, t) in enumerate([("b1", "50 brincadeiras sem tela"), ("b2", "Diário de Férias"), ("b3", "Quadro + certificado"), ("b4", "Jogos para a família")]))}
</div>
<div class="sc" id="e" style="{SUN}">
  <p class="mid e0" style="top:330px;font-size:66px;font-weight:700">Tudo isso por</p>
  <p class="big e1" style="top:450px;font-size:280px">R$ 27</p>
  <p class="mid e2" style="top:800px;font-size:56px">pagamento único · PDF no e-mail</p>
  <div class="abs e3" style="left:340px;top:1000px;width:400px;height:400px;border-radius:50%;background:#3DBE7A;color:#fff;border:8px solid #1D2433;box-shadow:10px 10px 0 #1D2433;display:grid;place-content:center;text-align:center"><span class="f" style="font-size:170px;font-weight:700;line-height:1">7</span><span class="f" style="font-size:46px;font-weight:600">dias de garantia</span></div>
</div>
{endcard("end")}
'''
j3 = '''
show("#a", 0);
tl.from("#a .a0", {y:60, opacity:0, duration:.4}, .1);
tl.from("#a .a1", {scale:2.2, opacity:0, duration:.6, ease:"expo.out"}, .4);
tl.from("#a .a2", {y:60, opacity:0, duration:.5}, 1.0);
tl.from("#a .a3", {opacity:0, duration:.5}, 1.8);
hide("#a", 3.6);
show("#b", 3.6);
tl.set("#b .fp, #b .fl", {opacity:0}, 3.6);
const N = %d, step = .62, t0 = 3.7;
for (let i = 0; i < N; i++) {
  const t = t0 + i * step;
  tl.fromTo("#b .fp" + i, {opacity:0, x:620, rotation:14}, {opacity:1, x:0, rotation:(i%%2?2:-2), duration:.32, ease:"power3.out"}, t);
  tl.fromTo("#b .fl" + i, {opacity:0, y:40}, {opacity:1, y:0, duration:.25}, t + .05);
  if (i < N - 1) { tl.to("#b .fp" + i, {x:-700, rotation:-18, opacity:0, duration:.3, ease:"power2.in"}, t + step - .02); tl.to("#b .fl" + i, {opacity:0, duration:.15}, t + step - .02); }
}
const cc = {n:0};
tl.to(cc, {n:180, duration:N*step, ease:"power1.out", onUpdate:()=>{document.querySelector("#b .cnt").textContent=Math.round(cc.n);}}, t0);
hide("#b", 9.6);
show("#c", 9.6);
tl.from("#c .c0", {y:-60, opacity:0, duration:.5}, 9.65);
tl.from("#c .c1", {x:-600, duration:.7, ease:"back.out(1.4)"}, 9.8);
tl.from("#c .c2", {x:600, duration:.7, ease:"back.out(1.4)"}, 10.0);
tl.from("#c .c3", {y:60, opacity:0, duration:.5}, 10.7);
hide("#c", 12.6);
show("#d", 12.6);
tl.from("#d .d0", {scale:.5, opacity:0, duration:.5, ease:"back.out(2)"}, 12.65);
tl.from("#d .bo", {y:400, opacity:0, rotation:8, duration:.6, stagger:.18, ease:"back.out(1.5)"}, 12.9);
hide("#d", 16.0);
show("#e", 16.0);
tl.from("#e .e0", {y:-50, opacity:0, duration:.4}, 16.05);
tl.from("#e .e1", {scale:.3, opacity:0, duration:.6, ease:"back.out(2)"}, 16.3);
tl.from("#e .e2", {opacity:0, duration:.4}, 16.8);
tl.from("#e .e3", {scale:0, rotation:-120, duration:.7, ease:"back.out(2)"}, 17.2);
hide("#e", 19.6);
''' % len(flip) + endcard_tl("end", 19.6) + '''
tl.to({}, {duration:.01}, 25.0);
'''
write("video3-produto-valor", v3, j3)
print("ok")
