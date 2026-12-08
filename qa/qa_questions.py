#!/usr/bin/env python3
"""Automated QA for simulator-style data: [chapter][case]{title,scene,f,qs[{t,q,o,a,n,e,s}]}.
Usage: qa_questions.py data.json [--list]"""
import json, random, sys

def checks(data):
    rows = []
    for ci, ch in enumerate(data):
        for ki, case in enumerate(ch):
            for qi, q in enumerate(case['qs']):
                qid = f"c{ci+1}_{ki+1:02d}_{qi+1}"
                o, a = q['o'], q['a']
                L = [len(x) for x in o]
                wrong = [L[i] for i in range(len(o)) if i not in a]
                right = [L[i] for i in a]
                f = []
                if wrong and len(a) == 1 and right[0] > max(wrong):
                    f.append('longest-is-correct')
                if wrong and sum(right) / len(right) > 1.4 * sum(wrong) / len(wrong):
                    f.append('correct-much-longer')
                if len(a) == len(o):
                    f.append('all-options-correct')
                if q.get('t') == 'multi' and q.get('n') != len(a):
                    f.append('count-mismatch')
                if (q.get('t') == 'multi') != (len(a) > 1):
                    f.append('type-mismatch')
                if len(set(o)) != len(o) or any(i >= len(o) for i in a):
                    f.append('bad-options')
                rows.append((qid, q, f))
    return rows

def longest_guess_score(rows):
    """Score of a student who knows nothing and always picks the longest option(s)."""
    s = 0.0
    for _, q, _f in rows:
        n = len(q['a'])
        pick = sorted(range(len(q['o'])), key=lambda i: -len(q['o'][i]))[:n]
        hit = len(set(pick) & set(q['a']))
        s += max(0, (hit - (n - hit)) / n)
    return round(100 * s / len(rows))

if __name__ == '__main__':
    rows = checks(json.load(open(sys.argv[1], encoding='utf-8')))
    count = {}
    for qid, q, f in rows:
        for x in f:
            count[x] = count.get(x, 0) + 1
        if f and '--list' in sys.argv:
            print(qid, ','.join(f))
    print('questions', len(rows), 'single', sum(len(q['a']) == 1 for _, q, _f in rows), 'multi', sum(len(q['a']) > 1 for _, q, _f in rows))
    print('flags', count)
    print('guess-the-longest score:', longest_guess_score(rows), '/100')
