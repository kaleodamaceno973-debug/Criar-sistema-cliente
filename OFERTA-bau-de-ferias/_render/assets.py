"""Gera o HTML das imagens da oferta (produto, banner, OG, mockup e anúncios estáticos).
Renderize depois com: node render_assets.js  (screenshots no tamanho exato)."""
import os

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(AQUI, "html")
os.makedirs(OUT, exist_ok=True)

CHEST = '''<svg class="chest" viewBox="0 0 320 250"><g stroke="#1D2433" stroke-width="8" stroke-linejoin="round">
<path d="M26 120h268v106a12 12 0 0 1-12 12H38a12 12 0 0 1-12-12z" fill="#FFC531"/><path d="M96 120v118M224 120v118" fill="none"/>
<rect x="140" y="114" width="40" height="44" rx="8" fill="#fff"/><circle cx="160" cy="134" r="6" fill="#1D2433" stroke="none"/></g>
<g stroke="#1D2433" stroke-width="8" stroke-linejoin="round" transform="translate(0,-10) rotate(-6 26 120)">
<path d="M26 120c0-56 38-86 134-86s134 30 134 86z" fill="#FF5A5F"/><path d="M96 40v80M224 40v80" fill="none"/>
<path d="M60 74c18-16 48-24 76-26" stroke="#fff" stroke-opacity=".55" stroke-width="9" fill="none" stroke-linecap="round"/></g></svg>'''

LOGO = '''<svg viewBox="0 0 100 80" class="logo"><g stroke="#1D2433" stroke-width="5" stroke-linejoin="round"><path d="M8 34h84v38a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#FFC531"/><path d="M8 34c0-18 12-28 42-28s42 10 42 28z" fill="#FF5A5F"/><path d="M30 8v68M70 8v68" fill="none"/><rect x="42" y="28" width="16" height="18" rx="3" fill="#fff"/></g></svg>'''

BASE = """<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Fredoka;font-weight:500;src:url(../Fredoka-500.ttf)}
@font-face{font-family:Fredoka;font-weight:600;src:url(../Fredoka-600.ttf)}
@font-face{font-family:Fredoka;font-weight:700;src:url(../Fredoka-700.ttf)}
@font-face{font-family:Nunito;font-weight:700;src:url(../Nunito-700.ttf)}
@font-face{font-family:Nunito;font-weight:800;src:url(../Nunito-800.ttf)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:%(w)dpx;height:%(h)dpx;overflow:hidden}
body{font-family:Nunito,sans-serif;color:#1D2433;position:relative;font-size:%(fs)spx}
h1,h2,.f{font-family:Fredoka;line-height:1.02;letter-spacing:-.01em}
.abs{position:absolute}
.pg{position:absolute;border:.22em solid #1D2433;border-radius:.5em;background:#fff;box-shadow:.4em .4em 0 #1D2433;width:auto}
.chest{position:absolute;overflow:visible}
.seal{position:absolute;border-radius:50%%;background:#FF5A5F;color:#fff;border:.25em solid #1D2433;display:grid;place-content:center;text-align:center;font-family:Fredoka;font-weight:700;box-shadow:.3em .3em 0 #1D2433}
.btn{position:absolute;background:#FF5A5F;color:#fff;font-family:Fredoka;font-weight:700;border:.2em solid #1D2433;border-radius:999px;box-shadow:.3em .3em 0 #1D2433;display:flex;align-items:center;justify-content:center}
.logo{position:absolute}
.conf{position:absolute;border:.1em solid #1D2433}
%(css)s
</style></head><body>%(body)s</body></html>"""

def page(name, w, h, body, css="", fs=10):
    with open(os.path.join(OUT, f"{name}__{w}x{h}.html"), "w") as f:
        f.write(BASE % dict(w=w, h=h, body=body, css=css, fs=fs))

def img(src, cls="pg", style=""):
    return f'<img class="{cls}" src="../pages/{src}.jpg" style="{style}">'

def confetes(seed, n, W, H, sz):
    import random
    r = random.Random(seed); cols = ["#FFC531", "#FF5A5F", "#1E9BD7", "#3DBE7A", "#fff"]; out = []
    for i in range(n):
        out.append(f'<i class="conf" style="left:{r.uniform(0, W):.0f}px;top:{r.uniform(0, H):.0f}px;width:{sz*r.uniform(.6,1.1):.0f}px;height:{sz*r.uniform(1.2,1.9):.0f}px;background:{cols[i % 5]};transform:rotate({r.uniform(0, 360):.0f}deg)"></i>')
    return "".join(out)

def produto(S, x=0, y=0, seal=True):
    """Composição do produto num quadrado de lado S (px), canto em (x,y)."""
    u = S / 100
    p = []
    # folhas em leque atrás
    for src, dx, dy, rot in [("labirinto", 14, 14, -16), ("caca", 52, 10, 13), ("sudoku", 33, 6, 3)]:
        p.append(img(src, style=f"left:{x+dx*u}px;top:{y+dy*u}px;height:{50*u}px;transform:rotate({rot}deg);font-size:{u*1.1}px"))
    # capa (o "livro") com espessura de páginas
    for k in range(4, 0, -1):
        p.append(f'<div class="pg" style="left:{x+(27+k*0.9)*u}px;top:{y+(28+k*0.9)*u}px;width:{38*u}px;height:{53.7*u}px;font-size:{u*1.1}px;box-shadow:none"></div>')
    p.append(img("capa", style=f"left:{x+27*u}px;top:{y+28*u}px;height:{53.7*u}px;font-size:{u*1.1}px;transform:rotate(-2deg)"))
    # baú à frente
    p.append(f'<div class="chest" style="left:{x+2*u}px;top:{y+62*u}px;width:{34*u}px">{CHEST}</div>')
    if seal:
        p.append(f'<div class="seal" style="left:{x+72*u}px;top:{y+60*u}px;width:{25*u}px;height:{25*u}px;font-size:{u*1.1}px"><span style="font-size:{7.4*u}px;line-height:1">180</span><span style="font-size:{2.9*u}px;line-height:1.1">atividades<br>+ 4 bônus</span></div>')
    return "".join(p)

SUN_BG = "background:radial-gradient(circle at 50% 42%,#FFE48A 0,#FFC531 55%,#F7B20F 100%)"

# ---------- 1. imagem do produto 500x500 (checkout) ----------
page("produto", 500, 500, f'<div class="abs" style="inset:0;{SUN_BG}"></div>{confetes(3, 14, 500, 500, 9)}{produto(500)}', fs=4)

# ---------- 2. mockup 2000x2000 (referência para ChatGPT/Higgsfield) ----------
page("mockup", 2000, 2000, f'<div class="abs" style="inset:0;background:#FFF4D6"></div>{produto(2000, seal=False)}', fs=16)

# ---------- 3. banner do checkout 960x288 ----------
page("banner", 960, 288, f'''<div class="abs" style="inset:0;background:linear-gradient(90deg,#FFC531 0,#FFC531 38%,#FFF4D6 38.1%)"></div>
{confetes(5, 10, 360, 288, 8)}
{produto(300, 40, -6, seal=False)}
<div class="abs" style="left:395px;top:38px;right:30px">
  <p class="f" style="font-weight:600;font-size:17px;color:#FF5A5F;letter-spacing:.08em;text-transform:uppercase">Você está a um passo</p>
  <h1 style="font-size:40px;margin:6px 0 10px">Seu Baú de Férias<br>chega no seu e-mail</h1>
  <p style="font-size:17px;font-weight:800">✓ Acesso imediato &nbsp; ✓ Pix ou cartão &nbsp; ✓ Garantia de 7 dias</p>
</div>''', fs=3)

# ---------- 4. imagem de compartilhamento (OG) 1200x630 ----------
page("og", 1200, 630, f'''<div class="abs" style="inset:0;background:linear-gradient(180deg,#BFE8FB 0,#E4F5FD 62%,#FFF4D6 62.1%)"></div>
{confetes(8, 18, 1200, 630, 12)}
<div class="abs" style="left:60px;top:90px;width:600px">
  <h1 style="font-size:74px">30 dias de férias com atividades <span style="color:#FF5A5F">prontas</span> para imprimir</h1>
  <p style="font-size:26px;font-weight:800;margin-top:18px">180 atividades · 3 a 8 anos · R$ 27</p>
</div>{produto(560, 640, 40)}''', fs=5)

# ---------- 5. ANÚNCIOS ESTÁTICOS: 4 conceitos × feed 4:5 e stories 9:16 ----------
def seal_preco(left, top, d):
    return f'<div class="seal" style="left:{left}px;top:{top}px;width:{d}px;height:{d}px;background:#FF5A5F;font-size:10px"><span style="font-size:{d*.17}px;line-height:1">só</span><span style="font-size:{d*.3}px;line-height:1">R$27</span></div>'

def btn(left, top, w, h):
    return f'<div class="btn" style="left:{left}px;top:{top}px;width:{w}px;height:{h}px;font-size:{h*.42}px">Compre agora</div>'

def ad(nome, H, fundo, headline, corpo, extra_css=""):
    """H=1350 (feed) ou 1920 (stories). Em stories, faixa segura: 250px em cima e embaixo."""
    top = 70 if H == 1350 else 260
    bot = H - (70 if H == 1350 else 270)
    page(f"{nome}-{'feed' if H == 1350 else 'stories'}", 1080, H,
         fundo + f'<h1 class="abs" style="z-index:5;left:70px;right:70px;top:{top}px;font-size:{86 if H==1350 else 96}px;text-align:center">{headline}</h1>' + corpo(top, bot),
         css=extra_css, fs=10)

for H in (1350, 1920):
    # AD 1: produto em destaque sobre cor marcante
    def c1(top, bot, H=H):
        S = 900 if H == 1350 else 1000
        y = top + (220 if H == 1350 else 300)
        return (confetes(11, 26, 1080, H, 22) + produto(S, (1080 - S) / 2, y, seal=False)
                + seal_preco(760, y - 40, 230) + btn(240, bot - 120, 600, 120))
    ad("ad1-destaque", H, f'<div class="abs" style="inset:0;{SUN_BG}"></div>',
       "30 dias de férias<br>prontos para imprimir", c1)

    # AD 2: comparação sem x com
    def c2(top, bot, H=H):
        y = top + (250 if H == 1350 else 300)
        hcol = 760 if H == 1350 else 980
        itens_sem = ["Procurar folha solta todo dia", "Uma idade só (ou nenhuma)", "Sem ordem, sem gabarito"]
        itens_com = ["30 dias já organizados", "Turmas de 3–5 e 6–8 anos", "3 folhas por dia + gabarito"]
        def col(x, titulo, itens, ok):
            cor = "#3DBE7A" if ok else "#FF5A5F"; ic = "✓" if ok else "✕"
            bg = "#fff" if ok else "#EEF0F4"
            lis = "".join(f'<div style="display:flex;gap:18px;align-items:flex-start;margin-top:34px"><span style="flex:0 0 64px;height:64px;border-radius:50%;background:{cor};color:#fff;border:5px solid #1D2433;display:grid;place-content:center;font:800 34px Nunito">{ic}</span><span style="font:700 34px/1.2 Nunito">{t}</span></div>' for t in itens)
            return f'<div class="abs" style="left:{x}px;top:{y}px;width:440px;height:{hcol}px;background:{bg};border:6px solid #1D2433;border-radius:30px;box-shadow:10px 10px 0 #1D2433;padding:36px 32px"><h2 style="font-size:46px;color:{cor}">{titulo}</h2>{lis}</div>'
        extra = ""
        if H == 1920:
            extra = img("caca", style=f"left:640px;top:{y + hcol - 330}px;height:300px;transform:rotate(8deg);font-size:8px")
        return (col(60, "Sem o Baú", itens_sem, False) + col(580, "Com o Baú", itens_com, True) + extra
                + seal_preco(70, y + hcol - 200, 210) + btn(240, bot - 120, 600, 120))
    ad("ad2-comparacao", H, '<div class="abs" style="inset:0;background:#FFF4D6"></div>',
       "Férias sem plano<br>× férias com o Baú", c2)

    # AD 3: ambiente de uso (mesa da criança, ilustrado)
    def c3(top, bot, H=H):
        y = top + (240 if H == 1350 else 250)
        mesa_h = 700 if H == 1350 else 800
        pencils = "".join(f'<div class="abs" style="left:{x}px;top:{y + mesa_h - 170 + k * 10}px;width:300px;height:34px;background:{c};border:5px solid #1D2433;border-radius:8px 30px 30px 8px;transform:rotate({rot}deg)"></div>' for k, (x, c, rot) in enumerate([(90, "#1E9BD7", -14), (110, "#3DBE7A", -6), (130, "#FF5A5F", 2)]))
        mug = f'<div class="abs" style="left:800px;top:{y + 40}px;width:170px;height:170px;border-radius:50%;background:#7A4A26;border:8px solid #1D2433;box-shadow:inset 0 0 0 20px #fff,inset 0 0 0 26px #1D2433,8px 8px 0 #1D2433"></div>'
        steps = "".join(f'<div class="abs f" style="left:{70 + i * 320}px;top:{y + mesa_h + 40}px;width:300px;height:100px;background:#fff;border:5px solid #1D2433;border-radius:22px;box-shadow:6px 6px 0 #1D2433;display:flex;align-items:center;gap:14px;padding:0 18px;font-size:30px;font-weight:600"><b style="flex:0 0 58px;height:58px;border-radius:50%;background:#FFC531;border:4px solid #1D2433;display:grid;place-content:center">{i + 1}</b>{t}</div>' for i, t in enumerate(["Abra o dia", "Imprima", "Entregue"]))
        return (f'<div class="abs" style="left:0;right:0;top:{y}px;height:{mesa_h}px;background:repeating-linear-gradient(90deg,#E8B47E 0 180px,#DFA86F 180px 184px);border-top:8px solid #1D2433;border-bottom:8px solid #1D2433"></div>'
                + img("sol", style=f"left:330px;top:{y + 60}px;height:{mesa_h - 140}px;transform:rotate(-4deg);font-size:10px")
                + img("labirinto", style=f"left:90px;top:{y + 90}px;height:{mesa_h - 260}px;transform:rotate(-14deg);font-size:8px")
                + mug + pencils + steps
                + seal_preco(790, y + mesa_h - 290, 220) + (btn(240, bot - 120, 600, 120) if H == 1920 else btn(240, bot - 110, 600, 110)))
    ad("ad3-rotina", H, '<div class="abs" style="inset:0;background:linear-gradient(180deg,#CDEBFA,#FFF4D6)"></div>',
       "Abra o dia, imprima<br>e entregue", c3)

    # AD 4: detalhes (grade de páginas reais)
    def c4(top, bot, H=H):
        y = top + (230 if H == 1350 else 250)
        srcs = ["numero", "codigo", "letra", "sudoku", "labirinto", "caca"]
        cw = 240 if H == 1350 else 290; ch = cw * 1.414; gap = 40
        x0 = (1080 - (3 * cw + 2 * gap)) / 2
        rows = 2 if H == 1350 else 2
        out = []
        for i, s in enumerate(srcs):
            cx = x0 + (i % 3) * (cw + gap); cy = y + (i // 3) * (ch + gap)
            out.append(img(s, style=f"left:{cx}px;top:{cy}px;height:{ch}px;font-size:10px;transform:rotate({(-2, 1.5, -1, 2, -1.5, 1)[i]}deg)"))
        tags = f'<div class="abs f" style="left:70px;top:{y + 2 * (ch + gap) + 10}px;right:70px;display:flex;gap:16px;justify-content:center;font-size:30px;font-weight:600">' + \
            "".join(f'<span style="background:{bg};border:4px solid #1D2433;border-radius:999px;padding:10px 24px">{t}</span>' for t, bg in [("Pequenos 3–5", "#FFC531"), ("Grandes 6–8", "#CDEBFA"), ("+ gabarito", "#fff")]) + '</div>'
        b = btn(240, bot - 105, 600, 100) if H == 1350 else btn(240, bot - 120, 600, 120)
        return "".join(out) + tags + seal_preco(800, y - 70, 210) + b
    ad("ad4-detalhes", H, '<div class="abs" style="inset:0;background:#fff"></div><div class="abs" style="left:0;right:0;top:0;height:42%;background:#1E9BD7"></div>',
       "<span style='color:#fff'>180 atividades para<br>crianças de 3 a 8 anos</span>", c4)

print("ok", len(os.listdir(OUT)))
