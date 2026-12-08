# PM acceptance: new_sim.html (2026-12-08)

Decision: SHIP, with the open items below stated to the user.

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | Wordiest option is not the answer | PASS | guess-most-words score 77 -> 7; guess-longest (chars) 84 -> 18 (qa_questions.py: 86 -> 23) |
| 2 | Case, question and picture related | PASS with exceptions | All 150 read. 8 work without their case (below). 1 of 50 cases has a picture (3.4), viewed, matches |
| 3 | Number of answers is clear | PASS | Count in tag, line and button; submit locked until N chosen; smoke 30 questions (5 multi), no problems |
| 4 | QA test for case-question-picture relation | FAIL (partial) | test_relations.py passes, but only checks that k is a substring of the case and picwhy is non-empty. An unrelated picture or filler k would pass |
| 5 | QA on question type, not only code | PASS | bls_lead, two paramedic and topics reviews |

## Case-independent (rule 2)
1.1.2, 1.4.3, 2.2.2, 2.6.1, 2.10.1, 2.10.2, 4.10.3, 5.1.3

## Filler k that the test accepted
1.1.2, 1.9.3, 2.10.2, 3.10.3, 4.6.3, 5.8.2 (some of these questions are still case-related)

## Open
- Picture relation rests on manual review only.
- 49 cases have no picture.
- Options changed by the BLS lead had no second paramedic pass.
- topics.md: Part B gaps (tamponade, aorta, GI bleeding and others); real forms do not state the number of answers.
- build_sim.py reproduces new_sim.html byte for byte.
