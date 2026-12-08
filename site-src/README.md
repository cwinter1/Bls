# BLS Study — static site source

Hand-transcribed from the "BLS Study" Claude artifact (Hebrew paramedic-course study page).
Embedded images (table scans, simulator case pictures) are not included.

- `parts/p01..p12.html` — raw slices of the original document, in order (p11 and the old embedded simulator dropped)
- `style.css`, `partb.js` — styles and the "Part B" tab script
- `build.py OUTDIR` — assembles `index.html` (+ copies css/js) into OUTDIR; the output goes to `bls/` in the pages repo
- Progress is stored in localStorage only. The simulator tab embeds `sim/` (the newer standalone simulator, chapters 1–6 plus mixed exams).

## Simulator question bank
`simbank.json` is the study-tab question bank flattened for the simulator (served as `sim/bank.js`).
Regenerate after changing study questions: `python3 build.py && node tools/make_simbank.js && python3 build.py`.
Simulator localStorage: `sim_seen_bank` (rotation), `sim_miss_bank` (mistakes exam), `sim_hist` (run history).
