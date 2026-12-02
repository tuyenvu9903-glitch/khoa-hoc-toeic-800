---
paths:
  - "web/src/data/**"
  - "web/src/voice/**"
---

# Content rules (TOEIC items, lessons, tips, words)

Learned the hard way; the source is `docs/HANDOFF.md`. The content tests enforce most of them:
`p0Content.test.ts`, `p1Content.test.ts`, `questionQuality.test.ts`, `vocabularyQuality.test.ts`,
`vocabDetails/details.test.ts`, `part7.test.ts`, `fullTests.test.ts`.

- **One valid reading per item.** Before adding a distractor, ask whether it also works: British usage
  (take a decision, the board meet), verbs that work without an object (the order will ship), past simple
  with "for + period", "If" next to an inversion answer, "usually" + passive. Fix ambiguity by adding
  context to the sentence ("by our warehouse team", "since 2014"), not by making a distractor obviously
  ungrammatical. Pin known cases in `ONE_READING` / `ALSO_CORRECT`.
- **Each `explainVi` names the right option and why each other option fails.** Plain Vietnamese, no slang.
- **No absolute rules English does not keep:** no "luôn", "không bao giờ", "loại ngay", "chắc chắn".
  State tendencies as tendencies and name the exception.
- **Tip rows** need `ex` (right) and `bad` (wrong) and must agree with the same day's lesson and other days.
- **Words only move to a later day.** Never edit or regenerate `__fixtures__/legacy-main.json`; never rename
  or remove a vocabulary id or skill code.
- **Original content only.** Nothing from ETS, Study4, dethitracnghiem.vn, other sites or books. Word lists
  as a reference are fine; meanings, examples and questions are written here.
- Write the correct option first; sessions shuffle options.
- If a content test fails, fix the content, not the test, unless the test is clearly wrong. Say which in the
  commit message. Before finishing, ask the `content-reviewer` agent to check new or changed items.
