/* Case simulator (field scenarios), the one copy for the site and the artifact.
   Cases come from site-src/cases.json as window.BLS_CASES (build.py); each question has its slide (s, sl, ev).
   The picture next to a question is its first slide. Mounted in #sim-host when the tab opens (window.__simStart). */
var SIMCSS="\n:host{display:block;--bg:#f3f6f7;--panel:#fff;--panel2:#e9eff1;--fg:#12242b;--mut:#587079;--line:#cfdadd;--ac:#d6411f;--acfg:#fff;--ok:#12805c;--okbg:#dcf3ea;--bad:#b3261e;--badbg:#fbe3e0;--mid:#8a5a00;--midbg:#fcefcf;--mon:#0b1418;--monfg:#67e8a5;--monmut:#7aa0a8;--scene1:#cfe3ea;--scene2:#e8f0f2}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=\"light\"])){--bg:#0b1418;--panel:#122128;--panel2:#18303a;--fg:#e8f1f3;--mut:#8fb0b8;--line:#25404a;--ac:#ff6b4a;--acfg:#1a0a05;--ok:#3ecf8e;--okbg:#103a2b;--bad:#ff7a70;--badbg:#42191a;--mid:#f2c14e;--midbg:#3b2f10;--mon:#050c0f;--monfg:#67e8a5;--monmut:#6d939b;--scene1:#16313b;--scene2:#0f232a;color-scheme:dark}}\n:host([data-theme=\"dark\"]){--bg:#0b1418;--panel:#122128;--panel2:#18303a;--fg:#e8f1f3;--mut:#8fb0b8;--line:#25404a;--ac:#ff6b4a;--acfg:#1a0a05;--ok:#3ecf8e;--okbg:#103a2b;--bad:#ff7a70;--badbg:#42191a;--mid:#f2c14e;--midbg:#3b2f10;--mon:#050c0f;--monfg:#67e8a5;--monmut:#6d939b;--scene1:#16313b;--scene2:#0f232a;color-scheme:dark}\n*{box-sizing:border-box}\n.simroot{background:var(--bg);color:var(--fg);font:16px/1.55 Heebo,system-ui,sans-serif;padding:14px 0 30px;border-radius:14px}\n.wrap{max-width:1080px;margin:0 auto}\nh1,h2,h3{margin:0;text-wrap:balance;line-height:1.2}\nbutton{font:inherit;color:inherit;cursor:pointer}\n.top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}\n.brand{font-weight:800;font-size:1.15rem;display:flex;align-items:center;gap:8px}\n.brand i{width:12px;height:12px;border-radius:50%;background:var(--ac);display:inline-block;box-shadow:0 0 0 4px color-mix(in srgb,var(--ac) 25%,transparent)}\n.sp{flex:1}\n.chip{background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:.85rem;color:var(--mut);font-variant-numeric:tabular-nums}\n.chip b{color:var(--fg)}\n.btn{background:var(--ac);color:var(--acfg);border:0;border-radius:12px;padding:12px 20px;font-weight:700;min-height:44px}\n.btn.ghost{background:var(--panel);color:var(--fg);border:1px solid var(--line)}\n.btn[disabled]{opacity:.4;cursor:default}\n.hero{padding:22px 0 8px}\n.hero h1{font-size:clamp(1.6rem,4.5vw,2.5rem);font-weight:800}\n.hero p{color:var(--mut);max-width:62ch;margin:10px 0 0}\n.how{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:18px 0}\n.how div{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:.92rem}\n.how b{display:block;color:var(--ac);margin-bottom:2px}\n.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:6px}\n.card{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:8px;text-align:right}\n.card .n{font-family:'JetBrains Mono',monospace;font-size:2rem;font-weight:700;color:var(--ac)}\n.card h3{font-size:1.15rem}\n.card p{margin:0;color:var(--mut);font-size:.9rem}\n.card .best{font-size:.85rem;color:var(--mut)}\n.game{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}\n@media(max-width:820px){.game{grid-template-columns:minmax(0,1fr)}}\n.col{display:flex;flex-direction:column;gap:12px;min-width:0}\n.box{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:14px;min-width:0}\n.scene{border-radius:16px;overflow:hidden;border:1px solid var(--line);background:var(--scene2);position:relative}\n.scene svg{display:block;width:100%;height:auto}\n.story{font-size:.95rem}\n.story small{color:var(--mut);display:block;margin-bottom:2px}\n.mon{background:var(--mon);border-radius:16px;padding:12px;border:1px solid #1c3a43}\n.mon .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;direction:ltr}\n.mon .cell{background:#08171c;border-radius:10px;padding:6px 4px;text-align:center;min-width:0}\n.mon .cell small{display:block;color:var(--monmut);font-size:.68rem;letter-spacing:.04em}\n.mon .cell .v{font-family:'JetBrains Mono',monospace;font-weight:700;font-size:1.25rem;color:var(--monfg);min-height:1.7em;display:flex;align-items:center;justify-content:center;overflow-wrap:anywhere}\n.mon .cell .v.t{font-size:.78rem;font-family:Heebo,sans-serif;line-height:1.25}\n.mon .cell .v.off{color:#2c4a52}\n.mon .cell .v.flash{animation:fl .7s}\n@keyframes fl{0%{background:#67e8a533}100%{background:transparent}}\n.mon .cell .d{font-size:.62rem;color:var(--monmut);min-height:1.1em;direction:rtl}\n.mon .cell .u{font-size:.6rem;color:var(--monmut)}\n.tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}\n.tool{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:9px 6px;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:.82rem;font-weight:600;min-height:62px}\n.tool svg{width:22px;height:22px}\n.tool.done{background:var(--okbg);border-color:var(--ok);color:var(--ok)}\n.log{display:flex;flex-direction:column;gap:6px;font-size:.9rem;max-height:210px;overflow:auto}\n.log div{border-inline-start:3px solid var(--ac);padding:2px 10px;background:var(--panel2);border-radius:6px}\n.log b{font-weight:700}\n.log .empty{border:0;background:none;color:var(--mut);padding:0}\n.qh{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px}\n.tag{font-size:.75rem;border-radius:999px;padding:2px 10px;background:var(--panel2);color:var(--mut);font-weight:600}\n.tag.ac{background:color-mix(in srgb,var(--ac) 18%,transparent);color:var(--ac)}\n.q{font-size:1.12rem;font-weight:700;margin:4px 0 12px}\n.opts{display:flex;flex-direction:column;gap:8px}\n.opt{display:flex;gap:10px;align-items:flex-start;text-align:right;background:var(--panel2);border:2px solid transparent;border-radius:12px;padding:12px;width:100%;min-height:48px}\n.opt .m{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid var(--mut);margin-top:1px}\n.opt.multi .m{border-radius:6px}\n.opt.sel{border-color:var(--ac)}\n.opt.sel .m{background:var(--ac);border-color:var(--ac)}\n.opt.ok{background:var(--okbg);border-color:var(--ok)}\n.opt.bad{background:var(--badbg);border-color:var(--bad)}\n.opt.miss{border-color:var(--ok);border-style:dashed}\n.fb{margin-top:12px;border-radius:12px;padding:12px 14px;font-size:.95rem}\n.fb.ok{background:var(--okbg)}.fb.mid{background:var(--midbg)}.fb.bad{background:var(--badbg)}\n.fb h3{font-size:1rem;margin-bottom:4px}\n.fb small{display:block;color:var(--mut);margin-top:6px}\n.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}\n.prog{height:6px;background:var(--panel2);border-radius:99px;overflow:hidden}\n.prog i{display:block;height:100%;background:var(--ac);transition:width .3s}\n.big{display:flex;gap:18px;flex-wrap:wrap;align-items:center;margin:8px 0 18px}\n.score{background:var(--panel);border:2px solid var(--ac);border-radius:20px;padding:16px 26px;text-align:center}\n.score .num{font-family:'JetBrains Mono',monospace;font-size:3.2rem;font-weight:700;line-height:1}\n.score .num span{font-size:1.2rem;color:var(--mut)}\n.tblw{overflow-x:auto;border:1px solid var(--line);border-radius:16px;background:var(--panel)}\ntable{border-collapse:collapse;width:100%;min-width:480px}\nth,td{padding:10px 12px;text-align:right;border-bottom:1px solid var(--line);font-size:.92rem}\nth{color:var(--mut);font-weight:600;font-size:.8rem}\ntr:last-child td{border-bottom:0}\n.st{border-radius:8px;padding:2px 10px;font-weight:700;font-size:.78rem;white-space:nowrap}\n.st.ok{background:var(--okbg);color:var(--ok)}.st.mid{background:var(--midbg);color:var(--mid)}.st.bad{background:var(--badbg);color:var(--bad)}\n.pts{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;margin:8px 0 18px}\n.pts>div{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:.9rem}\n.pts>div>b{display:block;color:var(--ac);margin-bottom:3px;font-size:.88rem}\n.hint{color:var(--mut);font-size:.85rem}\nbdi{unicode-bidi:isolate}\n.share{margin-top:18px;background:var(--panel);border:1px dashed var(--line);border-radius:14px;padding:12px 14px;font-size:.9rem;color:var(--mut)}\n\n.case{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:14px;align-items:start}\n@media(max-width:760px){.case{grid-template-columns:minmax(0,1fr)}}\n.pic{border-radius:14px;overflow:hidden;border:1px solid var(--line);background:#fff;display:flex;align-items:center;justify-content:center;min-height:160px}\n.pic img{display:block;width:100%;max-height:320px;object-fit:contain}\n.cn{font-size:.8rem;color:var(--mut)}\n.story{font-size:1.02rem;margin:2px 0 10px;font-weight:600}\n.facts{display:flex;flex-direction:column;gap:6px;font-size:.92rem}\n.facts div{border-inline-start:3px solid var(--ac);padding:3px 10px;background:var(--panel2);border-radius:6px}\n.mon{margin-top:12px}\n.stack{display:flex;flex-direction:column;gap:14px}\n.timer{display:flex;align-items:center;gap:10px;margin-bottom:10px}\n.timer .bar{flex:1;height:8px;border-radius:99px;background:var(--panel2);overflow:hidden}\n.timer .bar i{display:block;height:100%;background:var(--ok);width:100%}\n.timer .bar i.low{background:var(--bad)}\n.timer b{font-family:'JetBrains Mono',monospace;font-size:1.1rem;min-width:2.4ch;text-align:center}\n@media(max-width:480px){.mon .cell .v{font-size:.95rem}.mon .grid{gap:4px}}\n.tp{display:grid;grid-template-columns:minmax(0,1fr) 70px;gap:6px 10px;align-items:center;font-size:.9rem;padding:8px 0;border-bottom:1px solid var(--line)}\n.tp .bar{grid-column:1/-1;height:8px;border-radius:99px;background:var(--panel2);overflow:hidden}\n.tp .bar i{display:block;height:100%;background:var(--ok)}\n.tp .bar i.w{background:var(--bad)}.tp .bar i.m{background:var(--mid)}\n.tp b{font-family:'JetBrains Mono',monospace;text-align:left;direction:ltr}\n.tp small{color:var(--mut)}\n.ev{margin-top:8px;font-size:.85rem;color:var(--mut);border-inline-start:3px solid var(--line);padding:2px 10px}\n.ev.no{border-color:var(--mid);color:var(--mid)}\n.hist{display:flex;gap:6px;align-items:flex-end;height:70px;margin:8px 0 14px}\n.hist span{flex:1;background:var(--ac);border-radius:4px 4px 0 0;min-height:3px;position:relative}\n.sub{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}\n\n.slb{font:inherit;font-size:12px;padding:2px 10px;margin-inline-start:6px;border:1px solid currentColor;border-radius:999px;background:none;color:inherit;cursor:pointer}\n";
window.__simStart=function(){if(window.__simInit)return;
(function(){
"use strict";
var DATA=window.BLS_CASES.map(function(c){return c.cases});

var LIMIT=90;
var CHN=window.BLS_CASES.map(function(c){return {n:c.n,t:c.t,s:c.s}});
var TOPICS=[["תפקיד החובש וגבולות סמכות", "מקצועיות, אתיקה וסודיות", "טרמינולוגיה רפואית", "ראשי תיבות ומונחי תנוחה ומיקום", "דרכי נשימה עליונות ותחתונות", "מנגנון הנשימה ודיפוזיה", "מבנה הלב ומסתמים", "מחזור הדם וכלי הדם", "מערכת הולכה חשמלית", "הדם ורכיביו", "בטיחות והערכה ראשונית בהחייאה", "סדר פעולות ודיווח (CAB)", "עיסויים במבוגר", "החלפת מעסה ורצף עיסויים", "נתיב אוויר והנשמות", "דפיברילטור: מושגים וחוק", "דפיברילטור: בטיחות והפעלה", "החייאה בזוג וציוד (D-CAB)", "מנתב אוויר (AW)", "סקשן ומפוח הנשמה", "מיכל חמצן", "החייאת תינוק", "החייאת ילד והבדלים", "דפיברילטור בילדים ותינוקות", "חנק: זיהוי", "חנק: טיפול במבוגר ובילד", "חנק בתינוק", "עבודה מול המוקד והזנקה", "אי התחלת והפסקת החייאה", "טיפול לאחר החייאה (ROSC)"], ["יחס למטופל וסודיות", "רושם סביבתי ורמזים", "מלכודות באנמנזה", "שאלות פתוחות ותשאול עדים", "קצב נשימה ומאפייניה", "סטורציה וגורמים משבשים", "חמצן וסיוע נשימתי", "הערכת C/D/E והפשטה", "דחיפות פינוי והזמנת ALS", "גישה לחסר הכרה נושם", "פרכוס: סוגים ושלבים", "טיפול בפרכוס", "סטטוס אפילפטיקוס", "פרכוס חום בילדים", "עילפון", "עילפון מול פרכוס", "אירוע מוחי ו-FAST", "אירוע מוחי חולף (TIA)", "היפוגליקמיה", "היפרגליקמיה ו-DKA", "סוכרת: משאבה וגלוקומטר", "הרעלות ומינון יתר", "הרעלת CO וציאניד", "אסתמה", "COPD", "היפרוונטילציה ומצוקה נשימתית", "אנאפילקסיס: זיהוי", "אדרנלין: מינון ומקום", "תעוקת חזה ואוטם", "אספירין, אי ספיקה ובצקת ריאות"], ["קינמטיקה ומכניזם פגיעה", "תאונות אופנוע והולכי רגל", "נפילה, פגיעות חודרות וקהות ופיצוץ", "PHTLS שעת הזהב וגלי תמותה", "סבב ראשוני X-ABCDE", "דחיפות פינוי, בטיחות וסבב שניוני", "הלם: פרפוזיה ושלבים", "סוגי הלם", "הלם תת נפחי ודימום פנימי", "עצירת דימום: לחץ ישיר ופקינג", "חוסם עורקים והמרה", "אלתורים נקודות לחיצה וקטיעות", "אנטומיה ופגיעות ראש", "לחץ תוך גולגולתי וזעזוע מוח", "נתיב אוויר, קסדה וצווארון", "שברי צלעות וחזה מרפרף", "חזה אוויר וחזה דם", "טמפונדה וחבישת חזה", "פגיעות בטן ויציאת איברים", "שברים ופריקות", "עקרונות קיבוע וסד SAM", "עמוד שדרה: פגיעות וסימנים", "קיבוע לוח גב", "חילוץ מרכב", "פצעים וחבישות", "כוויות ושאיפת עשן", "טביעה והתחשמלות", "פגיעות חום וקור", "נשיכות, נחשים ועקרבים", "בעלי חיים ימיים ועקיצות"],[],[],[]];
var NC=10;
var FACTS=[['env','זירה'],['ask','אנמנזה'],['avpu','הכרה'],['aw','נתיב אוויר'],['skin','עור'],['pup','אישונים']];
var HOST=document.getElementById('sim-host');var SR=HOST.attachShadow({mode:'open'});if(window.blsSlideFix)SR.addEventListener('error',window.blsSlideFix,true);SR.innerHTML='<style>'+SIMCSS+'</style><div class="simroot"><div class="wrap" id="app"></div></div>';var $=function(s,r){return (r||SR).querySelector(s)};function syncTheme(){var t=document.documentElement.getAttribute('data-theme');if(t)HOST.setAttribute('data-theme',t);else HOST.removeAttribute('data-theme')}syncTheme();try{new MutationObserver(syncTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})}catch(e){}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bd(s){return esc(s).replace(/(\d+(?:-\d+)+)/g,'<bdi>$1</bdi>')}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function fmt(t){var m=Math.floor(t/60),s=t%60;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function jget(k,d){try{var v=JSON.parse(lsGet(k));return v==null?d:v}catch(e){return d}}
function qid(q){var s=q.q,h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)}
function stats(n){return jget('sim_st_'+n,{})}
function tpst(n){return jget('sim_tp_'+n,{})}
function hist(n){return jget('sim_hist_'+n,[])}
function poolInfo(ch){var st=stats(CHN[ch].n),un=0,wr=0,tot=0;DATA[ch].forEach(function(c){c.qs.forEach(function(q){tot++;var s=st[qid(q)];if(!s)un++;else if(!s[1])wr++})});return {tot:tot,un:un,wr:wr}}
function pick(ch){var st=stats(CHN[ch].n),pool=DATA[ch],N=Math.min(NC,pool.length);
 var info=pool.map(function(c,i){var u=0,w=0;c.qs.forEach(function(q){var s=st[qid(q)];if(!s)u++;else if(!s[1])w++});return {i:i,u:u,w:w,r:Math.random()}});
 var chosen=[];function take(list,k){list.forEach(function(x){if(k>0&&chosen.indexOf(x.i)<0){chosen.push(x.i);k--}})}
 var U=info.filter(function(x){return x.u>0}).sort(function(a,b){return (b.u+b.r)-(a.u+a.r)});
 var W=info.filter(function(x){return x.w>0}).sort(function(a,b){return (b.w+b.r)-(a.w+a.r)});
 var nw=W.length?Math.min(W.length,Math.round(N*0.4)):0;
 take(W,nw);take(U,N-chosen.length);take(W,N-chosen.length);
 take(info.slice().sort(function(a,b){return a.r-b.r}),N-chosen.length);
 return shuf(chosen)}
var S={};var app=$('#app');
function best(n){var v=lsGet('sim_best_'+n);return v?+v:null}
function stopTimers(){if(S.timer){clearInterval(S.timer);S.timer=null}if(S.qt){clearInterval(S.qt);S.qt=null}}
function render(){if(S.view==='prog')prog();else if(S.view==='play')play();else if(S.view==='sum')sum();else home();window.scrollTo(0,0)}
function topbar(extra){return '<div class="top"><div class="brand"><i></i>סימולטור חובש</div><div class="sp"></div>'+(extra||'')+'</div>'}
function home(){
 stopTimers();S={view:'home'};
 var h=topbar('')+'<div class="hero"><h1>תרגול מצבים בשטח, כמו באירוע אמיתי</h1><p>קוראים את המקרה, רואים את הממצאים והמדדים של המטופל, ויש לך עד '+LIMIT+' שניות להחליט על כל שאלה. בכל תרגול 10 מקרים נבחרים מתוך מאגר, 3 שאלות בכל מקרה, 30 שאלות וציון מתוך 100. מקרים שלא ראית ושטעית בהם מופיעים קודם. התמונות לקוחות ממצגות הקורס.</p></div><div class="cards">';
 CHN.forEach(function(c,i){var b=best(c.n),p=poolInfo(i);h+='<button class="card" data-ch="'+i+'"><div class="n">'+c.n+'</div><h3>'+c.t+'</h3><p>'+c.s+'</p><div class="best">'+(b!==null?'שיא: <b>'+b+'</b> מתוך 100':'עדיין לא תורגל')+'</div><div class="best">מאגר: <b>'+p.tot+'</b> שאלות · לא נראו: <b>'+p.un+'</b> · לחזרה: <b>'+p.wr+'</b></div><span class="btn" style="text-align:center">התחל תרגול</span></button>'});
 h+='</div><div class="row"><button class="btn ghost" id="prg">התקדמות לפי נושא</button></div><div class="share">התרגול נועד ללימוד ואינו תחליף להנחיות הארגון והמדריך. התקדמות נשמרת בדפדפן הזה בלבד.</div>';
 app.innerHTML=h;
 $('#prg').onclick=function(){S={view:'prog',ch:1};render()};
 app.querySelectorAll('[data-ch]').forEach(function(b){b.onclick=function(){start(+b.getAttribute('data-ch'))}})}
function prog(){
 var ch=S.ch,n=CHN[ch].n,h=topbar('<button class="btn ghost" id="hm" style="min-height:38px;padding:6px 14px">לתפריט</button>');
 h+='<h1 style="font-size:1.5rem;margin:6px 0">התקדמות: '+CHN[ch].t+'</h1><div class="sub">'+CHN.map(function(c,i){return '<button class="btn '+(i===ch?'':'ghost')+'" data-pc="'+i+'" style="min-height:38px;padding:6px 14px">פרק '+c.n+'</button>'}).join('')+'</div>';
 var hs=hist(n);
 if(hs.length){h+='<h2 style="font-size:1.05rem;margin:14px 0 4px">ציונים לאורך זמן ('+hs.length+' תרגולים)</h2><div class="hist">'+hs.slice(-20).map(function(x){return '<span title="'+x.s+'" style="height:'+Math.max(4,x.s*0.7)+'px"></span>'}).join('')+'</div><div class="hint">אחרון: <b>'+hs[hs.length-1].s+'</b> · ממוצע: <b>'+Math.round(hs.reduce(function(a,x){return a+x.s},0)/hs.length)+'</b></div>'}
 var tp=tpst(n),T=TOPICS[ch];
 if(!T||!T.length)h+='<div class="share">במאגר של פרק זה אין עדיין חלוקה לנושאים (10 מקרים). פרק 2 כולל 30 נושאים.</div>';
 else{h+='<h2 style="font-size:1.05rem;margin:16px 0 4px">דיוק לפי נושא</h2><div class="hint">נושאים חלשים מופיעים ראשונים. ירוק 80% ומעלה, כתום 50-79%, אדום מתחת ל-50%.</div>';
  var rows=T.map(function(nm,i){var r=tp[i+1]||[0,0];return {nm:nm,r:r[0],t:r[1],p:r[1]?r[0]/r[1]:-1}});
  rows.sort(function(a,b){var x=a.t?a.p:2,y=b.t?b.p:2;return x-y});
  h+=rows.map(function(x){var pc=x.t?Math.round(x.p*100):0;return '<div class="tp"><span>'+esc(x.nm)+' <small>'+(x.t?x.t+' שאלות':'עוד לא תורגל')+'</small></span><b>'+(x.t?pc+'%':'—')+'</b><div class="bar"><i class="'+(x.t&&pc<50?'w':x.t&&pc<80?'m':'')+'" style="width:'+pc+'%"></i></div></div>'}).join('')}
 h+='<div class="row"><button class="btn ghost" id="rst">איפוס התקדמות בפרק זה</button></div><div id="rstmsg" class="hint"></div>';
 app.innerHTML=h;
 $('#hm').onclick=home;
 app.querySelectorAll('[data-pc]').forEach(function(b){b.onclick=function(){S={view:'prog',ch:+b.getAttribute('data-pc')};render()}});
 var armed=false;$('#rst').onclick=function(){if(!armed){armed=true;$('#rst').textContent='ללחוץ שוב לאישור איפוס';return}lsSet('sim_st_'+n,'{}');lsSet('sim_tp_'+n,'{}');lsSet('sim_hist_'+n,'[]');lsSet('sim_best_'+n,'');S={view:'prog',ch:ch};render()}}
function start(ch){
 stopTimers();S={view:'play',ch:ch,ci:0,qi:0,t0:Date.now(),tt:0,res:[],qn:0,cases:pick(ch)};
 S.timer=setInterval(function(){S.tt=Math.floor((Date.now()-S.t0)/1000);var e=$('#tm');if(e)e.textContent=fmt(S.tt)},500);
 loadQ();render()}
function curCase(){return DATA[S.ch][S.cases[S.ci]]}
function curQ(){return curCase().qs[S.qi]}
function qIndex(){return S.ci*3+S.qi}
function loadQ(){var q=curQ();S.done=false;S.sel=[];S.fb=null;S.left=LIMIT;S.qs=Date.now();
 var idx=[];for(var i=0;i<q.o.length;i++)idx.push(i);S.order=shuf(idx)}
function total(){return S.res.reduce(function(a,r){return a+r.p},0)}
function caseScore(i){var p=S.res.filter(function(x){return x.ci===i}).reduce(function(a,x){return a+x.p},0);return Math.round(p/3*100)/10}
function monCells(f){
 var np=String(f.pulse||'').indexOf('לא מורגש')===0;
 var keys=[['br','נשימות','/דקה'],['spo2','סטורציה','%'],['pulse','דופק','bpm'],['bp','לחץ דם','mmHg'],['glu','סוכר','mg/dL']];
 return keys.map(function(k){var raw=f[k[0]],v='—',d='';
  if(raw!==undefined){var p=String(raw).split('|');v=p[0];d=p[1]||'';if(k[0]==='spo2')v=v.replace('%','')}
  else if(np&&k[0]!=='br'&&k[0]!=='pulse'){v='—';d='אין קריאה'}
  else{d='לא נמדד'}
  return '<div class="cell"><small>'+k[1]+'</small><div class="v'+(v.length>7?' t':'')+'">'+esc(v)+'</div><div class="d">'+esc(d)+'</div><div class="u">'+k[2]+'</div></div>'}).join('')}
function play(){
 var c=curCase(),q=curQ(),f=c.f,n=qIndex()+1;
 var h=topbar('<span class="chip">שאלה <b>'+n+'</b>/30</span><span class="chip">ניקוד <b>'+Math.round(total()/3*10)+'</b>/100</span><span class="chip">⏱ <b id="tm">'+fmt(S.tt)+'</b></span><button class="btn ghost" id="quit" style="min-height:38px;padding:6px 14px">יציאה</button>');
 h+='<div class="prog" style="margin-bottom:14px"><i style="width:'+((n-1)/30*100)+'%"></i></div><div class="stack">';
 var im=(function(q){return q&&q.sl&&q.sl[0]?'slides/'+q.sl[0]+'.jpg':''})(DATA[S.ch][S.cases[S.ci]].qs[S.qi]);
 h+='<div class="box"><div class="case"><div class="pic">'+(im?'<img alt="" src="'+im+'">':'')+'</div><div><div class="cn">מקרה '+(S.ci+1)+' מתוך 10 · '+esc(c.title)+'</div><div class="story">'+esc(c.scene)+'</div><div class="facts">'+
  FACTS.filter(function(x){return f[x[0]]}).map(function(x){return '<div><b>'+x[1]+':</b> '+esc(f[x[0]])+'</div>'}).join('')+'</div></div></div>'+
  '<div class="mon"><div class="grid">'+monCells(f)+'</div></div></div>';
 h+='<div class="box" id="qbox">'+qHtml(q)+'</div></div>';
 app.innerHTML=h;
 $('#quit').onclick=function(){stopTimers();home()};
 bindQ();startQT()}
function startQT(){
 if(S.qt)clearInterval(S.qt);
 S.qt=setInterval(function(){
  if(S.done){clearInterval(S.qt);S.qt=null;return}
  S.left=Math.max(0,LIMIT-Math.floor((Date.now()-S.qs)/1000));
  var b=$('#qb'),t=$('#qs');if(b){b.style.width=(S.left/LIMIT*100)+'%';b.className=S.left<=10?'low':''}if(t)t.textContent=S.left;
  if(S.left<=0)grade(true)},250)}
function qHtml(q){
 var h='<div class="timer"><span class="tag ac">'+(q.t==='multi'?'רב-ברירה (בחר '+q.n+')':'בחירה יחידה')+'</span><div class="bar"><i id="qb" style="width:'+(S.done?0:S.left/LIMIT*100)+'%"></i></div><b id="qs">'+(S.done?'':S.left)+'</b></div><div class="q">'+bd(q.q)+'</div><div class="opts">';
 var multi=q.t==='multi';
 S.order.forEach(function(oi){
  var cls='opt'+(multi?' multi':'');
  if(S.done){var isAns=q.a.indexOf(oi)>=0,pick=S.sel.indexOf(oi)>=0;
   if(pick&&isAns)cls+=' ok';else if(pick&&!isAns)cls+=' bad';else if(!pick&&isAns)cls+=' miss'}
  else if(S.sel.indexOf(oi)>=0)cls+=' sel';
  h+='<button class="'+cls+'" data-o="'+oi+'"'+(S.done?' disabled':'')+'><span class="m"></span><span>'+bd(q.o[oi])+'</span></button>'});
 h+='</div>';
 if(S.done&&S.fb){var fb=S.fb;h+='<div class="fb '+fb.cls+'"><h3>'+fb.title+'</h3>'+bd(q.e)+'<small>מקור: '+bd(q.s)+(q.sl&&q.sl.length?' <button type="button" class="slb" data-sl="'+esc(q.sl.join(' '))+'">הצג שקף</button>':'')+'</small>'+(q.ev?'<div class="ev">ציטוט מהמצגת: '+bd(q.ev)+'</div>':'<div class="ev no">לא אומת מול טקסט המצגת. כדאי לבדוק מול המדריך.</div>')+'</div>'}
 h+='<div class="row">';
 if(!S.done)h+='<button class="btn" id="chk" '+(S.sel.length?'':'disabled')+'>אישור תשובה</button>';
 else h+='<button class="btn" id="nxt">'+(S.ci===9&&S.qi===2?'לסיכום':'המשך')+'</button>';
 return h+'</div>'}
function bindQ(){
 var q=curQ();
 app.querySelectorAll('[data-o]').forEach(function(b){b.onclick=function(){
  if(S.done)return;var oi=+b.getAttribute('data-o');
  if(q.t==='multi'){var i=S.sel.indexOf(oi);if(i>=0)S.sel.splice(i,1);else S.sel.push(oi)}else S.sel=[oi];
  $('#qbox').innerHTML=qHtml(q);bindQ()}});
 var chk=$('#chk');if(chk)chk.onclick=function(){grade(false)};
 var nx=$('#nxt');if(nx)nx.onclick=next}
function grade(timeout){
 if(S.done)return;
 var q=curQ(),p=0;
 if(q.t==='multi'){var hit=0,wr=0;S.sel.forEach(function(i){if(q.a.indexOf(i)>=0)hit++;else wr++});p=Math.max(0,(hit-wr)/q.n)}
 else p=q.a.indexOf(S.sel[0])>=0?1:0;
 var cls=p===1?'ok':(p>0?'mid':'bad');
 var title=timeout?(p===1?'נכון (הזמן נגמר)':'הזמן נגמר'):(p===1?'נכון':(p>0?'נכון חלקית':'לא נכון'));
 S.fb={cls:cls,title:title};S.done=true;
 S.res.push({ci:S.ci,qi:S.qi,p:p,q:q});
 try{var nn=CHN[S.ch].n,st=stats(nn),id=qid(q),o=st[id]||[0,0,0];o[0]++;o[1]=p>=1?1:0;o[2]+=p>=1?1:0;st[id]=o;lsSet('sim_st_'+nn,JSON.stringify(st));
  if(q.tp){var tp=tpst(nn),r=tp[q.tp]||[0,0];r[0]+=p;r[1]+=1;r[0]=Math.round(r[0]*100)/100;tp[q.tp]=r;lsSet('sim_tp_'+nn,JSON.stringify(tp))}}catch(e){}
 if(S.qt){clearInterval(S.qt);S.qt=null}
 $('#qbox').innerHTML=qHtml(q);bindQ()}
function next(){
 if(S.qi<2)S.qi++;else if(S.ci<9){S.ci++;S.qi=0}else{finish();return}
 loadQ();render()}
function finish(){
 stopTimers();S.tt=Math.floor((Date.now()-S.t0)/1000);S.view='sum';
 var sc=Math.round(total()/3*10);var b=best(CHN[S.ch].n);if(b===null||sc>b)lsSet('sim_best_'+CHN[S.ch].n,String(sc));try{var hh=hist(CHN[S.ch].n);hh.push({s:sc,t:S.tt,d:Date.now()});lsSet('sim_hist_'+CHN[S.ch].n,JSON.stringify(hh.slice(-60)))}catch(e){}
 render()}
function status(s){return s>=7?['ok','עבר']:(s>=4?['mid','חלקי']:['bad','שגוי'])}
function sum(){
 var sc=Math.round(total()/3*10),h=topbar('<button class="btn ghost" id="hm" style="min-height:38px;padding:6px 14px">לתפריט</button>');
 h+='<div class="big"><div class="score"><div class="hint">ציון סופי</div><div class="num">'+sc+'<span>/100</span></div><div class="hint" style="margin-top:6px">⏱ זמן '+fmt(S.tt)+'</div></div><div><h1 style="font-size:1.6rem">סיכום: '+CHN[S.ch].t+'</h1><p class="hint" style="margin:6px 0 0">'+(sc>=85?'ביצוע מצוין. כדאי לנסות פרק נוסף.':sc>=60?'ביצוע טוב. עברו על נקודות החיזוק למטה וחזרו על התרגול.':'כדאי לחזור על המצגות ולתרגל שוב. החומר דורש חיזוק.')+'</p></div></div>';
 h+='<h2 style="font-size:1.1rem;margin:6px 0 10px">פירוט לפי מקרה</h2><div class="tblw"><table><thead><tr><th>#</th><th>מקרה</th><th>ניקוד</th><th>סטטוס</th></tr></thead><tbody>';
 S.cases.map(function(k){return DATA[S.ch][k]}).forEach(function(c,i){var s=caseScore(i),st=status(s);h+='<tr><td>'+(i+1)+'</td><td>'+esc(c.title)+'</td><td style="font-family:JetBrains Mono,monospace;font-weight:700">'+s.toFixed(1)+'/10</td><td><span class="st '+st[0]+'">'+st[1]+'</span></td></tr>'});
 h+='</tbody></table></div><h2 style="font-size:1.1rem;margin:20px 0 10px">נקודות לחיזוק</h2>';
 var wrong=S.res.filter(function(r){return r.p<1}).slice(0,8);
 if(wrong.length)h+='<div class="pts">'+wrong.map(function(r){return '<div><b>מקרה '+(r.ci+1)+', '+esc(DATA[S.ch][S.cases[r.ci]].title)+'</b>'+bd(r.q.e)+'<div class="hint" style="margin-top:4px">'+bd(r.q.s)+'</div></div>'}).join('')+'</div>';
 else h+='<div class="pts"><div><b>אין טעויות</b>כל התשובות נכונות. נסו את הפרקים האחרים.</div></div>';
 h+='<div class="row"><button class="btn" id="again">סבב נוסף באותו פרק</button><button class="btn ghost" id="hm2">לתפריט</button></div>';
 app.innerHTML=h;
 $('#hm').onclick=home;$('#hm2').onclick=home;$('#again').onclick=function(){start(S.ch)}}
window.__simInit=true;home();
window.__sim={S:function(){return S},DATA:DATA};
})();
};