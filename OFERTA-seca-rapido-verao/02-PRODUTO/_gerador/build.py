"""Monta os HTML do Seca Rápido Verão 2027. Uso: python3 build.py && node render.js"""
import os

from conteudo import RECEITAS, EXERCICIOS, TREINOS, DOCES, HABITOS, PLANO, AVISO

AQUI = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.join(AQUI, "html")
os.makedirs(HTML, exist_ok=True)

NOME = "Seca Rápido Verão 2027"
INK, VERDE, MENTA, FUNDO, SOL = "#0B3D2E", "#16A34A", "#ECFDF5", "#F8FAF8", "#FBBF24"
COR = {1: "#16A34A", 2: "#F97316", 3: "#DB2777", 4: "#0891B2", 5: "#0B3D2E"}

LOGO = '''<svg viewBox="0 0 64 64" width="{w}"><circle cx="32" cy="32" r="30" fill="#0B3D2E"/>
<circle cx="32" cy="27" r="11" fill="#FBBF24"/>
<g stroke="#FBBF24" stroke-width="3.5" stroke-linecap="round"><path d="M32 8v5M14 27h5M45 27h5M19 14l3.5 3.5M45 14l-3.5 3.5"/></g>
<path d="M14 44c10-8 26-8 36 0-10 8-26 8-36 0z" fill="#16A34A"/><path d="M18 44h28" stroke="#0B3D2E" stroke-width="2"/></svg>'''

CSS = """
@font-face{font-family:Poppins;font-weight:400;src:url(../fonts/poppins-latin-400-normal.woff2)}
@font-face{font-family:Poppins;font-weight:500;src:url(../fonts/poppins-latin-500-normal.woff2)}
@font-face{font-family:Poppins;font-weight:600;src:url(../fonts/poppins-latin-600-normal.woff2)}
@font-face{font-family:Poppins;font-weight:700;src:url(../fonts/poppins-latin-700-normal.woff2)}
@font-face{font-family:Poppins;font-weight:800;src:url(../fonts/poppins-latin-800-normal.woff2)}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font:10.4pt/1.55 Poppins,sans-serif;color:#0B3D2E}
h1,h2,h3,h4{line-height:1.12;margin:0;font-weight:700}
b{font-weight:700}
.pg{width:210mm;height:297mm;padding:12mm 15mm 10mm;position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column;background:#F8FAF8}
.top{display:flex;align-items:center;gap:2.5mm;padding-bottom:3mm;margin-bottom:4mm;border-bottom:1.5px solid #D9EDE2}
.top b{font-size:10.5pt;font-weight:700}
.top span{margin-left:auto;font:600 8.5pt Poppins;color:#fff;padding:1.2mm 3.6mm;border-radius:20mm;background:var(--c)}
.rod{margin-top:auto;font-size:7.8pt;color:#6B8A7E;display:flex;justify-content:space-between;border-top:1px solid #D9EDE2;padding-top:2mm}
h2.t{font-size:22pt;font-weight:800;margin:1mm 0 2.5mm;letter-spacing:-.3pt}
h3{font-size:13pt;margin:3.5mm 0 1.5mm}
p{margin:1.1mm 0}
ul,ol{margin:1mm 0;padding-left:5.5mm}
li{margin:.7mm 0}
.box{background:#ECFDF5;border-radius:4mm;padding:3.5mm 5mm;margin:2.5mm 0;border-left:4px solid var(--c)}
.aviso{font-size:8pt;color:#4B6B5F;background:#EEF3F0;border-radius:3mm;padding:3mm 4mm}
.capa{color:#fff;justify-content:space-between;padding:18mm 17mm;background:radial-gradient(120mm 120mm at 85% 12%,rgba(251,191,36,.55),transparent 60%),linear-gradient(160deg,var(--c),#0B3D2E 120%)}
.capa .k{font:600 12pt Poppins;letter-spacing:2pt;text-transform:uppercase;opacity:.85}
.capa h1{font-size:50pt;font-weight:800;line-height:1;letter-spacing:-1pt;margin-top:4mm}
.capa .sub{font:500 15pt/1.4 Poppins;max-width:150mm;margin-top:6mm;opacity:.95}
.capa .big{font:800 190pt/0.8 Poppins;opacity:.18;position:absolute;right:10mm;bottom:22mm}
.selo{display:inline-block;background:#FBBF24;color:#0B3D2E;font:700 12pt Poppins;padding:2.5mm 6mm;border-radius:20mm;margin-top:7mm}
.rec-h{background:var(--c);color:#fff;border-radius:5mm;padding:6mm 7mm;position:relative;overflow:hidden}
.rec-h .n{position:absolute;right:5mm;top:-6mm;font:800 70pt Poppins;opacity:.2}
.rec-h h2{font-size:21pt;font-weight:800;max-width:140mm}
.chips{display:flex;gap:2.5mm;margin-top:3mm}
.chip{background:rgba(255,255,255,.2);border-radius:20mm;padding:1mm 3.5mm;font-size:9pt;font-weight:600}
.g2{display:grid;grid-template-columns:66mm 1fr;gap:6mm;margin-top:4mm}
.ing li{list-style:none;margin-left:-5.5mm;padding-left:7mm;position:relative}
.ing li:before{content:"";position:absolute;left:0;top:1.4mm;width:3.4mm;height:3.4mm;border:1.6px solid var(--c);border-radius:1mm}
.modo{counter-reset:p;padding:0;list-style:none}
.modo li{counter-increment:p;position:relative;padding-left:10mm;margin:2.2mm 0}
.modo li:before{content:counter(p);position:absolute;left:0;top:0;width:7mm;height:7mm;border-radius:50%;background:var(--c);color:#fff;font:700 9.5pt Poppins;display:grid;place-content:center}
.card{background:#fff;border:1.5px solid #D9EDE2;border-radius:5mm;padding:5mm 6mm;break-inside:avoid;box-shadow:0 2mm 5mm rgba(11,61,46,.05)}
.card h3{margin:0 0 1.5mm;color:var(--c)}
.tag{display:inline-block;background:#ECFDF5;color:#0B3D2E;border-radius:20mm;padding:.6mm 3mm;font-size:8.5pt;font-weight:600}
.stack{display:flex;flex-direction:column;gap:5mm}
.ex{display:grid;grid-template-columns:22mm 1fr;gap:5mm;align-items:start}
.ex .num{font:800 34pt/1 Poppins;color:var(--c)}
.facil{background:#FFF7E6;border-radius:3mm;padding:2mm 3mm;font-size:9pt;margin-top:2mm}
.cal{display:grid;grid-template-columns:repeat(5,1fr);gap:2.5mm}
.cal div{background:#fff;border:1.5px solid #D9EDE2;border-radius:3mm;padding:2mm 2.5mm;height:37mm;font-size:8pt;line-height:1.35;position:relative}
.cal b{font:800 13pt Poppins;color:#0B3D2E}
.cal i{font-style:normal;font-size:7pt;font-weight:700;text-transform:uppercase;letter-spacing:.4pt;color:#fff;background:var(--c);border-radius:10mm;padding:.3mm 2mm;margin-left:1.5mm;vertical-align:middle}
.cal div:after{content:"";position:absolute;right:2mm;bottom:2mm;width:4.5mm;height:4.5mm;border:1.5px solid #0B3D2E;border-radius:1mm}
.tab{width:100%;border-collapse:collapse;font-size:9.6pt;margin-top:2mm}
.tab th,.tab td{border:1px solid #D9EDE2;padding:2.2mm 3mm;text-align:left}
.tab th{background:#ECFDF5;font-weight:600}
.tab td{height:9mm;background:#fff}
.big{font-size:12.6pt}.big h3{font-size:15.5pt;margin-top:5mm}.big .rec-h h2{font-size:25pt}.big .rec-h{padding:9mm 8mm}
.big .g2{grid-template-columns:74mm 1fr;gap:8mm}.big li{margin:1.6mm 0}.big .modo li{margin:3.4mm 0}.big .box{padding:5mm 6mm;margin:4mm 0}
.big .card{padding:7mm 8mm}.big .stack{gap:7mm}.big .ex .num{font-size:44pt}.big .facil{font-size:11pt;padding:3mm 4mm}
.dias{display:flex;gap:2mm;margin-top:3mm;align-items:center;font-size:9pt;font-weight:600}
.dias span{width:9mm;height:9mm;border:1.6px solid #0B3D2E;border-radius:2mm;display:grid;place-content:center;font-size:7.5pt;color:#6B8A7E}
.passo{display:flex;gap:4mm;margin:3mm 0;align-items:flex-start}
.passo b.n{min-width:11mm;height:11mm;border-radius:50%;background:#16A34A;color:#fff;display:grid;place-content:center;font:800 14pt Poppins}
.passo h4{font-size:12.5pt;margin:.6mm 0 .6mm}
"""


def doc(titulo, paginas):
    return f'<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>{titulo}</title><style>{CSS}</style></head><body>{"".join(paginas)}</body></html>'


def pg(conteudo, tag="", cor=VERDE, big=False):
    t = f'<span>{tag}</span>' if tag else ""
    return (f'<section class="pg{" big" if big else ""}" style="--c:{cor}"><div class="top">{LOGO.format(w=24)}<b>{NOME}</b>{t}</div>{conteudo}'
            f'<div class="rod"><span>{NOME}</span><span>Uso pessoal. Proibida a revenda.</span></div></section>')


def capa(n, kicker, titulo, sub, selo, cor):
    return (f'<section class="pg capa" style="--c:{cor}"><div>{LOGO.format(w=64)}<p class="k" style="margin-top:12mm">{kicker}</p>'
            f'<h1>{titulo}</h1><p class="sub">{sub}</p><span class="selo">{selo}</span></div><div class="big">{n}</div>'
            f'<p style="font-size:9pt;opacity:.8">{NOME}</p></section>')


def ul(itens, cls=""):
    return f'<ul class="{cls}">' + "".join(f"<li>{i}</li>" for i in itens) + "</ul>"


def ol(itens, cls=""):
    return f'<ol class="{cls}">' + "".join(f"<li>{i}</li>" for i in itens) + "</ol>"


# ---------------------------------------------------------------- MÓDULO 1
def modulo1():
    c = COR[1]
    P = [capa("01", "Módulo 1", "10 receitas<br>para secar", "Pratos completos, com comida de verdade, que matam a fome e cabem na rotina. Ingredientes de mercado comum.", "Almoço, jantar e marmita", c)]
    idx = "".join(f'<tr><td style="width:10mm;font-weight:700;color:{c}">{i:02d}</td><td>{r["nome"]}</td><td>{r["tempo"]}</td><td>{r["rende"]}</td></tr>' for i, r in enumerate(RECEITAS, 1))
    P.append(pg(f'''<h2 class="t">Como usar as receitas</h2>
<p>Cada receita foi pensada para ser um <b>prato completo</b>: proteína para segurar a fome, legumes para dar volume e uma porção controlada de carboidrato. Você não precisa contar caloria.</p>
<div class="box"><b>A regra do prato que seca:</b> metade do prato com legumes e verduras, um quarto com proteína e um quarto com arroz, batata, mandioca ou massa.</div>
<h3>As 10 receitas</h3>
<table class="tab"><tr><th></th><th>Receita</th><th>Tempo</th><th>Rende</th></tr>{idx}</table>
<h3>Dicas para dar certo</h3>
{ul(["Escolha 3 receitas por semana e faça tudo no domingo. Assim a semana já começa pronta.",
     "Use potes que vão ao micro-ondas e ao congelador. Geladeira: até 3 dias. Congelador: até 3 meses.",
     "Tempero bom faz toda a diferença: alho, cebola, limão, páprica, orégano e cheiro-verde no lugar de caldo pronto.",
     "Óleo é medido em colher, não em fio comprido. 1 colher de azeite por panela é suficiente."])}''', "Módulo 1", c))
    for i, r in enumerate(RECEITAS, 1):
        P.append(pg(f'''<div class="rec-h" style="--c:{c}"><div class="n">{i:02d}</div><p style="font-size:9pt;font-weight:600;opacity:.85;margin:0">RECEITA {i} DE 10</p><h2>{r["nome"]}</h2>
<div class="chips"><span class="chip">Tempo: {r["tempo"]}</span><span class="chip">Rende: {r["rende"]}</span></div></div>
<div class="box"><b>Por que ajuda a secar:</b> {r["por_que"]}</div>
<div class="g2"><div><h3>Ingredientes</h3>{ul(r["ing"], "ing")}</div><div><h3>Modo de preparo</h3>{ol(r["modo"], "modo")}</div></div>
<div class="box" style="margin-top:auto;margin-bottom:3mm;background:#FFF7E6;border-color:#FBBF24"><b>Dica:</b> {r["dica"]}</div>''', f"Receita {i}", c, True))
    return doc("Módulo 1 · 10 receitas para secar", P)


# ---------------------------------------------------------------- MÓDULO 2
def modulo2():
    c = COR[2]
    P = [capa("02", "Módulo 2", "10 exercícios<br>em casa para secar", "Um circuito sem equipamento, que você faz na sala, em 20 a 30 minutos. Três níveis para evoluir até o verão.", "Sem academia · sem equipamento", c)]
    tre = "".join(f'<div class="card"><h3>{a}</h3><span class="tag">{b}</span><p style="margin-top:2mm">{d}</p></div>' for a, b, d in TREINOS)
    P.append(pg(f'''<h2 class="t">Como treinar</h2>
<p>Faça o circuito <b>3 a 4 vezes por semana</b>, com 1 dia de descanso entre os treinos. Nos outros dias, caminhe.</p>
<div class="stack">{tre}</div>
<h3>Antes de começar</h3>
{ul(["Aqueça 3 minutos: marcha no lugar, giros de braço e 10 agachamentos leves.",
     "Técnica antes de velocidade. Se o movimento perder a forma, faça a versão mais fácil.",
     "Use um timer de intervalo no celular (procure por 'timer HIIT' na loja de apps).",
     "Tenha água por perto. Pare se sentir dor no peito, tontura ou dor na articulação."])}''', "Módulo 2", c))
    for i in range(0, 10, 2):
        cards = ""
        for j, (n, g, passos, facil) in enumerate(EXERCICIOS[i:i + 2], i + 1):
            cards += (f'<div class="card ex" style="--c:{c}"><div class="num">{j:02d}</div><div><h3>{n}</h3><span class="tag">{g}</span>'
                      f'{ol(passos, "modo")}<div class="facil"><b>Versão mais fácil:</b> {facil}</div></div></div>')
        P.append(pg(f'<h2 class="t">Os exercícios</h2><div class="stack">{cards}</div>', "Módulo 2", c, True))
    return doc("Módulo 2 · 10 exercícios em casa", P)


# ---------------------------------------------------------------- MÓDULO 3
def modulo3():
    c = COR[3]
    P = [capa("03", "Módulo 3", "10 doces<br>para secar", "Para a vontade de doce não derrubar a semana. Fruta, cacau, iogurte e aveia no lugar de açúcar e farinha branca.", "Sem culpa, na porção certa", c)]
    P.append(pg(f'''<h2 class="t">Doce também cabe</h2>
<p>Cortar todo doce é o caminho mais rápido para o exagero no fim de semana. Aqui a ideia é outra: ter um doce gostoso, pronto e em porção certa, para quando a vontade bater.</p>
<div class="box"><b>As 3 regras do doce que seca</b>{ol(["Porção pronta: divida em potes ou forminhas assim que fizer.", "Depois da refeição, não no lugar dela.", "Até 1 vez por dia, de preferência no lanche da tarde ou depois do almoço."])}</div>
<p>Quanto ao adoçante: use se gostar. Mel e açúcar mascavo também funcionam, na quantidade da receita. O que faz diferença é a porção.</p>''', "Módulo 3", c))
    for i in range(0, 10, 2):
        cards = ""
        for j, (n, rende, ing, modo) in enumerate(DOCES[i:i + 2], i + 1):
            cards += (f'<div class="card" style="--c:{c}"><p style="margin:0;font-size:8.5pt;font-weight:700;color:{c}">DOCE {j}</p><h3 style="font-size:15pt">{n}</h3><span class="tag">Rende {rende}</span>'
                      f'<div class="g2" style="grid-template-columns:62mm 1fr;margin-top:2mm"><div><b>Ingredientes</b>{ul(ing, "ing")}</div><div><b>Como fazer</b>{ol(modo, "modo")}</div></div></div>')
        P.append(pg(f'<div class="stack">{cards}</div>', "Módulo 3", c, True))
    return doc("Módulo 3 · 10 doces para secar", P)


# ---------------------------------------------------------------- MÓDULO 4
def modulo4():
    c = COR[4]
    P = [capa("04", "Módulo 4", "10 hábitos que<br>ajudam a perder peso", "Pequenas mudanças que somam. Um hábito novo a cada 3 dias, sem virar a vida de cabeça para baixo.", "Simples · diário · sustentável", c)]
    for i in range(0, 10, 3):
        cards = ""
        for j, (t, porque, como) in enumerate(HABITOS[i:i + 3], i + 1):
            cards += (f'<div class="card" style="--c:{c}"><p style="margin:0;font-size:8.5pt;font-weight:700;color:{c}">HÁBITO {j}</p><h3 style="font-size:15pt">{t}</h3>'
                      f'<p>{porque}</p><div class="facil" style="background:#E6F6FA"><b>Como aplicar:</b> {como}</div>'
                      f'<div class="dias">Marque 7 dias:{"".join(f"<span>{d}</span>" for d in range(1, 8))}</div></div>')
        P.append(pg(f'<h2 class="t">{"Os 10 hábitos" if i == 0 else "Os 10 hábitos (continuação)"}</h2><div class="stack">{cards}</div>', "Módulo 4", c, True))
    return doc("Módulo 4 · 10 hábitos", P)


# ---------------------------------------------------------------- MÓDULO 5 · PLANO 30 DIAS
def modulo5():
    c = COR[5]
    P = [capa("30", "Bônus", "Plano de<br>30 dias até o verão", "O roteiro dia a dia que junta tudo: receitas, treinos, doces e hábitos. Imprima e marque cada dia cumprido.", "Para imprimir e colar na geladeira", "#16A34A")]
    cores = {"Treino": "#F97316", "Hábito": "#0891B2", "Cozinha": "#16A34A", "Planejar": "#16A34A", "Doce": "#DB2777",
             "Descanso": "#6B8A7E", "Medir": "#0B3D2E", "Livre": "#A16207", "Começo": "#0B3D2E", "Celebrar": "#0B3D2E"}
    def bloco(a, b):
        return "".join(f'<div><b>{d:02d}</b><i style="--c:{cores[f]}">{f}</i><p style="margin:1.2mm 0 0">{t}</p></div>' for d, (f, t) in enumerate(PLANO[a:b], a + 1))
    P.append(pg(f'<h2 class="t">Dias 1 a 15</h2><div class="cal">{bloco(0, 15)}</div>', "Plano 30 dias", c))
    P.append(pg(f'<h2 class="t">Dias 16 a 30</h2><div class="cal">{bloco(15, 30)}</div>', "Plano 30 dias", c))
    linhas = "".join(f"<tr><td>{m}</td><td></td><td></td><td></td><td></td></tr>" for m in ["Cintura (altura do umbigo)", "Quadril", "Coxa", "Braço", "Peso (se quiser)", "Disposição de 0 a 10", "Sono de 0 a 10", "Como a roupa está vestindo"])
    P.append(pg(f'''<h2 class="t">Suas medidas</h2>
<p>A balança oscila com água, sal e intestino. A fita métrica e a roupa mostram melhor o que está mudando. Meça de manhã, em jejum, sempre no mesmo ponto.</p>
<table class="tab"><tr><th>Medida</th><th>Dia 1</th><th>Dia 14</th><th>Dia 28</th><th>Dia 60</th></tr>{linhas}</table>
<div class="box" style="margin-top:4mm"><b>Fotos:</b> tire fotos de frente, de lado e de costas no dia 1 e no dia 28, no mesmo lugar e com a mesma luz. São só para você comparar.</div>
<div class="aviso" style="margin-top:3mm">{AVISO}</div>''', "Plano 30 dias", c))
    return doc("Bônus · Plano de 30 dias", P)


# ---------------------------------------------------------------- COMECE AQUI
def comece():
    passos = [
        ("Hoje: abra o Plano de 30 dias", "Imprima as duas páginas do calendário e cole na geladeira. Ele diz o que fazer em cada dia."),
        ("Tire suas medidas e fotos de início", "Está na última página do Plano. Leva 5 minutos e é o que vai mostrar a sua evolução."),
        ("Escolha 3 receitas do Módulo 1", "Faça a lista de compras com os ingredientes delas e cozinhe no fim de semana."),
        ("Amanhã: primeiro treino", "Módulo 2, Nível 1. São 20 minutos na sala de casa, sem equipamento."),
        ("Um hábito por vez", "O Módulo 4 tem 10 hábitos. O Plano já mostra em que dia começar cada um."),
        ("Vontade de doce? Módulo 3", "Deixe sempre uma receita pronta e porcionada na geladeira."),
    ]
    ps = "".join(f'<div class="passo"><b class="n">{i}</b><div><h4>{t}</h4><p>{d}</p></div></div>' for i, (t, d) in enumerate(passos, 1))
    return doc("Comece Aqui", [pg(f'''<h2 class="t">Comece aqui</h2>
<p>Bem-vindo ao <b>Seca Rápido Verão 2027</b>. Em 5 minutos você entende tudo e já sabe o que fazer hoje.</p>{ps}
<h3>O que você recebeu</h3>
{ul(["<b>Módulo 1:</b> 10 receitas para secar (pratos completos)", "<b>Módulo 2:</b> 10 exercícios em casa, com treino em 3 níveis",
     "<b>Módulo 3:</b> 10 doces para secar", "<b>Módulo 4:</b> 10 hábitos que ajudam a perder peso",
     "<b>Bônus:</b> Plano de 30 dias até o verão, com tabela de medidas"])}
<div class="aviso" style="margin-top:3mm">{AVISO}</div>''', "Primeiro passo")])


if __name__ == "__main__":
    for nome, html in [("00-Comece-Aqui", comece()), ("Modulo-1-10-Receitas-para-Secar", modulo1()),
                       ("Modulo-2-10-Exercicios-em-Casa", modulo2()), ("Modulo-3-10-Doces-para-Secar", modulo3()),
                       ("Modulo-4-10-Habitos", modulo4()), ("Bonus-Plano-30-Dias-ate-o-Verao", modulo5())]:
        with open(os.path.join(HTML, nome + ".html"), "w", encoding="utf-8") as f:
            f.write(html)
        print("ok", nome)
