---
name: add-vocab
description: Add TOEIC vocabulary words or a new topic to the app (web/src/data/vocabulary.ts, dayWords/, dayPacks/, vocabDetails/). Use when the user asks to add words, fill a topic or group toward the 2,000-word goal, or fix a word's meaning, example or details.
---

# Add vocabulary

A word is made of three parts, and the tests require all three: the **row** (meaning, example), the
**details** (translation, family, collocations…) and the **IPA**. Content rules: `.claude/rules/content.md`.

1. Read `web/src/data/vocabulary.ts`: the `VocabTopic` union, `TOPIC_LABEL`, `VOCAB_GROUPS` and the `rows` array.
2. Choose where words go. Every word belongs to one day: days 1–14 get words through their day pack
   (`web/src/data/dayPacks/`), days 15–56 through `web/src/data/dayWords/weekN.ts` (one topic per day). Add to the
   day whose topic fits; the 11 groups in `VOCAB_GROUPS` already reach the 2,000 target, so new words go beyond it.
   Words only move to a **later** day, never earlier (`docs/HANDOFF.md`).
3. For a new topic: add it to `VocabTopic`, give it a Vietnamese label in `TOPIC_LABEL`, and put it in exactly one
   group of `VOCAB_GROUPS`.
4. Add rows: `[topic, word, pos, meaningVi, meaningEn, paraphrase, example]`.
   - `pos`: n, v, adj, adv, prep, phr.
   - `meaningVi`: short Vietnamese meaning, the sense used in TOEIC.
   - `meaningEn`: a simple English definition you write yourself.
   - `paraphrase`: a common TOEIC synonym, or `""`.
   - `example`: one natural business sentence you write yourself, containing the word (or a form of it).
   - Write meanings and examples yourself; never copy them from a website or book.
   - No duplicates: ids come from `slug(word)`, so check the word is not already in the bank (any topic or day).
   - If you write rows with a script, watch apostrophes and quotes in examples; escape `"` as `\"`.
5. Add the **details row** in `web/src/data/vocabDetails/daysNNtoMM.ts` (the file covering the word's day), keyed by
   the word id. Format in `vocabDetails/types.ts`:
   `[exampleVi, family, collocations, synonyms, antonyms, level, parts]`, `"-"` when not applicable.
   `details.test.ts` checks: the translation is Vietnamese, not reused by another word, and not the English
   sentence; each collocation contains the word or a family member; no family entry repeats the headword with the
   same pos; level A1–C1.
6. Add the **IPA**: `cd web && npm run vocab:export`, then from the repo root
   `python3 tools/ipa/generate.py /path/to/cmudict.dict` (CMUdict from https://github.com/cmusphinx/cmudict; do not
   commit the dictionary). It rewrites `vocabDetails/ipa.ts`. A word CMUdict lacks goes in `tools/ipa/overrides.json`
   (`{ "<id>": { "ipa": "/…/", "source": "…" } }`); `tools/ipa/missing.txt` must end up empty. Never type IPA into
   `ipa.ts` by hand.
7. Verify in `web/`: `npm run check`. Main guards: `vocabularyQuality.test.ts` (duplicate headwords, inflections of an
   existing word unless in `OWN_MEANING`, reused examples, days without words), `vocabDetails/details.test.ts`,
   `domain/learn.test.ts` (each example must contain the word), `reading.test.ts` (groups cover every topic).
8. Ask the `content-reviewer` agent to check the new words, then report how many were added per topic and the new
   total (`vocabulary.length`).
