"""Renders the slide pictures that "הצג שקף" opens: Part B tab, study tab questions, flashcards and infographic.
Collects slide ids from partb-sources.json, bank.json (q.sl, card.sl), info-slides.json and cases.json.

Reads the source labels in site-src/partb-sources.json ("מצגת 4-3, שקף 19", "שקפים 24-25", "שקפים 17, 24"),
renders each slide once from slides/<deck>-*.pdf with pdftoppm (1000 px wide, JPEG quality 70)
into site/slides/<deck>-<n>.jpg. Photo-note sources (ספר הקורס, חוברת) have no slide and get no picture.
Usage: python3 site-src/tools/make_slide_images.py
"""
import json, os, re, subprocess, glob
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.normpath(os.path.join(here, '..', '..'))
labels = json.load(open(os.path.join(here, '..', 'partb-sources.json'), encoding='utf8'))['labels']
want = set()
for v in labels.values():
    for deck, nums in re.findall(r'מצגת (\d-\d+), (?:שקף|שקפים) ([\d ,\-]+)', v):
        for part in nums.split(','):
            part = part.strip()
            if not part: continue
            a, _, b = part.partition('-')
            for n in range(int(a), int(b or a) + 1): want.add((deck, n))
bank = json.load(open(os.path.join(here, '..', 'bank.json'), encoding='utf8'))
ids = [x for t in bank['topics'] for i in t['items'] for q in i['qs'] for x in q.get('sl', [])]
ids += [x for d in bank['cards']['decks'] for c in d['cards'] for x in c.get('sl', [])]
ids += [x for v in json.load(open(os.path.join(here, '..', 'info-slides.json'), encoding='utf8'))['cards'].values() for x in v]
ids += [x for ch in json.load(open(os.path.join(here, '..', 'cases.json'), encoding='utf8'))['chapters'] for c in ch['cases'] for q in c['qs'] for x in q.get('sl', [])]
for x in ids:
    deck, _, n = x.rpartition('-'); want.add((deck, int(n)))
out = os.path.join(root, 'site', 'slides'); os.makedirs(out, exist_ok=True)
pages, made, total = {}, 0, 0
for deck, n in sorted(want):
    pdf = glob.glob(os.path.join(root, 'slides', deck + '-*.pdf'))
    assert len(pdf) == 1, (deck, pdf)
    if deck not in pages:
        info = subprocess.run(['pdfinfo', pdf[0]], capture_output=True, text=True).stdout
        pages[deck] = int(re.search(r'Pages:\s+(\d+)', info).group(1))
    assert 1 <= n <= pages[deck], (deck, n, pages[deck])
    dst = os.path.join(out, '%s-%d' % (deck, n))
    subprocess.run(['pdftoppm', '-f', str(n), '-l', str(n), '-singlefile', '-jpeg', '-jpegopt', 'quality=70',
                    '-scale-to-x', '1000', '-scale-to-y', '-1', pdf[0], dst], check=True)
    made += 1; total += os.path.getsize(dst + '.jpg')
print(made, 'slides,', round(total / 1048576, 1), 'MB')
