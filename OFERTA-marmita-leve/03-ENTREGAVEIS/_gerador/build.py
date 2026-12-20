"""Monta os HTML do Marmita Leve. Uso: python3 build.py && node render.js"""
import os

from conteudo import TEMPERO_BASE, SEMANAS, GUARDAR, CAFE, DOCES, TROCAS

AQUI = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.join(AQUI, "html")
os.makedirs(HTML, exist_ok=True)

NOME = "Marmita Leve"
AVISO = ("Este material traz sugestões de alimentação caseira e equilibrada para adultos saudáveis. "
         "Ele não substitui o acompanhamento de nutricionista ou médico. Se você está grávida, amamentando, "
         "tem diabetes, pressão alta, doença nos rins, alergia ou intolerância alimentar, ou usa remédio para "
         "emagrecer, converse com um profissional de saúde antes de mudar sua alimentação. Os resultados variam de pessoa para pessoa.")

POTE = '''<svg viewBox="0 0 120 90" width="{w}"><g stroke="#1F2A24" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<rect x="10" y="22" width="100" height="60" rx="10" fill="#fff"/><path d="M6 22h108" />
<rect x="16" y="10" width="88" height="14" rx="6" fill="#2BA84A"/>
<path d="M60 28v48M18 52h42" fill="none"/>
<circle cx="84" cy="52" r="14" fill="#FFB547"/><circle cx="38" cy="40" r="7" fill="#7BC47F"/><circle cx="38" cy="66" r="7" fill="#E8732A"/>
</g></svg>'''

CSS = """
@font-face{font-family:Fredoka;font-weight:500;src:url(../fonts/Fredoka-500.ttf)}
@font-face{font-family:Fredoka;font-weight:600;src:url(../fonts/Fredoka-600.ttf)}
@font-face{font-family:Fredoka;font-weight:700;src:url(../fonts/Fredoka-700.ttf)}
@font-face{font-family:Nunito;font-weight:400;src:url(../fonts/Nunito-400.ttf)}
@font-face{font-family:Nunito;font-weight:700;src:url(../fonts/Nunito-700.ttf)}
@font-face{font-family:Nunito;font-weight:800;src:url(../fonts/Nunito-800.ttf)}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font:11pt/1.5 Nunito,sans-serif;color:#1F2A24}
h1,h2,h3{font-family:Fredoka;line-height:1.1;margin:0}
b{font-weight:800}
.pg{width:210mm;height:297mm;padding:13mm 15mm 11mm;position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:3mm;border-bottom:2px solid #E6E1D6;padding-bottom:3mm;margin-bottom:4mm}
.top b{font-family:Fredoka;font-weight:700;font-size:12.5pt}
.top span{margin-left:auto;font:600 10pt Fredoka;color:#fff;padding:1.2mm 3.5mm;border-radius:20mm;background:var(--c,#2BA84A)}
.rod{margin-top:auto;font-size:8.5pt;color:#7A8079;display:flex;justify-content:space-between;border-top:1px solid #E6E1D6;padding-top:2mm}
h2.t{font-size:24pt;margin:1mm 0 3mm}
h3{font-size:14pt;margin:4mm 0 1.5mm}
p{margin:1.2mm 0}
ul,ol{margin:1mm 0;padding-left:6mm}
li{margin:.6mm 0}
.box{background:#FFF4E2;border-radius:4mm;padding:4mm 5mm;margin:3mm 0}
.box.v{background:#E8F5EA}
.aviso{font-size:8.5pt;color:#5B635C;background:#F4F2EE;border-radius:3mm;padding:3mm 4mm}
.capa{background:#2BA84A;color:#fff;padding:20mm 18mm;justify-content:space-between}
.capa h1{font-size:62pt;font-weight:700}
.capa .sub{font:500 19pt Fredoka;max-width:150mm;margin-top:5mm}
.capa .selo{display:inline-block;background:#FFB547;color:#1F2A24;font:700 15pt Fredoka;padding:3mm 6mm;border-radius:20mm;margin-top:6mm}
.capa .pote{background:#FFF8EE;border-radius:8mm;padding:8mm;align-self:center}
.sec{background:var(--c);color:#fff;justify-content:center;padding:24mm}
.sec .n{font:700 120pt Fredoka;opacity:.35;line-height:.9}
.sec h1{font-size:40pt;margin-top:2mm}
.sec .card{background:#fff;color:#1F2A24;border-radius:5mm;padding:5mm 6mm;margin-top:9mm;font-size:12pt}
.sec .card b{font-family:Fredoka;font-weight:700;color:var(--c)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:5mm}
.lista h3{color:var(--c);font-size:13pt;margin-top:3mm}
.lista li{list-style:none;margin-left:-6mm;padding-left:7mm;position:relative}
.lista li:before{content:"";position:absolute;left:0;top:1.3mm;width:3.6mm;height:3.6mm;border:1.5px solid #1F2A24;border-radius:1mm}
.rot{border-left:3px solid var(--c);margin-left:2mm}
.rot div{display:flex;gap:4mm;padding:2mm 0 2mm 4mm}
.rot b{font-family:Fredoka;min-width:26mm;color:var(--c)}
.rec{border:1.5px solid #E6E1D6;border-radius:4mm;padding:4mm 5mm;margin-bottom:4mm;break-inside:avoid}
.rec h3{margin:0 0 1mm;color:var(--c)}
.rec .r{font-size:9pt;color:#7A8079;margin-bottom:2mm}
.rec .g{display:grid;grid-template-columns:62mm 1fr;gap:5mm;font-size:10pt}
.tab{width:100%;border-collapse:collapse;font-size:10.5pt;margin-top:2mm}
.tab th,.tab td{border:1px solid #E6E1D6;padding:2.2mm 3mm;text-align:left;vertical-align:top}
.tab th{background:#F4F2EE;font-family:Fredoka;font-weight:600}
.prato{display:flex;gap:7mm;align-items:center}
.plan td{height:8.5mm;text-align:center}
.plan th{font-size:9pt;text-align:center}
.etq{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3mm}
.etq div{border:1.5px dashed #1F2A24;border-radius:3mm;height:24mm;padding:2mm 3mm;font-size:9pt}
"""

PRATO = '''<svg viewBox="0 0 200 200" width="70mm"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#1F2A24" stroke-width="5"/>
<path d="M100 100V6A94 94 0 0 1 100 194Z" fill="#7BC47F" stroke="#1F2A24" stroke-width="4"/>
<path d="M100 100H6A94 94 0 0 1 100 6Z" fill="#E8732A" stroke="#1F2A24" stroke-width="4"/>
<path d="M100 100H6A94 94 0 0 0 100 194Z" fill="#FFB547" stroke="#1F2A24" stroke-width="4"/>
<g font-family="Fredoka" font-weight="700" font-size="15" fill="#1F2A24" text-anchor="middle">
<text x="148" y="96">Legumes e</text><text x="148" y="114">verduras 1/2</text>
<text x="56" y="64">Proteína</text><text x="56" y="82">1/4</text>
<text x="56" y="128">Arroz, raiz</text><text x="56" y="146">ou massa 1/4</text></g></svg>'''


def doc(titulo, paginas):
    return f'<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>{titulo}</title><style>{CSS}</style></head><body>{"".join(paginas)}</body></html>'


def pg(conteudo, tag="", cor="#2BA84A", rod=True):
    r = f'<div class="rod"><span>{NOME}</span><span>Uso pessoal. Proibida a revenda.</span></div>' if rod else ""
    t = f'<span>{tag}</span>' if tag else ""
    return f'<section class="pg" style="--c:{cor}"><div class="top">{POTE.format(w=30)}<b>{NOME}</b>{t}</div>{conteudo}{r}</section>'


def ul(itens, cls=""):
    return f'<ul class="{cls}">' + "".join(f"<li>{i}</li>" for i in itens) + "</ul>"


def ol(itens):
    return "<ol>" + "".join(f"<li>{i}</li>" for i in itens) + "</ol>"


def receita(r):
    return (f'<div class="rec"><h3>{r["nome"]}</h3><div class="r">Rende: {r["rende"]}</div>'
            f'<div class="g"><div><b>Ingredientes</b>{ul(r["ing"])}</div><div><b>Modo de preparo</b>{ol(r["modo"])}</div></div>'
            + (f'<p style="font-size:9.5pt"><b>Dica:</b> {r["dica"]}</p>' if r.get("dica") else "") + '</div>')


# ---------------------------------------------------------------- PRINCIPAL

def principal():
    P = []
    P.append(f'''<section class="pg capa"><div><h1>Marmita<br>Leve</h1>
<p class="sub">4 semanas de almoço e jantar prontos, cozinhando 1 vez por semana. Comida de verdade, no prato certo.</p>
<span class="selo">40 marmitas por mês · 27 receitas</span></div>
<div class="pote">{POTE.format(w=330)}</div>
<p style="font-size:10pt;opacity:.9">Para 1 pessoa. Para 2 pessoas, é só dobrar as quantidades.</p></section>''')

    P.append(pg('''<h2 class="t">Como o Marmita Leve funciona</h2>
<p>O que mais derruba uma alimentação melhor não é falta de força de vontade. É chegar em casa cansada, sem nada pronto, e pedir lanche. Aqui você decide tudo <b>uma vez por semana</b>, e no resto da semana só esquenta.</p>
<div class="box v"><b>Toda semana tem 4 partes, nesta ordem:</b><ol>
<li><b>Lista de compras:</b> leve impressa ou tire foto. Marque o que já tem em casa.</li>
<li><b>Roteiro de domingo:</b> a ordem exata do que vai para o fogo e o forno, em cerca de 2 horas.</li>
<li><b>Receitas:</b> 6 ou 7 preparos simples, com ingredientes de supermercado comum.</li>
<li><b>Cardápio:</b> o que entra no pote do almoço e no pote do jantar.</li></ol></div>
<h3>O que você vai precisar</h3>
<ul><li>10 potes que vão ao micro-ondas e ao congelador (de vidro ou plástico próprio)</li>
<li>Panela de pressão, 1 assadeira grande, 1 frigideira grande e 1 panela média</li>
<li>Fita crepe e caneta para etiquetar (tem etiquetas para imprimir no final)</li></ul>
<h3>Como montar o pote</h3>
<div class="prato">''' + PRATO + '''<div><p><b>Metade:</b> legumes e verduras.</p><p><b>Um quarto:</b> proteína (frango, carne, peixe, ovo).</p>
<p><b>Um quarto:</b> arroz, batata, mandioca ou massa.</p><p><b>E mais:</b> 1 concha pequena de feijão, lentilha ou grão-de-bico.</p>
<p style="font-size:9.5pt;color:#5B635C">É o mesmo princípio do Guia Alimentar para a População Brasileira, do Ministério da Saúde: comida de verdade, mais legumes e menos ultraprocessados.</p></div></div>'''))

    linhas = "".join(f"<tr><th>{a}</th><td>{b}</td></tr>" for a, b in GUARDAR)
    P.append(pg(f'''<h2 class="t">Guardar com segurança</h2>
<p>Comida pronta dura pouco na geladeira. Por isso o Marmita Leve divide a semana assim:</p>
<table class="tab">{linhas}</table>
<div class="box"><b>Regra de ouro:</b> na dúvida sobre cheiro, cor ou textura, não coma. Nunca descongele marmita fora da geladeira, em cima da pia.</div>
<h2 class="t" style="margin-top:6mm">O segredo do sabor</h2>{receita(TEMPERO_BASE)}
<p class="aviso">{AVISO}</p>'''))

    for s in SEMANAS:
        c = s["cor"]
        n_rec = len(s["receitas"])
        P.append(f'''<section class="pg sec" style="--c:{c}"><div class="n">{s["n"]}</div><h1>{s["titulo"]}</h1>
<div class="card"><p><b>Almoço (5 potes):</b> {s["almoco"]}</p><p><b>Jantar (5 potes):</b> {s["jantar"]}</p>
<p style="font-size:10pt;color:#5B635C">{n_rec} receitas · cerca de 2 horas no domingo · 10 marmitas</p></div></section>''')
        cats = "".join(f"<h3>{k}</h3>" + ul(v) for k, v in s["compras"].items())
        cats += "<h3>Sempre ter em casa</h3>" + ul(["Sal e pimenta-do-reino", "Azeite ou óleo", "Ingredientes do tempero base"])
        P.append(pg(f'<h2 class="t">Lista de compras</h2><div class="lista">{cats}</div>', f"Semana {s['n']}", c))
        rot = "".join(f"<div><b>{t}</b><span>{x}</span></div>" for t, x in s["roteiro"])
        cardapio = "".join(f"<tr><th>{d}</th><td>{s['almoco']}</td><td>{s['jantar']}</td><td>{g}</td></tr>"
                           for d, g in [("Segunda", "Geladeira"), ("Terça", "Geladeira"), ("Quarta", "Geladeira" if s["n"] != 3 else "Almoço: geladeira · Peixe: congelador"),
                                        ("Quinta", "Congelador"), ("Sexta", "Congelador")])
        P.append(pg(f'''<h2 class="t">Roteiro de domingo</h2><p>Comece pelo tempero base (5 minutos) e siga a ordem. Os horários contam a partir de quando você liga o fogo.</p>
<div class="rot">{rot}</div><h2 class="t" style="margin-top:6mm">Cardápio da semana</h2>
<table class="tab"><tr><th></th><th>Almoço</th><th>Jantar</th><th>Onde guardar</th></tr>{cardapio}</table>''', f"Semana {s['n']}", c))
        recs = s["receitas"]
        for i in range(0, len(recs), 3):
            P.append(pg(f'<h2 class="t">Receitas</h2>' + "".join(receita(r) for r in recs[i:i + 3]), f"Semana {s['n']}", c))

    etq = "".join("<div><b>Marmita:</b><br>________________<br><b>Feita em:</b> ___/___<br><b>Comer até:</b> ___/___</div>" for _ in range(24))
    P.append(pg(f'<h2 class="t">Etiquetas para os potes</h2><p>Imprima, recorte e cole com fita.</p><div class="etq">{etq}</div>'))
    P.append(pg(f'''<h2 class="t">E depois das 4 semanas?</h2>
<p>Repita as semanas na ordem que preferir, ou troque os ingredientes pela tabela de trocas do Bônus 3. Em pouco tempo você monta suas próprias semanas sem precisar de receita.</p>
<div class="box v"><b>Lembre:</b> constância vale mais do que perfeição. Se perdeu um domingo, cozinhe na segunda à noite só as receitas do almoço e siga em frente.</div>
<p class="aviso" style="margin-top:6mm">{AVISO}</p>'''))
    return doc("Marmita Leve: 4 semanas de marmitas", P)


# ---------------------------------------------------------------- COMECE AQUI

def comece():
    P = [pg(f'''<h2 class="t">Comece aqui</h2>
<p>Seja bem-vinda ao <b>Marmita Leve</b>! Leva 3 minutos para ler esta página e começar certo.</p>
<h3>O que você recebeu</h3>
<ul><li><b>Marmita Leve</b> (PDF principal): 4 semanas com lista de compras, roteiro de domingo, receitas e cardápio.</li>
<li><b>Bônus 1:</b> 20 cafés da manhã e lanches leves.</li><li><b>Bônus 2:</b> 10 doces leves para matar a vontade.</li>
<li><b>Bônus 3:</b> Guia do prato e tabela de trocas.</li><li><b>Bônus 4:</b> Planner de 30 dias para imprimir.</li></ul>
<h3>Seu primeiro passo (hoje)</h3>
<ol><li>Abra a <b>Semana 1</b> e veja a lista de compras.</li><li>Confira os potes que você já tem. Você vai precisar de 10.</li>
<li>Escolha o dia da cozinha. Domingo é o mais comum, mas pode ser qualquer dia.</li>
<li>Imprima o <b>Planner de 30 dias</b> e cole na geladeira.</li></ol>
<div class="box v"><b>Dica:</b> se morar com mais gente, dobre as quantidades da lista. O tempo de cozinha aumenta pouco.</div>
<h3>Garantia</h3><p>Você tem <b>7 dias de garantia</b>. Se não gostar, peça o reembolso pela própria plataforma de compra.</p>
<p class="aviso" style="margin-top:5mm">{AVISO}</p>''')]
    return doc("Comece Aqui: Marmita Leve", P)


# ---------------------------------------------------------------- BÔNUS

def bonus1():
    return doc("Bônus 1: Cafés e lanches leves", [
        pg('<h2 class="t">Bônus 1 · 20 cafés da manhã e lanches leves</h2><p>Opções rápidas para o resto do dia, com ingredientes simples. Escolha 3 ou 4 favoritas e repita, sem complicar.</p>'
           + "".join(f'<div class="rec" style="padding:3mm 4mm;margin-bottom:2.5mm"><h3 style="font-size:12pt">{i}. {t}</h3><p style="font-size:10pt">{d}</p></div>' for i, (t, d) in enumerate(CAFE[:10], 1)), "Bônus 1", "#E8732A"),
        pg("".join(f'<div class="rec" style="padding:3mm 4mm;margin-bottom:2.5mm"><h3 style="font-size:12pt">{i}. {t}</h3><p style="font-size:10pt">{d}</p></div>' for i, (t, d) in enumerate(CAFE[10:], 11)), "Bônus 1", "#E8732A"),
    ])


def bonus2():
    rec = [{"nome": f"{i}. {n}", "rende": "1 a 3 porções", "ing": ing, "modo": [m]} for i, (n, ing, m) in enumerate(DOCES, 1)]
    return doc("Bônus 2: Doces leves", [
        pg('<h2 class="t">Bônus 2 · 10 doces leves</h2><p>Para quando bater a vontade de doce: porções pequenas, com fruta e pouco ou nenhum açúcar adicionado.</p>' + "".join(receita(r) for r in rec[:4]), "Bônus 2", "#C2417A"),
        pg("".join(receita(r) for r in rec[4:8]), "Bônus 2", "#C2417A"),
        pg("".join(receita(r) for r in rec[8:]), "Bônus 2", "#C2417A"),
    ])


def bonus3():
    tab = "".join(f"<h3>{k}</h3><p>{' · '.join(v)}</p>" for k, v in TROCAS.items())
    return doc("Bônus 3: Guia do prato e trocas", [
        pg(f'''<h2 class="t">Bônus 3 · Guia do prato e trocas</h2>
<div class="prato">{PRATO}<div><h3>Medida com a mão (sem balança)</h3><ul>
<li><b>Proteína:</b> do tamanho da palma da sua mão</li><li><b>Arroz, raiz ou massa:</b> o que cabe na mão em concha</li>
<li><b>Legumes:</b> 2 mãos cheias</li><li><b>Azeite:</b> a ponta do polegar</li></ul></div></div>
<h2 class="t" style="margin-top:5mm">Tabela de trocas</h2><p>Troque qualquer item por outro do <b>mesmo grupo</b> e o pote continua equilibrado.</p>{tab}''', "Bônus 3", "#1E8FC6"),
        pg('''<h2 class="t">10 dicas que fazem diferença</h2><ol>
<li>Faça as compras com a lista e sem fome.</li><li>Prefira comida de verdade a produtos "fit" ultraprocessados.</li>
<li>Beba água ao longo do dia. Deixe uma garrafa à vista.</li><li>Coma devagar, sentada e sem tela quando der.</li>
<li>Comece o prato pelos legumes.</li><li>Tempere com o tempero base, ervas e limão, e use menos sal e menos tempero pronto.</li>
<li>Refrigerante e suco de caixinha só de vez em quando.</li><li>Caminhe: 20 minutos por dia já contam.</li>
<li>Durma bem: noites curtas aumentam a fome no dia seguinte.</li><li>Errou num dia? A próxima refeição é uma nova chance. Não "chute o balde".</li></ol>
<p class="aviso" style="margin-top:6mm">''' + AVISO + '</p>', "Bônus 3", "#1E8FC6"),
    ])


def bonus4():
    hab = ["Comi a marmita", "Bebi água (6+ copos)", "Comi legumes 2x", "Caminhei 20 min", "Dormi 7h+", "Sem refrigerante"]
    def tabela(ini):
        cab = "<tr><th style='width:45mm'>Hábito</th>" + "".join(f"<th>{d}</th>" for d in range(ini, ini + 15)) + "</tr>"
        lin = "".join(f"<tr><td style='text-align:left'>{h}</td>" + "<td></td>" * 15 + "</tr>" for h in hab)
        return f'<table class="tab plan">{cab}{lin}</table>'
    return doc("Bônus 4: Planner de 30 dias", [
        pg(f'<h2 class="t">Bônus 4 · Planner de 30 dias</h2><p>Marque um ✓ em cada hábito do dia. Não precisa ser perfeito: o objetivo é ver a sequência crescer.</p><h3>Dias 1 a 15</h3>{tabela(1)}<h3>Dias 16 a 30</h3>{tabela(16)}'
           '<div class="box v" style="margin-top:5mm"><b>Como me sinto hoje (energia, disposição, sono):</b><br><br>_____________________________________________________________________<br><br>_____________________________________________________________________</div>', "Bônus 4", "#2BA84A"),
    ])


ARQ = {
    "Marmita-Leve-4-Semanas.html": principal,
    "00-Comece-Aqui.html": comece,
    "Bonus-1-Cafes-e-Lanches-Leves.html": bonus1,
    "Bonus-2-Doces-Leves.html": bonus2,
    "Bonus-3-Guia-do-Prato-e-Trocas.html": bonus3,
    "Bonus-4-Planner-30-Dias.html": bonus4,
}

if __name__ == "__main__":
    for nome, fn in ARQ.items():
        with open(os.path.join(HTML, nome), "w", encoding="utf-8") as f:
            f.write(fn())
        print("html", nome)
