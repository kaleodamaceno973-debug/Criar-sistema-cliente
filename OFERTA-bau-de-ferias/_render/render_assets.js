const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const dir=path.join(__dirname,'html');const out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){
 const [name,size]=f.replace('.html','').split('__');const [w,h]=size.split('x').map(Number);
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 await p.goto('file://'+path.join(dir,f));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
 await p.screenshot({path:path.join(out,`${name}-${w}x${h}.png`)});await p.close();}
await b.close();})();
