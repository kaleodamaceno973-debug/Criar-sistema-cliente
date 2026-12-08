# Dra. Jéssica Pacheco — Site oficial

Landing page de harmonização facial (Boa Vista - RR). Site estático (HTML, CSS e JS puros), pronto para Vercel. Não precisa de build.

## Publicar na Vercel
1. Importe este repositório na Vercel e escolha a branch `jessica-pacheco`.
2. Framework: **Other**. Build command: vazio. Output: raiz (`./`).
3. Deploy.

## Rodar localmente
```
npx http-server . -p 8080
```

## Onde editar
- **WhatsApp, mensagem pronta e Instagram:** `assets/js/data.js`
- **Fotos de antes e depois:** lista `RESULTADOS` em `assets/js/data.js` (fotos em `assets/img/resultados/`). Enquanto a lista estiver vazia, o site mostra um convite para o Instagram.
- **Textos, procedimentos, dúvidas e endereço:** `index.html`
- **Cores e fontes:** variáveis no topo de `assets/css/style.css`

## Tecnologia
GSAP + ScrollTrigger + SplitText, Lenis (scroll suave) e Three.js (gota de ácido hialurônico em 3D no hero), servidos localmente em `assets/vendor`.
Respeita `prefers-reduced-motion`, pausa o 3D fora da tela e mostra uma versão estática se o WebGL falhar.

Fontes: Cardo, DM Sans e Pinyon Script (SIL Open Font License, ver `assets/fonts/OFL-fonts.txt`).

`referencias/` guarda o material de briefing (não é usado pelo site).

## Observação sobre publicidade
Seguindo as regras de publicidade do Conselho de Odontologia, o site não mostra preços. Fotos de antes e depois só com autorização por escrito da paciente.
