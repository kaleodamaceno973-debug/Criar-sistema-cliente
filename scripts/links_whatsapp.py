#!/usr/bin/env python3
"""Monta um link do WhatsApp com a mensagem pronta para cada loja de um CSV.

Uso:
  py scripts/links_whatsapp.py leads.csv --mensagem mensagem.txt \
      --site "https://meusite.com/{slug}" --nome "João" --cidade "Campinas" --valor "300"

Na mensagem, estes campos são trocados:
  [NOME DA LOJA]  -> nome da loja (coluna "Nome")
  [LINK DO SITE]  -> link do site de exemplo da loja
  [SEU NOME], [SUA CIDADE], [VALOR] -> o que vier em --nome, --cidade, --valor

O link do site vem de uma coluna do CSV ("Link do site", "Site de exemplo" ou
"Link") ou, se não houver, do modelo em --site ({slug} = nome da loja em
minúsculas, sem acento e com hífens).

Não envia nada: só grava a planilha nova com os links para você clicar.
Só usa a biblioteca padrão do Python (3.9+).
"""

from __future__ import annotations

import argparse
import csv
import re
import sys
import unicodedata
from urllib.parse import quote


def sem_acento(t: str) -> str:
    t = unicodedata.normalize("NFD", t or "")
    return "".join(c for c in t if unicodedata.category(c) != "Mn").lower().strip()


def slug(t: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", sem_acento(t)).strip("-")


def ler_csv(caminho: str) -> list[dict]:
    with open(caminho, encoding="utf-8-sig", newline="") as f:
        amostra = f.read(4096)
        f.seek(0)
        sep = ";" if amostra.count(";") >= amostra.count(",") else ","
        return list(csv.DictReader(f, delimiter=sep))


def coluna(linha: dict, *nomes: str) -> str:
    por_nome = {sem_acento(k): v for k, v in linha.items() if k}
    for n in nomes:
        v = por_nome.get(sem_acento(n))
        if v and v.strip():
            return v.strip()
    return ""


def numero_whatsapp(linha: dict) -> tuple[str, str]:
    """(número com 55 + DDD, observação)."""
    wpp = re.search(r"\d{10,}", coluna(linha, "WhatsApp"))
    d = wpp.group(0) if wpp else re.sub(r"\D", "", coluna(linha, "Telefone"))
    if d.startswith("55") and len(d) >= 12:
        d = d[2:]
    d = d.lstrip("0")
    if len(d) == 11 and d[2] == "9":
        return "55" + d, ""
    if len(d) == 10:
        return "55" + d, "telefone fixo: provavelmente não tem WhatsApp"
    return "", "telefone inválido ou faltando"


def main() -> None:
    ap = argparse.ArgumentParser(description="Gera links do WhatsApp com a mensagem pronta para cada loja.")
    ap.add_argument("csv", help="planilha de leads (CSV com ; ou ,)")
    ap.add_argument("--mensagem", required=True, help="arquivo .txt com a mensagem modelo")
    ap.add_argument("--site", help='modelo do link do site, ex.: "https://meusite.com/{slug}"')
    ap.add_argument("--nome", default="", help="seu nome, para [SEU NOME]")
    ap.add_argument("--cidade", default="", help="sua cidade, para [SUA CIDADE]")
    ap.add_argument("--valor", default="", help="valor, para [VALOR]")
    ap.add_argument("--out", help="planilha de saída (padrão: <entrada>-links.csv)")
    args = ap.parse_args()

    with open(args.mensagem, encoding="utf-8-sig") as f:
        modelo = f.read().strip()

    fixos = {"[SEU NOME]": args.nome, "[SUA CIDADE]": args.cidade, "[VALOR]": args.valor}
    for marca, valor in fixos.items():
        if marca in modelo and not valor:
            print(f"Aviso: a mensagem tem {marca}, mas ele não foi informado (fica como está).", file=sys.stderr)

    saida_linhas = []
    sem_site = sem_numero = 0
    vistos = set()
    for linha in ler_csv(args.csv):
        nome = coluna(linha, "Nome", "Nome da loja")
        if not nome:
            continue
        numero, obs = numero_whatsapp(linha)
        if numero:
            if numero in vistos:
                continue
            vistos.add(numero)

        site = coluna(linha, "Link do site", "Site de exemplo", "Link")
        if not site and args.site:
            site = args.site.replace("{slug}", slug(nome))
        if not site:
            sem_site += 1
            obs = "; ".join(filter(None, [obs, "sem link do site"]))

        msg = modelo.replace("[NOME DA LOJA]", nome).replace("[LINK DO SITE]", site or "[LINK DO SITE]")
        for marca, valor in fixos.items():
            if valor:
                msg = msg.replace(marca, valor)

        if numero:
            link = f"https://wa.me/{numero}?text={quote(msg, safe='')}"
        else:
            link = ""
            sem_numero += 1

        saida_linhas.append({
            "Nome da loja": nome,
            "Telefone": numero,
            "Link do site": site,
            "Link do WhatsApp": link,
            "Observação": obs,
        })

    saida = args.out or re.sub(r"\.csv$", "", args.csv, flags=re.I) + "-links.csv"
    with open(saida, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["Nome da loja", "Telefone", "Link do site", "Link do WhatsApp", "Observação"],
                           delimiter=";", quoting=csv.QUOTE_ALL)
        w.writeheader()
        w.writerows(saida_linhas)

    print(f"{len(saida_linhas)} lojas -> {saida}", file=sys.stderr)
    if sem_numero:
        print(f"  {sem_numero} sem número válido (sem link do WhatsApp)", file=sys.stderr)
    if sem_site:
        print(f"  {sem_site} sem link do site (use --site ou uma coluna 'Link do site')", file=sys.stderr)


if __name__ == "__main__":
    main()
