# Plan: Part B retake (draft v1, to be checked by verifier agents)

Rules from the student:
- Always update the repo first, then everything else.
- Content comes only from the slides, PDFs and photos in this repo. No internet, no outside knowledge.
- One question per message when asking the student.
- Order of work: plan, agent check, infographics, then questions.

## Step 0: Repo first
Every new piece of material or decision goes into the repo (branch claude/partb-new-material) before it goes into any artifact or site. Open: the PR is not opened yet.

## Step 1: Plan check
Three verifier agents (BLS, paramedic, nurse) read this plan and check it against the repo for gaps: missing topics, missing sources, risky assumptions.

## Step 2: Infographics (before questions)
1. Medical terminology (prefixes, suffixes, location terms): from the photos already received.
2. New material: diving accidents, vitals (pulse, respiration, pressure, saturation), ALS call criteria (4-2 and the other 13 decks), trauma scheme S-S-ABCDE.
3. Where: BLS Study artifact, cwinter1.github.io/bls and the simulator. The two heavy/public artifacts are touched only after the student agrees.

## Step 3: Questions
- Each question has a source file and page in the explanation.
- Cover every Part B topic: respiratory, cardiac, abdominal, infectious, special patient, children, nursing patient, diving, medical documentation, healthy lifestyle, monitor operation.
- Include the student's recalled exam questions (see notes/exam-partb-recollections.md), written at exam level of detail.
- Use scenarios 19-35 as cases, except scenario 30 (unclear).
- Low-probability topics (dementia, peritoneum, digestive, solid organs, urinary, appendicitis) get questions too.
- Edit only partb.js of the BLS Study artifact (edit_version with path).

## Step 4: Verification
Verifier agents run on every question; anything not found in the material is marked "not verified from the material" and is not used.

## Known gaps and conflicts (not resolved)
- Missing slides 4-1 (pneumonia/PE treatment) and 4-6 text; diving lung-injury treatment may be missing.
- Two pediatric vitals tables in 4-5.
- Adult lung volume 6 L (text) vs 4 L (table) in the diving chapter.
- Normal pulse 60-100, but the ALS threshold in 4-2 is <50 or >150.
- The age of highest meningitis risk, the formula 70 + age x 2 and the child-fever question are not found in the material yet.
