const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();
const c0=await b.newContext();const p0=await c0.newPage();await p0.route(/^https?:/,r=>r.abort());await p0.goto('file:///tmp/out/index.html');await p0.waitForTimeout(300);
const seed=await p0.evaluate(()=>{const BD=window.BLS_DATA;const ids=ch=>{const o=[];BD.topics.filter(t=>t.ch===ch).forEach(t=>t.items.forEach(i=>i.qs.forEach(q=>o.push(q.id))));return o;};
 const c4=ids(4),c5=ids(5);const old4=[];for(let i=1;i<=3;i++)for(const l of 'abcdefgh')old4.push('O'+i+l);
 return {keep4:c4.slice(0,36),base4:old4.concat(c4.slice(0,36)),base5:c5.slice(0,60)};});
let ok=0;for(let n=0;n<4;n++){
const ctx=await b.newContext();await ctx.addInitScript(s=>{if(!localStorage.getItem('wpd-bls'))localStorage.setItem('wpd-bls',JSON.stringify({topics:{},exams:[],partbBase:{4:s.base4,5:s.base5}}))},seed);
const p=await ctx.newPage();await p.route(/^https?:/,r=>r.abort());await p.goto('file:///tmp/out/index.html');await p.waitForTimeout(700);
const pb=(await p.evaluate(()=>JSON.parse(localStorage.getItem('wpd-bls')))).partbBase||{};
const good=pb[4]&&pb[4].length===60&&pb[5].length===60&&seed.keep4.every(id=>pb[4].includes(id))&&!pb[4].some(id=>/^O/.test(id))&&JSON.stringify(pb[5])===JSON.stringify(seed.base5)&&new Set(pb[4]).size===60;
console.log('run',n,good);if(good)ok++;await ctx.close();}
console.log('ok',ok,'/4');await b.close()})();
