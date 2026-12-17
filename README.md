# Caçador de Clientes

Encontra empresas do **Brasil** e de **Portugal** que têm **WhatsApp** e **Instagram**, mas **não têm site**.

## Como funciona
1. Escolha o país, o nicho (ex.: barbearia) e onde buscar: o país inteiro (capitais dos estados / distritos), um estado ou distrito, ou uma cidade.
2. O sistema consulta o Google Maps (Google Places API) e mantém só as empresas que:
   - não têm site próprio (campo de site vazio, ou só um link de Instagram, WhatsApp, Linktree, Facebook etc.);
   - têm WhatsApp (celular brasileiro com 9 dígitos, celular português 91/92/93/96, ou link `wa.me`);
   - têm Instagram (link do Instagram no Google). Desmarque "Só Instagram confirmado" para ver também as que precisam de verificação manual.
3. Cada resultado tem os botões "Chamar no WhatsApp" (mensagem de abordagem pronta, uma para cada país, que cita a nota da empresa no Google e pode ser editada), "Ver Instagram" e "Google Maps".
4. "Baixar planilha (CSV)" exporta a lista e abre no Excel.

## Configuração
Crie uma chave da Google Places API (New) e defina a variável:

```
GOOGLE_PLACES_API_KEY=sua_chave
```

Rodar localmente:

```
npm install
npm run dev
```

## Busca pelo terminal (scripts/scrape.py)
Faz a mesma consulta ao Google Maps sem abrir o site e salva um CSV que pode ser carregado na página `/disparo`. Só usa Python 3.9+ (sem instalar nada). A chave vem da variável `GOOGLE_PLACES_API_KEY` ou do arquivo `.env.local`.

```
py scripts/scrape.py "padarias em Campinas SP" --city "Campinas, SP" --lang pt --country br --depth 5 --no-website --has-phone
```

- `--city`: mantém só empresas com essa cidade (e UF) no endereço
- `--lang` / `--country`: idioma e país (`br`, `pt`, `es`, `gb`)
- `--depth`: páginas de 20 resultados; o Google entrega no máximo 3 (60 empresas)
- `--no-website`: só quem não tem site próprio (Instagram, Linktree, wa.me etc. não contam)
- `--has-phone`: só quem tem telefone; `--whatsapp`: só quem tem celular
- `--out`: nome do CSV (padrão: `leads-<busca>.csv`)

## Links do WhatsApp com mensagem pronta (scripts/links_whatsapp.py)
Para cada loja de um CSV, troca `[NOME DA LOJA]`, `[LINK DO SITE]`, `[SEU NOME]`, `[SUA CIDADE]` e `[VALOR]` na mensagem modelo e monta o link `https://wa.me/55DDDNUMERO?text=...`. Não envia nada: grava uma planilha nova com nome da loja, telefone, link do site e link do WhatsApp para você clicar.

```
py scripts/links_whatsapp.py leads.csv --mensagem mensagem.txt --site "https://meusite.com/{slug}" --nome "Seu Nome" --cidade "Sua Cidade" --valor "300"
```

O link do site vem de uma coluna "Link do site" do CSV ou do modelo `--site` (`{slug}` = nome da loja sem acento, com hífens). Telefones fixos ficam marcados na coluna "Observação".
