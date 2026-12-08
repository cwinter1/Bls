# Paramedic QA: chapters 1-3 (90 questions)

All 90 checked against slides 1-*, 2-*, 3-*. Wrong keys: 0 (no key changed). Ambiguous: 3. Minor: 8. All fixed.
test_relations.py on ch1-ch3: PASS (correct-is-longest 13/72, 18%).
IDs are chapter.case.question.

## Ambiguous (fixed)
| id | problem | fix |
|---|---|---|
| 1.3.1 | Key "remove the airway", but no airway had been inserted yet (1.3.2 inserted it afterwards) | Stem now says secretions collect after insertion; 1.3.2 stem says it is put back |
| 3.4.3 | Keyed option "סיוע נשימתי לקצב 8" reads as a target rate of 8 | "סיוע נשימתי במפוח"; the rate of 8 is explained in e |
| 3.10.1 | Hypoglycemia distractor not excluded | Added glu 104 to the case, stem and e |

## Minor (fixed)
| id | problem | fix |
|---|---|---|
| 1.1.3 | Typo "מנשיפים" | "נושפים" |
| 1.8.2 | Joke-like distractor (shake by the legs) | "מוסיפים לחיצות בטן עדינות"; e updated |
| 1.9.2 | e implied the slide covers a family demanding CPR | e rests on: no confrontation, consult a doctor via dispatch |
| 1.9.3 | Implausible distractor (skip documentation) | "קביעת מוות בידי החובש" (forbidden, 1-2); source updated |
| 2.2.2 | e carried an unrelated febrile-seizure remark | Removed |
| 2.9.2 | Age missing from stem; shoulder site not tied to the ampoule kit | Added both |
| 3.3.2 | Stem not tied to the case | Mentions suspected abdominal bleeding |
| 3.10.3 | e wording on drinking | Reason given is aspiration risk (general principle, not a line in the heat-stroke slide) |

## Writer flags checked, key stands
1.5.2, case 1.7, 2.6.3, 3.4.1, 3.5.1: supported by the slides, no change. 1.8.2, 1.9.3, 2.9.2, 3.10.1, 3.10.3: see tables.

## Open
- 1.9.2: slide 1-10 lists "active family opposition -> consult a doctor" but does not say which direction the opposition is. The key (consult via dispatch) holds either way. Confirm with the instructor if possible.
- Slide 2-4 says a HIGH glucometer reading usually means *below* 600 mg/dL. This looks like a slide typo for "above". No ch2 question asks it; worth asking the instructor.
- Slide 3-7 gives two instructions for pressure signs after splinting: loosen and re-apply (principles) and remove at once (SAM splint). 3.7.3 keys the first; no option offers removal alone.

## Coverage (not changed)
- Ch1: nothing on respiratory anatomy (1-4); little on airway sizing, BVM volumes, relief valve, oxygen safety (1-8).
- Ch2: nothing on asthma, COPD, hyperventilation, angina, heart failure / pulmonary edema, silent MI, opioid overdose, CO.
- Ch3: nothing on animal injuries (3-12, a large deck) or trauma kinematics (3-1); nothing on hypothermia, frostbite, dehydration; burns only in passing.
- Mostly recall: 1.4.3, 2.2.2, 2.6.1, 2.9.1.

## Housekeeping
While backing up, I overwrote /tmp/sim/work/ch1-3.json (older extracts, not the files under review). Rebuilt them from data.json; the same method reproduces ch4.json and ch5.json byte for byte. Pre-edit copies of the reviewed files are in new_v1/. Edit script: /tmp/sim/work/fix_p13.py.
