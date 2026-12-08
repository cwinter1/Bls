---
name: artifact-to-static-site
description: Turn a Claude artifact (single-page app, possibly huge or image-heavy) into a public static site in the cwinter1.github.io pages repo. Use when the user wants an artifact "as a site like finance or sofia_english", when an artifact is too large to download, or when asked to publish/maintain an artifact as a GitHub Pages folder. Check first whether a skill or script already exists for the target.
---

# Artifact to static site (cwinter1.github.io/<name>/)

Proven on the BLS Study artifact (10 MB, mostly base64 images). Follow the steps in order.

## 0. Decide first (ask only what is not answered)
- Target: a folder `<name>/` in `cwinter1/cwinter1.github.io` (auto-listed on the index; add an entry to `sites.json` for title/section). Confirm the site is public and what the user does not want published (private data, trackers, personal links).
- Images: if they are the size problem, drop them (replace with a short note) unless the user wants them.
- If the artifact has a newer sibling artifact (e.g. a separate simulator), ask which to publish.

## 1. Get the artifact text onto disk (never retype)
- `list_files` for sizes. Files under ~4 MiB can be saved with `read_file` using `paths`. Larger ones cannot be downloaded and the URL is behind login, so use the trick below.
- **Trick:** `read_file` with a large `limit` (e.g. 1500) on a text file returns "result exceeds maximum allowed tokens ... saved to <file>". The saved file holds the exact text. Extract with Python: take what is between `<untrusted-document-XXXX>` and the matching closing tag. Do not retype content that fits in a saved file. Reads under the limit come back inline (then you would have to retype: avoid by raising `limit`).
- `limit` counts a line over 4 KiB as several lines, so use `next_offset` from the summary for the next chunk. One result is capped near 1 MiB; chunks full of base64 only yield a few lines. Skip those ranges (find them by line lengths) and read the code after them with an `offset` near the end (`total_lines`).
- Save each slice as `site-src/parts/pNN.html` in order; delete slices that are only image data. Concatenation must add or drop no line breaks.
- Find the structure by checking line lengths and `<script`/`</script>`/`<section` markers in the extracted slices, not by guessing line ranges. Remove image blocks by name (e.g. `window.IMG1=`), not by line number.

## 2. Assemble with a build script
- `site-src/build.py OUTDIR`: write the head/body shell, concatenate parts, drop image scripts, apply string replacements (assert each replaced text occurs exactly once so a miss fails loudly). Keep CSS in a separate `style.css`.
- Remove: `<meta name="claude:...">`, links to other artifacts, Google Apps Script URLs, back links, tracker-only CSS, anything personal.
- Artifact storage: `window.claude.use('db')` usually already falls back to `localStorage` when `window.claude` is missing. Check the code, fix the user-visible message ("open in Claude to sync"), and tell the user progress is per device.
- A separate artifact (e.g. simulator) can be shipped as `<name>/sim/index.html` and embedded with an `<iframe>`; strip its `claude:` meta first.
- External fonts (Google Fonts) are fine but need internet; say so.

## 3. Verify before any PR
- `node --check` on every extracted inline script.
- Playwright (pre-installed Chromium, `require('playwright')`): load the page, assert zero `pageerror`/console errors, click every tab, open each infographic chapter, start a quiz and a simulator case, screenshot a phone viewport (390x844) and look at it.
- Test through a local HTTP server (`python3 -m http.server`), NOT `file://`: iframes to `sim/` resolve to a directory listing under `file://`.
- Hand-written or hand-copied parts are the risk: diff text against the artifact if possible, and say plainly what was not checked.

## 4. Publish
- Source repo (e.g. `cwinter1/Bls`): `site-src/` (parts, build.py, style.css, scripts, README). Output repo: `cwinter1/cwinter1.github.io` `<name>/` plus a `sites.json` entry (sections: work, family, kids, body, more). The index is rebuilt by the repo's workflow; check `sites.json` still parses.
- `add_repo` with `access: push` for the pages repo; reuse an existing clone if there is one (`git fetch`, then branch from `origin/main`). Branch names: `claude/<topic>`.
- Draft PRs by default (`gh api repos/<o>/<r>/pulls -F draft=true`), body ends with the attribution lines, then subscribe to PR activity. Merge only when the user asks.
- If a PR was merged, start the next change from the latest `origin/main` on a new branch of the same name or a new one; never reopen.

## 5. Report plainly
List what was dropped (images, links), what changed in behaviour (storage per device), what was verified, and what was not.

## Content review (educational/medical sites)
For study content, run two independent reviewers (domain expert roles) before publishing. Tell them to find errors rather than approve, to quote the text, to mark certainty, and to state what they did not cover.
