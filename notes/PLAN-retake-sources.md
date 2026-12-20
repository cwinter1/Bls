# Plan: Part B retake set with slide sources (2026-12-20)

Student's ask (20.12): a practice set for the Part B retake, only from the course slides in this repo,
every question naming the slide it came from, untraceable questions dropped, no duplicates,
arranged so short mixed daily sets are easy to draw.

## Review (done before this plan)
- Part B tab pool today: 198 single-answer questions from the chapter 4 bank (4-2, 4-3, 4-4, 4-5, 4-7, 4-8)
  plus 169 questions in partb.js EXTRA (18 groups). Sources name the file only, never the slide.
- slides-text/*.txt keeps page breaks, so PDF page = slide number.
- Groups from photo transcriptions (diving, pneumope, special2, cases, parts of vitals) have no slide;
  their source is the notes file and its section.
- No open PRs. Main at d61b587 (#34).

## Steps
1. Trace: for every question in the pool, find file + slide (or notes file + section) with a short quote.
   Questions with no support in the material are listed and taken out of the Part B tab (they stay in the study bank).
2. Gaps: slides of the Part B files that no question covers. New questions only for those slides,
   checked against simbank.json and EXTRA for duplicates.
3. Verify: BLS, paramedic and nurse verifier agents on every new question and on the untraceable list. FAIL = not added.
4. Site: every explanation in the Part B tab ends with its source ("מצגת 4-3, שקף 12").
   New "סט יומי" screen: 12 mixed questions across topics; missed questions come back the next day,
   then after 3 and 7 days once answered correctly; unseen questions fill the rest.
5. Gate: node --check, build.py, check-partb.js (Playwright), sim/bank.js unchanged.
6. PR on cwinter1/bls. Merging and publishing to the BLS Study artifact are the student's step.

## Files
- site-src/partb-sources.json: id -> source (built by site-src/tools/trace into partb.js as SRC)
- notes/partb-retake-trace.md: counts, untraceable list, gaps, verifier results
