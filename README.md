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
