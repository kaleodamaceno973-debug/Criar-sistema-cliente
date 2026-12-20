// Converte cada html/*.html em PDF dentro de 03-ENTREGAVEIS. Uso: node render.js
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const H=path.join(__dirname,'html');const OUT=path.join(__dirname,'..','..','03-ENTREGAVEIS');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const f of fs.readdirSync(H).filter(f=>f.endsWith('.html'))){
 await p.goto('file://'+path.join(H,f),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 const out=path.join(OUT,f.replace('.html','.pdf'));
 await p.pdf({path:out,format:'A4',printBackground:true,preferCSSPageSize:true});console.log('pdf',out)}
await b.close()})();
