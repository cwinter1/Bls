# Part B exam tab (lessons 22-29)

Exam: Sunday 13.12.2026, 17:00-22:00 (theory + practical: trauma and anamnesis).

## Built
Tab "מבחן חלק ב" in the BLS Study artifact, code in `artifact/partb.js`
(published as a second file of the artifact; index.html loads it).

- Theory exam, up to 30 questions, spread across subjects, feedback at the end.
- Per-subject quizzes, one question at a time, up to 10, pass at 80%, single answer only.
- Practical checklists: anamnesis (slides 2-1), trauma XABCDE (slides 3-2).
- Lesson list 22-29 with jumps to the chapter 4 infographic cards.
- Progress is stored in the browser (localStorage), per device.

## Sources
- Chapter 4 question bank already in the page (slides 4-2, 4-3, 4-4, 4-5, 4-7, 4-8).
- New questions from slides 2-1, 3-2, 3-5.

## Missing
No slides found for pneumonia, pulmonary embolism, diving accidents
(Drive and all repo branches). Probably lectures 4-1 and 4-6 (inferred from numbering).

## Other change
Chapter 6 topics and flashcard decks added on 07.12 are filtered out in index.html
(not based on course slides). Data is still in the file; remove the two filter lines to restore.

## Not verified
The published page has not been opened in a browser. Only partb.js was tested,
against a stub page.
