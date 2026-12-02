---
name: add-questions
description: Write new TOEIC practice questions for the app: Listening Part 1-4 or Reading Part 5-7 (day packs, banks, the sets for days 15-56), or a new kind of item. Use when the user asks for more questions, a new part, or harder items.
---

# Add practice questions

All content must be original and written in TOEIC style. Never copy items from ETS, Study4,
dethitracnghiem.vn or any other test site or book, even if the user asks: explain why and offer to
write original items instead. Content rules (one valid reading, no absolute rules…): `.claude/rules/content.md`.

## Where things go

| What | File | Notes |
|------|------|-------|
| Days 1–14, everything of the day | `data/dayPacks/week1.ts`, `week2.ts` | words, 6 Part 2, 6 Part 5 (the day's grammar skill), one Part 7, optional Part 3/4 `talk`, all on the day's theme. Day packs exist only for weeks 1–2. |
| Part 1 | `data/part1.ts` | `scene` = a photo in `web/public/photos/<scene>.jpg` (Unsplash/Pexels only, ~1080px, credit in `PHOTO_CREDITS`); describe what the photo really shows |
| Part 2 | `data/listening.ts` → `part2Items` via `p2(id, skill, prompt, [A,B,C], answer, explainVi, speakers?)` | skill suffix: who, what, where, when, why, how, yesno, choice |
| Part 3/4 bank | `data/listening.ts` → `listeningSets` | `lines` (speaker M/W/M2/W2), 3 questions |
| Part 3/4, days 15–56 | `data/listeningMore/part3a.ts`, `part3b.ts`, `part4.ts` | `day` field, at least one set per day using that day's words; optional `graphic` table (`L.P3/L.P4.graphic`); `.implied` questions quote the script word for word |
| Part 5 | `data/reading.ts` → `part5Items` via `p5(id, skill, sentence, [A,B,C,D], answer, explainVi)` | blank written as `-------`; skill suffix from `PART5_SKILLS` |
| Part 6 | `data/part6.ts` | blanks `{1}`…`{4}`, one sentence-insertion question (`R.P6.insert`) |
| Part 7 bank | `data/reading.ts` → `part7Sets` | `passage`, 2–5 questions via `rq(...)` |
| Part 7, days 15–56 | `data/readingMore/` (`index.ts` merges them) | single passages days 15–30, double (`more`) 31–40, triple 42–56; multi-passage sets have 5 questions and at least one `R.P7.double`/`.triple` question that needs several documents |

Write the correct option first (`answer: 0`); sessions shuffle options. Skill codes must exist in
`data/curriculum.ts` (`skillRows`); add a code there first if needed. Ids must be unique.
Items used by a full test (`data/fullTests.ts`) must stay in exactly one test.

## Writing good items

- **One valid reading.** Try every distractor in the blank as a careful native speaker would (British usage,
  verbs without an object, active vs passive, "usually"/"for + period"/"since", inversion). If one also works,
  add context to the sentence ("by our warehouse team") rather than an obviously ungrammatical option. Pin known
  hard cases in `ONE_READING` (p0Content.test.ts) or `ALSO_CORRECT` (p1Content.test.ts).
- `explainVi`: plain Vietnamese, names why the answer is right and why the others fail (or the trap).
- Part 3/4 questions follow the order of the script; at least one paraphrase question per set.

## A new kind of item

Add a data type and bank, a session component following `Part5Session`/`Part7Session` in
`pages/ReadingPage.tsx` (answers go through `recordAnswer` with the right `part`), a mode card on the page, and a
deep link in `missionLink()` if the daily plan should use it.

## Verify

In `web/`: `npm run check`. Content guards: `questionQuality.test.ts` (two valid readings, four distinct options),
`p0Content.test.ts`, `p1Content.test.ts`, `listening.test.ts`, `reading.test.ts`, `part1part6.test.ts`,
`part7.test.ts`, `fullTests.test.ts`. Then ask the `content-reviewer` agent to check the new items, fix what it
finds, and report how many items were added per part.
