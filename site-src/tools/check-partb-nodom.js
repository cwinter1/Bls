// No-browser gate for the Part B tab: a minimal DOM stub runs partb.js and walks every screen.
// No layout or RTL checks (use check-partb.js with Playwright for those).
// Usage: node site-src/tools/check-partb-nodom.js site/partb.js   (optional STORE=file keeps localStorage between runs)
const fs=require('fs');
const bank=JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','simbank.json'),'utf8'));const tp={};
bank.forEach(q=>{const k=q.c+'|'+q.k;(tp[k]=tp[k]||{id:'T'+Object.keys(tp).length,ch:q.c,title:q.k,src:q.s,items:[{qs:[]}]}).items[0].qs.push({id:q.i,q:q.q,o:q.o,a:q.a,e:q.e,t:q.a.length>1?'multi':'mc'})});
const BLS_DATA={topics:Object.values(tp)};
function el(tag){const e={tagName:tag,children:[],attrs:{},hidden:false,innerHTML:'',textContent:'',className:'',style:{},
 setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},appendChild(c){this.children.push(c);return c},
 insertBefore(c){this.children.push(c);return c},addEventListener(t,f){(this.ls=this.ls||{})[t]=f},querySelectorAll(){return []},querySelector(){return null},closest(){return null},click(){}};return e}
const tabs=el('div'),sim=el('section');sim.parentNode=el('main');const head=el('head');
const byId={'view-sim':sim};
global.document={querySelector:s=>s==='.tabs'?tabs:null,getElementById:id=>byId[id]||null,createElement:el,head,querySelectorAll:()=>[],addEventListener(){}};
const store=process.env.STORE&&fs.existsSync(process.env.STORE)?JSON.parse(fs.readFileSync(process.env.STORE,'utf8')):{};process.on('exit',()=>{if(process.env.STORE)fs.writeFileSync(process.env.STORE,JSON.stringify(store))});global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v}};
global.window={BLS_DATA,addEventListener(){},scrollTo(){}};
new Function('window','document','localStorage',fs.readFileSync(process.argv[2],'utf8'))(global.window,global.document,global.localStorage);
const view=sim.parentNode.children.find(c=>c.attrs&&c.id==='view-partb')||sim.parentNode.children[0];
const tab=tabs.children[0];
function click(act,id){const b={getAttribute:k=>k==='data-pb'?act:k==='data-id'?id:null};view.ls.click({target:{closest:()=>b}})}
// open tab
tabs.ls.click({target:{closest:()=>tab},stopPropagation(){}},true);
const bad=[];const chk=(n)=>{const t=view.innerHTML;if(/undefined|\[object Object\]|NaN/.test(t)||t.length<20)bad.push(n)};
chk('home');
if(!/data-pb="daily"/.test(view.innerHTML))bad.push('no daily button');
// daily run: answer all wrong
click('daily');let n=0,srcShown=0;
while(/data-pb="pick"/.test(view.innerHTML)&&n<30){click('pick','1');chk('daily'+n);if(/class="bsrc">מקור: /.test(view.innerHTML))srcShown++;click('next');n++}
chk('daily-end');
const S1=JSON.parse(store['bls-partb']);
console.log('daily questions',n,'with source',srcShown,'due after',Object.keys(S1.due).length);
click('home');chk('home2');console.log((view.innerHTML.match(/(\d+) שאלות לחזרה היום/)||[])[0]||'no due-today line (expected: due tomorrow)');
// every topic quiz
const ids=[...view.innerHTML.matchAll(/data-pb="quiz" data-id="([^"]+)"/g)].map(x=>x[1]);
const uniq=[...new Set(ids)];let total=0;
for(const id of uniq){click('quiz',id);let k=0;while(/data-pb="pick"/.test(view.innerHTML)&&k<20){click('pick','0');if(!/class="bsrc">/.test(view.innerHTML))bad.push('nosrc '+id+' '+k);click('next');k++;total++}chk('quiz '+id);click('home')}
click('exam');chk('exam');click('home');click('plan');chk('plan');click('home');click('abcde');chk('abcde');click('home');click('xabc');chk('xabc');
console.log('topics',uniq.length,'answered',total,'bad',bad.length,JSON.stringify(bad.slice(0,8)));
process.exit(bad.length?1:0);
