#!/usr/bin/env python3
"""Assemble the static BLS site from the transcribed parts. Usage: build.py OUTDIR"""
import re, sys, os, shutil
here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, "..", "site")
P = lambda n: open(os.path.join(here, "parts", n), encoding="utf8").read()

head = '''<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BLS Study</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700&family=Rubik:wght@500;700&display=swap">
<link rel="stylesheet" href="style.css">
</head>
<body>
<main lang="he" dir="rtl">
  <header>
    <div class="top">
      <p class="date" id="exam-line"></p>
    </div>
    <h1>לימוד BLS</h1>
  </header>

  <div class="tabs" role="tablist">
    <button class="tab" role="tab" id="tab-bls" data-tab="study" aria-selected="true">כרטיסיות ומבחנים</button>
    <button class="tab" role="tab" id="tab-info" data-tab="info" aria-selected="false">אינפוגרפיקה</button>
    <button class="tab" role="tab" id="tab-sim" data-tab="sim" aria-selected="false">סימולטור</button>
  </div>

  <section id="view-bls" lang="he" dir="rtl"><div id="bls-root"></div></section>
  <section id="view-sim" hidden lang="he" dir="rtl"><iframe id="sim-frame" title="סימולטור חובש" src="sim/" style="width:100%;height:calc(100vh - 150px);min-height:560px;border:0;border-radius:12px"></iframe><p style="text-align:center;margin:8px 0"><a href="sim/" target="_blank" rel="noopener" style="font-size:13px;color:inherit">פתח במסך מלא ↗</a></p></section>
'''
info = "".join(P("p%02d.html" % i) for i in range(1, 8))
p8 = P("p08.html").split("\n")
# line index of the closing </section> of view-info
end = next(i for i, l in enumerate(p8) if l.endswith("</section>") and "ig-ch-" in l)
info += "\n".join(p8[:end + 1]) + "\n"
rest8 = "\n".join(p8[end + 1:])            # footer, </main>, start of app script
rest = rest8 + P("p09.html")
p10 = P("p10.html").split("\n")
cut = next(i for i, l in enumerate(p10) if l.startswith("<script>window.IMG1="))
rest += "\n".join(p10[:cut]) + "\n"
html = head + info + rest + "\n</body></html>\n"
# site adaptations
html = html.replace("ההתקדמות נשמרת רק במכשיר הזה. פתח את הדף ב-Claude כדי לשמור בין מכשירים.",
                    "ההתקדמות נשמרת רק במכשיר הזה.")
os.makedirs(out, exist_ok=True)
open(os.path.join(out, "index.html"), "w", encoding="utf8").write(html)
os.makedirs(os.path.join(out, "sim"), exist_ok=True)
shutil.copy(os.path.join(here, "sim.html"), os.path.join(out, "sim", "index.html"))
with open(os.path.join(here, "simbank.json"), encoding="utf8") as fh:
    open(os.path.join(out, "sim", "bank.js"), "w", encoding="utf8").write("window.SIMBANK=" + fh.read() + ";")
for f in ("style.css", "partb.js"):
    shutil.copy(os.path.join(here, f), out)
print("built", out, len(html))
