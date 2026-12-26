// No-browser check of the daily mixed test in the final-exam tab. Usage: node site-src/tools/check-daily-test.js site/index.html
const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const bankJs=scripts.find(s=>s.includes('window.BLS_DATA='));
const app=scripts.find(s=>s.includes('var PLAN = ['));
let T=new Date('2026-12-26T09:00:00').getTime();const RD=Date;
global.Date=class extends RD{constructor(...a){a.length?super(...a):super(T)}static now(){return T}};
const els={};function el(id){return els[id]||(els[id]={id,hidden:false,innerHTML:'',textContent:'',attrs:{},setAttribute(k,v){this.attrs[k]=String(v)},getAttribute(k){return this.attrs[k]}})}
let clickH=null;const hashH=[];const store={};
global.location={hash:'#final'};
global.window={addEventListener:(t,f)=>{if(t==='hashchange')hashH.push(f)},scrollTo(){},claude:null};
global.document={getElementById:el,querySelectorAll:()=>[],querySelector:()=>({className:''}),addEventListener:(t,f)=>{if(t==='click')clickH=f}};
global.localStorage={getItem:k=>store[k]||null,setItem(k,v){store[k]=v}};
new Function(bankJs)();
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const byText={};const chOf={};
window.BLS_DATA.topics.forEach(t=>t.items.forEach(i=>i.qs.forEach(q=>{byText[esc(q.q)]=q;chOf[q.id]=t.ch})));
new Function(app)();
const bad=[];const ok=(c,n)=>{if(!c)bad.push(n)};
const root=()=>el('bls-root').innerHTML;
function click(attrs){const t={dataset:attrs};clickH({target:{closest:()=>t}})}
ok(/מבחן יומי: כל 5 הפרקים/.test(root())&&/עוד לא נעשה היום/.test(root()),'daily card first in final tab, not done yet');
ok(root().indexOf('מבחן יומי: כל 5 הפרקים')<root().indexOf('תוכנית עד 13.01'),'daily card above the plan');
// run a test: answer right except `wrongN` questions; returns the ids asked
function run(wrongN){
  click({b:'daily'});
  const ids=[];const per={};let left=wrongN;
  for(let k=0;k<30;k++){
    const r=root();
    ok(r.includes('שאלה '+(k+1)+' מתוך 30'),'question '+(k+1)+' shown');
    const qt=(r.match(/<p class="bq">([\s\S]*?)<\/p>/)||[])[1];const q=byText[qt];
    if(!q){bad.push('question not in bank');return ids}
    ok(r.includes('· פרק '+chOf[q.id]),'chapter on question');
    ids.push(q.id);per[chOf[q.id]]=(per[chOf[q.id]]||0)+1;
    const canMiss=q.o.some((_,i)=>!q.a.includes(i));const wrong=canMiss&&left>0;if(wrong)left--;
    let picks=q.a.slice();
    if(wrong){const o=q.o.map((_,i)=>i).find(i=>!q.a.includes(i));picks=[o]}
    if(q.t==='multi'){picks.forEach(i=>click({b:'pick',i:String(i)}));click({b:'check'})}else click({b:'pick',i:String(picks[0])});
    const f=root();
    ok(f.includes(wrong?'לא נכון.':'נכון.'),'right/wrong shown');
    ok(f.includes('<p class="bexp">'+esc(q.e)+'</p>'),'explanation shown');
    if(wrong){ok(f.includes('<b>התשובה שלך:</b> '+esc(q.o[picks[0]]))&&f.includes('<b>התשובה הנכונה:</b> '+q.a.map(i=>esc(q.o[i])).join(' | ')),'wrong: your answer and the right one shown');ok(f.includes('class="bopt bad sel"'),'wrong pick marked')}
    else ok(!f.includes('התשובה שלך:'),'right: no pick line');
    ok(/data-sl="[^"]+">הצג שק/.test(f),'slide button shown');
    click({b:'nextq'});
  }
  ok(new Set(ids).size===30,'30 different questions');
  return {ids,per};
}
const a=run(8);
ok(JSON.stringify(a.per)===JSON.stringify({1:5,2:6,3:6,4:6,5:7}),'split 5/6/6/6/7 got '+JSON.stringify(a.per));
ok((root().match(/<b>התשובה שלך:<\/b>/g)||[]).length===8,'result list shows your 8 wrong answers');
ok(/73%\. עוד לא/.test(root())&&/לפי פרק, החלש ראשון/.test(root())&&/טעויות לחזרה \(8\)/.test(root())&&/data-b="daily">מבחן יומי נוסף/.test(root()),'fail result with chapters and mistakes');
click({b:'home'});
ok(/היום: 73%\. צריך 85%/.test(root())&&/איפה להשתפר קודם/.test(root()),'card shows today attempt and chapter table');
const b=run(2);
ok(b.ids.every(id=>!a.ids.includes(id)),'second test has only new questions');
ok(/93%\. עברת\. היום נחשב בוצע/.test(root()),'pass result');
click({b:'home'});
ok(/✓ עברת היום \(93%\)/.test(root())&&/רצף של 1 יום/.test(root())&&/עוד מבחן יומי/.test(root()),'card shows passed');
ok(/26\.12 · יום חופש · ✓ מבחן יומי/.test(root()),'plan day shows the daily mark');
ok(/ניסיונות קודמים[\s\S]*מבחן יומי: כל הפרקים[\s\S]*93%<\/strong><em>עבר/.test(root())&&/73%<\/strong><em>לא עבר/.test(root()),'history uses 85% for daily');
ok(/מבחן טעויות \(/.test(root()),'mistakes go to the mistakes exam');
// next day: streak 2, not done yet
T=new Date('2026-12-27T09:00:00').getTime();click({b:'home'});
ok(/עוד לא נעשה היום/.test(root())&&/רצף של 1 יום/.test(root()),'next day open, streak kept');
run(0);click({b:'home'});ok(/רצף של 2 ימים/.test(root()),'streak 2');
location.hash='#study';hashH.forEach(f=>f());ok(/✓ מבחן יומי/.test(root()),'today chip in study tab');
setTimeout(()=>{const sv=JSON.parse(store['wpd-bls']||'{}');ok(sv.days&&sv.days['2026-12-26'].daily&&sv.exams.filter(e=>e.k==='daily').length===3&&sv.exams[0].c,'saved with chapter results');
console.log(bad.length?'FAIL '+[...new Set(bad)].join(', '):'all ok')},700);
