// No-browser check of the final-exam tab. Usage: node site-src/tools/check-final-tab.js site/index.html YYYY-MM-DD (a plan day)
const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const bankJs=scripts.find(s=>s.includes('window.BLS_DATA='));
const app=scripts.find(s=>s.includes('var PLAN = ['));
const T=new Date(process.argv[3]+'T09:00:00').getTime();const RD=Date;
global.Date=class extends RD{constructor(...a){a.length?super(...a):super(T)}static now(){return T}};
const els={};function el(id){return els[id]||(els[id]={id,hidden:false,innerHTML:'',textContent:'',attrs:{},setAttribute(k,v){this.attrs[k]=String(v)},getAttribute(k){return this.attrs[k]}})}
let clickH=null;const hashH=[];
global.location={hash:'#final'};
global.window={addEventListener:(t,f)=>{if(t==='hashchange')hashH.push(f)},scrollTo(){},claude:null};
global.document={getElementById:el,querySelectorAll:()=>[],querySelector:()=>({className:''}),addEventListener:(t,f)=>{if(t==='click')clickH=f}};
global.localStorage={getItem:()=>null,setItem(){}};
new Function(bankJs.replace('window.BLS_DATA','window.BLS_DATA'))();
new Function(app)();
const bad=[];const ok=(c,n)=>{if(!c)bad.push(n)};
const root=()=>el('bls-root').innerHTML;
function click(attrs){const t={dataset:attrs};clickH({target:{closest:()=>t}})}
ok(/תוכנית עד 13.01/.test(root()),'plan in final tab');
ok(/מבחנים מסכמים/.test(root()),'mocks card');
ok((root().match(/<details class="card bcard"><summary><h2 style="display:inline">פרק \d/g)||[]).length===5,'5 chapter cards');
ok(el('tab-final').attrs['aria-selected']==='true','final tab selected');
ok(!el('view-bls').hidden,'view shown');
const today=process.argv[3];
console.log('today line:', (root().match(/<div class="bpd[^"]*today[^"]*"><b>[^<]*<\/b><div class="bpa"><p class="bsub"[^>]*>[^<]*/)||['(none today)'])[0].replace(/<[^>]+>/g,' | '));
// topic then back stays in final
click({b:'topic',tid:'i'});ok(/החייאה|מבוא/.test(root()),'topic opens');
click({b:'home'});ok(/מבחנים מסכמים/.test(root()),'back to final home');
// practice tab has no plan
location.hash='#practice';hashH.forEach(f=>f());ok(/תוכנית עד 13.01/.test(root())&&/פרקים 4 ו-5/.test(root())&&/עוד לא נראו במבחן/.test(root()),'old #practice opens the final tab with the extra mocks');ok(!html.includes('id="tab-prac"'),'no practice tab');
location.hash='#final';hashH.forEach(f=>f());ok(/תוכנית עד 13.01/.test(root()),'final again');
// mark the day done
click({b:'plandone',d:today});ok(/לבטל סימון/.test(root()),'mark day');
// start a chapter exam from the tab
click({b:'exam',kind:'ch1'});ok(/שאלה 1 מתוך 28/.test(root()),'chapter 1 exam starts');
click({b:'home'});click({b:'chprac',ch:'3'});ok(/שאלה 1 מתוך 20/.test(root()),'chapter 3 practice starts');
click({b:'home'});click({b:'exam',kind:'all'});ok(/שאלה 1 מתוך 50/.test(root()),'full mock starts');
console.log(bad.length?'FAIL '+bad.join(', '):'all ok');
