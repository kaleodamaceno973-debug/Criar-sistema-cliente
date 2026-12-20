// Converte cada html/*.html em PDF. Uso: node render.js [destino_principal] [destino_bonus]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const H=path.join(__dirname,'html');const ENT=path.join(__dirname,'..');const BON=path.join(__dirname,'..','..','06-BONUS');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const f of fs.readdirSync(H).filter(f=>f.endsWith('.html'))){
 await p.goto('file://'+path.join(H,f),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
 const dest=(f.startsWith('Bonus')?BON:ENT);const out=path.join(dest,f.replace('.html','.pdf'));
 await p.pdf({path:out,format:'A4',printBackground:true,preferCSSPageSize:true});console.log('pdf',out)}
await b.close()})();
