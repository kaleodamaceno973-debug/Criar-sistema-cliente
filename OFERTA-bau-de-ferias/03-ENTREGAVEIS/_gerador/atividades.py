"""Geradores das folhas de atividades. Cada função devolve (titulo, instrucao, svg_corpo, gabarito|None).

O corpo é desenhado num SVG de 700 x 860 (área útil da folha A4).
"""
import math
import random
import unicodedata

from icones import ICONES, ASSIMETRICOS, SOMBRA, TRACO, icone

W, H = 700, 860
INK = "#1D2433"
CINZA = "#9AA3B2"


def svg(conteudo, w=W, h=H):
    return f'<svg viewBox="0 0 {w} {h}" width="100%" xmlns="http://www.w3.org/2000/svg">{conteudo}</svg>'


def txt(x, y, s, tam=28, peso=600, cor=INK, anchor="middle", fam="Fredoka", extra=""):
    return f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{tam}" font-weight="{peso}" fill="{cor}" text-anchor="{anchor}" {extra}>{s}</text>'


def tracejado(x, y, s, tam=260):
    """Letra/número grande vazado e tracejado para cobrir."""
    return (f'<text x="{x}" y="{y}" font-family="Fredoka" font-weight="600" font-size="{tam}" text-anchor="middle" '
            f'fill="none" stroke="{CINZA}" stroke-width="3" stroke-dasharray="10 8">{s}</text>')


def sem_acento(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


# ---------------------------------------------------------------- PEQUENOS (3 a 5)

def grafismo(rnd):
    tipos = [("reta", lambda t: 0), ("onda", lambda t: 22 * math.sin(t * math.pi * 6)),
             ("zigue-zague", lambda t: 24 * (2 * abs((t * 6) % 2 - 1) - 1)),
             ("montanha", lambda t: -abs(36 * math.sin(t * math.pi * 4))),
             ("ponte", lambda t: -abs(30 * math.sin(t * math.pi * 3)))]
    rnd.shuffle(tipos)
    pares = [("passaro", "arvore"), ("peixe", "concha"), ("carro", "casa"), ("foguete", "lua"),
             ("cachorro", "bola"), ("borboleta", "flor"), ("caranguejo", "concha"), ("gato", "coracao")]
    rnd.shuffle(pares)
    out = []
    for i in range(4):
        y = 120 + i * 200
        nome, f = tipos[i]
        a, b = pares[i]
        out.append(icone(a, 10, y - 45, 90))
        out.append(icone(b, 600, y - 45, 90))
        pts = " ".join(f"{110 + t * 480:.1f},{y + f(t):.1f}" for t in [k / 200 for k in range(201)])
        out.append(f'<polyline points="{pts}" fill="none" stroke="{CINZA}" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>')
    return ("Leve cada amigo até o seu lugar", "Passe o lápis por cima dos pontinhos, sem tirar do papel.", svg("".join(out)), None)


def contorne_numero(rnd, n):
    nomes = ["estrela", "coracao", "maca", "bola", "peixe", "sol", "flor", "uva", "balao", "picole"]
    ic = rnd.choice(nomes)
    out = [tracejado(170, 330, str(n), 340)]
    out.append(txt(470, 150, "Cubra o número", 30))
    for k in range(6):
        out.append(tracejado(370 + (k % 3) * 100, 250 + (k // 3) * 110, str(n), 90))
    # 10 ícones, pintar n
    for k in range(10):
        out.append(icone(ic, 20 + (k % 5) * 136, 460 + (k // 5) * 150, 120))
    out.append(txt(350, 820, f"Agora pinte {n} {ICONES[ic][1].lower()}{'s' if n > 1 else ''}.", 30, 500))
    return (f"O número {n}", f"Cubra o número {n} e depois pinte {n} desenho{'s' if n > 1 else ''}.", svg("".join(out)), None)


VOGAIS = {"A": ["abacaxi", "arvore"], "E": ["estrela"], "I": ["iglu"], "O": ["ovo"], "U": ["uva"]}


def vogal(rnd, v):
    out = [tracejado(180, 340, v, 360), tracejado(180, 340, v.lower(), 0)]
    out.append(txt(480, 120, "Cubra a letra", 30))
    for k in range(6):
        out.append(tracejado(390 + (k % 3) * 95, 230 + (k // 3) * 110, v if k < 3 else v.lower(), 90))
    ics = VOGAIS[v]
    for i, ic in enumerate(ics):
        x = 120 + i * 260 if len(ics) > 1 else 250
        out.append(icone(ic, x, 470, 190))
        out.append(txt(x + 95, 710, f'<tspan fill="#FF5A5F">{ICONES[ic][1][0]}</tspan>{ICONES[ic][1][1:]}', 44, 700))
    out.append(txt(350, 800, f"Pinte o desenho que começa com {v}.", 28, 500))
    return (f"A letra {v}", f"Cubra a letra {v} e pinte o desenho que começa com ela.", svg("".join(out)), None)


def labirinto_svg(rnd, cols, rows, x0, y0, cel, a=None, b=None):
    vis = [[False] * cols for _ in range(rows)]
    walls = {(c, r, d) for r in range(rows) for c in range(cols) for d in "NSWE"}
    pilha = [(0, 0)]
    vis[0][0] = True
    opos = {"N": "S", "S": "N", "W": "E", "E": "W"}
    mov = {"N": (0, -1), "S": (0, 1), "W": (-1, 0), "E": (1, 0)}
    while pilha:
        c, r = pilha[-1]
        viz = [(d, c + dx, r + dy) for d, (dx, dy) in mov.items() if 0 <= c + dx < cols and 0 <= r + dy < rows and not vis[r + dy][c + dx]]
        if not viz:
            pilha.pop()
            continue
        d, nc, nr = rnd.choice(viz)
        walls.discard((c, r, d))
        walls.discard((nc, nr, opos[d]))
        vis[nr][nc] = True
        pilha.append((nc, nr))
    walls.discard((0, 0, "W"))
    walls.discard((cols - 1, rows - 1, "E"))
    linhas = []
    for (c, r, d) in walls:
        x, y = x0 + c * cel, y0 + r * cel
        if d == "N": linhas.append(f"M{x} {y}h{cel}")
        elif d == "S": linhas.append(f"M{x} {y + cel}h{cel}")
        elif d == "W": linhas.append(f"M{x} {y}v{cel}")
        else: linhas.append(f"M{x + cel} {y}v{cel}")
    sw = max(3, cel / 9)
    out = [f'<path d="{"".join(linhas)}" stroke="{INK}" stroke-width="{sw:.1f}" stroke-linecap="round" fill="none"/>']
    tam = min(110, cel * 2.2)
    if a: out.append(icone(a, x0 - tam - 6, y0 + cel / 2 - tam / 2, tam))
    if b: out.append(icone(b, x0 + cols * cel + 6, y0 + rows * cel - cel / 2 - tam / 2, tam))
    return "".join(out)


PARES_LAB = [("cachorro", "bola", "Ajude o cachorro a buscar a bola"), ("passaro", "arvore", "Ajude o passarinho a voltar para a árvore"),
             ("peixe", "concha", "Ajude o peixe a chegar na concha"), ("foguete", "lua", "Leve o foguete até a lua"),
             ("caranguejo", "sorvete", "Leve o caranguejo até o sorvete"), ("gato", "peixe", "Ajude o gato a achar o peixe"),
             ("tartaruga", "melancia", "Leve a tartaruga até a melancia"), ("carro", "casa", "Leve o carro de volta para casa")]


def labirinto(rnd, n):
    a, b, t = rnd.choice(PARES_LAB)
    cel = min(470 / n, 620 / n)
    largura = cel * n
    x0 = (W - largura) / 2 + 20
    corpo = labirinto_svg(rnd, n, n, x0, 140, cel, a, b)
    return (t, "Comece na entrada, do lado do primeiro desenho, e encontre o caminho até a saída.", svg(corpo), None)


def sombras(rnd):
    ics = rnd.sample([i for i in ICONES if i not in ("bola", "sol")], 4)
    dir_ = ics[:]
    rnd.shuffle(dir_)
    out = []
    for i, ic in enumerate(ics):
        y = 30 + i * 205
        out.append(icone(ic, 70, y, 160))
        out.append(f'<circle cx="270" cy="{y + 80}" r="9" fill="{INK}"/>')
    for i, ic in enumerate(dir_):
        y = 30 + i * 205
        out.append(icone(ic, 470, y, 160, estilo=SOMBRA))
        out.append(f'<circle cx="430" cy="{y + 80}" r="9" fill="{INK}"/>')
    gab = " · ".join(f"{ICONES[ic][0]} → sombra {dir_.index(ic) + 1}" for ic in ics)
    return ("Cada um com a sua sombra", "Ligue cada desenho à sombra certa com uma linha.", svg("".join(out)), None)


def colorir(rnd, ic):
    out = [icone(ic, 70, 40, 560)]
    return (f"Pinte {ICONES[ic][0]}", "Use as cores que quiser. Depois, desenhe um cenário em volta!", svg("".join(out)), None)


def conte_circule(rnd):
    out = []
    usados = rnd.sample(list(ICONES), 4)
    for i, ic in enumerate(usados):
        k = rnd.randint(1, 6)
        y = 20 + i * 210
        for j in range(k):
            out.append(icone(ic, 10 + (j % 6) * 70, y + 40, 64))
        out.append(f'<rect x="440" y="{y + 20}" width="250" height="110" rx="18" fill="none" stroke="{CINZA}" stroke-width="2"/>')
        for nn in range(1, 7):
            out.append(txt(440 + 22 + (nn - 1) * 41, y + 92, str(nn), 38, 600))
        out.append(f'<path d="M0 {y + 170}H{W}" stroke="#E6E9EF" stroke-width="2"/>')
    return ("Conte e circule", "Conte os desenhos de cada linha e circule o número certo.", svg("".join(out)), None)


def sequencia(rnd):
    padroes = ["AB", "AAB", "ABB", "ABC"]
    out = []
    for i in range(4):
        p = padroes[i]
        ics = rnd.sample(list(ICONES), 3)
        seq = [ics["ABC".index(ch)] for ch in (p * 4)][:6]
        y = 30 + i * 205
        for j, ic in enumerate(seq[:5]):
            out.append(icone(ic, 10 + j * 116, y + 20, 100))
        out.append(f'<rect x="595" y="{y + 15}" width="100" height="110" rx="14" fill="none" stroke="#FF5A5F" stroke-width="3" stroke-dasharray="10 8"/>')
        out.append(txt(645, y + 85, "?", 50, 700, "#FF5A5F"))
    return ("Quem vem depois?", "Descubra o padrão e desenhe o que falta no quadrinho.", svg("".join(out)), None)


def tamanhos(rnd):
    out = []
    for i in range(4):
        ic = rnd.choice(list(ICONES))
        y = 30 + i * 205
        tams = [70, 110, 160]
        rnd.shuffle(tams)
        x = 40
        for t in tams:
            out.append(icone(ic, x, y + (170 - t) / 2, t))
            x += t + 60
        pede = "o MAIOR" if i % 2 == 0 else "o MENOR"
        out.append(txt(600, y + 95, pede, 28, 700, "#1E9BD7"))
    return ("Maior ou menor?", "Em cada linha, circule o que está escrito no final: o maior ou o menor.", svg("".join(out)), None)


# ---------------------------------------------------------------- LIGUE OS PONTOS

def pontos_forma(nome):
    if nome == "coracao":
        return [(16 * math.sin(t) ** 3, -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)))
                for t in [i * 2 * math.pi / 20 for i in range(20)]], "um coração"
    if nome == "estrela":
        return [((10 if i % 2 == 0 else 4.2) * math.sin(i * math.pi / 5), -(10 if i % 2 == 0 else 4.2) * math.cos(i * math.pi / 5)) for i in range(10)], "uma estrela"
    formas = {
        "casa": ([(0, 10), (0, 0), (-2, 0), (6, -8), (14, 0), (12, 0), (12, 10), (8, 10), (8, 5), (4, 5), (4, 10)], "uma casa"),
        "peixe": ([(-10, 0), (-7, -4), (-2, -6), (3, -5), (7, -2), (11, -6), (11, 6), (7, 2), (3, 5), (-2, 6), (-7, 4)], "um peixe"),
        "barco": ([(-10, 2), (10, 2), (7, 7), (-7, 7), (-10, 2), (0, 2), (0, -12), (8, 0), (0, 0)], "um barco"),
        "foguete": ([(0, -14), (4, -8), (5, 0), (9, 6), (5, 6), (4, 9), (-4, 9), (-5, 6), (-9, 6), (-5, 0), (-4, -8)], "um foguete"),
        "pipa": ([(0, -12), (8, -2), (0, 12), (-8, -2)], "uma pipa"),
        "sorvete": ([(-7, -2), (-6, -7), (-2, -10), (2, -10), (6, -7), (7, -2), (0, 14)], "um sorvete"),
        "arvore": ([(0, -14), (6, -6), (3, -6), (9, 2), (5, 2), (11, 10), (2, 10), (2, 15), (-2, 15), (-2, 10), (-11, 10), (-5, 2), (-9, 2), (-3, -6), (-6, -6)], "um pinheiro"),
        "gato": ([(-8, -4), (-8, -14), (-3, -8), (3, -8), (8, -14), (8, -4), (9, 4), (5, 10), (-5, 10), (-9, 4)], "um gato"),
    }
    return formas[nome]


def ligue_pontos(rnd, nome, dica=True):
    pts, rot = pontos_forma(nome)
    if not dica and len(pts) < 14:
        # turma Grandes: mais pontos, dividindo cada lado da forma
        per = sum(math.dist(pts[i], pts[(i + 1) % len(pts)]) for i in range(len(pts)))
        novo = []
        for i in range(len(pts)):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            k = max(1, round(math.dist(a, b) / per * 26))
            novo += [(a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k) for j in range(k)]
        pts = novo
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    sx = 560 / (max(xs) - min(xs))
    sy = 600 / (max(ys) - min(ys))
    s = min(sx, sy)
    cx, cy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    P = [(350 + (x - cx) * s, 400 + (y - cy) * s) for x, y in pts]
    out = []
    for i, (x, y) in enumerate(P):
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="7" fill="{INK}"/>')
        dx, dy = x - 350, y - 400
        d = math.hypot(dx, dy) or 1
        out.append(txt(x + dx / d * 28, y + dy / d * 28 + 9, str(i + 1), 24, 600, "#1E9BD7"))
    if dica:
        out.append(txt(350, 830, f"Dica: no final aparece {rot}!", 26, 500, CINZA))
    return ("Ligue os pontos", f"Ligue os pontos na ordem dos números, do 1 ao {len(P)}, e volte ao 1. Depois pinte!", svg("".join(out)), None)


# ---------------------------------------------------------------- GRANDES (6 a 8)

TEMAS_CACA = {
    "Praia": ["MAR", "AREIA", "SOL", "ONDA", "CONCHA", "BALDE", "PRAIA", "CHAPEU", "PEIXE", "BARCO"],
    "Animais": ["GATO", "CACHORRO", "PATO", "VACA", "LEAO", "ZEBRA", "MACACO", "COELHO", "SAPO", "URSO"],
    "Frutas": ["UVA", "MANGA", "BANANA", "MELANCIA", "CAJU", "KIWI", "LIMAO", "PERA", "MACA", "COCO"],
    "Férias": ["PASSEIO", "PISCINA", "SORVETE", "BRINCAR", "VIAGEM", "AMIGOS", "PIPA", "BOLA", "DORMIR", "FESTA"],
    "Cores": ["AZUL", "VERDE", "ROSA", "ROXO", "PRETO", "BRANCO", "AMARELO", "LARANJA", "CINZA", "MARROM"],
    "Brinquedos": ["BONECA", "CARRINHO", "PIAO", "BOLA", "PETECA", "IOIO", "PIPA", "BAMBOLE", "LEGO", "DADO"],
    "Natureza": ["FLOR", "RIO", "ARVORE", "FOLHA", "PEDRA", "NUVEM", "CHUVA", "TERRA", "LUA", "VENTO"],
    "Cozinha": ["BOLO", "PAO", "LEITE", "OVO", "SUCO", "PANELA", "COLHER", "PRATO", "ARROZ", "FEIJAO"],
    "Corpo": ["MAO", "PE", "OLHO", "BOCA", "NARIZ", "BRACO", "PERNA", "CABECA", "DEDO", "ORELHA"],
    "Escola": ["LAPIS", "CADERNO", "LIVRO", "MOCHILA", "BORRACHA", "COLA", "TESOURA", "REGUA", "GIZ", "LOUSA"],
}


def caca_palavras(rnd, tema, n=12, diag=False):
    palavras = [p for p in TEMAS_CACA[tema] if len(p) <= n][:8]
    grid = [[None] * n for _ in range(n)]
    dirs = [(1, 0), (0, 1)] + ([(1, 1)] if diag else [])
    colocadas = []
    for p in sorted(palavras, key=len, reverse=True):
        for _ in range(400):
            dx, dy = rnd.choice(dirs)
            x = rnd.randint(0, n - 1 - dx * (len(p) - 1))
            y = rnd.randint(0, n - 1 - dy * (len(p) - 1))
            if all(grid[y + dy * i][x + dx * i] in (None, p[i]) for i in range(len(p))):
                for i in range(len(p)):
                    grid[y + dy * i][x + dx * i] = p[i]
                colocadas.append((p, x, y, dx, dy))
                break
    letras = "ABCDEFGHIJLMNOPRSTUV"
    cel = 600 / n
    x0 = (W - cel * n) / 2
    out = [f'<rect x="{x0 - 10}" y="0" width="{cel * n + 20}" height="{cel * n + 20}" rx="18" fill="none" stroke="{INK}" stroke-width="3"/>']
    gab = []
    for (p, x, y, dx, dy) in colocadas:
        x1, y1 = x0 + (x + .5) * cel, 10 + (y + .5) * cel
        x2, y2 = x0 + (x + dx * (len(p) - 1) + .5) * cel, 10 + (y + dy * (len(p) - 1) + .5) * cel
        gab.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#FFC531" stroke-width="{cel * .7:.1f}" stroke-linecap="round" opacity=".8"/>')
    letras_svg = []
    for r in range(n):
        for c in range(n):
            ch = grid[r][c] or rnd.choice(letras)
            grid[r][c] = ch
            letras_svg.append(txt(x0 + (c + .5) * cel, 10 + (r + .5) * cel + cel * .25, ch, cel * .55, 600))
    lista = []
    for i, (p, *_ ) in enumerate(colocadas):
        lista.append(f'<rect x="{30 + (i % 4) * 165}" y="{650 + (i // 4) * 70}" width="24" height="24" rx="5" fill="none" stroke="{INK}" stroke-width="2.5"/>')
        lista.append(txt(64 + (i % 4) * 165, 670 + (i // 4) * 70, p, 24, 600, anchor="start"))
    corpo = svg("".join(out + letras_svg + lista))
    gabarito = svg("".join(out + gab + letras_svg), W, cel * n + 30)
    return (f"Caça-palavras: {tema}", "Encontre as palavras escondidas (na horizontal e na vertical" + (" e na diagonal" if diag else "") + ") e marque na lista.", corpo, gabarito)


def sudoku_resolver(g, n, br, bc, conta=False):
    for i in range(n * n):
        r, c = divmod(i, n)
        if g[r][c] == 0:
            tot = 0
            for v in range(1, n + 1):
                if all(g[r][k] != v for k in range(n)) and all(g[k][c] != v for k in range(n)) and \
                   all(g[rr][cc] != v for rr in range(r // br * br, r // br * br + br) for cc in range(c // bc * bc, c // bc * bc + bc)):
                    g[r][c] = v
                    res = sudoku_resolver(g, n, br, bc, conta)
                    if conta:
                        tot += res
                        if tot > 1:
                            g[r][c] = 0
                            return tot
                    elif res:
                        return True
                    g[r][c] = 0
            return tot if conta else False
    return 1 if conta else True


def sudoku(rnd, n):
    br, bc = (2, 2) if n == 4 else (2, 3)
    g = [[0] * n for _ in range(n)]
    nums = list(range(1, n + 1))
    rnd.shuffle(nums)
    g[0] = nums[:]
    sudoku_resolver(g, n, br, bc)
    sol = [row[:] for row in g]
    cel = [(r, c) for r in range(n) for c in range(n)]
    rnd.shuffle(cel)
    alvo = 8 if n == 4 else 18
    removidas = 0
    for r, c in cel:
        if removidas >= alvo: break
        v = g[r][c]
        g[r][c] = 0
        if sudoku_resolver([row[:] for row in g], n, br, bc, conta=True) != 1:
            g[r][c] = v
        else:
            removidas += 1

    def desenha(grade, y0=60):
        t = 520 / n
        x0 = (W - t * n) / 2
        o = []
        for r in range(n):
            for c in range(n):
                o.append(f'<rect x="{x0 + c * t}" y="{y0 + r * t}" width="{t}" height="{t}" fill="none" stroke="{CINZA}" stroke-width="1.5"/>')
                if grade[r][c]:
                    o.append(txt(x0 + (c + .5) * t, y0 + (r + .5) * t + t * .2, str(grade[r][c]), t * .55, 600))
        for k in range(0, n + 1, bc):
            o.append(f'<path d="M{x0 + k * t} {y0}v{t * n}" stroke="{INK}" stroke-width="4"/>')
        for k in range(0, n + 1, br):
            o.append(f'<path d="M{x0} {y0 + k * t}h{t * n}" stroke="{INK}" stroke-width="4"/>')
        return "".join(o)
    regra = (f"Complete com números de 1 a {n}: eles não podem se repetir na mesma linha, na mesma coluna "
             f"nem no mesmo quadrado grosso.")
    corpo = svg(desenha(g) + txt(350, 680, "Dica: comece pela linha que tem mais números!", 26, 500, CINZA))
    return (f"Sudoku {n}x{n}", regra, corpo, svg(desenha(sol, 10), W, 560))


PIXEL = {
    "coração": ["..RR..RR..", ".RRRRRRRR.", "RRRRRRRRRR", "RRRRRRRRRR", "RRRRRRRRRR", ".RRRRRRRR.", "..RRRRRR..", "...RRRR...", "....RR....", ".........."],
    "sorvete": ["...PPPP...", "..PPPPPP..", ".PPPPPPPP.", ".PPPPPPPP.", ".YYYYYYYY.", "..YYYYYY..", "..YYYYYY..", "...YYYY...", "...YYYY...", "....YY...."],
    "peixe": [".........", "..OOOO..O.", ".OOOOOOOO.", "OKOOOOOOO.", "OOOOOOOOOO", ".OOOOOOOO.", "..OOOO..O.", "..........", "..........", ".........."],
    "casa": ["....RR....", "...RRRR...", "..RRRRRR..", ".RRRRRRRR.", "RRRRRRRRRR", ".YYYYYYYY.", ".YBBYYGGY.", ".YBBYYGGY.", ".YYYYYGGY.", ".YYYYYGGY."],
    "cogumelo": ["...RRRR...", ".RRWRRRRR.", "RRRRRRWRRR", "RWRRRRRRRR", "RRRRWRRRRR", "....YY....", "...YYYY...", "...YYYY...", "...YYYY...", ".GGGGGGGG."],
    "sol": ["....Y.....", ".Y..Y..Y..", "..YYYYYY..", ".YYYYYYYY.", "YYYYYYYYYY", "YYYYYYYYYY", ".YYYYYYYY.", "..YYYYYY..", ".Y..Y..Y..", "....Y....."],
    "árvore": ["...GGGG...", "..GGGGGG..", ".GGGGGGGG.", "GGGGGGGGGG", "GGGGGGGGGG", ".GGGGGGGG.", "..GGGGGG..", "....MM....", "....MM....", "...MMMM..."],
    "estrela": ["....YY....", "....YY....", "...YYYY...", "YYYYYYYYYY", ".YYYYYYYY.", "..YYYYYY..", "..YYYYYY..", ".YYY..YYY.", ".YY....YY.", "Y........Y"],
    "gato": ["K......K..", "KK....KK..", "KKKKKKKK..", "KWKKKKWK..", "KKKKKKKK..", "KKKPPKKK..", ".KKKKKK...", ".KKKKKK..K", ".KKKKKK.KK", ".KK..KK.K."],
    "barco": ["....W.....", "....WW....", "....WWW...", "....WWWW..", "....WWWWW.", "....M.....", "MMMMMMMMMM", ".MMMMMMMM.", "..MMMMMM..", "BBBBBBBBBB"],
}
CORES = {"R": ("vermelho", "#FF5A5F"), "Y": ("amarelo", "#FFC531"), "P": ("rosa", "#FF9EC4"), "O": ("laranja", "#FF9F43"),
         "K": ("preto", "#1D2433"), "B": ("azul", "#1E9BD7"), "G": ("verde", "#3DBE7A"), "W": ("branco (não pinte)", "#FFFFFF"),
         "M": ("marrom", "#9C6B3F")}


def _norm(p):
    return [(l + "." * 10)[:10] for l in p[:10]]


def grade_pixel(mat, x0, y0, t, mostrar="cor", so_metade=False):
    o = []
    for r, linha in enumerate(mat):
        for c, ch in enumerate(linha):
            fill = "none"
            if mostrar == "cor" and ch != "." and not (so_metade and c >= 5):
                fill = CORES[ch][1]
            o.append(f'<rect x="{x0 + c * t}" y="{y0 + r * t}" width="{t}" height="{t}" fill="{fill}" stroke="{CINZA}" stroke-width="1.2"/>')
            if mostrar == "numero" and ch != "." and ch != "W":
                o.append(txt(x0 + (c + .5) * t, y0 + (r + .5) * t + t * .18, str("RYPOKBGM".index(ch) + 1), t * .45, 600, CINZA))
    o.append(f'<rect x="{x0}" y="{y0}" width="{t * 10}" height="{t * 10}" fill="none" stroke="{INK}" stroke-width="3"/>')
    if so_metade:
        o.append(f'<path d="M{x0 + 5 * t} {y0 - 10}v{t * 10 + 20}" stroke="#FF5A5F" stroke-width="3" stroke-dasharray="8 6"/>')
    return "".join(o)


def pixel_copie(rnd, nome):
    m = _norm(PIXEL[nome])
    corpo = grade_pixel(m, 40, 60, 30, "cor") + grade_pixel(m, 360, 60, 30, "vazio")
    corpo += txt(190, 40, "Modelo", 26, 600) + txt(510, 40, "Sua vez", 26, 600)
    corpo += txt(350, 460, "Desenhe aqui embaixo outra coisa em quadradinhos:", 24, 500, CINZA)
    corpo += "".join(f'<rect x="{80 + c * 27}" y="{490 + r * 27}" width="27" height="27" fill="none" stroke="#D5DAE3"/>' for r in range(12) for c in range(20))
    return (f"Copie o desenho: {nome}", "Pinte os quadradinhos da grade vazia igualzinho ao modelo. Conte linha por linha!", svg(corpo), None)


def pinte_numeros(rnd, nome):
    m = _norm(PIXEL[nome])
    usadas = sorted({ch for l in m for ch in l if ch not in ".W"}, key="RYPOKBGM".index)
    corpo = grade_pixel(m, 110, 20, 48, "numero")
    for i, ch in enumerate(usadas):
        x = 40 + (i % 4) * 165
        y = 540 + (i // 4) * 70
        corpo += f'<rect x="{x}" y="{y}" width="40" height="40" rx="8" fill="none" stroke="{INK}" stroke-width="2.5"/>'
        corpo += txt(x + 20, y + 29, str("RYPOKBGM".index(ch) + 1), 24, 700)
        corpo += txt(x + 52, y + 29, CORES[ch][0], 24, 500, anchor="start")
    corpo += txt(350, 760, "Pode pintar com lápis de cor ou canetinha.", 24, 500, CINZA)
    return ("Pinte pelos números", "Cada número é uma cor. Pinte os quadradinhos e descubra o desenho escondido!", svg(corpo), None)


def simetria(rnd, nome):
    m = _norm(PIXEL[nome])
    corpo = grade_pixel(m, 110, 40, 48, "cor", so_metade=True)
    corpo += txt(350, 580, "A linha vermelha é o espelho:", 24, 600, CINZA)
    corpo += txt(350, 612, "o lado direito fica igual ao esquerdo, só que virado.", 22, 500, CINZA)
    return ("Complete o espelho", "Pinte o lado direito da grade para completar o desenho dos dois lados iguais.", svg(corpo), None)


def codigo_secreto(rnd, palavra, nivel=1):
    letras = sorted(set(palavra))
    usados = set()
    mapa = {}
    for ch in letras:
        while True:
            v = rnd.randint(2, 12 if nivel == 1 else 20)
            if v not in usados:
                usados.add(v); mapa[ch] = v; break
    contas = []
    for ch in palavra:
        v = mapa[ch]
        if nivel == 1 or rnd.random() < .5:
            a = rnd.randint(1, v - 1); contas.append(f"{a} + {v - a}")
        else:
            a = rnd.randint(1, 9); contas.append(f"{v + a} − {a}")
    o = []
    # tabela-chave
    chaves = sorted(mapa.items(), key=lambda kv: kv[1])
    extra = [l for l in "BCDFGHJLMNPQRSTVXZ" if l not in mapa][:max(0, 8 - len(chaves))]
    for l in extra:
        while True:
            v = rnd.randint(2, 20)
            if v not in usados:
                usados.add(v); chaves.append((l, v)); break
    chaves.sort(key=lambda kv: kv[1])
    o.append(txt(350, 40, "Tabela do código", 26, 600))
    for i, (l, v) in enumerate(chaves):
        x = 40 + (i % 8) * 80
        y = 60 + (i // 8) * 90
        o.append(f'<rect x="{x}" y="{y}" width="70" height="80" rx="12" fill="#FFF4D6" stroke="{INK}" stroke-width="2"/>')
        o.append(txt(x + 35, y + 32, str(v), 24, 700, "#1E9BD7"))
        o.append(txt(x + 35, y + 68, l, 30, 700))
    y0 = 60 + ((len(chaves) - 1) // 8 + 1) * 90 + 40
    for i, cta in enumerate(contas):
        x = 40 + (i % 4) * 160
        y = y0 + (i // 4) * 190
        o.append(txt(x + 70, y + 30, cta + " =", 30, 600))
        o.append(f'<rect x="{x + 25}" y="{y + 48}" width="90" height="55" rx="10" fill="none" stroke="{CINZA}" stroke-width="2"/>')
        o.append(f'<path d="M{x + 30} {y + 160}h80" stroke="{INK}" stroke-width="3"/>')
        o.append(txt(x + 70, y + 140, "", 30))
    return ("Código secreto", "Resolva cada conta, procure o resultado na tabela e escreva a letra embaixo. Qual é a palavra secreta?", svg("".join(o)), palavra)


COMPLETE = [("sol", "SOL", [1]), ("casa", "CASA", [1, 3]), ("peixe", "PEIXE", [1, 4]), ("bola", "BOLA", [1, 3]), ("gato", "GATO", [1, 3]),
            ("flor", "FLOR", [2]), ("lua", "LUA", [1]), ("uva", "UVA", [0]), ("ovo", "OVO", [1]), ("barco", "BARCO", [1, 4]),
            ("pipa", "PIPA", [1, 3]), ("carro", "CARRO", [1, 4]), ("maca", "MAÇÃ", [1, 3]), ("estrela", "ESTRELA", [0, 3, 6]),
            ("sorvete", "SORVETE", [1, 4, 6]), ("abacaxi", "ABACAXI", [0, 2, 6]), ("foguete", "FOGUETE", [1, 4, 6]), ("melancia", "MELANCIA", [1, 3, 7])]


def complete_palavra(rnd, lista):
    o = []
    for i, (ic, palavra, falt) in enumerate(lista):
        x = 30 + (i % 2) * 340
        y = 10 + (i // 2) * 280
        o.append(icone(ic, x + 85, y, 150))
        t = 300 / max(len(palavra), 5)
        for j, ch in enumerate(palavra):
            cx = x + 10 + j * t + t / 2
            if j in falt:
                o.append(f'<rect x="{cx - t * .4}" y="{y + 170}" width="{t * .8}" height="{t * .95}" rx="6" fill="none" stroke="#FF5A5F" stroke-width="2.5"/>')
            else:
                o.append(txt(cx, y + 170 + t * .75, ch, t * .8, 700))
    gab = ", ".join(p for _, p, _ in lista)
    return ("Complete a palavra", "Olhe o desenho e escreva as letras que faltam nos quadradinhos.", svg("".join(o)), gab)


EMBARALHADAS = ["PRAIA", "SORVETE", "PIPA", "AMIGO", "BOLA", "FÉRIAS", "PISCINA", "SAPATO", "JANELA", "BRINCAR", "CAVALO", "BANANA",
                "ESCOLA", "PASSEIO", "DESENHO", "PALHAÇO", "TOMATE", "CENOURA", "MACACO", "ESTRELA"]


def embaralhadas(rnd, palavras):
    o = []
    for i, p in enumerate(palavras):
        letras = list(p)
        while "".join(letras) == p:
            rnd.shuffle(letras)
        y = 20 + i * 140
        for j, ch in enumerate(letras):
            o.append(f'<rect x="{30 + j * 56}" y="{y}" width="48" height="56" rx="10" fill="#FFF4D6" stroke="{INK}" stroke-width="2"/>')
            o.append(txt(54 + j * 56, y + 40, ch, 30, 700))
        o.append(f'<path d="M30 {y + 110}h{max(len(p) * 56 - 8, 300)}" stroke="{CINZA}" stroke-width="2.5"/>')
    return ("Palavras embaralhadas", "As letras estão fora de ordem. Descubra a palavra e escreva na linha embaixo.", svg("".join(o)), ", ".join(palavras))


def diferente(rnd, qtd=6):
    o = []
    gab = []
    for i in range(5):
        ic = rnd.choice(ASSIMETRICOS)
        k = rnd.randrange(qtd)
        y = 10 + i * 168
        t = min(110, 640 / qtd)
        for j in range(qtd):
            o.append(icone(ic, 10 + j * (680 / qtd), y + 20, t, girar=(25 if j == k else 0)))
        gab.append(str(k + 1))
    return ("Qual é o diferente?", "Em cada linha tem um desenho virado diferente dos outros. Circule ele!", svg("".join(o)), "Posição do diferente em cada linha: " + ", ".join(gab))


TEMAS_HISTORIA = ["Se eu tivesse um barco, eu iria para...", "O dia em que o meu cachorro falou", "A melhor brincadeira das férias foi...",
                  "Se eu fosse um super-herói, o meu poder seria...", "Uma viagem até a lua", "O sorvete mais gostoso do mundo tem sabor de...",
                  "O que eu faria se fosse invisível por um dia", "Meu animal favorito e por quê", "Uma casa na árvore só minha",
                  "O dia mais engraçado da minha vida", "Se eu pudesse inventar um brinquedo", "Um peixe que queria voar",
                  "Minha família em um passeio", "Se chovesse sorvete", "O que tem dentro do baú misterioso?"]


def escreva_desenhe(rnd, tema):
    o = [f'<rect x="20" y="10" width="660" height="380" rx="20" fill="none" stroke="{INK}" stroke-width="3"/>',
         txt(350, 200, "Desenhe aqui", 28, 500, "#D5DAE3")]
    o.append(txt(30, 440, tema, 30, 700, anchor="start"))
    for k in range(7):
        o.append(f'<path d="M30 {500 + k * 52}H670" stroke="{CINZA}" stroke-width="1.6"/>')
    return ("Escreva e desenhe", "Desenhe a cena no quadro e escreva (ou conte para um adulto escrever) a sua história.", svg("".join(o)), None)


def continhas(rnd, nivel):
    o = []
    gab = []
    for i in range(12):
        x = 20 + (i % 3) * 230
        y = 20 + (i // 3) * 200
        if nivel == 1:
            a, b = rnd.randint(1, 9), rnd.randint(1, 9)
            op = "+" if rnd.random() < .6 or a < b else "−"
        else:
            a, b = rnd.randint(10, 49), rnd.randint(1, 30)
            op = "+" if rnd.random() < .55 or a < b else "−"
        r = a + b if op == "+" else a - b
        gab.append(str(r))
        o.append(f'<rect x="{x}" y="{y}" width="210" height="170" rx="18" fill="#FFF4D6" stroke="{INK}" stroke-width="2"/>')
        o.append(txt(x + 105, y + 70, f"{a} {op} {b}", 40, 700))
        o.append(f'<rect x="{x + 55}" y="{y + 95}" width="100" height="55" rx="10" fill="#fff" stroke="{CINZA}" stroke-width="2"/>')
    return ("Desafio das continhas", "Resolva as contas. Se quiser, use os dedos, palitos ou desenhe bolinhas para ajudar.", svg("".join(o)), " · ".join(gab))
