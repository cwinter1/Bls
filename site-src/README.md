# BLS Study — static site source

Hand-transcribed from the "BLS Study" Claude artifact (Hebrew paramedic-course study page).
Embedded images (table scans, simulator case pictures) are not included.

- `parts/p01..p12.html` — raw slices of the original document, in order (p11 and the old embedded simulator dropped)
- `style.css`, `partb.js` — styles and the "Part B" tab script
- `build.py OUTDIR` — assembles `index.html` (+ copies css/js) into OUTDIR; the output goes to `bls/` in the pages repo
- Progress is stored in localStorage only. The simulator tab embeds `sim/` (the newer standalone simulator, chapters 1–6 plus mixed exams).
