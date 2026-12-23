// dựng tấm hình: node xuat.mjs <tên tấm> <file.js[:hàm],...>  → story/dem-dai/ve/<tên>.webp + <tên>.js
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const D=path.dirname(new URL(import.meta.url).pathname), rq=createRequire(path.join(D,'../sinh-nhat/x.js')); const { chromium }=rq('playwright');
const [ten,ds,rong='2048',chat='0.93']=process.argv.slice(2), RA=path.join(D,'../../story/dem-dai/ve/'); fs.mkdirSync(RA,{recursive:true});
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--disable-gpu']}), p=await b.newPage(); p.on('pageerror',e=>console.log('LỖI',e.message)); p.on('console',m=>console.log(m.text()));
await p.goto('about:blank'); const js=[fs.readFileSync(D+'/lo.js','utf8')], ham=[]; for(const f of ds.split(',')){const [a,h]=f.split(':'); js.push(fs.readFileSync(D+'/'+a,'utf8')); if(h)ham.push(h);} await p.addScriptTag({content:js.join('\n')+'\nwindow.__ve=()=>{'+ham.map(h=>h+'();').join('')+'};window.__dong=dong;'});
const r=await p.evaluate(async([rong,chat])=>{__ve();const {cv,vt,X:tl}=__dong(+rong);const u=await new Promise(ok=>cv.toBlob(b=>{const f=new FileReader();f.onload=()=>ok(f.result);f.readAsDataURL(b)},'image/webp',+chat));return{u,vt,w:cv.width,h:cv.height,x:tl}},[rong,chat]);
fs.writeFileSync(RA+ten+'.webp',Buffer.from(r.u.split(',')[1],'base64')); fs.writeFileSync(RA+ten+'.js',`(window.TAM9=window.TAM9||{}).${ten}=${JSON.stringify({w:r.w,h:r.h,x:r.x,v:Date.now()%1e8,m:r.vt})};\n`);
console.log(ten,r.w+'x'+r.h,(fs.statSync(RA+ten+'.webp').size/1024).toFixed(0)+'KB',Object.keys(r.vt).length+' phần'); await b.close();
