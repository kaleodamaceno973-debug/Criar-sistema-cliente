# Caçador de Clientes

Encontra empresas de todo o Brasil que têm **WhatsApp** e **Instagram**, mas **não têm site**.

## Como funciona
1. Escolha o nicho (ex.: barbearia) e onde buscar: todo o Brasil (27 capitais), um estado ou uma cidade.
2. O sistema consulta o Google Maps (Google Places API) e mantém só as empresas que:
   - não têm site próprio (campo de site vazio, ou só um link de Instagram, WhatsApp, Linktree, Facebook etc.);
   - têm WhatsApp (celular com 9 dígitos ou link `wa.me`);
   - têm Instagram (link do Instagram no Google). Desmarque "Só Instagram confirmado" para ver também as que precisam de verificação manual.
3. Cada resultado tem os botões "Chamar no WhatsApp" (com mensagem pronta), "Ver Instagram" e "Google Maps".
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
