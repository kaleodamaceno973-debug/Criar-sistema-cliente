// uso: node render_video.js video1-dor [fps] [--preview t1,t2,...]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
(async()=>{const name=process.argv[2];const fps=+(process.argv[3]||30);const prevIdx=process.argv.indexOf('--preview');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.join(__dirname,'video',name+'.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
const dur=await p.evaluate(()=>window.DUR);console.log(name,'dur',dur.toFixed(2),'errors',JSON.stringify(errs));
if(prevIdx>0){const ts=process.argv[prevIdx+1].split(',').map(Number);const dir=path.join(__dirname,'prev');fs.mkdirSync(dir,{recursive:true});
 for(const t of ts){await p.evaluate(t=>{window.seek(t)},t);await p.screenshot({path:path.join(dir,`${name}-${t}.jpg`),type:'jpeg',quality:70});}
 await b.close();return;}
const fdir=path.join(__dirname,'frames',name);fs.rmSync(fdir,{recursive:true,force:true});fs.mkdirSync(fdir,{recursive:true});
const N=Math.ceil(dur*fps);
for(let i=0;i<N;i++){await p.evaluate(t=>{window.seek(t)},i/fps);await p.screenshot({path:path.join(fdir,String(i).padStart(5,'0')+'.jpg'),type:'jpeg',quality:92});}
await b.close();
const num={'video1-dor':'criativo-01','video2-desejo':'criativo-02','video3-produto-valor':'criativo-03','video1-organico':'reels-organico'}[name];
const out=path.join(__dirname,'..','08-CRIATIVOS',num,name+'-9x16.mp4');
execSync(`ffmpeg -y -loglevel error -framerate ${fps} -i ${fdir}/%05d.jpg -f lavfi -i anullsrc=r=44100:cl=stereo -shortest -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 64k ${out}`);
fs.rmSync(fdir,{recursive:true,force:true});console.log('ok',out);})();
