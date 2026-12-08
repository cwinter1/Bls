# Paramedic review: ch6 (18 questions) and 12 rewritten questions

Result: 30 checked against the slide text. No wrong keys found. test_relations.py on all 6 files: PASS (168 questions).
IDs are chapter.case.question.

## Fixed in place

| id | severity | problem | fix |
|---|---|---|---|
| 6.2.1 | ambiguous | Diabetes damages blood vessels, so it was defensible under "weakened vessels" (deck 4-2) | Diabetes replaced with epilepsy, in options and history |
| 6.4.1 | ambiguous | "Works outdoors" was defensible as a kidney-stone risk (dehydration) | Option is now today's reddish urine; explanation updated |
| 4.6.3 | ambiguous (answer cue) | Only one option began with "no", and it was the key | One "yes" distractor is now "no, incubation 2-3 weeks" |
| 6.6.1 | minor | Case did not exclude certain death signs, where deck 1-10 says no CPR | Added "no rigor or livor mortis" to the skin finding |
| 6.2.3 | minor | "On the way down" meant raising legs on a staircase | Now "just before going down the stairs" |
| 6.3.2 | minor | Explanation gave IV fluids with no evacuation caveat | Added "without delaying evacuation" |

## Passed unchanged
- 6.1.1-6.1.3, 6.2.2, 6.3.1, 6.3.3, 6.4.2, 6.4.3, 6.5.1-6.5.3, 6.6.2, 6.6.3
- 1.1.2, 1.4.3, 2.2.2, 2.6.1, 2.10.1, 2.10.2, 4.10.3, 5.1.3, 1.9.3, 3.10.3, 5.8.2

## Course wording to know about (keys follow the slides, not changed)
- 6.1.2: tamponade is keyed as cardiogenic shock (decks 3-5 and 3-3). Other literature calls it obstructive; that is not offered as an option.
- 6.2.3: legs raised comes from the general abdominal protocol (deck 4-3), not anything specific to the aorta.
- 1.1.2: front-and-back pads on an adult is used elsewhere; deck 1-7 gives it for children.
- 3.10.3: deck 3-11 supports considering IV; "no drink when confused" is standard aspiration safety, not written on that heat-stroke slide.

## Coverage gaps in ch6 topics (not changed)
- GI bleeding: upper-tract signs (black stool, bloody vomit) not asked.
- Urinary: ordinary UTI signs not asked.
- Aorta: dissection and rupture not distinguished from aneurysm.
- Hepatitis: only C is central; A and B appear mainly as contrast.

## Not done
- Combined or built files (new_all.json, HTML) were not rebuilt; rebuild before publishing.
