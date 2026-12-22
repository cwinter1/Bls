# Part B retake: source trace (2026-12-20)

Every question in the Part B tab was traced to the course material by 8 tracing agents
(rule: the CORRECT ANSWER must be stated on the slide, not only the topic). Full result with quotes:
site-src/partb-sources.json (`trace`). Labels shown on screen: `labels`, written into partb.js by
site-src/tools/apply_sources.py. Quotes were re-checked by script against the slide text (2 flags, both tokenization only).

## Counts
| | questions |
|---|---|
| Pool before (198 chapter 4 bank, single answer + 169 partb.js) | 367 |
| Traced to a slide (file + slide number) | 330 |
| Traced to a transcribed course photo (notes) | 35 (pneumonia/PE 21, diving 12, vitals booklet 2) |
| Left out of the Part B tab | 1 (pb-cs15; B6b restored Dec 22) |
| New, for chapter 4 slides with no single-answer question | 16 |
| Part B tab now | 382, every one with its source |

## Left out of the Part B tab (still in the study bank)
- **B6b**: back in the tab since 2026-12-22. The slide 19 picture shows the whole complaint list under the title
  "דימום בדרכי העיכול העליונות"; "התחתונות" is only the side label on the diagram. Question and the B6 review line now say upper GI
  (source: 4-3 slide 19). Three verifiers (BLS, paramedic, nurse): PASS, no duplicate.
- **pb-cs15** (older woman with pneumonia, all vitals normal, ALS?): the only source is the student's exam recollection
  (exam-partb-recollections.md). Slides 4-1 are missing. FAIL by all three verifiers.

## Fixed
- **pb-c0**: answer clause "אפשר לפנות באמבולנס רגיל" removed; it is not on 4-2 slide 5 (all three verifiers).

## New questions (group `retake`, ids pb-rt0..15)
Written only for chapter 4 slides that no single-answer question covered. Several of these slides were covered
only by multi-answer questions, which the Part B tab does not show (single answer only); the new item is the
single-answer form, not a copy: pb-rt2 ~ B6e, pb-rt3 ~ B8b, pb-rt4 ~ B9a, pb-rt5 ~ C1c, pb-rt6 ~ C2g.

| id | source |
|---|---|
| pb-rt0 | 4-3 slide 8 (digestive organs, order) |
| pb-rt1 | 4-3 slide 15 (male reproductive organs) |
| pb-rt2 | 4-3 slide 20 (lower GI bleeding causes) |
| pb-rt3 | 4-3 slide 25 (bowel obstruction causes) |
| pb-rt4 | 4-3 slide 28 (four causes of urinary disorders) |
| pb-rt5 | 4-4 slide 4 (routes of infection) |
| pb-rt6 | 4-4 slide 10 (extra contact precautions) |
| pb-rt7, pb-rt8 | 4-4 slide 20 (AIDS complaints, fever) |
| pb-rt9 | 4-5 slide 19 (approach to a child) |
| pb-rt10, pb-rt11 | 4-5 slide 33 (autism: sensory regulation) |
| pb-rt12, pb-rt13 | 4-7 slide 19 (holding the cannula, skin traction) |
| pb-rt14 | 4-7 slide 23 (steps after insertion) |
| pb-rt15 | 4-8 slide 33 (documentation example) |

Duplicate check: keyword search of simbank.json and partb.js, then each verifier compared against both.
Verifiers (BLS, paramedic, nurse; .claude/agents): 16/16 PASS. Applied their wording fixes:
rt4 "מה מהבאים אינו", rt5 slide wording "מקור אוכל ושתייה", rt13 distractor that read like a tourniquet replaced,
rt15 explanation says it is a documentation example, not an evacuation rule.

## Chapter 4 slides still without a question (not testable, skipped)
4-7 slide 21 (text extraction scrambled); 4-8 slides 13, 16 (app screens), 31 (list of questions only); title and "before we start" slides.
Slides of other decks used by Part B groups (2-1, 2-5, 2-6, 3-2, 3-5, 5-5, 5-7) are only partly covered; they belong to Part A
chapters and were not extended here.

## Daily mixed set (סט יומי)
12 questions from all 25 topics, one topic at a time, unseen first. A miss comes back the next day; answered right when due,
it comes back after 3 days, then 7, then leaves the review list (localStorage key bls-partb, field due).
Checked with site-src/tools/check-partb-nodom.js (no browser in this environment: no layout, RTL or overflow check was run;
check-partb.js needs Playwright's Chromium, which could not be downloaded here).
