# Handoff: where the content work stands (2026-12-01)

Read this before continuing the content work. Then read `CLAUDE.md` (layout and rules) and
`docs/P1_GRAMMAR_AUDIT.md` (grammar coverage).

## Branches

| Branch | What | State |
|---|---|---|
| `p0-content-accuracy` | P0: absolute rules softened, bad distractors fixed, words moved to fitting days | **Merged** into `main` (PR #1, `bebad7f`) |
| `p0-1-content-accuracy` | P0.1: SVA "of" rules (day 4 table), day 14 tip, Part 5 items with two valid readings, compatibility fix for the word schedule, regression tests | Pushed, **not merged**. Based on P0 |
| `p1-learning-content` | P1: practice library (collocations, word families, Part 5 in context), 28 tip boxes reviewed, extra lessons 101–103 | Pushed, **not merged**. Based on P0.1, so its PR also contains P0.1 |

Merge in this order: P0.1, then P1. Neither changes the saved-state format in a breaking way (see below).
`gh` is not installed on the owner's machine: open PRs from the GitHub "pull/new/<branch>" link.

## Checks to run (inside `web/`)

`npm run typecheck`, `npm test` (577 tests on `p1-learning-content`), `npm run build`. The content guards are
`src/data/p0Content.test.ts` and `src/data/p1Content.test.ts`. If one fails, fix the content, not the test,
unless the test is clearly wrong; say which in the commit.

## Rules learned the hard way (keep them)

- **No absolute rules English does not keep.** Do not write "luôn", "không bao giờ", "loại ngay" or "ăn điểm
  nhanh nhất" in lessons or tips; state tendencies as tendencies and name the exception (tested by `ABSOLUTE`).
- **One valid reading per item.** Before adding a Part 5 distractor, ask whether it also works: British usage
  (take a decision, the board meet), intransitive verbs (the order will ship, the boxes returned),
  past simple with "for + period", "If" next to an inversion answer. Fix ambiguity by adding context to the
  sentence (by our warehouse team, since 2014), not by using an obviously ungrammatical distractor.
  Known cases are pinned in `ONE_READING` (p0Content) and `ALSO_CORRECT` (p1Content); add to them.
- **Each explanation names the right option and why the others fail.**
- **Tip rows** (`grammar/tips.ts`) need `ex` (right) and `bad` (wrong), and must agree with the lesson of the
  same day and with other days (day 7 vs day 11 was a real contradiction).
- **Word schedule compatibility:** a word may only move to a LATER day (`moveMisfits` in `domain/progress.ts`).
  Moving it earlier makes learners skip it or reopens a finished day. Tests compare with
  `src/data/__fixtures__/legacy-main.json`, a snapshot of `main` before P0 (word ids, skill codes, state
  keys, schedule). Do not regenerate the fixture to make a test pass.
- **Saved state:** `STATE_VERSION` stays 1. New fields must be optional with a `.default()` (P1 added
  `library`); never rename or remove a field, a vocabulary id or a skill code.
- **No regex lookbehind** (`(?<=`, `(?<!`): older iPhone Safari fails to load the whole app.
- **Original content only.** Nothing copied from ETS, Study4, other sites or books.
- Stage only `web/`, `docs/`, `CLAUDE.md` (never `git add -A`; `api/` and `docker-compose.yml` stay as they are).

## Open work, in suggested order

1. **Tip boxes for days 29–56.** `lessonTips` only covers days 1–28 (the test `has a tip box for exactly
   days 1-28` must be widened when you add them). Same format: headline + rows with `ex` and `bad`, no
   contradiction with the lesson.
2. **Link the library to the day plan.** A day's words do not point to their collocations or word family yet.
   For example, show "Collocation hôm nay" on the vocabulary step when a day's word appears in `collocations`
   (match on `key` / `phrase`), or add a `day` field to collocations.
3. **More library content**, same quality bar: about 90 collocations and 30 families now. Good next topics:
   finance/banking, manufacturing, real estate, health/insurance (they exist in the vocabulary groups).
   Part 5 context items: 2 per kind and level now; 4 per kind and level would give 120.
4. **Old lesson format, days 29–56:** two examples, no `why`; consider moving the most-missed ones to
   `richLesson` (intro, table, steps, examples with reasons) as day 4 now is.
5. **Day packs (listening/reading tied to the day's theme) exist only for weeks 1–2** (`data/dayPacks/`);
   days 15–56 use the separate word lists and banks. See `docs/ROADMAP.md`.
6. Not verified on a real iPhone (only the 390px emulation in headless Edge).

## Where things are

- Library page: `web/src/pages/LibraryPage.tsx`; helpers `web/src/lib/library.ts`; data
  `web/src/data/collocations.ts`, `wordFamilies.ts`, `part5Context.ts`; extra lessons `grammar/bonus.ts`.
- Marks: `state.library[id] = { status: "learned" | "review", seen, correct, streak }`, updated by
  `recordAnswer` for library question ids (`col-…-q`, `wf-…-xN`, `p5c-…`) and by hand with `setLibraryStatus`.
- The shared Part 5 screen is `Part5Session` in `pages/ReadingPage.tsx` (optional `kicker`, `renderExplain`).
