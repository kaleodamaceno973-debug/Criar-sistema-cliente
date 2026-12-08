# DR Tricogold — Site oficial

Site estático (HTML, CSS e JS puros), pronto para Vercel. Não precisa de build.

## Publicar na Vercel
1. Importe este repositório na Vercel.
2. Framework: **Other**. Build command: vazio. Output: raiz (`./`).
3. Deploy.

## Rodar localmente
```
npx http-server . -p 8080
```

## Onde editar
- **Preços, produtos e materiais digitais:** `assets/js/data.js`
- **Links da Eduzz:** campo `url` de cada item em `DIGITALS` (`data.js`)
- **WhatsApp:** constante `WHATSAPP` em `data.js`
- **Textos, serviços, cursos e FAQ:** `index.html`
- **Cores e fontes:** variáveis no topo de `assets/css/style.css`

## Tecnologia
GSAP + ScrollTrigger + SplitText, Lenis (scroll suave) e Three.js (fios dourados 3D no hero), todos servidos localmente em `assets/vendor`.
Respeita `prefers-reduced-motion`, pausa o 3D fora da tela e usa fallback se o WebGL falhar.

`referencias/` guarda o material de briefing (não é usado pelo site).
