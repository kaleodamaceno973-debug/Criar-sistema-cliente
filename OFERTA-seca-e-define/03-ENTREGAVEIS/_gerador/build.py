"""Monta os HTML do Seca & Define. Uso: python3 build.py && node render.js"""
import os

from conteudo import (EX, FASES, PLANOS, SEMANA_TREINO, FINALIZADOR, PORCOES, PROTEINAS_BARATAS,
                      DIA_ELA, DIA_ELE, REGRAS, ERROS, PARQ, LANCHES, COMPRAS, EXPRESSO)

AQUI = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.join(AQUI, "html")
os.makedirs(HTML, exist_ok=True)

NOME = "Seca & Define"
ELA, ELE, INK, LIMA = "#FF5A5F", "#2F6BFF", "#16181D", "#D7F75B"
AVISO = ("Este guia traz orientações gerais de alimentação e exercício para adultos saudáveis e não substitui "
         "a avaliação de médico, nutricionista ou profissional de educação física. Se você tem alguma condição de saúde, "
         "está grávida, amamentando ou usa remédio contínuo, converse com um profissional antes de começar. "
         "Pare o exercício se sentir dor no peito, falta de ar fora do normal, tontura ou dor nas articulações. "
         "Os resultados variam de pessoa para pessoa.")

LOGO = '''<svg viewBox="0 0 64 64" width="{w}"><rect width="64" height="64" rx="16" fill="#16181D"/>
<path d="M36 8 18 36h12l-4 20 20-30H34z" fill="#D7F75B" stroke="#16181D" stroke-width="2" stroke-linejoin="round"/></svg>'''

HALTER = '''<svg viewBox="0 0 200 80" width="{w}"><g stroke="#16181D" stroke-width="6" stroke-linejoin="round">
<rect x="58" y="34" width="84" height="12" rx="4" fill="#fff"/>
<rect x="30" y="14" width="22" height="52" rx="6" fill="{c}"/><rect x="148" y="14" width="22" height="52" rx="6" fill="{c}"/>
<rect x="10" y="24" width="18" height="32" rx="5" fill="#D7F75B"/><rect x="172" y="24" width="18" height="32" rx="5" fill="#D7F75B"/></g></svg>'''

CSS = """
@font-face{font-family:Fredoka;font-weight:500;src:url(../fonts/Fredoka-500.ttf)}
@font-face{font-family:Fredoka;font-weight:600;src:url(../fonts/Fredoka-600.ttf)}
@font-face{font-family:Fredoka;font-weight:700;src:url(../fonts/Fredoka-700.ttf)}
@font-face{font-family:Nunito;font-weight:400;src:url(../fonts/Nunito-400.ttf)}
@font-face{font-family:Nunito;font-weight:700;src:url(../fonts/Nunito-700.ttf)}
@font-face{font-family:Nunito;font-weight:800;src:url(../fonts/Nunito-800.ttf)}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font:10.5pt/1.48 Nunito,sans-serif;color:#16181D}
h1,h2,h3,h4{font-family:Fredoka;line-height:1.1;margin:0}
b{font-weight:800}
.pg{width:210mm;height:297mm;padding:12mm 14mm 10mm;position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:2.5mm;border-bottom:2px solid #E9EAEE;padding-bottom:2.5mm;margin-bottom:4mm}
.top b{font-family:Fredoka;font-weight:700;font-size:12pt}
.top span{margin-left:auto;font:600 9.5pt Fredoka;color:#fff;padding:1.2mm 3.5mm;border-radius:20mm;background:var(--c,#16181D)}
.rod{margin-top:auto;font-size:8pt;color:#80838C;display:flex;justify-content:space-between;border-top:1px solid #E9EAEE;padding-top:2mm}
h2.t{font-size:23pt;margin:1mm 0 2.5mm}
h3{font-size:13.5pt;margin:3.5mm 0 1.5mm}
p{margin:1.1mm 0}
ul,ol{margin:1mm 0;padding-left:5.5mm}
li{margin:.5mm 0}
.box{background:#F3F4F7;border-radius:4mm;padding:3.5mm 5mm;margin:2.5mm 0}
.box.l{background:#F4FBD9}
.box.r{background:#FFECEC}
.box.b{background:#E9F0FF}
.aviso{font-size:8.5pt;color:#55585F;background:#F3F4F7;border-radius:3mm;padding:3mm 4mm}
.capa{background:#16181D;color:#fff;padding:18mm 17mm;justify-content:space-between}
.capa h1{font-size:66pt;font-weight:700;line-height:.95}
.capa h1 em{font-style:normal;color:#D7F75B}
.capa .sub{font:500 18pt/1.3 Fredoka;max-width:155mm;margin-top:6mm;color:#E6E7EA}
.chips{display:flex;gap:3mm;flex-wrap:wrap;margin-top:7mm}
.chip{font:700 12.5pt Fredoka;padding:2.5mm 5mm;border-radius:20mm;background:#fff;color:#16181D}
.chip.r{background:#FF5A5F;color:#fff}.chip.b{background:#2F6BFF;color:#fff}.chip.l{background:#D7F75B}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.c4{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.card{border:2px solid #16181D;border-radius:4mm;padding:3.5mm 4.5mm;break-inside:avoid}
.card h4{font-size:12.5pt;margin-bottom:1.5mm}
.tab{width:100%;border-collapse:collapse;font-size:10pt;margin-top:2mm}
.tab th,.tab td{border:1px solid #E1E3E8;padding:2mm 2.6mm;text-align:left;vertical-align:top}
.tab th{background:#F3F4F7;font-family:Fredoka;font-weight:600}
.tr{background:#FFECEC!important}.tb{background:#E9F0FF!important}
.treino{border:2px solid #16181D;border-radius:4mm;overflow:hidden;break-inside:avoid}
.treino .h{background:var(--c);color:#fff;padding:2.2mm 4mm;display:flex;gap:3mm;align-items:center}
.treino .h b{font:700 18pt Fredoka;background:#fff;color:var(--c);width:9mm;height:9mm;border-radius:2.5mm;display:grid;place-content:center}
.treino .h span{font:600 12pt Fredoka}
.treino ol{margin:0;padding:2.5mm 4mm 3mm 9mm;font-size:10pt}
.treino li{margin:.9mm 0}
.treino li i{font-style:normal;color:#80838C;float:right;font-size:9pt}
.ex{border:1.5px solid #E1E3E8;border-radius:3.5mm;padding:2.6mm 3.8mm;break-inside:avoid;font-size:9.4pt}
.ex h4{font-size:11.5pt;margin-bottom:1mm}
.ex ol{padding-left:4.5mm;margin:0}
.ex .fd{display:flex;gap:3mm;margin-top:1.5mm;font-size:8.6pt}
.ex .fd div{flex:1;border-radius:2mm;padding:1.2mm 2mm}
.ex .f{background:#F4FBD9}.ex .d{background:#FFF1E0}
.grid-ex{display:grid;grid-template-columns:1fr 1fr;gap:3mm}
.num{display:flex;gap:4mm;align-items:flex-start;margin:2.6mm 0}
.num b.n{font:700 20pt Fredoka;background:#D7F75B;border:2px solid #16181D;border-radius:3mm;min-width:12mm;height:12mm;display:grid;place-content:center}
.num h4{font-size:13pt;margin:.5mm 0 .8mm}
.cam{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:3mm}
.cam div{border-radius:4mm;padding:4mm 5mm;color:#fff}
.cam h4{font-size:15pt}
.check li{list-style:none;margin-left:-5.5mm;padding-left:8mm;position:relative}
.check li:before{content:"";position:absolute;left:0;top:1mm;width:4mm;height:4mm;border:1.5px solid #16181D;border-radius:1mm}
.plan th,.plan td{text-align:center;padding:1mm 1mm;height:6.3mm}
.plan td:first-child,.plan th:first-child{text-align:left;padding-left:2.5mm;width:42mm}
.med td{height:9mm}
"""


def doc(titulo, paginas):
    return f'<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>{titulo}</title><style>{CSS}</style></head><body>{"".join(paginas)}</body></html>'


def pg(conteudo, tag="", cor=INK, rod=True):
    r = f'<div class="rod"><span>{NOME}</span><span>Uso pessoal. Proibida a revenda.</span></div>' if rod else ""
    t = f'<span>{tag}</span>' if tag else ""
    return f'<section class="pg" style="--c:{cor}"><div class="top">{LOGO.format(w=26)}<b>{NOME}</b>{t}</div>{conteudo}{r}</section>'


def ul(itens, cls=""):
    return f'<ul class="{cls}">' + "".join(f"<li>{i}</li>" for i in itens) + "</ul>"


def ol(itens):
    return "<ol>" + "".join(f"<li>{i}</li>" for i in itens) + "</ol>"


def exc(k):
    nome, onde, dicas, facil, dificil = EX[k]
    tag = '<span style="float:right;font:600 8pt Fredoka;color:#80838C">' + ("CASA" if onde == "casa" else "ACADEMIA") + '</span>'
    return (f'<div class="ex"><h4>{nome}{tag}</h4>{ol(dicas)}'
            f'<div class="fd"><div class="f"><b>Mais fácil:</b> {facil}</div><div class="d"><b>Mais difícil:</b> {dificil}</div></div></div>')


# ---------------------------------------------------------------- PRINCIPAL

def principal():
    P = []
    P.append(f'''<section class="pg capa"><div>{LOGO.format(w=70)}
<h1 style="margin-top:12mm">SECA<br>&amp; <em>DEFINE</em></h1>
<p class="sub">Guia prático de 8 semanas para perder gordura e definir o corpo, com treino e alimentação simples.</p>
<div class="chips"><span class="chip r">Plano Ela</span><span class="chip b">Plano Ele</span><span class="chip">Em casa</span><span class="chip l">Na academia</span></div></div>
<div style="align-self:center">{HALTER.format(w=420, c="#FF5A5F")}</div>
<p style="font-size:9.5pt;color:#A9ACB4">Leia a página "Antes de começar" antes do primeiro treino.</p></section>''')

    cam = "".join(f'<div style="background:{c}"><h4>{t}</h4><p style="margin-top:1.5mm">{d}</p></div>' for t, c, d in [
        ("Ela · Em casa", ELA, "Página 8. Só com cadeira, mochila e garrafas."),
        ("Ela · Academia", ELA, "Página 9. Máquinas e halteres."),
        ("Ele · Em casa", ELE, "Página 10. Só com cadeira, mochila e galão."),
        ("Ele · Academia", ELE, "Página 11. Máquinas, barras e halteres.")])
    P.append(pg(f'''<h2 class="t">Como usar este guia</h2>
<p>Este não é um livro para ler e guardar. É um plano para seguir. Em 10 minutos você entende tudo e já sabe o que fazer amanhã.</p>
<div class="num"><b class="n">1</b><div><h4>Escolha o seu caminho</h4><p>São 4 planos de treino. Escolha pelo lugar onde você vai treinar. Os planos de Ela dão mais ênfase em glúteos e pernas; os de Ele, em peito, costas e ombros. Quer outra ênfase? Pode usar o plano do outro, sem problema.</p></div></div>
<div class="cam">{cam}</div>
<div class="num"><b class="n">2</b><div><h4>Monte o prato com a sua mão</h4><p>Sem balança e sem contar caloria. A página 5 mostra quanto de cada coisa colocar, com porções diferentes para ela e para ele.</p></div></div>
<div class="num"><b class="n">3</b><div><h4>Treine 4 vezes por semana, por 8 semanas</h4><p>Cada treino leva de 40 a 50 minutos. As 8 semanas são divididas em 3 fases que ficam mais intensas aos poucos.</p></div></div>
<div class="num"><b class="n">4</b><div><h4>Marque o progresso</h4><p>Use o Planner de 8 semanas (bônus) e meça a cintura a cada 2 semanas. O que é medido melhora.</p></div></div>'''))

    P.append(pg(f'''<h2 class="t">Antes de começar</h2>
<p>Responda com sinceridade. Se a resposta for <b>sim</b> para qualquer pergunta, converse com um médico antes de começar os treinos.</p>
<div class="box">{ul(PARQ, "check")}</div>
<h3>Regras de segurança</h3>
{ul(["Sempre aqueça de 5 a 8 minutos antes: caminhada no lugar, polichinelo leve, agachamento sem peso e giros de braço.",
     "Técnica antes de peso. Se o movimento perde a forma, o peso está alto demais.",
     "Dor muscular leve no dia seguinte é normal. Dor aguda, em pontada ou na articulação não é: pare e procure orientação.",
     "Beba água durante o treino.",
     "Dormiu mal ou está doente? Faça um treino mais leve ou descanse."])}
<div class="aviso" style="margin-top:4mm">{AVISO}</div>''', "Leia primeiro"))

    regras = "".join(f'<div class="num"><b class="n">{i}</b><div><h4>{t}</h4><p>{d}</p></div></div>' for i, (t, d) in enumerate(REGRAS, 1))
    P.append(pg(f'''<h2 class="t">As 5 regras que realmente funcionam</h2>
<p>Definição muscular é a soma de duas coisas: <b>menos gordura</b> por cima do músculo e <b>músculo firme</b> por baixo. Por isso não adianta só fazer dieta, nem só treinar. Estas 5 regras fazem as duas coisas ao mesmo tempo:</p>
{regras}
<div class="box l"><b>A verdade sobre gordura localizada:</b> não existe exercício que queima a gordura só da barriga ou só do culote. O corpo perde gordura no geral, na ordem dele. O que você pode fazer é fortalecer o músculo de cada região para ela ficar mais firme quando a gordura sair.</div>'''))

    linhas = "".join(f'<tr><td><b>{a}</b><br><span style="font-size:8.8pt;color:#55585F">{e}</span></td><td>{b}</td><td class="tr"><b>{c}</b></td><td class="tb"><b>{d}</b></td></tr>' for a, b, c, d, e in PORCOES)
    P.append(pg(f'''<h2 class="t">O prato com a sua mão</h2>
<p>A sua mão é proporcional ao seu corpo e está sempre com você. Use as medidas abaixo em cada uma das refeições principais (café, almoço e jantar).</p>
<table class="tab"><tr><th>O quê</th><th>Medida</th><th class="tr">Ela</th><th class="tb">Ele</th></tr>{linhas}</table>
<h3>Como ajustar</h3>
{ul(["<b>A cintura não diminuiu em 2 semanas?</b> Tire meia concha de carboidrato de uma refeição do dia. Mude só isso e espere mais 2 semanas.",
     "<b>Muita fome, fraqueza ou o treino caiu muito?</b> Acrescente meia concha de carboidrato no almoço ou antes do treino.",
     "<b>É mais alto, mais pesado ou trabalha em pé o dia todo?</b> Pode precisar de um pouco mais. Comece pelas porções da tabela e ajuste pela regra acima.",
     "<b>Bebidas:</b> água, café e chá sem açúcar à vontade. Refrigerante, suco de caixinha e álcool atrapalham mais do que parecem."])}
<div class="box"><b>Lanches:</b> se tiver fome entre as refeições, faça 1 ou 2 lanches com proteína. O Bônus 3 tem 15 opções baratas.</div>
<div class="box l"><b>Quer o cardápio pronto?</b> O Bônus 1 (Marmita Leve) tem 4 semanas de almoço e jantar com lista de compras e roteiro de preparo. Para ele, é só aumentar a porção de proteína e de carboidrato conforme a tabela.</div>''', "Alimentação"))

    prot = "".join(f"<tr><td>{a}</td><td>{b}</td><td><b>{c}</b></td></tr>" for a, b, c in PROTEINAS_BARATAS)
    dia = lambda d: "".join(f"<tr><th style='width:30mm'>{a}</th><td>{b}</td></tr>" for a, b in d)
    P.append(pg(f'''<h2 class="t">Proteína sem complicação</h2>
<p>Para quem treina e quer perder gordura, uma referência comum é cerca de <b>1,6 g de proteína por kg de peso por dia</b>. Quem pesa 70 kg, por exemplo, fica perto de 110 g por dia. Não precisa ser exato: colocando proteína em toda refeição, você chega perto. Quem tem doença nos rins deve seguir a orientação do médico.</p>
<table class="tab"><tr><th>Alimento</th><th>Porção</th><th>Proteína aproximada</th></tr>{prot}</table>
<div class="cols" style="margin-top:3mm"><div><h3 style="color:{ELA}">Exemplo de dia · Ela</h3><table class="tab">{dia(DIA_ELA)}</table></div>
<div><h3 style="color:{ELE}">Exemplo de dia · Ele</h3><table class="tab">{dia(DIA_ELE)}</table></div></div>''', "Alimentação"))

    fases = "".join(f"<tr><th>{a}</th><td><b>{b}</b></td><td>{c}</td><td>{d}</td><td>{e}</td></tr>" for a, b, c, d, e in FASES)
    sem = "".join(f"<tr><th style='width:30mm'>{a}</th><td>{('Treino ' + b) if len(b) == 1 else b}</td></tr>" for a, b in SEMANA_TREINO)
    P.append(pg(f'''<h2 class="t">Como treinar</h2>
<h3>As 3 fases</h3>
<p>Nos treinos, quando aparece só o nome do exercício, faça as séries e repetições da fase em que você está. Quando aparece um número ou um tempo, faça aquilo.</p>
<table class="tab"><tr><th>Quando</th><th>Fase</th><th>Séries</th><th>Repetições</th><th>Foco</th></tr>{fases}</table>
<div class="cols"><div><h3>A semana modelo</h3><table class="tab">{sem}</table><p style="font-size:9pt;color:#55585F">Não dá na segunda? Tudo bem. O importante é fazer A, B, C e D na ordem, com pelo menos 1 dia de folga a cada 2 treinos.</p></div>
<div><h3>Quanto peso usar</h3><p>Escolha um peso em que as últimas 2 repetições sejam difíceis, mas ainda com a técnica certa. Se terminou a série achando que faria mais 5, aumente.</p>
<h3>Descanso</h3><p>De 60 a 90 segundos entre as séries. Exercícios grandes (agachamento, leg press, supino) podem ter até 2 minutos.</p>
<h3>Como evoluir</h3><p>Toda semana tente melhorar um pouco: 1 repetição a mais, um pouco mais de peso ou uma descida mais lenta. É essa evolução que dá resultado.</p>
<h3>Como fazer em casa</h3><p>Sem peso, a evolução vem pela versão mais difícil de cada exercício (está na biblioteca) e por uma descida mais lenta, em 3 segundos.</p></div></div>''', "Treino"))

    for k in ["ela_casa", "ela_acad", "ele_casa", "ele_acad"]:
        titulo, cor, desc, treinos = PLANOS[k]
        cards = ""
        for letra, nome, itens in treinos:
            lis = "".join(f'<li>{EX[e][0]}<i>{"fase" if r == "x" else r}</i></li>' for e, r in itens)
            cards += f'<div class="treino" style="--c:{cor}"><div class="h"><b>{letra}</b><span>{nome}</span></div><ol>{lis}</ol></div>'
        fin = FINALIZADOR["casa" if "casa" in k else "academia"]
        P.append(pg(f'''<h2 class="t" style="color:{cor}">{titulo}</h2>
<p>{desc} Antes de cada treino, faça o aquecimento de 5 a 8 minutos. "Fase" quer dizer: siga as séries e repetições da sua fase (página 7).</p>
<div class="c4" style="margin-top:3mm">{cards}</div>
<div class="box l" style="margin-top:4mm"><b>{fin}</b></div>
<table class="tab" style="margin-top:1mm"><tr><th>Lembrete</th>{"".join(f"<th>{a}</th>" for a, *_ in FASES)}</tr><tr><td><b>Fase</b></td>{"".join(f"<td>{c} de {d}</td>" for a, b, c, d, e in FASES)}</tr></table>
<div class="box"><b>Em cada lado:</b> nos exercícios feitos com uma perna ou um braço de cada vez, faça o número de repetições em cada lado.<br><b>Não sabe fazer um exercício?</b> Veja a biblioteca a partir da página 12.</div>''', titulo, cor))

    todos = [k for k, v in EX.items() if v[1] == "casa"] + [k for k, v in EX.items() if v[1] == "academia"]
    for i in range(0, len(todos), 8):
        P.append(pg(f'''<h2 class="t">Biblioteca de exercícios</h2>
<p style="font-size:9pt;color:#55585F;margin-bottom:2.5mm">Dica: se quiser ver o movimento, procure o nome do exercício no YouTube.</p>
<div class="grid-ex">{"".join(exc(k) for k in todos[i:i + 8])}</div>''', "Biblioteca"))

    P.append(pg(f'''<h2 class="t">Passos, cardio e abdômen</h2>
<h3>Passos: o "cardio" que ninguém conta</h3>
<p>Andar não cansa, não atrapalha o treino de força e gasta energia todos os dias. Veja quantos passos você dá hoje (o celular mostra) e some 1.000 por semana até chegar perto de 7 a 8 mil.</p>
{ul(["Desça um ponto antes do ônibus.", "Fale ao telefone andando.", "Caminhe 10 minutos depois do almoço e do jantar.", "Use a escada quando der."])}
<h3>Cardio</h3>
<p>Os planos já têm um pouco de cardio no treino D e no finalizador. Se quiser mais, acrescente 1 ou 2 caminhadas rápidas de 30 minutos na semana. Não precisa mais do que isso para ver resultado.</p>
<h3>Abdômen</h3>
<p>Os músculos do abdômen aparecem quando a gordura da barriga diminui, e isso vem da alimentação e do treino como um todo. Os exercícios de abdômen que estão nos planos (prancha, dead bug, elevação de pernas) servem para fortalecer e proteger a coluna. Fazer 300 abdominais por dia não vai acelerar.</p>
<div class="box l"><b>Resumo:</b> força 4 vezes por semana + passos todos os dias + prato com proteína. É isso que define.</div>''', "Rotina"))

    sem = "".join(f"<th>{s}</th>" for s in ["Início", "Sem. 2", "Sem. 4", "Sem. 6", "Sem. 8"])
    linhas = "".join(f"<tr><td>{m}</td>{'<td></td>' * 5}</tr>" for m in ["Cintura (na altura do umbigo)", "Quadril (parte mais larga)", "Coxa (meio da coxa)", "Braço (meio do braço)", "Peso (se quiser)", "Treinos feitos na semana", "Como a roupa está vestindo"])
    P.append(pg(f'''<h2 class="t">Como medir o seu progresso</h2>
<p>A balança mostra só um número, e ele sobe e desce com água, sal e intestino. Quem treina pode perder gordura e ganhar um pouco de músculo ao mesmo tempo, e o peso quase não mexe. Por isso, use mais de uma medida.</p>
<h3>Como medir</h3>
{ul(["Use uma fita métrica de costura. Meça de manhã, em jejum, depois de ir ao banheiro.",
     "Fita rente à pele, sem apertar. Meça sempre no mesmo ponto.",
     "Tire fotos de frente, de lado e de costas, no mesmo lugar e com a mesma luz. São só para você comparar.",
     "Anote quantos quilos ou repetições você faz nos exercícios. Ficar mais forte é progresso."])}
<table class="tab med" style="margin-top:3mm"><tr><th>Medida</th>{sem}</tr>{linhas}</table>''', "Progresso"))

    err = "".join(f'<div class="card"><h4>{t}</h4><p>{d}</p></div>' for t, d in ERROS)
    P.append(pg(f'''<h2 class="t">6 erros que travam o resultado</h2>
<div class="cols">{err}</div>''', "Atenção"))

    P.append(pg(f'''<h2 class="t">E depois das 8 semanas?</h2>
<p>Você vai ter aprendido a treinar, a montar o prato e a criar uma rotina. Agora escolha:</p>
<div class="num"><b class="n">1</b><div><h4>Quer continuar definindo?</h4><p>Faça mais um ciclo das semanas 3 a 8, começando com mais peso do que da primeira vez. Ou troque para o outro plano (casa ou academia) para variar os exercícios.</p></div></div>
<div class="num"><b class="n">2</b><div><h4>Gostou do resultado e quer manter?</h4><p>Acrescente meia concha de carboidrato em uma refeição e continue treinando 3 ou 4 vezes por semana. Os passos ficam.</p></div></div>
<div class="num"><b class="n">3</b><div><h4>Teve uma semana ruim?</h4><p>Não recomece do zero. Volte para a semana em que parou e siga. Constância é o que separa quem tem resultado de quem não tem.</p></div></div>
<div class="box l" style="margin-top:5mm"><b>Uma última coisa:</b> compare você com você mesmo. Cada corpo tem um ritmo. O que importa é estar mais forte, com mais disposição e com a roupa vestindo melhor do que há 8 semanas.</div>
<div class="aviso" style="margin-top:6mm">{AVISO}</div>''', "Final"))
    return doc(NOME, P)


# ---------------------------------------------------------------- COMECE AQUI

def comece():
    return doc("Comece Aqui", [pg(f'''<h2 class="t">Comece aqui</h2>
<p>Obrigado por escolher o <b>Seca &amp; Define</b>. Siga esta ordem e no primeiro dia você já vai saber exatamente o que fazer.</p>
<div class="num"><b class="n">1</b><div><h4>Hoje: leia as páginas 2 a 8 do guia</h4><p>Leva uns 20 minutos. Responda o questionário de segurança da página 3.</p></div></div>
<div class="num"><b class="n">2</b><div><h4>Escolha o seu plano</h4><p>Ela ou Ele, em casa ou na academia. Imprima a página do seu plano ou tire uma foto.</p></div></div>
<div class="num"><b class="n">3</b><div><h4>Imprima o Planner de 8 semanas (Bônus 2)</h4><p>Cole na geladeira e marque cada treino, os passos, a água e a proteína.</p></div></div>
<div class="num"><b class="n">4</b><div><h4>Faça as compras da semana</h4><p>Use a lista do Bônus 3, ou siga o cardápio pronto do Bônus 1 (Marmita Leve).</p></div></div>
<div class="num"><b class="n">5</b><div><h4>Meça a cintura e tire as fotos de início</h4><p>Anote na tabela da página de progresso. Daqui a 2 semanas você mede de novo.</p></div></div>
<div class="num"><b class="n">6</b><div><h4>Amanhã: treino A</h4><p>Comece leve. Nas semanas 1 e 2 o objetivo é aprender os movimentos.</p></div></div>
<h3>Seus arquivos</h3>
{ul(["<b>Seca &amp; Define:</b> o guia principal com os 4 planos e a biblioteca de exercícios",
     "<b>Bônus 1:</b> Marmita Leve, 4 semanas de almoço e jantar prontos",
     "<b>Bônus 2:</b> Planner de 8 semanas para imprimir",
     "<b>Bônus 3:</b> Lista de compras e 15 lanches com proteína",
     "<b>Bônus 4:</b> Treino expresso de 15 minutos para os dias corridos"])}
<div class="aviso" style="margin-top:3mm">{AVISO}</div>''', "Primeiro passo")])


# ---------------------------------------------------------------- BÔNUS

def bonus2():
    itens = ["Treino feito", "Passos (meta do dia)", "Água (6 a 8 copos)", "Proteína em toda refeição", "Prato com legumes", "Dormi 7 horas"]
    P = []
    for bloco in [(1, 4), (5, 8)]:
        tabelas = ""
        for s in range(bloco[0], bloco[1] + 1):
            cab = "".join(f"<th>{d}</th>" for d in ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"])
            lin = "".join(f"<tr><td>{i}</td>{'<td></td>' * 7}</tr>" for i in itens)
            tabelas += f'<h3 style="margin-top:2.5mm">Semana {s}</h3><table class="tab plan" style="font-size:9pt;margin-top:1mm"><tr><th>Hábito</th>{cab}</tr>{lin}</table>'
        P.append(pg(f'<h2 class="t" style="font-size:19pt;margin-bottom:0">Planner · semanas {bloco[0]} a {bloco[1]}</h2>{tabelas}', "Bônus 2"))
    return doc("Bônus 2 · Planner de 8 semanas", P)


def bonus3():
    comp = "".join(f'<div><h3>{g}</h3>{ul(i, "check")}</div>' for g, i in COMPRAS.items())
    lan = "".join(f'<div class="card"><h4>{n}</h4><p style="font-size:9.6pt">{d}</p></div>' for n, d in LANCHES)
    return doc("Bônus 3 · Compras e lanches", [
        pg(f'''<h2 class="t">Lista de compras da semana</h2>
<p>Quantidades para 1 pessoa por semana, aproximadas. Para ele, aumente proteínas e carboidratos em cerca de 50%. Marque o que já tem em casa antes de sair.</p>
<div class="cols">{comp}</div>
<div class="box l"><b>Para economizar:</b> frango em peça inteira, ovos em bandeja de 30, legumes da estação e marcas próprias do mercado saem bem mais barato.</div>''', "Bônus 3"),
        pg(f'''<h2 class="t">15 lanches com proteína</h2>
<p>Para quando bater fome entre as refeições ou depois do treino. Todos com ingredientes de mercado comum.</p>
<div class="cols" style="grid-template-columns:1fr 1fr 1fr;gap:3mm">{lan}</div>''', "Bônus 3")])


def bonus4():
    def bloco(quem, cor):
        lis = "".join(f"<li>{e}</li>" for e in EXPRESSO[quem])
        return f'<div class="treino" style="--c:{cor}"><div class="h"><b style="font-size:11pt">15</b><span>Expresso · {quem}</span></div><ol style="font-size:11pt">{lis}</ol></div>'
    return doc("Bônus 4 · Treino expresso", [pg(f'''<h2 class="t">Treino expresso de 15 minutos</h2>
<p>Para os dias corridos em que não dá para fazer o treino completo. Melhor 15 minutos do que nada: mantém a rotina viva. Não precisa de nenhum material.</p>
<div class="box l"><b>Como fazer:</b> 40 segundos de exercício e 20 segundos de descanso. Faça os 5 exercícios em sequência. Isso é 1 volta (5 minutos). Faça 3 voltas.</div>
<div class="cols" style="margin-top:3mm">{bloco("Ela", ELA)}{bloco("Ele", ELE)}</div>
<h3>Regras</h3>
{ul(["Aqueça 2 minutos antes: marcha no lugar e giros de braço.",
     "Use no máximo 2 vezes por semana no lugar de um treino normal.",
     "Iniciante? Comece com 30 segundos de exercício e 30 de descanso.",
     "Mantenha a técnica. Mais devagar e certo é melhor do que rápido e errado."])}
<div class="aviso" style="margin-top:4mm">{AVISO}</div>''', "Bônus 4")])


if __name__ == "__main__":
    for nome, html in [("Seca-e-Define-Guia-Pratico", principal()), ("00-Comece-Aqui", comece()),
                       ("Bonus-2-Planner-8-Semanas", bonus2()), ("Bonus-3-Lista-de-Compras-e-Lanches", bonus3()),
                       ("Bonus-4-Treino-Expresso-15-Minutos", bonus4())]:
        with open(os.path.join(HTML, nome + ".html"), "w", encoding="utf-8") as f:
            f.write(html)
        print("ok", nome)
