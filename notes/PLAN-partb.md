# Plan: Part B retake (v2, after check by three verifier agents: BLS, paramedic, nurse)

Rules from the student:
- Always update the repo first, then everything else.
- Content comes only from the slides, PDFs and photos in this repo. No internet, no outside knowledge.
- One question per message when asking the student.
- Order of work: plan, agent check, infographics, then questions.

## Corrections to v1 after the agent check
- Meningitis age is in 4-4 (line 308): mainly 6-9 months. v1 said "not found": wrong.
- Child fever rules are in 4-5 (infant up to 3 months with temperature above 38 needs ER; fever with changed consciousness; febrile seizure). v1 said "not found": wrong.
- Formula 70 + age x 2 is in notes/summary-sheet-chapter-2.md (low systolic BP threshold, age 1 to 11). Not a table of normal values.
- ALS: 21 slide files mention ALS (v1 said 14). Pulse normal 60-100 and ALS threshold <50 or >150 are not a contradiction: 4-2 has middle zones (regular 50-60 or 100-150: judgment). The rule "any deterioration or threat to A-B-C: call ALS" is in 4-8, not 4-2.
- Scenarios 30 and 35 are nearly identical (pulse 90). In 35 the pulse is irregular and BP is 90/50, so an irregular pulse of 90 alone is not a reason for ALS, but the full case may be.

## Step 0: Repo first
Every new piece of material or decision goes into the repo (branch claude/partb-new-material) before any artifact or site. The PR is not opened yet.

## Step 1: Infographics (before questions, as the student ordered)
1. Medical terminology (prefixes, suffixes, location terms), from the photos already received.
2. New material: diving accidents, vitals (pulse, respiration, pressure, saturation), ALS call criteria, child fever and meningitis, PALS 2020 pediatric vitals.
3. Rule: no value without a source file. Where sources conflict, show the conflict, do not choose.
4. Where: BLS Study artifact, cwinter1.github.io/bls, and the simulator. The heavy BLS Study artifact and the public simulator are touched only after the student agrees.

## Step 2: Questions
- Each question carries its source file in the explanation.
- Topics and source files (from the paramedic and nurse agents):
  - respiratory: 2-5, 1-4 (4-1 missing)
  - cardiac: 2-6, 4-2, 1-5
  - abdominal: 4-3 (peritoneum, urinary, hypovolemic shock), 3-6
  - infectious: 4-4
  - special patient, children, nursing patient, dementia: 4-5
  - diving: notes/diving-accidents-4-6-from-photos.md (no slide)
  - medical documentation: 4-8
  - healthy lifestyle and nutrition: 5-5
  - monitor operation: 5-7
- Topics the agents say are missing from the plan and may belong to Part B (not confirmed): 4-7 (IV access and fluids), 5-6 (medications), 2-4 (diabetes, poisoning), 2-1 (anamnesis), and CPR/AED/airway/oxygen (1-7, 1-8, 1-9, 1-10, 3-10). partb.js today has only tamponade, anamnesis and trauma.
- Student's recalled exam questions (notes/exam-partb-recollections.md) are written at exam level of detail, only with answers supported by the material.
- Scenarios 19-35 are used as cases, except scenario 30.
- Weights: the largest files (4-5, 2-5, 4-3, 4-8) get the most questions.
- Edit only partb.js of the BLS Study artifact (edit_version with path).

## Step 3: Verification
Verifier agents run on every question before it enters partb.js; unsupported items are marked "not verified from the material" and are not used.

## Open conflicts and gaps (not resolved, do not choose)
- Missing slides 4-1 (pneumonia/PE treatment) and 4-6 text; diving has no slide.
- Two pediatric vitals tables in 4-5 (generic vs PALS 2020). Questions use PALS 2020 only, with the source named.
- Adult BP: 90-140/60-90 in notes vs "<120/80" in 4-5. No sentence in the material says BP rises with age; only the PALS child table shows a rise.
- Oxygen saturation threshold: 94% (2-1), 94-99% (1-10), 95% (photos).
- Adult lung volume 6 L (text) vs 4 L (table) in diving.
- CPR ratio in 1-9 is shown in RTL as "2:30"; confirm against the PDF.
- Trauma scheme: the student says S-S-ABCDE was NOT in the exam (corrected 2026-12-15). The chart photo is not transcribed; the course slides (3-2) show X-ABCDE. Which scheme the exam used is unknown.
- "Never withhold oxygen in a diving accident": from the student's memory only.

## Decision 2026-12-15 (student): trauma schemes
Keep both schemes as study material: X-ABCDE (course book / slide 3-2) and S-S-ABCDE (chart "סכמת טיפול בטראומה גרסה 1.0"). Neither is claimed to be the exam scheme. S-S-ABCDE still needs transcribing from the chart photo; until then it is not used in questions.

## Progress log
- 2026-12-15: terminology card ("רשימות הספר": 19 prefixes, 11 suffixes, 15 location terms) added to site-src/parts (p01 nav, p02 card), site/index.html rebuilt, and published to the BLS Study artifact (version 1797327177-87f7) and to the artifact "אינפוגרפיקות פרק ב" (version 1797327083-52f3). Card checked against notes/medical-terminology-prefixes-suffixes-from-photos.md by a verifier agent: matches fully.
- Open: the simulator has no infographics view; not changed.
- 2026-12-15: diving infographic (3 cards: pressure and barotrauma, decompression and narcosis, injured diver treatment and chamber; ids x4-ig46a/b/c) added to site-src/parts/p06.html after the 4-5 cards, chapter ד. Source: notes/diving-accidents-4-6-from-photos.md. Unclear transcribed signs were left out. The oxygen card says only what the booklet says (high-concentration oxygen); no contraindication appears in the photos.
- 2026-12-15: groups 'abdomen' (21 questions, 4-3) and 'docs' (20 questions, 4-8) added to partb.js on branch claude/partb-abdominal-documentation; 'special' (PR #18) published. Verifier run before publish.

- 2026-12-15: vitals cards (x4-ig45v1/v2/v3, PR #16) and 12 vitals questions (group 'vitals' in partb.js, PR #17) merged and published to BLS Study. Student instruction: follow the plan without asking at each step; open PR first, run verifier agents, then publish.
- 2026-12-15: group 'special' (25 questions: elderly, children, fever, febrile seizure, meningitis, crib death, autism, sensory, nursing patient; sources 4-5 and 4-4) added to partb.js on branch claude/partb-special-patient. Next in plan: 4-3 abdominal, 4-8 documentation, 2-5 respiratory, 4-2 cardiac, diving notes, 5-5, 5-7.
- 2026-12-15: groups 'resp' (28 questions, 2-5) and 'cardiac' (10 questions, 4-2) added on branch claude/partb-cardiac-respiratory (based on the abdominal/documentation branch). Verifier run before publish.
- 2026-12-15: groups 'diving' (12, notes), 'lifestyle' (11, 5-5), 'monitor' (16, 5-7) on branch claude/partb-diving-lifestyle-monitor (stacked on PR #20). Diving: oxygen question only states what the notes say (high-concentration oxygen; no contraindication listed). 5-lead slide has a duplicate LL label typo, not used.
- 2026-12-15: groups 'infectious' (18, 4-4) and 'abdtrauma' (16, 3-6) on branch claude/partb-infectious-abdominal-trauma (stacked on PR #21). Verifier next.
- 2026-12-15: group 'cases' (16 q) from scenarios 19-35 (not 30; no unverified diagnoses beyond the slides) on branch claude/partb-case-questions, stacked on PR #22.
- 2026-12-15: group 'cardiac2' (19 q, 2-6) on branch claude/partb-cardiac-2-6, stacked on #23.
- 2026-12-15: three 'all normal vs trigger' questions added inside existing groups (cases, cardiac), not as a separate group, per student's instruction; pneumonia-elderly question (PR #25).
- 2026-12-20: groups 'pneumope' (21 q: pneumonia, pulmonary embolism) and 'special2' (13 q: elderly table, Down syndrome, PALS rows) from notes/pneumonia-pe-and-special-patient-from-photos.md, plus a "תוכנית 10 ימים" screen (20-29.12) in the Part B tab. Two questions dropped as duplicates of the existing bank (dementia definition, vital-range baseline). Three verifier agents (BLS, paramedic, nurse): all answers supported; fixes applied (wording of PE risk/obstruction/scenario questions, one distractor, page number removed). Open conflict kept: adult BP and respiration in the elderly table vs summary-sheet-chapter-2. List: notes/verify-pneumope-special2.md.
- 2026-12-20: retake set (PR #35): every Part B question traced to its slide or photo note (330 slide, 35 note), source shown under each explanation; B6b and pb-cs15 left out of the tab (no support / ambiguous); pb-c0 answer clause removed; 16 new questions (group 'retake') for uncovered chapter 4 slides, 3 verifiers PASS; "סט יומי" screen with spacing (1, 3, 7 days). Details: notes/partb-retake-trace.md.
- 2026-12-22: B6b fixed against the slide 4-3/19 picture: the complaints belong to upper GI bleeding, not lower. Question and the B6 review line reworded, B6b back in the Part B tab (382). 3 verifiers PASS.
- 2026-12-22: exam date fixed to 30.12.2026 17:00 (retake, from the student's calendar; the tab still counted down to 13.12). 10-day plan kept, with an addition from 22.12 (asked by the student): work-break topic list per day so all 382 questions are seen by 29.12 (first-attempt topics first), mocks 24.12 and 29.12 in one block, full slide of every miss, 15-20 min practical out loud, 85% target, day 30.12, seen counts, a per-day "done" box. Front-end/PM review: fixed topic ids (A-F, not the test stub's T22-T27) and the 29.12 and mock-count wording.
- 2026-12-22: "הצג שקף" button next to each question's source (asked by the student: the slides could not be seen in BLS Study). 196 slide pictures in site/slides/ (1000 px JPEG, 10.2 MB), made by site-src/tools/make_slide_images.py from partb-sources.json labels; 347 of 382 questions get a button (photo-note sources have no slide). Front-end review: PASS.
- 2026-12-22: "ההתקדמות שלי" card at the top of the Part B tab (asked by the student: no way to see progress): seen of 382 with a bar, correct on last answer (new S.last, counted from 22.12), misses due, today's plan day, mock history vs 85% (new S.exams), accuracy per topic, weak (<80%, 3+ answers) first and highlighted. Stored on the device only. Front-end/PM review: one markup fix (span bars), then PASS.
- 2026-12-22: vitals by age reworked (the student: learn the trend from newborn to elderly, not each number). Checked all PALS / age questions against 4-5 slides 9 and 17 and 2-5 slide 25: each matched its own table, but the two tables in 4-5 give different numbers for the same ages (e.g. pulse under 1 year 120-160 vs 90-160). Dropped 6 rote-number questions (pb-v8, pb-sp1, pb-sp2, pb-sp10, pb-sp11, pb-sp12; kept pb-sp3, pb-v7, pb-v9). Added group trend (pb-tr0..7, direction and comparison) and a "מגמת מדדים: מיילוד עד זקן" screen with the anchors. Tab 384. BLS, paramedic, nurse verifiers: 8/8 PASS.

## 2026-12-23: one build and one save (rebuild, Part B first)
- The artifact page is built from the same parts as the site: `python3 site-src/build.py --artifact build-artifact`. Its own head (page styles), tail (inline simulator and pictures) and the two ABCDE table pictures are in `site-src/artifact/`, taken from the live artifact. Publish `build-artifact/index.html` and `site/partb.js`. Before this, the artifact was a separate copy: 7 questions missing (a11a-g), 19 different, topic O still inside.
- Part B progress: in the artifact it is saved in the page database, doc `settings/partb`, merged with the browser copy; on the site it stays in the browser only.
- Part B navigation: "חזרה" goes back to the screen you came from; a today card at the top lists today's plan tasks with done marks; the checklist has "סיימתי".
- Main tab: the old "מבחן חלק ב" exam (120 base, dated 13.12) removed; its countdown now points to the final exam, 13.01.2027.
- Checks: `node site-src/tools/check-partb-nodom.js site/partb.js`, `node site-src/tools/check-partb-flow.js site/partb.js`. Front-end and back-end review: first FAIL (3 sync bugs), fixed, then PASS.

## 2026-12-23: options rebalanced (the longest option was the answer)
- Chris noticed the correct option was always the longest. Before: 296 of 384 Part B questions (77%), with the correct option about 1.9 times longer than the wrong ones on average. In the whole bank it was 82%.
- 303 questions got new options in `site-src/partb-options.json`, written into partb.js by `python3 site-src/tools/apply_options.py`. The correct option keeps the slide's meaning (44 were shortened), and the wrong options are facts from the same deck that the slides make wrong.
- Verifiers (BLS, paramedic, nurse) checked every rewrite against the slide text, the pictures and the photo notes: 289 PASS, 14 FIX, 0 FAIL.
- After: the correct option is the only longest one in 69 of 384 (18%), and tied for longest in 127 (33%), mostly where all options are the same length.
- Chapters 1-5 in the main tab still have the long correct option. That fix comes with stage 2.
