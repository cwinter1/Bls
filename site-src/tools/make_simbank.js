// Regenerates simbank.json (question bank for the simulator) from the built study page.
// Usage: python3 build.py && node tools/make_simbank.js
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.resolve(__dirname,'../../site/index.html'));
const d=await p.evaluate(()=>window.BLS_DATA);
const out=[];
d.topics.forEach(t=>t.items.forEach(i=>i.qs.forEach(q=>{
 if(!q.e||!q.a||!q.o)return;
 const o={i:String(q.id),c:t.ch,k:t.title,q:q.q,o:q.o,a:q.a,e:q.e,s:t.src};
 if(q.a.length>1)o.n=q.a.length;out.push(o)})));
fs.writeFileSync(path.resolve(__dirname,'../simbank.json'),JSON.stringify(out));
console.log(out.length,'questions');await b.close()})();
