// uso: node render.js v1-comida [--preview t1,t2,...]   -> gera frames e vídeo mudo em out/
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
(async()=>{const name=process.argv[2];const fps=30;const pi=process.argv.indexOf('--preview');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.join(__dirname,'video',name+'.html'));await p.evaluate(()=>document.fonts.ready);
await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
const dur=await p.evaluate(()=>window.DUR);console.log(name,'dur',dur,'errors',JSON.stringify(errs));
if(pi>0){const dir=path.join(__dirname,'prev');fs.mkdirSync(dir,{recursive:true});
 for(const t of process.argv[pi+1].split(',').map(Number)){await p.evaluate(t=>window.seek(t),t);await p.screenshot({path:path.join(dir,`${name}-${t}.jpg`),type:'jpeg',quality:60});}
 await b.close();return;}
const fd=path.join(__dirname,'frames',name);fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd,{recursive:true});
for(let i=0;i<Math.ceil(dur*fps);i++){await p.evaluate(t=>window.seek(t),i/fps);await p.screenshot({path:path.join(fd,String(i).padStart(5,'0')+'.jpg'),type:'jpeg',quality:92});}
await b.close();fs.mkdirSync(path.join(__dirname,'out'),{recursive:true});
execSync(`ffmpeg -y -loglevel error -framerate ${fps} -i ${fd}/%05d.jpg -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p ${path.join(__dirname,'out',name+'-mudo.mp4')}`);
fs.rmSync(fd,{recursive:true,force:true});console.log('ok');})();
