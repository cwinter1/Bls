"""Release test for the rewritten simulator questions. Usage: python3 test_relations.py ch1.json [ch2.json ...]
Case shape: {title, scene, f:{...}, pic:"c1_01_2" or "", picwhy, qs:[{t,q,o,a,e,s,n,k}]}
k = exact text from scene or f that the question depends on."""
import json, re, sys

fails, total, longest, singles = [], 0, 0, 0
for path in sys.argv[1:]:
    for ci, c in enumerate(json.load(open(path, encoding='utf-8'))):
        facts = [c['scene']] + [str(v) for v in c['f'].values()]
        if 'pic' not in c:
            fails.append((path, ci + 1, 0, 'case has no pic field'))
        elif c['pic'] and not c.get('picwhy'):
            fails.append((path, ci + 1, 0, 'picture without a reason'))
        if len(c['qs']) != 3:
            fails.append((path, ci + 1, 0, 'case needs 3 questions'))
        if sum(q['t'] == 'multi' for q in c['qs']) > 1:
            fails.append((path, ci + 1, 0, 'more than one multi question'))
        for qi, q in enumerate(c['qs']):
            total += 1
            bad = lambda m: fails.append((path, ci + 1, qi + 1, m))
            k, o, a = q.get('k', ''), q['o'], q['a']
            if len(k) < 3 or not any(k in x for x in facts):
                bad('k is not a fact of this case')
            if len(set(o)) != len(o) or any(i not in range(len(o)) for i in a):
                bad('bad options')
            sizes = [len(x) for x in o]
            if max(sizes) > 15 and max(sizes) > 1.35 * min(sizes):
                bad('option lengths differ too much %s' % sizes)
            if q['t'] == 'single':
                singles += 1
                if len(o) != 4 or len(a) != 1:
                    bad('single needs 4 options and 1 answer')
                elif sizes[a[0]] == max(sizes) and sizes.count(max(sizes)) == 1:
                    longest += 1
            else:
                if not (4 <= len(o) <= 5 and 2 <= len(a) <= 3 and len(a) < len(o)):
                    bad('multi needs 4-5 options and 2-3 answers')
                if q.get('n') != len(a):
                    bad('n differs from number of answers')
                if '(בחר %d תשובות)' % len(a) not in q['q']:
                    bad('question text does not say how many to choose')
            if not q.get('e') or not q.get('s'):
                bad('missing explanation or source')
share = longest / singles if singles else 0
print('questions %d, correct-is-longest in singles %d/%d (%.0f%%)' % (total, longest, singles, 100 * share))
if share > 0.30:
    fails.append(('all', 0, 0, 'correct answer is the longest too often'))
for f in fails:
    print('FAIL %s case %d q %d: %s' % f)
print('PASS' if not fails else '%d failures' % len(fails))
sys.exit(1 if fails else 0)
