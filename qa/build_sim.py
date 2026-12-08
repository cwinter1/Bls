"""Build the new simulator page. Usage: python3 -I build_sim.py old.html newdir imgdir out.html
newdir holds ch1.json..ch6.json (ch6 = Part B additions, fewer than 10 cases)."""
import base64, json, sys

old, newdir, imgdir, out = sys.argv[1:5]
s = open(old, encoding='utf-8').read()
data = [json.load(open('%s/ch%d.json' % (newdir, i), encoding='utf-8')) for i in range(1, 7)]

def uri(pic):
    return 'data:image/jpeg;base64,' + base64.b64encode(open('%s/%s.jpg' % (imgdir, pic), 'rb').read()).decode()

def swap(text, old_s, new_s):
    assert text.count(old_s) == 1, old_s
    return text.replace(old_s, new_s)

# pictures: at most one per case
imgs = [[uri(c['pic']) if c.get('pic') else '' for c in ch] for ch in data]
a = s.index('<script>window.IMG1=')
b = s.index('<script>\n(function(){', a)
s = s[:a] + ''.join('<script>window.IMG%d=%s;</script>\n' % (i + 1, json.dumps(v)) for i, v in enumerate(imgs)) + s[b:]

for ch in data:
    for c in ch:
        for k in ('pic', 'picwhy'):
            c.pop(k, None)
        for q in c['qs']:
            q.pop('k', None)
a = s.index('var DATA=')
b = s.index('var IMGS=')
s = s[:a] + 'var DATA=' + json.dumps(data, ensure_ascii=False).replace('</', '<\\/') + ';\n' + s[b:]

s = swap(s, "var im=IMGS[K.ch][K.ci*3+K.qi];", "var im=IMGS[K.ch][K.ci];")
s = swap(s, """'<div class="box"><div class="case"><div class="pic">'+(im?'<img alt="" src="'+im+'">':'')+'</div><div>""",
         """'<div class="box"><div class="case'+(im?'':' nopic')+'">'+(im?'<div class="pic"><img alt="" src="'+im+'"></div>':'')+'<div>""")
# how many answers: stated above the options, counted on the button, no early submit
s = swap(s, """'</b></div><div class="q">'+bd(q.q)+'</div><div class="opts">';""",
         """'</b></div><div class="q">'+bd(q.q)+'</div>'+(q.t==='multi'?'<div class="need">יש '+q.n+' תשובות נכונות · סימנת '+S.sel.length+' מתוך '+q.n+'</div>':'')+'<div class="opts">';""")
s = swap(s, """if(!S.done)h+='<button class="btn" id="chk" '+(S.sel.length?'':'disabled')+'>אישור תשובה</button>';""",
         """var need=multi?q.n:1;
 if(!S.done)h+='<button class="btn" id="chk" '+(S.sel.length===need?'':'disabled')+'>'+(S.sel.length===need?'אישור תשובה':(multi?'בחר עוד '+(need-S.sel.length):'אישור תשובה'))+'</button>';""")
s = swap(s, "if(i>=0)S.sel.splice(i,1);else S.sel.push(oi)}", "if(i>=0)S.sel.splice(i,1);else if(S.sel.length<q.n)S.sel.push(oi)}")
s = swap(s, "S.fb={cls:cls,title:title};",
         "if(q.t==='multi'&&p<1){var got=S.sel.filter(function(i){return q.a.indexOf(i)>=0}).length;title+=' · '+got+' מתוך '+q.n+' נכונות'}\n S.fb={cls:cls,title:title};")
s = swap(s, ".opt.sel{border-color:var(--ac)}",
         ".need{font-weight:700;color:var(--ac);margin:0 0 10px}\n.case.nopic{display:block}\n.opt.sel{border-color:var(--ac)}")
# sixth chapter, and chapter length taken from the data
s = swap(s, "window.IMG5||[]];", "window.IMG5||[],window.IMG6||[]];")
s = swap(s, "mix45:{chs:[3,4],lab:'פרקים 4-5',n:'4-5'}", "mix45:{chs:[3,4,5],lab:'פרקים 4-6',n:'4-6'}")
s = swap(s, "mixall:{chs:[0,1,2,3,4],lab:'כל הפרקים 1-5',n:'1-5'}", "mixall:{chs:[0,1,2,3,4,5],lab:'כל הפרקים 1-6',n:'1-6'}")
s = swap(s, "ניהול צוות.'}\n];", "ניהול צוות.'},\n {n:6,t:'השלמה לחלק ב',s:'טמפונדה, אבי העורקים, דימום בדרכי העיכול, כליות ושתן, צהבת זיהומית, מוות בעריסה.'}\n];")
s = swap(s, "function NQ(){return S.mix?40:30}", "function NQ(){return S.mix?40:DATA[S.ch].length*3}")
s = swap(s, "(S.ci===9&&S.qi===2)", "(S.ci===DATA[S.ch].length-1&&S.qi===2)")
s = swap(s, "else if(S.ci<9){", "else if(S.ci<DATA[S.ch].length-1){")
s = swap(s, "' מתוך 10 · '", "' מתוך '+DATA[K.ch].length+' · '")
s = swap(s, "בכל פרק 10 מקרים, 3 שאלות בכל מקרה, 30 שאלות וציון מתוך 100. התמונות לקוחות ממצגות הקורס.", "בפרקים 1-5 יש 10 מקרים בכל פרק, ובהשלמה לחלק ב 6 מקרים. 3 שאלות בכל מקרה וציון מתוך 100.")
open(out, 'w', encoding='utf-8').write(s)
print('written', len(s.encode()), 'bytes; pictures', sum(1 for v in imgs for x in v if x))
