"""Desenhos em traço (viewBox 0 0 100 100), prontos para colorir.

Cada ícone tem: nome com artigo, palavra (maiúscula) e o SVG interno.
O traço é aplicado pelo <g> que envolve o ícone.
"""

ICONES = {
    "sol": ("o sol", "SOL", '''<circle cx="50" cy="50" r="19"/>
<path d="M50 8v14M50 78v14M8 50h14M78 50h14M20 20l10 10M70 70l10 10M80 20l-10 10M30 70l-10 10"/>
<path d="M42 47v2M58 47v2M42 57q8 6 16 0"/>'''),
    "nuvem": ("a nuvem", "NUVEM", '''<path d="M24 70h52a14 14 0 0 0 2-28a20 20 0 0 0-38-8a15 15 0 0 0-17 12a12 12 0 0 0 1 24z"/>'''),
    "casa": ("a casa", "CASA", '''<path d="M12 50L50 16l38 34"/><path d="M22 42v44h56V42"/>
<path d="M43 86V64h14v22"/><rect x="28" y="52" width="11" height="11"/><rect x="61" y="52" width="11" height="11"/>
<path d="M66 30V18h8v19"/>'''),
    "arvore": ("a árvore", "ÁRVORE", '''<path d="M44 90V62h12v28"/>
<path d="M50 64c-22 0-30-12-26-24c-8-14 6-28 18-24c6-10 22-8 26 2c12 0 18 14 10 24c4 14-6 22-28 22z"/>'''),
    "flor": ("a flor", "FLOR", '''<path d="M50 52v38"/><path d="M50 76c-14-2-20-10-20-16c10 0 18 6 20 16z"/>
<circle cx="50" cy="20" r="9"/><circle cx="66" cy="30" r="9"/><circle cx="62" cy="47" r="9"/><circle cx="38" cy="47" r="9"/><circle cx="34" cy="30" r="9"/>
<circle cx="50" cy="35" r="8"/>'''),
    "estrela": ("a estrela", "ESTRELA", '''<path d="M50 8l11 26 28 2-21 18 7 28-25-15-25 15 7-28-21-18 28-2z"/>'''),
    "coracao": ("o coração", "CORAÇÃO", '''<path d="M50 86C14 62 12 34 30 26c10-4 18 2 20 10c2-8 10-14 20-10c18 8 16 36-20 60z"/>'''),
    "peixe": ("o peixe", "PEIXE", '''<path d="M14 50c12-20 40-24 58 0c-18 24-46 20-58 0z"/><path d="M72 50l18-16v32z"/>
<circle cx="30" cy="46" r="3"/><path d="M44 38c6 6 6 18 0 24"/>'''),
    "borboleta": ("a borboleta", "BORBOLETA", '''<path d="M50 30v44"/><path d="M50 40C40 14 12 16 14 34c2 14 22 16 36 10z"/>
<path d="M50 40c10-26 38-24 36-6c-2 14-22 16-36 10z"/><path d="M50 50c-10 4-26 6-26 20c0 10 16 10 26-8z"/>
<path d="M50 50c10 4 26 6 26 20c0 10-16 10-26-8z"/><path d="M48 30l-8-14M52 30l8-14"/>'''),
    "sorvete": ("o sorvete", "SORVETE", '''<path d="M32 46l18 46 18-46"/><path d="M38 60l20 0M42 72h14"/>
<path d="M28 46a22 22 0 0 1 44 0z"/><path d="M40 26c2-10 18-10 20 0"/><circle cx="50" cy="16" r="5"/>'''),
    "balao": ("o balão", "BALÃO", '''<path d="M50 66c-16 0-26-14-26-30a26 26 0 0 1 52 0c0 16-10 30-26 30z"/>
<path d="M45 72h10l-5-6z"/><path d="M50 72c-6 8 6 12 0 22"/><path d="M38 28c2-6 6-10 12-11"/>'''),
    "carro": ("o carro", "CARRO", '''<path d="M10 72V56l10-4 10-18h36l12 18 12 4v16z"/><path d="M36 38h12v14H28zM54 38h10l8 14H54z"/>
<circle cx="30" cy="74" r="9"/><circle cx="72" cy="74" r="9"/>'''),
    "barco": ("o barco", "BARCO", '''<path d="M12 64h76l-12 18H24z"/><path d="M50 14v50"/><path d="M54 18c18 10 24 26 24 40H54z"/>
<path d="M46 26c-12 8-18 20-18 32h18z"/><path d="M8 90c8-4 12 4 20 0s12 4 20 0 12 4 20 0 12 4 20 0"/>'''),
    "foguete": ("o foguete", "FOGUETE", '''<path d="M50 8c16 14 18 40 12 62H38C32 48 34 22 50 8z"/><circle cx="50" cy="38" r="8"/>
<path d="M38 56l-12 14v12l14-12M62 56l12 14v12l-14-12"/><path d="M42 72c0 10 8 14 8 20c0-6 8-10 8-20"/>'''),
    "gato": ("o gato", "GATO", '''<path d="M24 34l4-22 16 12h12l16-12 4 22c6 8 6 20 0 30c-10 16-42 16-52 0c-6-10-6-22 0-30z"/>
<circle cx="38" cy="44" r="4"/><circle cx="62" cy="44" r="4"/><path d="M46 54h8l-4 5z"/><path d="M50 59c-2 6-10 6-12 2M50 59c2 6 10 6 12 2"/>
<path d="M30 54l-16-2M30 58l-16 4M70 54l16-2M70 58l16 4"/>'''),
    "maca": ("a maçã", "MAÇÃ", '''<path d="M50 30c-14-10-34-4-34 20c0 22 16 40 26 38c4 0 6-2 8-2s4 2 8 2c10 2 26-16 26-38c0-24-20-30-34-20z"/>
<path d="M50 30c0-8 2-14 6-20"/><path d="M54 22c6-10 18-10 22-6c-4 8-14 10-22 6z"/>'''),
    "guarda_chuva": ("o guarda-chuva", "GUARDA-CHUVA", '''<path d="M10 50C10 26 30 12 50 12s40 14 40 38c-6-6-14-6-20 0c-6-6-14-6-20 0c-6-6-14-6-20 0c-6-6-14-6-20 0z"/>
<path d="M50 50v32c0 10-14 10-14 2"/><path d="M50 12v-4"/>'''),
    "picole": ("o picolé", "PICOLÉ", '''<path d="M32 66V30a18 18 0 0 1 36 0v36z"/><path d="M45 66v22a5 5 0 0 0 10 0V66"/><path d="M40 30v24M50 26v28"/>'''),
    "concha": ("a concha", "CONCHA", '''<path d="M50 84L16 46c4-20 20-30 34-30s30 10 34 30z"/><path d="M50 84L30 26M50 84V16M50 84l20-58M50 84L18 50M50 84l32-34"/>
<path d="M40 84h20l-4 8H44z"/>'''),
    "pipa": ("a pipa", "PIPA", '''<path d="M50 8l26 32-26 40-26-40z"/><path d="M50 8v72M24 40h52"/>
<path d="M50 80c-6 6 6 8 0 14M44 86l-4-4 4-2M56 92l4-4-4-2"/>'''),
    "bola": ("a bola", "BOLA", '''<circle cx="50" cy="50" r="38"/><path d="M12 50h76M50 12c-14 10-14 66 0 76M50 12c14 10 14 66 0 76"/>'''),
    "lua": ("a lua", "LUA", '''<path d="M62 12a38 38 0 1 0 26 56a30 30 0 0 1-26-56z"/><circle cx="40" cy="46" r="4"/><path d="M36 60q6 4 12 0"/>'''),
    "tartaruga": ("a tartaruga", "TARTARUGA", '''<path d="M18 62c0-22 14-36 32-36s32 14 32 36z"/><path d="M82 56c6-2 12 0 12 6s-6 8-12 4"/>
<circle cx="88" cy="58" r="1.5"/><path d="M26 62l-4 14h10l2-14M66 62l2 14h10l-4-14M18 62l-8 4"/>
<path d="M34 40l16-6 16 6 2 14-18 6-18-6z"/>'''),
    "abacaxi": ("o abacaxi", "ABACAXI", '''<path d="M50 36c-16 0-24 14-24 28s10 26 24 26 24-12 24-26-8-28-24-28z"/>
<path d="M30 50l40 30M28 66l30 22M40 40l32 26M70 50L30 80M72 66L42 88M60 40L28 66"/>
<path d="M50 36L38 12l12 10 0-14 6 14 12-8-8 22"/>'''),
    "melancia": ("a melancia", "MELANCIA", '''<path d="M8 40a42 42 0 0 0 84 0z"/><path d="M16 40a34 34 0 0 0 68 0"/>
<path d="M36 52l2 4M50 56v4M64 52l-2 4M44 66l1 4M58 66l-1 4"/>'''),
    "cachorro": ("o cachorro", "CACHORRO", '''<path d="M30 30c6-10 34-10 40 0c6 8 6 26 0 36c-8 12-32 12-40 0c-6-10-6-28 0-36z"/>
<path d="M30 30C18 26 10 40 16 58c4 6 10 2 14-8M70 30c12-4 20 10 14 28c-4 6-10 2-14-8"/>
<circle cx="40" cy="44" r="4"/><circle cx="60" cy="44" r="4"/><path d="M44 56h12c0 6-12 6-12 0z"/><path d="M50 62v6c-2 6-8 6-10 2M50 68c2 6 8 6 10 2"/>'''),
    "passaro": ("o passarinho", "PASSARINHO", '''<path d="M20 56c0-18 14-30 30-30 14 0 24 10 24 22 0 20-18 30-34 30-10 0-20-8-20-22z"/>
<path d="M74 44l16 4-16 6"/><circle cx="62" cy="40" r="3.5"/><path d="M30 54c10-6 24-4 30 6-12 8-24 6-30-6z"/>
<path d="M40 78l-4 12M50 78l2 12"/>'''),
    "uva": ("a uva", "UVA", '''<circle cx="38" cy="34" r="10"/><circle cx="60" cy="34" r="10"/><circle cx="49" cy="50" r="10"/><circle cx="28" cy="50" r="10"/>
<circle cx="70" cy="50" r="10"/><circle cx="38" cy="66" r="10"/><circle cx="60" cy="66" r="10"/><circle cx="49" cy="82" r="10"/>
<path d="M49 24V8M49 16c8-8 20-6 24 0-8 6-18 6-24 0z"/>'''),
    "ovo": ("o ovo", "OVO", '''<path d="M50 10c-18 0-30 30-30 50 0 18 12 30 30 30s30-12 30-30c0-20-12-50-30-50z"/><path d="M36 30c-4 6-6 12-6 18"/>'''),
    "iglu": ("o iglu", "IGLU", '''<path d="M10 80a40 40 0 0 1 80 0z"/><path d="M40 80V64a10 10 0 0 1 20 0v16"/>
<path d="M16 62h68M24 46h52M50 40v6M34 46v16M66 46v16M50 62v-16"/>'''),
    "caranguejo": ("o caranguejo", "CARANGUEJO", '''<path d="M24 60c0-14 12-22 26-22s26 8 26 22c0 10-12 16-26 16S24 70 24 60z"/>
<path d="M40 38l-4-12M60 38l4-12"/><circle cx="36" cy="24" r="4"/><circle cx="64" cy="24" r="4"/>
<path d="M24 54c-10-2-14-12-10-20l8 6 2-10c8 4 8 14 4 22M76 54c10-2 14-12 10-20l-8 6-2-10c-8 4-8 14-4 22"/>
<path d="M28 68l-10 8M32 74l-6 10M72 68l10 8M68 74l6 10"/>'''),
}

# Ícones que mudam visivelmente quando girados (para "encontre o diferente")
ASSIMETRICOS = ["casa", "arvore", "flor", "peixe", "sorvete", "balao", "carro", "barco", "foguete", "gato",
                "maca", "guarda_chuva", "picole", "pipa", "tartaruga", "abacaxi", "cachorro", "passaro", "concha", "lua"]

TRACO = 'fill="none" stroke="#1D2433" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"'
SOMBRA = 'fill="#1D2433" stroke="#1D2433" stroke-width="3.2" stroke-linejoin="round"'


def icone(nome, x=0, y=0, tam=100, estilo=TRACO, girar=0, extra=""):
    """Retorna o ícone posicionado (x, y = canto superior esquerdo) dentro de um SVG maior."""
    s = tam / 100
    rot = f" rotate({girar} 50 50)" if girar else ""
    return f'<g transform="translate({x:.1f} {y:.1f}) scale({s:.4f}){rot}" {estilo} {extra}>{ICONES[nome][2]}</g>'


def svg_icone(nome, px=120, estilo=TRACO):
    return f'<svg viewBox="-4 -4 108 108" width="{px}" height="{px}"><g {estilo}>{ICONES[nome][2]}</g></svg>'
