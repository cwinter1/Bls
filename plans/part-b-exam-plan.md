# Plan: Part B exam tab in BLS Study

Status: DRAFT, waiting for answers to the open questions. Nothing in the artifact has changed.

- Artifact: BLS Study, https://claude.ai/artifact/UfWR3CfWwFJ3vY29XBaeLg (checked at version 1796666324-22e1)
- Source for scope: course syllabus, Part B, chapter 4 "השלמות חובשים", lessons 22-29

## Coverage today

"Chapter ד" means the infographic chapter פרק ד, built from slides 4-2 to 4-5, 4-7 and 4-8.

| Lesson | Syllabus topic | In the page today | Gap |
|---|---|---|---|
| 22 | דלקת ריאות | not found | needs source |
| 22 | תסחיף ריאתי | not found | needs source |
| 22 | הפרעות קצב | chapter ד (4-2), also chapter ה (5-7) | none |
| 22 | אנוריזמה אאורטלית | chapter ד (4-2) | none |
| 22 | טמפונדה | slides 2-6, 3-3, 3-5 | gather into one card |
| 23 | מצבי חירום בטניים | chapter ד (4-3) | none |
| 23 | מחלות זיהומיות | chapter ד (4-4) | none |
| 23 | החולה המיוחד | chapter ד (4-5) | none |
| 24 | תרגולי ציר חולה | slides 2-1 | practice checklist |
| 25 | תיעוד רפואי | chapter ד (4-8) | none |
| 26 | תאונות צלילה | only non-slide quiz text (see below) | needs source |
| 26, 28 | תרגולי טראומה | slides 3-x, skills chapter | practice checklist |
| 27 | עירוי | chapter ד (4-7) | none |
| 29 | מבחן עיוני + מעשי (טראומה, אנמנזה) | not built | exam modes |

Slides 4-1 and 4-6 are not in this repo, and chapter ד says they were not available. By the
numbering, they are probably the pneumonia / embolism and diving lectures. This is an inference.

## Problem to fix: quiz topics P1-P6 ("ch 6")

The topics added on 7.12 were not written from the course slides, and some include multi-select
questions. At least one statement contradicts slide 4-7 as summarized in chapter ד:

- P6 lists head injury (פגיעת ראש) as an indication for IV.
- Chapter ד lists head injury without other injuries as a contraindication.

Proposal: remove P1-P6 and rewrite from the slides. P1 and P2 were not re-read for this plan.

## The new tab: "מבחן חלק ב"

1. Overview: lessons 22-29, with progress per topic and an exam countdown.
2. Study: one card per topic. Reuse chapter ד content instead of copying it by hand.
3. Quizzes: one question at a time, single answer, 10 per topic, 8/10 to pass.
4. Theory exam: all topics, newly written questions, scenario with vitals plus short definitions.
5. Practical: anamnesis (patient) and trauma checklists.

All content in Hebrew, from course slides only.

## Order of work

1. Add slides 4-1 to 4-8 to `slides/`.
2. Back up the current artifact HTML to the repo.
3. Add the tab shell and overview.
4. Add study cards, then quizzes, one lesson at a time.
5. Add the theory exam and practical checklists.
6. Test at phone width, then publish to the same artifact link.

## Open questions

1. Can you attach slides 4-1 and 4-6 (ideally all of 4-1 to 4-8)?
2. When is the Part B exam?
3. OK to remove and rewrite P1-P6?
