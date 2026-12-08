# Paramedic QA, chapters 4 and 5 (60 questions)

All 60 checked against the slide text (4-2 to 5-8). Slides 5-1 p31, 5-4 p7 and 5-7 p12-17 also checked visually.
Wrong keys: 0. Ambiguous: 1. Minor: 6. All 7 fixed. test_relations.py: PASS (correct-is-longest 8/44).

## Fixed
| id | severity | problem | fix |
|---|---|---|---|
| ch5 c7 q3 | ambiguous | Keyed "consider IV" with BP 95/60, but 4-7 requires systolic < 90 and > 15 min to ED | BP 85/55, 25 min to hospital, q2 "k" updated, criteria added to "e" |
| ch4 c2 | minor | Pale skin while the stem says no shock signs | Removed "pale" |
| ch4 c3 q3 | minor | Laxative option not addressed | "e": a medic gives no medications (5-6) |
| ch4 c8 q3 | minor | Pulse 140 is the top of the range | "e" now quotes the 2-year range |
| ch5 c2 q1 | minor | Slide 5-1 wording conflicts with itself | "e" explains it; key (on the side) kept |
| ch5 c5 q3 | minor | Compression threshold incomplete | "e": after 30 s ventilation with oxygen |
| ch5 c9 q1 | minor | Slide colour error could mislead | "e" warns about it |

## Writer flags with no change to the key
- ch4 c1 q3: matches 4-2 (irregular 60-100 alone needs no ALS); "e" already says call ALS if in doubt.
- ch4 c7: explanations match 4-5.
- ch4 c9 q2: 16G grey for trauma matches the 4-7 table.
- ch5 c6 q1: page viewed; severe column is 160/110+, flashing lights, seizures. Key correct.
- ch5 c10 q2: moving the patient away from the family matches 5-8.

## Slides that look wrong
- 5-7 "traffic light" slide: text says green = right leg, black = left leg. Reversed against standard (IEC) colours, the same slide's picture and the 4-lead slide. Correct: green left leg, black right leg.
- 5-7 5-lead slide: "LL" written twice; the right-leg one should be RL.
- 5-1 p31: "Side-lying position" is expanded as "half lying, half sitting".

## Open
- Coverage: no questions from 5-5 (prevention) or 5-6 (home medications). Also unasked: aortic emergencies and other chest pain causes (4-2), GI bleeding, kidney stones, UTI (4-3), SIDS, autism, sensory disability (4-5).
- Minor, left: ch5 c6 fact "strong light in the room" hints at q3; ch4 c5 q3 has one obvious distractor.
- gen/build.py and gen/ch5.py write new/ch4.json and new/ch5.json: rerunning them would overwrite these fixes.
