# BLS Study — static site source

Hand-transcribed from the "BLS Study" Claude artifact (Hebrew paramedic-course study page).
Embedded images (table scans, simulator case pictures) are not included.

- `bank.json` — the one question bank (chapters 1-5 topics, items, questions, flashcards). Every question and flashcard has `s` (slide label) and `sl` (slide ids `deck-n`). Checked against the course slides on 23.12.2026; items no slide supports are in `notes/quarantine-stage2-not-on-slides.json`.
- `info-slides.json` — infographic card id → its slides; `build.py` adds the slide button to each card.
- `slides.js` — the slide viewer for any `data-sl` button (site and artifact).
- `parts/p01..p10.html` — raw slices of the original document, in order (p09, the old inline question bank, replaced by `bank.json`; `<!--BANK-->` in p08 marks where it goes)
- `style.css`, `partb.js` — styles and the "Part B" tab script
- `build.py OUTDIR` — assembles `index.html` (+ copies css/js) into OUTDIR; the output goes to `bls/` in the pages repo
- Progress is stored in localStorage only. The simulator tab embeds `sim/` (the newer standalone simulator, chapters 1–6 plus mixed exams).

## Simulator question bank
`simbank.json` is the study-tab question bank flattened for the simulator (served as `sim/bank.js`). `build.py` writes it from `bank.json` on every build.
Slide pictures: `python3 site-src/tools/make_slide_images.py` renders every slide that `bank.json`, `info-slides.json` and `partb-sources.json` point to into `site/slides/`.
Simulator localStorage: `sim_seen_bank` (rotation), `sim_miss_bank` (mistakes exam), `sim_hist` (run history).
