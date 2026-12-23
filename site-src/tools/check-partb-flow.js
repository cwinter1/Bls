// No-browser check of the Part B flow: today card, back goes to the screen you came from, done marks,
// and the one save in BLS Study (a fake page database), merged with what the browser already had.
// Usage: node site-src/tools/check-partb-flow.js site/partb.js
const fs=require('fs'),path=require('path');
const bank=JSON.parse(fs.readFileSync(path.join(__dirname,'..','simbank.json'),'utf8'));const tp={};
bank.forEach(q=>{const k=q.c+'|'+q.k;(tp[k]=tp[k]||{id:'T'+Object.keys(tp).length,ch:q.c,title:q.k,src:q.s,items:[{qs:[]}]}).items[0].qs.push({id:q.i,q:q.q,o:q.o,a:q.a,e:q.e,t:q.a.length>1?'multi':'mc'})});
function el(tag){return {tagName:tag,children:[],attrs:{},hidden:false,innerHTML:'',textContent:'',className:'',style:{},
 setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},appendChild(c){this.children.push(c);return c},
 insertBefore(c){this.children.push(c);return c},addEventListener(t,f){(this.ls=this.ls||{})[t]=f},querySelectorAll(){return []},querySelector(){return null},closest(){return null},click(){}}}
const tabs=el('div'),sim=el('section');sim.parentNode=el('main');
global.document={querySelector:s=>s==='.tabs'?tabs:null,getElementById:id=>id==='view-sim'?sim:null,createElement:el,head:el('head'),querySelectorAll:()=>[],addEventListener(){}};
const local={'bls-partb':JSON.stringify({seen:{a1a:1},last:{a1a:1},exams:[{d:'2026-12-22',p:70}],t:1})};
global.localStorage={getItem:k=>local[k]||null,setItem:(k,v)=>{local[k]=v}};
const stored={'settings/partb':{seen:{b1a:2},last:{b1a:0},best:{exam:90},exams:[{d:'2026-12-21',p:90}],done:{'2026-12-21':{'check:trauma':'20:10'}},t:2}};
const subs=[];
const fakeDb={doc:p=>({onSnapshot(fn){subs.push(fn);setTimeout(()=>fn({exists:!!stored[p],data:()=>stored[p]}),0)},
 set(v){stored[p]=JSON.parse(JSON.stringify(v));setTimeout(()=>subs.forEach(f=>f({exists:true,data:()=>stored[p]})),0);return Promise.resolve()}})};
global.window={BLS_DATA:{topics:Object.values(tp)},addEventListener(){},scrollTo(){},claude:{use:async n=>n==='db'?fakeDb:null}};
new Function('window','document','localStorage',fs.readFileSync(process.argv[2],'utf8'))(global.window,global.document,global.localStorage);
const view=sim.parentNode.children[0],tab=tabs.children[0];
function click(act,id){const b={getAttribute:k=>k==='data-pb'?act:k==='data-id'?id:null};view.ls.click({target:{closest:()=>b}})}
const bad=[];const ok=(c,n)=>{if(!c)bad.push(n)};
tabs.ls.click({target:{closest:()=>tab},stopPropagation(){}},true);
setTimeout(()=>{setTimeout(()=>{
  const S=JSON.parse(local['bls-partb']);
  ok(S.seen.a1a&&S.seen.b1a===2,'merge seen');ok(S.exams.length===2,'merge exams');ok(S.best.exam===90,'merge best');
  ok(/נשמרת ב-BLS Study/.test(view.innerHTML),'save line db');
  // plan -> checklist -> done -> back to plan, with a done mark
  click('plan');ok(/תוכנית 10 ימים/.test(view.innerHTML),'plan');
  click('check','patient');ok(/סיימתי/.test(view.innerHTML),'check done button');
  click('checkdone');ok(/תוכנית 10 ימים/.test(view.innerHTML),'back to plan after done');
  const d=new Date(),day=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
  ok(((JSON.parse(local['bls-partb']).done||{})[day]||{})['check:patient'],'done mark saved');
  // quiz from plan, finish, back returns to plan
  click('quiz',[...view.innerHTML.matchAll(/data-pb="quiz" data-id="([^"]+)"/g)].map(x=>x[1])[0]||'resp');
  let k=0;while(/data-pb="pick"/.test(view.innerHTML)&&k<20){click('pick','0');click('next');k++}
  click('back');ok(/תוכנית 10 ימים/.test(view.innerHTML),'back to plan after quiz');
  click('back');ok(/<h2>סט יומי מעורב<\/h2>/.test(view.innerHTML)&&/ההתקדמות שלי/.test(view.innerHTML),'back to home');
  ok(!/undefined|NaN|\[object Object\]/.test(view.innerHTML),'no undefined');
  setTimeout(()=>{ok(stored['settings/partb'].done&&stored['settings/partb'].done[day],'database has today');
    console.log('answered',k,'today card',/היום: /.test(view.innerHTML)?'shown':'no plan day today','bad',bad.length,JSON.stringify(bad));
    process.exit(bad.length?1:0)},800);
},20)},20);
