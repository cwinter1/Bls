# BLS Study — static site source

Hand-transcribed from the "BLS Study" Claude artifact (Hebrew paramedic-course study page).
Embedded images (table scans, simulator case pictures) are not included.

- `bank.json` — the one question bank (chapters 1-5 topics, items, questions, flashcards). Every question and flashcard has `s` (slide label) and `sl` (slide ids `deck-n`). Checked against the course slides on 23.12.2026; items no slide supports are in `notes/quarantine-stage2-not-on-slides.json`.
- `info-slides.json` — infographic card id → its slides; `build.py` adds the slide button to each card.
- `slides.js` — the slide viewer for any `data-sl` button (site and artifact).
- `parts/p01..p10.html` — raw slices of the original document, in order (p09, the old inline question bank, replaced by `bank.json`; `<!--BANK-->` in p08 marks where it goes)
- `style.css`, `partb.js` — styles and the "Part B" tab script
- `partb-options.json` (OPT block) and `partb-text.json` (TXT block, `tools/apply_text.py`) — Part B options, and stems/explanations rewritten on 25.12.2026 so no question says "לפי מצגת"; the source stays in the מקור line only. Log: `notes/questions-stand-alone-2026-12-25.md`.
- `build.py OUTDIR` — assembles `index.html` (+ copies css/js) into OUTDIR; the output goes to `bls/` in the pages repo
- Tabs: לימוד (topics, items, flashcards), מבחן מסכם (plan 25.12 to 12.01 with minutes and targets, every chapter's topics, practice and exam, all mocks, attempts and progress; the old תרגול ומבחנים tab was merged into it and `#practice` now opens it), מעשי: מקרים (case simulator), אינפוגרפיקה; partb.js adds מבחן חלק ב. The final plan runs alongside Part B until 30.12, so the two plans stay separate.
- Daily mixed test (מבחן יומי, from 26.12.2026), top of the מבחן מסכם tab: 30 questions from all 5 chapters every day (4 per chapter, the rest by chapter size: 5/6/6/6/7), questions not seen in any test first, right/wrong + explanation + slide after each question, pass 85% marks the day done (`days[d].daily`, also on the plan day and the היום chips). Each attempt is saved in `exams` with `k: 'daily'` and `c` (per chapter `[right, asked]`); the card ranks chapters by the last 7 days, weakest first. Check: `node site-src/tools/check-daily-test.js site/index.html`.
- `cases.json` — the one case bank for the case simulator (6 chapters, 162 cases), every question with `s`, `sl` and `ev` (slide quote), checked against the slides on 23.12.2026. `sim-cases.js` is the simulator itself, the same code on the site and in the artifact (mounted in `#sim-host`); the picture next to a question is its first slide.
- Progress: study, practice and plan in the artifact db doc `settings/bls` (site: localStorage); the case simulator keeps its scores in localStorage.

## Flat question list
`simbank.json` is the study bank flattened, written by `build.py` from `bank.json` on every build; the Part B checks in `tools/` read it.
Slide pictures: `python3 site-src/tools/make_slide_images.py` renders every slide that `bank.json`, `info-slides.json` and `partb-sources.json` point to into `site/slides/`.
Case simulator localStorage: `sim_st_<n>` (per question), `sim_tp_<n>` (per topic), `sim_hist_<n>` (runs), `sim_best_<n>`.
