"""Monta os PDFs do Baú de Férias. Uso: python3 build.py  (depois: node render.js)"""
import os
import random

import atividades as A
from brincadeiras import BRINCADEIRAS
from icones import ICONES, svg_icone, icone, TRACO

AQUI = os.path.dirname(os.path.abspath(__file__))
OFERTA = os.path.dirname(os.path.dirname(AQUI))
HTML = os.path.join(AQUI, "html")
os.makedirs(HTML, exist_ok=True)

NOME = "Baú de Férias"

BAU = '''<svg viewBox="0 0 100 80" width="{w}"><g stroke="#1D2433" stroke-width="5" stroke-linejoin="round">
<path d="M8 34h84v38a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#FFC531"/><path d="M8 34c0-18 12-28 42-28s42 10 42 28z" fill="#FF5A5F"/>
<path d="M30 8v68M70 8v68" fill="none"/><rect x="42" y="28" width="16" height="18" rx="3" fill="#fff"/></g></svg>'''

CSS = """
@font-face{font-family:Fredoka;font-weight:500;src:url(../fonts/Fredoka-500.ttf)}
@font-face{font-family:Fredoka;font-weight:600;src:url(../fonts/Fredoka-600.ttf)}
@font-face{font-family:Fredoka;font-weight:700;src:url(../fonts/Fredoka-700.ttf)}
@font-face{font-family:Nunito;font-weight:400;src:url(../fonts/Nunito-400.ttf)}
@font-face{font-family:Nunito;font-weight:700;src:url(../fonts/Nunito-700.ttf)}
@font-face{font-family:Nunito;font-weight:800;src:url(../fonts/Nunito-800.ttf)}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font:11.5pt/1.5 Nunito,sans-serif;color:#1D2433}
h1,h2,h3{font-family:Fredoka;line-height:1.1;margin:0}
.pg{width:210mm;height:297mm;padding:11mm 13mm 10mm;position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:3mm;border-bottom:2px dashed #D5DAE3;padding-bottom:3mm}
.top b{font-family:Fredoka;font-weight:700;font-size:13pt}
.pill{margin-left:auto;font:600 10pt Fredoka;padding:1.2mm 3.5mm;border-radius:20mm;background:#FFF4D6;border:1.5px solid #1D2433}
.pill.g{background:#DFF2FB}
.dia{font:700 10pt Fredoka;color:#fff;background:#FF5A5F;padding:1.2mm 3.5mm;border-radius:20mm}
.tt{margin:4mm 0 1mm;font-size:22pt;font-weight:700}
.ins{margin:0 0 3mm;font-size:11pt;color:#4A5568}
.corpo{flex:1;display:flex;align-items:flex-start;justify-content:center;min-height:0}
.corpo svg{max-height:100%;width:auto;max-width:100%}
.rod{display:flex;justify-content:space-between;align-items:flex-end;font-size:10pt;color:#4A5568;border-top:2px dashed #D5DAE3;padding-top:2.5mm;gap:6mm}
.rod .nome{white-space:nowrap}
.brinc{font-size:9.5pt;background:#FFF4D6;border-radius:3mm;padding:2mm 3mm;flex:1}
.brinc b{font-family:Fredoka;font-weight:600}
.capa{background:#FFC531;padding:16mm}
.capa h1{font-size:58pt;font-weight:700}
.sec{background:#1E9BD7;color:#fff;justify-content:center;align-items:flex-start;padding:22mm}
.sec h1{font-size:46pt}
.sec p{font-size:15pt;max-width:140mm}
.cal{display:grid;grid-template-columns:repeat(5,1fr);gap:2.5mm;margin-top:3mm}
.cal div{border:1.5px solid #1D2433;border-radius:3mm;padding:2mm 2.5mm;font-size:8pt;line-height:1.3;min-height:38mm;position:relative}
.cal div b{font:700 14pt Fredoka;display:block;color:#FF5A5F}
.cal div i{position:absolute;right:2mm;top:2mm;width:5mm;height:5mm;border:1.5px solid #1D2433;border-radius:1.2mm}
.txt h2{font-size:20pt;margin:5mm 0 2mm}
.txt h3{font-size:13.5pt;margin:4mm 0 1mm}
.txt p,.txt li{margin:1mm 0}
.box{background:#FFF4D6;border-radius:4mm;padding:4mm 5mm;margin:3mm 0}
.gab{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.gab div{border:1px solid #D5DAE3;border-radius:3mm;padding:2mm;font-size:8.5pt;break-inside:avoid}
.gab svg{width:100%;height:auto}
"""


def doc(titulo, paginas):
    return f'<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>{titulo}</title><style>{CSS}</style></head><body>{"".join(paginas)}</body></html>'


def folha(turma, dia, n, total, titulo, instr, corpo, brinc=None):
    cls = "g" if turma == "Grandes" else ""
    idade = "6 a 8 anos" if turma == "Grandes" else "3 a 5 anos"
    rod_b = f'<div class="brinc"><b>Brincadeira do dia sem papel: {brinc[1]}.</b> {brinc[4]}</div>' if brinc else '<div></div>'
    return f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>{NOME}</b><span class="dia">Dia {dia} · folha {n} de {total}</span><span class="pill {cls}">Turma {turma} · {idade}</span></div>
<h2 class="tt">{titulo}</h2><p class="ins">{instr}</p><div class="corpo">{corpo}</div>
<div class="rod"><span class="nome">Nome: ____________________</span>{rod_b}</div></section>'''


# ------------------------------------------------------------------ CRONOGRAMA

BRINC_DIA = [b for b in BRINCADEIRAS if not b[0].startswith("Cozinha")][:30]
COLORIR = ["sol", "peixe", "borboleta", "casa", "sorvete", "barco", "gato", "flor", "foguete", "tartaruga", "abacaxi", "cachorro",
           "caranguejo", "balao", "carro", "melancia", "passaro", "concha", "guarda_chuva", "pipa", "lua", "arvore", "picole", "maca", "estrela"]
LIGUE = ["estrela", "casa", "peixe", "coracao", "pipa", "sorvete", "foguete", "gato", "arvore"]


def pequenos(rnd):
    dias = []
    ci = li = 0
    for d in range(30):
        f = []
        a = ["graf", "lab", "ligue"][d % 3]
        if a == "graf": f.append(A.grafismo(rnd))
        elif a == "lab": f.append(A.labirinto(rnd, 5 + min(d // 8, 3)))
        else: f.append(A.ligue_pontos(rnd, LIGUE[li % len(LIGUE)])); li += 1
        if d % 3 == 0: f.append(A.contorne_numero(rnd, d // 3 + 1))
        elif d % 3 == 1: f.append([A.conte_circule, A.sequencia, A.sombras, A.tamanhos][(d // 3) % 4](rnd))
        else: f.append([A.sequencia, A.tamanhos, A.conte_circule, A.sombras][(d // 3) % 4](rnd))
        if d % 3 == 1 and d < 15: f.append(A.vogal(rnd, "AEIOU"[d // 3]))
        else: f.append(A.colorir(rnd, COLORIR[ci % len(COLORIR)])); ci += 1
        dias.append(f)
    return dias


CODIGOS = ["PRAIA", "AMIGO", "PIPA", "FERIAS", "SORVETE", "BRINCAR"]
TEMAS = list(A.TEMAS_CACA)
SIMETRICOS = ["coração", "sorvete", "sol", "árvore", "estrela", "coração"]
PIXELS = ["peixe", "casa", "cogumelo", "gato", "barco", "estrela", "sorvete", "árvore"]


def grandes(rnd):
    dias = []
    k = {x: 0 for x in "lab pix lig dif caca sud cod cont emb esc pin sim comp".split()}
    for d in range(30):
        f = []
        a = ["lab", "pix", "lig", "dif"][d % 4]
        if a == "lab": f.append(A.labirinto(rnd, 9 + k["lab"])); k["lab"] += 1
        elif a == "pix": f.append(A.pixel_copie(rnd, PIXELS[k["pix"] % len(PIXELS)])); k["pix"] += 1
        elif a == "lig": f.append(A.ligue_pontos(rnd, LIGUE[(k["lig"] + 3) % len(LIGUE)], dica=False)); k["lig"] += 1
        else: f.append(A.diferente(rnd, 6 + min(k["dif"], 2))); k["dif"] += 1
        b = ["caca", "sud", "cod", "cont", "emb"][d % 5]
        if b == "caca": f.append(A.caca_palavras(rnd, TEMAS[k["caca"] % len(TEMAS)], 11 if k["caca"] < 3 else 12, diag=k["caca"] >= 3)); k["caca"] += 1
        elif b == "sud": f.append(A.sudoku(rnd, 4 if k["sud"] < 3 else 6)); k["sud"] += 1
        elif b == "cod": f.append(A.codigo_secreto(rnd, CODIGOS[k["cod"] % len(CODIGOS)], 1 if k["cod"] < 3 else 2)); k["cod"] += 1
        elif b == "cont": f.append(A.continhas(rnd, 1 if k["cont"] < 3 else 2)); k["cont"] += 1
        else:
            i = k["emb"] * 5
            f.append(A.embaralhadas(rnd, A.EMBARALHADAS[i % 20:i % 20 + 5])); k["emb"] += 1
        c = ["esc", "pin", "sim", "comp"][d % 4]
        if c == "esc": f.append(A.escreva_desenhe(rnd, A.TEMAS_HISTORIA[k["esc"] % 15])); k["esc"] += 1
        elif c == "pin": f.append(A.pinte_numeros(rnd, PIXELS[(k["pin"] + 2) % len(PIXELS)])); k["pin"] += 1
        elif c == "sim": f.append(A.simetria(rnd, SIMETRICOS[k["sim"] % len(SIMETRICOS)])); k["sim"] += 1
        else:
            i = (k["comp"] * 6) % 18
            f.append(A.complete_palavra(rnd, A.COMPLETE[i:i + 6])); k["comp"] += 1
        dias.append(f)
    return dias


# ------------------------------------------------------------------ PÁGINAS ESPECIAIS

def capa():
    ics = "".join(svg_icone(n, 78) for n in ["sol", "sorvete", "pipa", "peixe", "barco", "borboleta"])
    return f'''<section class="pg capa"><div style="display:flex;align-items:center;gap:6mm">{BAU.format(w=150)}</div>
<h1 style="margin-top:12mm">Baú de<br>Férias</h1>
<p style="font:700 20pt Fredoka;margin:6mm 0 2mm">30 dias de atividades prontas para imprimir</p>
<p style="font-size:14pt;max-width:150mm">É só abrir o dia, imprimir e entregar. Duas turmas: Pequenos (3 a 5 anos) e Grandes (6 a 8 anos).</p>
<div style="margin-top:auto;display:flex;gap:4mm;flex-wrap:wrap;background:#fff;border:3px solid #1D2433;border-radius:6mm;padding:6mm;justify-content:space-between">{ics}</div>
<p style="font-size:9pt;margin-top:4mm">Material para uso pessoal e familiar. Pode imprimir quantas vezes quiser para as crianças da sua casa.</p></section>'''


def como_usar():
    return f'''<section class="pg txt"><div class="top">{BAU.format(w=34)}<b>{NOME}</b></div>
<h2>Como usar o Baú em 3 passos</h2>
<div class="box"><h3>1. Escolha a turma</h3><p><b>Pequenos (3 a 5 anos):</b> traçados, números de 1 a 10, vogais, labirintos simples, sombras, sequências e desenhos para colorir.<br>
<b>Grandes (6 a 8 anos):</b> caça-palavras, sudoku, código secreto, continhas, labirintos maiores, pixel art, simetria e histórias.</p>
<p>A idade é uma referência: se a atividade estiver fácil ou difícil demais, troque de turma sem medo.</p></div>
<div class="box"><h3>2. Abra o dia</h3><p>Cada dia tem <b>3 folhas</b>: uma de coordenação (traço, labirinto, pontos), uma de raciocínio e uma de criatividade.
Na última folha do dia tem uma <b>brincadeira sem papel</b> para fazer junto ou sozinho.</p></div>
<div class="box"><h3>3. Imprima e entregue</h3><p>Imprima só as folhas do dia, em preto e branco ou colorido. Leva uns 5 minutos.
Na tela do celular ou do computador, não precisa imprimir para escolher: use o calendário das próximas páginas.</p></div>
<h3>Dicas que fazem diferença</h3>
<ul><li>Deixe um "kit do Baú" separado: lápis de cor, giz de cera, tesoura sem ponta e cola.</li>
<li>Marque o dia concluído no calendário: as crianças adoram ver o progresso.</li>
<li>Não tem impressora? Use o bônus <b>50 brincadeiras sem tela</b>, ou copie as atividades num caderno.</li>
<li>Os dias não precisam ser seguidos: pule, repita ou faça dois dias numa tarde chuvosa.</li>
<li>No final do arquivo tem o <b>gabarito</b> dos caça-palavras, sudokus, códigos e continhas.</li></ul>
<p style="margin-top:auto;font-size:9pt;color:#4A5568">As atividades são para brincar e se divertir. Elas não substituem a escola nem acompanhamento profissional.</p></section>'''


def secao(turma, idade, desc):
    return f'''<section class="pg sec">{BAU.format(w=110)}<p style="font:600 16pt Fredoka;margin:10mm 0 0">{idade}</p><h1>Turma<br>{turma}</h1><p>{desc}</p></section>'''


def calendario(turma, dias):
    cels = []
    for d, f in enumerate(dias):
        itens = "<br>".join("• " + x[0].split(":")[0] for x in f)
        cels.append(f"<div><i></i><b>Dia {d + 1}</b>{itens}</div>")
    return f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>{NOME}</b><span class="pill {'g' if turma == 'Grandes' else ''}">Turma {turma}</span></div>
<h2 class="tt">Calendário de 30 dias</h2><p class="ins">Marque o quadradinho quando terminar o dia.</p><div class="cal">{"".join(cels)}</div></section>'''


def gabarito(itens):
    pags = []
    bloco = []
    for it in itens:
        bloco.append(it)
        if len(bloco) == 6:
            pags.append(bloco); bloco = []
    if bloco: pags.append(bloco)
    out = []
    for p in pags:
        cel = []
        for (turma, dia, tit, g) in p:
            conteudo = g if g.startswith("<svg") else f"<p style='font-size:11pt'>{g}</p>"
            cel.append(f"<div><b>Turma {turma} · Dia {dia} · {tit}</b>{conteudo}</div>")
        out.append(f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>{NOME}</b><span class="pill">Gabarito</span></div>
<h2 class="tt">Gabarito</h2><div class="gab">{"".join(cel)}</div></section>''')
    return out


def produto():
    rnd = random.Random(2027)
    P, G = pequenos(rnd), grandes(rnd)
    pags = [capa(), como_usar()]
    gab = []
    for turma, idade, dias, desc in [("Pequenos", "3 a 5 anos", P, "Traçados, números, vogais, labirintos, sombras, sequências e muitos desenhos para colorir."),
                                     ("Grandes", "6 a 8 anos", G, "Caça-palavras, sudoku, código secreto, continhas, labirintos, pixel art, simetria e histórias.")]:
        pags.append(secao(turma, idade, desc))
        pags.append(calendario(turma, dias))
        for d, f in enumerate(dias):
            for n, (tit, ins, corpo, g) in enumerate(f):
                br = BRINC_DIA[d] if n == len(f) - 1 else None
                pags.append(folha(turma, d + 1, n + 1, len(f), tit, ins, corpo, br))
                if g: gab.append((turma, d + 1, tit.split(":")[0], g))
    pags += gabarito(gab)
    n_ativ = sum(len(f) for f in P) + sum(len(f) for f in G)
    return doc("Baú de Férias", pags), n_ativ, len(pags)


# ------------------------------------------------------------------ COMECE AQUI

def comece_aqui():
    p1 = f'''<section class="pg txt" style="background:#FFF4D6">{BAU.format(w=90)}
<h1 style="font-size:36pt;margin-top:6mm">Comece aqui</h1><p style="font-size:14pt">Leia em 3 minutos e já imprima as atividades de hoje.</p>
<h2>O que você recebeu</h2>
<ul><li><b>Baú de Férias (arquivo principal):</b> 180 folhas de atividades em duas turmas, com calendário de 30 dias e gabarito.</li>
<li><b>Bônus 1, 50 brincadeiras sem tela:</b> ideias que não precisam de impressora.</li>
<li><b>Bônus 2, Diário de Férias:</b> páginas para a criança registrar os melhores momentos.</li>
<li><b>Bônus 3, Quadro de conquistas e certificado:</b> para comemorar cada dia concluído.</li>
<li><b>Bônus 4, Jogos para a família:</b> bingo, jogo da memória, adedonha e jogo da velha.</li></ul>
<h2>Seu primeiro dia em 5 minutos</h2>
<ol><li>Abra o arquivo <b>Baú de Férias</b> e vá até a turma do seu filho (Pequenos ou Grandes).</li>
<li>Olhe o calendário e imprima as 3 folhas do <b>Dia 1</b>.</li>
<li>Entregue com lápis de cor. Quando terminar, marque o Dia 1 no calendário e no Quadro de conquistas.</li></ol>
<div class="box"><b>Sem impressora hoje?</b> Abra o Bônus 1 e escolha uma brincadeira. Amanhã você imprime numa papelaria ou no trabalho: o arquivo funciona em qualquer impressora.</div>
</section>'''
    p2 = f'''<section class="pg txt">{BAU.format(w=60)}
<h2>Perguntas rápidas</h2>
<h3>Posso imprimir mais de uma vez?</h3><p>Pode. Imprima quantas vezes quiser para as crianças da sua casa: irmãos, primos que vêm passar o dia, todos.</p>
<h3>Preciso de impressora colorida?</h3><p>Não. Tudo foi feito para funcionar em preto e branco.</p>
<h3>Meu filho tem 5 anos e lê bem. Qual turma?</h3><p>Comece pelos Pequenos e misture com algumas folhas dos Grandes. A idade é só uma referência.</p>
<h3>E se ele não quiser fazer?</h3><p>Sem pressão: deixe ele escolher entre as 3 folhas do dia, ou pule para outro dia. A brincadeira do dia também conta!</p>
<h3>Onde fica a resposta dos desafios?</h3><p>No final do arquivo principal tem o gabarito.</p>
<h3>Precisa de ajuda?</h3><p>Fale com a gente pelo e-mail de suporte que veio na confirmação da compra.</p>
<div class="box" style="margin-top:8mm"><b>Combinado de uso:</b> este material é para uso pessoal e familiar. Não é permitido revender nem compartilhar os arquivos.</div></section>'''
    return doc("Comece aqui · Baú de Férias", [p1, p2])


# ------------------------------------------------------------------ BÔNUS

def bonus_brincadeiras():
    pags = [f'''<section class="pg capa" style="background:#3DBE7A">{BAU.format(w=110)}<h1 style="margin-top:10mm;font-size:44pt">50 brincadeiras<br>sem tela</h1>
<p style="font:600 16pt Fredoka">E sem precisar de impressora.</p><p style="font-size:13pt;max-width:150mm">Ideias simples, com o que você já tem em casa, separadas por tipo: dentro de casa, quintal, água no calor, cozinha, criatividade e hora de acalmar.</p>
<div class="box" style="margin-top:auto;background:#fff">As brincadeiras com água, cozinha e tesoura são sempre com um adulto por perto.</div></section>''']
    atual = None
    corpo = []
    cont = 0
    def fecha():
        pags.append(f'<section class="pg txt"><div class="top">{BAU.format(w=34)}<b>50 brincadeiras sem tela</b></div>{"".join(corpo)}</section>')
    for i, (cat, nome, idade, mat, como) in enumerate(BRINCADEIRAS):
        if cont == 6:
            fecha(); corpo = []; cont = 0
        if cat != atual:
            corpo.append(f"<h2>{cat}</h2>"); atual = cat
        corpo.append(f'<div class="box" style="padding:3mm 4mm;margin:2mm 0"><h3 style="margin:0">{i + 1}. {nome} <span style="font:500 10pt Nunito;color:#4A5568">· {idade} · {mat}</span></h3><p>{como}</p></div>')
        cont += 1
    fecha()
    return doc("50 brincadeiras sem tela", pags)


def bonus_diario():
    capa_ = f'''<section class="pg capa" style="background:#1E9BD7;color:#fff">{BAU.format(w=110)}<h1 style="margin-top:10mm;font-size:48pt">Meu Diário<br>de Férias</h1>
<p style="font:600 16pt Fredoka;margin-top:8mm">Este diário é de:</p><div style="border-bottom:3px solid #fff;height:16mm;width:150mm"></div>
<p style="margin-top:auto;font-size:11pt">Para os pais: imprima a página "Meu dia" quantas vezes quiser. Os pequenos podem desenhar em vez de escrever.</p></section>'''
    linhas = "".join('<div style="border-bottom:1.5px solid #9AA3B2;height:10mm"></div>' for _ in range(5))
    bocas = {"Feliz": '<path d="M30 58q20 22 40 0"/><circle cx="36" cy="40" r="4"/><circle cx="64" cy="40" r="4"/>',
             "Calmo": '<path d="M34 62q16 10 32 0"/><circle cx="36" cy="40" r="4"/><circle cx="64" cy="40" r="4"/>',
             "Cansado": '<path d="M38 64h24"/><path d="M30 42h12M58 42h12"/>',
             "Bravo": '<path d="M34 68q16-12 32 0"/><path d="M28 32l14 6M72 32l-14 6"/><circle cx="38" cy="44" r="4"/><circle cx="62" cy="44" r="4"/>',
             "Triste": '<path d="M34 68q16-14 32 0"/><circle cx="36" cy="40" r="4"/><circle cx="64" cy="40" r="4"/><path d="M66 48q4 8 0 10"/>'}
    caras = "".join(f'<div style="text-align:center;font:600 10pt Fredoka"><svg viewBox="0 0 100 100" width="70"><g fill="none" stroke="#1D2433" stroke-width="4" stroke-linecap="round"><circle cx="50" cy="50" r="44"/>{b}</g></svg><br>{s}</div>'
                    for s, b in bocas.items())
    dia = f'''<section class="pg txt"><div class="top">{BAU.format(w=34)}<b>Meu Diário de Férias</b><span class="pill">Data: ___/___</span></div>
<h2>Meu dia</h2><p>Hoje eu me senti (circule):</p><div style="display:flex;justify-content:space-between">{caras}</div>
<h3>O que eu fiz hoje</h3>{linhas}
<h3>Desenhe a melhor parte do dia</h3><div style="flex:1;border:2.5px solid #1D2433;border-radius:5mm;margin-top:2mm"></div>
<p style="margin-top:3mm">Uma coisa nova que eu aprendi: _______________________________________</p></section>'''
    lista = "".join(f'<div style="display:flex;gap:3mm;align-items:center;margin:2.2mm 0"><span style="width:6mm;height:6mm;border:2px solid #1D2433;border-radius:1.5mm;flex:none"></span>{t}</div>'
                    for t in ["Fazer uma cabana", "Tomar sorvete", "Ler um livro inteiro", "Brincar de esconde-esconde", "Fazer um desenho gigante",
                              "Ajudar a fazer uma receita", "Ver o pôr do sol", "Brincar na água", "Aprender uma brincadeira nova", "Fazer um piquenique",
                              "Visitar alguém querido", "Inventar uma história", "______________________", "______________________", "______________________"])
    desejos = f'''<section class="pg txt"><div class="top">{BAU.format(w=34)}<b>Meu Diário de Férias</b></div><h2>Minha lista de férias</h2>
<p>O que eu quero fazer nestas férias? Marque quando conseguir!</p>{lista}</section>'''
    perguntas = ["O melhor dia das férias foi quando...", "A comida mais gostosa que eu comi foi...", "A brincadeira que eu mais gostei foi...",
                 "Uma pessoa que eu gostei de ver foi...", "Uma coisa engraçada que aconteceu foi...", "No ano que vem eu quero..."]
    fim = f'''<section class="pg txt"><div class="top">{BAU.format(w=34)}<b>Meu Diário de Férias</b></div><h2>Fim das férias!</h2>
{"".join(f'<h3>{q}</h3><div style="border-bottom:1.5px solid #9AA3B2;height:10mm"></div><div style="border-bottom:1.5px solid #9AA3B2;height:10mm"></div>' for q in perguntas)}</section>'''
    retrato = f'''<section class="pg txt"><div class="top">{BAU.format(w=34)}<b>Meu Diário de Férias</b></div><h2>Este sou eu nas férias</h2>
<div style="flex:1;border:2.5px solid #1D2433;border-radius:5mm;margin:3mm 0"></div><p>Meu nome: ____________________ Minha idade: ____ Minha cor favorita: ____________</p></section>'''
    return doc("Meu Diário de Férias", [capa_, retrato, desejos, dia, dia, dia, fim])


def bonus_conquistas():
    estrelas = "".join(f'<div style="border:2px solid #1D2433;border-radius:4mm;text-align:center;padding:2mm;font:700 12pt Fredoka">Dia {i + 1}{svg_icone("estrela", 70)}</div>' for i in range(30))
    quadro = f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>{NOME}</b><span class="pill">Quadro de conquistas</span></div>
<h2 class="tt">Minhas conquistas das férias</h2><p class="ins">A cada dia concluído, pinte a estrela ou cole um adesivo. Nome: ____________________</p>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;flex:1">{estrelas}</div>
<p style="font:600 12pt Fredoka;margin-top:3mm">Quando completar 10, 20 e 30 estrelas, combine um prêmio com a família: ______________________</p></section>'''
    medalhas = "".join(f'''<div style="border:2px dashed #9AA3B2;border-radius:50%;width:52mm;height:52mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font:700 13pt Fredoka;padding:4mm">
{svg_icone(ic, 60)}<span>{t}</span></div>''' for ic, t in [("estrela", "Super artista"), ("foguete", "Mestre dos labirintos"), ("coracao", "Ajudante da casa"),
                                                           ("sol", "Rei e rainha das brincadeiras"), ("passaro", "Leitor curioso"), ("peixe", "Campeão dos desafios")])
    med = f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>{NOME}</b><span class="pill">Medalhas para recortar</span></div>
<h2 class="tt">Medalhas</h2><p class="ins">Pinte, recorte e prenda com fita na roupa. Um adulto pode fazer um furinho e passar um barbante.</p>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;justify-items:center;margin-top:6mm">{medalhas}</div></section>'''
    cert = f'''<section class="pg" style="padding:14mm"><div style="flex:1;border:6px solid #1D2433;border-radius:8mm;outline:3mm solid #FFC531;outline-offset:-12mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20mm">
{BAU.format(w=120)}<h1 style="font-size:40pt;margin-top:8mm">Certificado<br>de Férias</h1><p style="font-size:15pt;margin-top:8mm">Certificamos que</p>
<div style="border-bottom:3px solid #1D2433;width:130mm;height:14mm"></div>
<p style="font-size:14pt;margin-top:6mm;max-width:140mm">completou o <b>Baú de Férias</b>, brincou, criou, desenhou e se divertiu muito nestas férias!</p>
<div style="display:flex;gap:30mm;margin-top:22mm;font-size:11pt"><div><div style="border-bottom:2px solid #1D2433;width:55mm;height:10mm"></div>Assinatura</div><div><div style="border-bottom:2px solid #1D2433;width:40mm;height:10mm"></div>Data</div></div>
<div style="display:flex;gap:6mm;margin-top:14mm">{"".join(svg_icone(n, 50) for n in ["sol", "sorvete", "pipa", "estrela", "barco"])}</div></div></section>'''
    return doc("Quadro de conquistas e certificado", [quadro, med, cert])


def bonus_jogos():
    rnd = random.Random(7)
    nomes = list(ICONES)
    # Bingo: 6 cartelas 3x3 + fichas de sorteio
    cartelas = []
    for c in range(6):
        sel = rnd.sample(nomes, 9)
        celulas = "".join(f'<div style="border:1.5px solid #1D2433;display:flex;align-items:center;justify-content:center">{svg_icone(n, 58)}</div>' for n in sel)
        cartelas.append(f'<div style="border:2.5px solid #1D2433;border-radius:4mm;padding:2mm"><b style="font:700 12pt Fredoka">Bingo do Baú · {c + 1}</b><div style="display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:24mm;margin-top:1mm">{celulas}</div></div>')
    bingo1 = f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>Jogos para a família</b><span class="pill">Bingo de desenhos</span></div>
<h2 class="tt">Bingo de desenhos</h2><p class="ins">Recorte as cartelas. Um adulto sorteia as fichas da próxima página e fala o nome do desenho. Quem completar a cartela grita BINGO!</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">{"".join(cartelas)}</div></section>'''
    fichas = "".join(f'<div style="border:1.5px dashed #9AA3B2;text-align:center;padding:1mm;font:600 9pt Fredoka">{svg_icone(n, 54)}<br>{ICONES[n][1]}</div>' for n in nomes)
    bingo2 = f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>Jogos para a família</b><span class="pill">Fichas do bingo</span></div>
<h2 class="tt">Fichas para sortear</h2><p class="ins">Recorte e coloque num pote.</p><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:2mm">{fichas}</div></section>'''
    pares = rnd.sample(nomes, 12)
    cartas = "".join(f'<div style="border:2px dashed #9AA3B2;border-radius:3mm;display:flex;align-items:center;justify-content:center;height:40mm">{svg_icone(n, 90)}</div>' for n in pares + pares)
    memoria = f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>Jogos para a família</b><span class="pill">Jogo da memória</span></div>
<h2 class="tt">Jogo da memória</h2><p class="ins">Pinte os pares iguais com as mesmas cores, cole num papelão (fica mais firme) e recorte. Vire tudo para baixo e encontre os pares!</p>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm">{cartas}</div></section>'''
    col = ["Nome", "Animal", "Fruta ou comida", "Cor", "Objeto", "Total"]
    adedonha = f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>Jogos para a família</b><span class="pill">Adedonha (stop)</span></div>
<h2 class="tt">Adedonha</h2><p class="ins">Alguém sorteia uma letra. Todos escrevem uma palavra com essa letra em cada coluna. Quem terminar primeiro grita STOP! Palavra só sua vale 10 pontos, palavra repetida vale 5.</p>
<table style="border-collapse:collapse;width:100%;font:600 11pt Fredoka"><tr>{"".join(f"<th style='border:2px solid #1D2433;padding:2mm;background:#FFF4D6'>{c}</th>" for c in ["Letra"] + col)}</tr>
{"".join("<tr>" + "".join("<td style='border:1.5px solid #1D2433;height:13mm'></td>" for _ in range(7)) + "</tr>" for _ in range(14))}</table></section>'''
    velha = "".join(f'''<svg viewBox="0 0 100 100" width="100%"><path d="M36 8v84M64 8v84M8 36h84M8 64h84" stroke="#1D2433" stroke-width="4" stroke-linecap="round"/></svg>''' for _ in range(9))
    jv = f'''<section class="pg"><div class="top">{BAU.format(w=34)}<b>Jogos para a família</b><span class="pill">Jogo da velha</span></div>
<h2 class="tt">Jogo da velha</h2><p class="ins">Um joga com X, o outro com O. Quem fizer uma linha de 3 primeiro ganha. São 9 tabuleiros: anote quem ganhou cada um!</p>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8mm;padding:6mm">{velha}</div></section>'''
    return doc("Jogos para a família", [bingo1, bingo2, memoria, adedonha, jv])


if __name__ == "__main__":
    html, n_ativ, n_pags = produto()
    saidas = {
        "Bau-de-Ferias-Atividades": html,
        "00-Comece-Aqui": comece_aqui(),
        "Bonus-1-50-Brincadeiras-sem-Tela": bonus_brincadeiras(),
        "Bonus-2-Diario-de-Ferias": bonus_diario(),
        "Bonus-3-Quadro-de-Conquistas-e-Certificado": bonus_conquistas(),
        "Bonus-4-Jogos-para-a-Familia": bonus_jogos(),
    }
    for nome, h in saidas.items():
        open(os.path.join(HTML, nome + ".html"), "w").write(h)
    print("atividades:", n_ativ, "páginas do principal:", n_pags)
