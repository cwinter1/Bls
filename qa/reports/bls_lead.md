# BLS lead QA: question type, case tie, pictures (150 questions, 50 cases)

IDs are chapter.case.question (before reordering). test_relations.py on new/ch1-5: PASS (correct-is-longest 21/117, 18%).

## Pictures (all 4 with a pic viewed)
| id | problem | fix |
|---|---|---|
| 1.1 | Man on a lawn, scene is a street pavement | removed |
| 1.2 | Product shot of an AED and cabinet | removed |
| 1.3 | Treatment outdoors, scene is a living room | removed |
| 3.4 | Helmeted man on a road, no treatment shown | kept |

Result: 49 of 50 cases have no picture. New pictures would be needed to change that.

## Guessable from wording
| id | problem | fix |
|---|---|---|
| 1.9.1, 3.3.3, 4.8.1 | Correct option was the only "no" | second "no" option with a wrong reason |
| 2.3.3 | Three "release" against one "evacuate" | one distractor made conditional |
| 2.3.1 | Distractors repeated the case findings, answer was the only new one | other syncope signs |
| 3.7.2 | Only alarming option was correct | rebalanced wording |
| 1.3.1, 1.5.2, 1.9.3, 3.2.2, 3.9.3, 4.3.2, 4.4.2, 4.6.2, 4.9.3 | Mirror-image option pairs | one side replaced |
| 4.5.3 | One obvious distractor | two realistic ones, now 5 options |
| 5.4.2 | Distractors were reused in 5.4.1/5.4.3 and answered by them | replaced |
| 5.6.3 | Case fact "strong light" gave the answer | fact removed |
| 5.9 | Scene pointed to the cable lettering | letters moved to the findings |
| 4.6 | Title "dark room" hinted at light aversion | retitled |

## Joke or implausible distractors replaced
1.3.2, 1.4.1, 1.5.3, 1.9.2, 2.1.2, 2.1.3, 2.5.2, 2.8.2, 3.9.1, 4.1.3, 4.4.3, 4.5.2, 4.6.1, 4.7.1, 4.7.2, 4.10.1, 5.1.2, 5.2.1, 5.5.2, 5.7.3, 5.10.3.

## Weak case tie or question type
| id | problem | fix |
|---|---|---|
| 1.4.3 | Pacemaker anatomy, unrelated to the decision | patient arrests: most common rhythm (1-7) |
| 1.1.2, 1.7.2 | Worked under any similar case | stem tied to this scene |
| 5.9.3 | Answerable from the letters alone (multi) | single: alternative site for LL (5-7) |

## Order within a case (field order)
Reordered 2.7, 3.1, 3.4, 3.5, 3.8, 5.1. Case 4.9 retitled (same title as 3.2).

## Multi-answer
Every multi question states the count and matches "n".

## Left open
- 5.3.3: "low sugar" and "allergy" are weak distractors; no better ones that are clearly wrong.
- 2.2.2, 2.6.1, 2.9.1: recall questions, tied to the case only through its numbers.
- Changed options were checked by me against the slides, not by a second paramedic pass.
- gen/ scripts would overwrite these fixes if rerun.
