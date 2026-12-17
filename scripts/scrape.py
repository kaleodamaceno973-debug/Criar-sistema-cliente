#!/usr/bin/env python3
"""Busca empresas no Google Maps (Google Places API New) e salva um CSV.

Uso:
  py scripts/scrape.py "padarias em Campinas SP" --city "Campinas, SP" \
      --lang pt --country br --depth 5 --no-website --has-phone

Precisa da variável GOOGLE_PLACES_API_KEY (no ambiente ou em .env / .env.local
na raiz do projeto). Só usa a biblioteca padrão do Python (3.9+).

O CSV sai no mesmo formato do botão "Baixar planilha" do site, então pode ser
carregado direto na página /disparo.
"""

from __future__ import annotations

import argparse
import csv
import json
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import urlparse

URL_BUSCA = "https://places.googleapis.com/v1/places:searchText"
MAX_PAGINAS = 3  # limite do Google: 3 páginas de 20 = 60 empresas por busca

CAMPOS = ",".join(
    [
        "places.id",
        "places.displayName",
        "places.formattedAddress",
        "places.nationalPhoneNumber",
        "places.internationalPhoneNumber",
        "places.websiteUri",
        "places.rating",
        "places.userRatingCount",
        "places.googleMapsUri",
        "places.primaryTypeDisplayName",
        "places.businessStatus",
        "nextPageToken",
    ]
)

# Domínios que NÃO são site próprio (mesma lista de lib/filtro.ts)
NAO_E_SITE = [
    "instagram.com", "instagr.am", "wa.me", "whatsapp.com", "facebook.com",
    "fb.com", "linktr.ee", "linktree.com", "beacons.ai", "bio.link",
    "tiktok.com", "ifood.com.br", "goo.gl", "g.page", "business.site",
    "linkin.bio", "taplink.cc", "bit.ly", "wa.link", "booksy.com",
    "fresha.com", "treatwell.es", "treatwell.co.uk", "treatwell.pt",
    "treatwell.com", "setmore.com", "calendly.com",
]

DDI = {"BR": "55", "PT": "351", "ES": "34", "GB": "44"}


# ---------------------------------------------------------------- utilidades

def carregar_chave() -> str | None:
    chave = os.environ.get("GOOGLE_PLACES_API_KEY")
    if chave:
        return chave.strip()
    raiz = Path(__file__).resolve().parent.parent
    for nome in (".env.local", ".env"):
        arq = raiz / nome
        if not arq.is_file():
            continue
        for linha in arq.read_text(encoding="utf-8").splitlines():
            m = re.match(r"\s*GOOGLE_PLACES_API_KEY\s*=\s*(.*)$", linha)
            if m and m.group(1).strip().strip("\"'"):
                return m.group(1).strip().strip("\"'")
    return None


def sem_acento(texto: str) -> str:
    t = unicodedata.normalize("NFD", texto or "")
    return "".join(c for c in t if unicodedata.category(c) != "Mn").lower()


def dominio(url: str | None) -> str:
    if not url:
        return ""
    try:
        host = urlparse(url).hostname or ""
    except ValueError:
        return ""
    return host.lower().removeprefix("www.")


def tem_site_proprio(url: str | None) -> bool:
    host = dominio(url)
    if not host:
        return False
    return not any(host == d or host.endswith("." + d) for d in NAO_E_SITE)


def extrair_instagram(url: str | None) -> str:
    host = dominio(url)
    if host in ("instagram.com", "instagr.am") or host.endswith(".instagram.com"):
        return url or ""
    return ""


def extrair_whatsapp(telefone: str, url: str | None, pais: str) -> str:
    """Número de celular com DDI (só dígitos), ou "" se não for celular."""
    ddi = DDI.get(pais, "55")
    if url:
        m = re.search(r"(?:wa\.me/|phone=)\+?(\d{9,13})", url)
        if m:
            return m.group(1) if m.group(1).startswith(ddi) else ddi + m.group(1)
    d = re.sub(r"\D", "", telefone or "")
    if not d:
        return ""
    if d.startswith("00"):
        d = d[2:]
    if pais == "GB":
        if d.startswith("44") and len(d) == 12:
            d = d[2:]
        d = d.removeprefix("0")
        return "44" + d if len(d) == 10 and re.match(r"7[1-57-9]", d) else ""
    if pais == "ES":
        if d.startswith("34") and len(d) == 11:
            d = d[2:]
        return "34" + d if len(d) == 9 and d[0] in "67" else ""
    if pais == "PT":
        if d.startswith("351") and len(d) == 12:
            d = d[3:]
        return "351" + d if len(d) == 9 and re.match(r"9[1236]", d) else ""
    if d.startswith("55") and len(d) >= 12:
        d = d[2:]
    d = d.removeprefix("0")
    return "55" + d if len(d) == 11 and d[2] == "9" else ""


def mensagem_de_erro(status: int, detalhe: str) -> str:
    if status == 429 or "RESOURCE_EXHAUSTED" in detalhe:
        return "O Google bloqueou as buscas: o limite de consultas acabou. Tente mais tarde ou aumente o limite no Google Cloud."
    if status in (401, 403):
        return "O Google recusou a chave. Confira se a Places API (New) está ativada, se o faturamento está ativo e se a chave não tem restrição de site/IP."
    if status == 400:
        return "O Google não entendeu a busca. Tente escrever a busca ou a cidade de outro jeito."
    return f"O Google respondeu com erro ({status}). Tente de novo em alguns minutos."


# ------------------------------------------------------------------- busca

def buscar_pagina(chave: str, corpo: dict) -> dict:
    req = urllib.request.Request(
        URL_BUSCA,
        data=json.dumps(corpo).encode("utf-8"),
        method="POST",
        headers={
            "Content-Type": "application/json",
            "X-Goog-Api-Key": chave,
            "X-Goog-FieldMask": CAMPOS,
        },
    )
    for tentativa in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            detalhe = e.read().decode("utf-8", "replace")
            # o nextPageToken às vezes demora a valer: espera e tenta de novo
            if e.code == 400 and "pageToken" in corpo and tentativa < 2:
                time.sleep(2)
                continue
            raise SystemExit(f"Erro: {mensagem_de_erro(e.code, detalhe)}\n{detalhe[:400]}")
        except urllib.error.URLError as e:
            if tentativa < 2:
                time.sleep(2)
                continue
            raise SystemExit(f"Erro de conexão com o Google: {e.reason}")
    return {}


def main() -> None:
    ap = argparse.ArgumentParser(
        description="Busca empresas no Google Maps (Places API) e salva em CSV."
    )
    ap.add_argument("query", help='o que buscar, ex.: "padarias em Campinas SP"')
    ap.add_argument("--city", help='cidade para filtrar os resultados, ex.: "Campinas, SP"')
    ap.add_argument("--lang", default="pt", help="idioma dos resultados (padrão: pt)")
    ap.add_argument("--country", default="br", help="país: br, pt, es ou gb (padrão: br)")
    ap.add_argument(
        "--depth", type=int, default=3,
        help=f"páginas de 20 resultados (máx. {MAX_PAGINAS}; o Google não passa de 60 por busca)",
    )
    ap.add_argument("--no-website", action="store_true",
                    help="só empresas sem site próprio (Instagram, Linktree, wa.me etc. não contam como site)")
    ap.add_argument("--has-phone", action="store_true", help="só empresas com telefone")
    ap.add_argument("--whatsapp", action="store_true", help="só empresas com celular/WhatsApp")
    ap.add_argument("--out", help="arquivo CSV de saída (padrão: gerado a partir da busca)")
    args = ap.parse_args()

    chave = carregar_chave()
    if not chave:
        raise SystemExit(
            "Erro: falta a GOOGLE_PLACES_API_KEY. Defina no ambiente ou em .env.local na raiz do projeto."
        )

    pais = args.country.upper()
    paginas = max(1, args.depth)
    if paginas > MAX_PAGINAS:
        print(f"Aviso: --depth {paginas} vira {MAX_PAGINAS} (o Google entrega no máximo 60 resultados por busca).",
              file=sys.stderr)
        paginas = MAX_PAGINAS

    # Cidade para filtrar: só o nome, sem a UF ("Campinas, SP" -> "campinas")
    cidade = sem_acento(args.city.split(",")[0]).strip() if args.city else ""
    uf = args.city.split(",")[1].strip().upper() if args.city and "," in args.city else ""

    consulta = args.query.strip()
    if cidade and cidade not in sem_acento(consulta):
        consulta = f"{consulta} {args.city}"

    vistos: set[str] = set()
    leads: list[dict] = []
    analisadas = fora_da_cidade = com_site = sem_telefone = sem_whatsapp = fechadas = 0
    token = None

    for pagina in range(paginas):
        corpo = {
            "textQuery": consulta,
            "languageCode": args.lang,
            "regionCode": pais,
            "pageSize": 20,
        }
        if token:
            corpo["pageToken"] = token
        dados = buscar_pagina(chave, corpo)
        lugares = dados.get("places", [])
        print(f"Página {pagina + 1}: {len(lugares)} empresas", file=sys.stderr)

        for p in lugares:
            if p["id"] in vistos:
                continue
            vistos.add(p["id"])
            analisadas += 1
            if p.get("businessStatus") not in (None, "OPERATIONAL"):
                fechadas += 1
                continue
            endereco = p.get("formattedAddress", "")
            end_norm = sem_acento(endereco)
            if cidade and cidade not in end_norm:
                fora_da_cidade += 1
                continue
            if cidade and uf and pais == "BR" and not re.search(rf"\b{uf.lower()}\b", end_norm):
                fora_da_cidade += 1
                continue
            site = p.get("websiteUri")
            if args.no_website and tem_site_proprio(site):
                com_site += 1
                continue
            telefone = p.get("nationalPhoneNumber") or p.get("internationalPhoneNumber") or ""
            if args.has_phone and not telefone:
                sem_telefone += 1
                continue
            whatsapp = extrair_whatsapp(telefone, site, pais)
            if args.whatsapp and not whatsapp:
                sem_whatsapp += 1
                continue
            leads.append(
                {
                    "Nome": (p.get("displayName") or {}).get("text", "(sem nome)"),
                    "Categoria": (p.get("primaryTypeDisplayName") or {}).get("text", ""),
                    "Telefone": telefone,
                    "WhatsApp": f"https://wa.me/{whatsapp}" if whatsapp else "",
                    "Instagram": extrair_instagram(site),
                    "Nota": p.get("rating", ""),
                    "Avaliações": p.get("userRatingCount", 0),
                    "Endereço": endereco,
                    "Google Maps": p.get("googleMapsUri", ""),
                    "Site": site or "",
                }
            )

        token = dados.get("nextPageToken")
        if not token:
            break
        time.sleep(1)

    saida = args.out or "leads-" + re.sub(r"[^a-z0-9]+", "-", sem_acento(args.query)).strip("-") + ".csv"
    with open(saida, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(leads[0].keys()) if leads else
                           ["Nome", "Categoria", "Telefone", "WhatsApp", "Instagram", "Nota",
                            "Avaliações", "Endereço", "Google Maps", "Site"],
                           delimiter=";", quoting=csv.QUOTE_ALL)
        w.writeheader()
        w.writerows(leads)

    print(f"\nAnalisadas: {analisadas}", file=sys.stderr)
    if fechadas:
        print(f"  fechadas: {fechadas}", file=sys.stderr)
    if cidade:
        print(f"  fora de {args.city}: {fora_da_cidade}", file=sys.stderr)
    if args.no_website:
        print(f"  com site próprio: {com_site}", file=sys.stderr)
    if args.has_phone:
        print(f"  sem telefone: {sem_telefone}", file=sys.stderr)
    if args.whatsapp:
        print(f"  sem celular/WhatsApp: {sem_whatsapp}", file=sys.stderr)
    print(f"Leads: {len(leads)} -> {saida}", file=sys.stderr)


if __name__ == "__main__":
    main()
