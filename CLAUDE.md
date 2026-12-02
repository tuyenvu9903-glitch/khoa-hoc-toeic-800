# TOEIC 800 Bootcamp

A self-study TOEIC course (400 → 800 in 8 weeks) for Vietnamese learners. The app is a static,
client-only React site in `web/`, deployed to GitHub Pages. There is no backend: progress is
stored in the browser's `localStorage`.

The owner writes in Vietnamese. Reply in Vietnamese, and write all UI text in Vietnamese
(English only for TOEIC content: words, sentences, passages, scripts).

**Continuing the content work?** Read `docs/HANDOFF.md` first: branch state, rules learned the hard
way (one valid reading per item, words only move to later days, no regex lookbehind) and the open tasks.

## Commands (run inside `web/`)

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm test           # vitest
npm run build      # tsc -b && vite build → web/dist
npm run check      # all three, the same gate as CI
```

Before any commit: `npm run typecheck`, `npm test` and `npm run build` must all pass (`npm run check`).
Node 22 is required (`web/.nvmrc`, `engines`): Vitest 5 crashes on Node 20 (`Map.groupBy`). Run `nvm use` in `web/`.

## Harness (`docs/HARNESS.md`)

- More rules load from `.claude/rules/`: `content.md` (only for `web/src/data`, `web/src/voice`), `git-workflow.md`
  (branches, staging, GitHub accounts), `security.md`. Agent `content-reviewer`: ask it to check new or changed
  content before finishing.
- Hooks in `.claude/settings.json`, tested by `npm run test:hooks` (also checks that settings.json points to existing
  executable scripts). They read JSON with node through `.claude/hooks/lib.sh`, so they do not need jq. `session-start.sh` prints branch, Node,
  pre-commit and gh account state; `pre-edit.sh` refuses edits to `api/`, `docker-compose.yml`, `web/dist`,
  the legacy fixture, `package-lock.json` and any regex lookbehind; `pre-bash.sh` refuses `git add -A`/`.`,
  `--no-verify` and force-push.
- After every Edit/Write of a `web/src/**/*.ts(x)` file, `.claude/hooks/related-tests.sh` runs the tests that
  import that file (`vitest related`) and feeds failures back at once.
- Before a turn ends, `.claude/hooks/verify-on-stop.sh` runs typecheck + the whole suite if `web/` changed
  since the last green run (fingerprint in `web/node_modules/.tmp/verify-stamp`); a failure blocks the stop.
- Both switch to Node 22 through nvm (`.claude/hooks/node.sh`). The build is left to `npm run check` and CI.
- Git `pre-commit` (`.githooks/pre-commit`, enabled by `npm install` through the `prepare` script, which sets
  `core.hooksPath`): a commit that touches `web/` runs `npm run check` and is refused if it fails. It checks the
  working tree, not only the staged part. `git commit --no-verify` skips it; don't use that to get past red tests.
- When a hook reports a failing content test, fix the content, not the test (docs/HANDOFF.md).

## Layout

- `web/src/data/`: static content
  - `vocabulary.ts`: words. Rows are `[topic, word, pos, meaningVi, meaningEn, paraphrase, example]`. `VocabTopic`, `TOPIC_LABEL` and `VOCAB_GROUPS` (the 11 groups of the 2,000-word goal) must stay in sync.
  - `listening.ts`: Part 2 items, Part 3/4 sets (scripts read by browser speech). `listeningMore/` holds the
    Part 3/4 sets written for days 15–56 (`day` field; at least one per day, using that day's words). A set may
    carry a `graphic` table for "Look at the graphic" questions (`L.P3/L.P4.graphic`); implied-meaning questions
    (`.implied`) quote the script word for word. `openSets(part, day)` hides sets of days not reached yet.
    Target: 39 Part 3 + 30 Part 4 sets, enough for three full tests (tested).
  - `reading.ts`: Part 5 items (blank written as `-------`), Part 7 passages. `readingMore/` holds the Part 7
    sets for days 15–56 (`day` field, one per day): longer single passages (days 15–30), double passages
    (`more` = second document, days 31–40) and triple passages (days 42–56). Multi-passage sets have 5 questions
    and at least one `R.P7.double`/`R.P7.triple` question that needs several documents. Other types:
    `notexcept`, `vocab` (quoted word must be in the text), `insert` (passage marks [1]–[4]). Tested in `part7.test.ts`.
  - `part1.ts`: Part 1 items. Each `scene` is a photo in `web/public/photos/<scene>.jpg`, free under the
    Unsplash License, with its source in `PHOTO_CREDITS`. Only use Unsplash/Pexels photos (never random
    web images), resized to ~1080px wide, and write the statements from what the photo really shows.
  - `stories.ts`: the optional daily bilingual story ("Minh's first month at Brightline", days 1–28), a
    salty office comedy in the style of old Vietnamese meme pages (deadpan, absurd, running gags: the cat,
    "anh đang tới", Vy stealing credit). The owner wants it very salty; all text stays original and within
    the Voice rules below. English lines are correct TOEIC-level English using that day's words in `**…**`
    (tested against `wordsForDay`); the Vietnamese side carries the roasting.
  - `grammar/tips.ts`: the "Thấy … → Chọn …" tricks shown first in each lesson (days 1–28 so far). Every
    row has a right example (`ex`) and a typical wrong one (`bad`); state tendencies as tendencies, never an
    absolute rule English does not keep (`p0Content.test.ts` / `p1Content.test.ts` check this).
  - `grammar/bonus.ts`: extra lessons outside the day plan (articles, determiners, substitute pronouns),
    days 101+, studied from the practice library. Audit of the grammar coverage: `docs/P1_GRAMMAR_AUDIT.md`.
  - Practice library (`/library`, `pages/LibraryPage.tsx`, `lib/library.ts`): `collocations.ts` (quiz = the
    example with `key` blanked; distractors must not form a second correct phrase, see `ALSO_CORRECT` in
    `p1Content.test.ts`), `wordFamilies.ts` (4 forms of one root per exercise), `part5Context.ts` (6 kinds x
    5 levels 450–800, a reason per wrong option, a translation). Marks live in `state.library`
    (learned / review); `recordAnswer` updates them, so error-notebook retries count too. Library practice
    never changes day progress.
  - `grammar/`: one grammar lesson per day (`weeks1to4.ts`, `weeks5to8.ts`), on that day's `plan.grammar`
    skill: rules, examples, a TOEIC trap and 3 quick checks (correct option first). The lesson must be
    finished (`GRAMMAR_LESSON` in `progress.done`) before the day's grammar mission counts.
  - `part6.ts`: Part 6 passages with blanks `{1}`…`{4}` and one sentence-insertion question (`R.P6.insert`) each.
  - `curriculum.ts`: weeks, skill tree (`L.P2.who`, `R.P5.tense`…), mission templates.
  - `dailyPlan.ts`: the 56-day lesson plan and `missionLink()` deep links.
  - `dayWords/`: the word lists for days 15–56 (`weekN.ts`, one topic per day), merged into `vocabulary`
    like pack words. Together with the packs they make the 2,000-word bank. `vocabularyQuality.test.ts`
    checks for duplicate headwords (case/hyphen-insensitive), simple inflections counted as new words,
    reused examples and days without words; a story's highlights must come from its day's words.
  - `dayPacks/`: one pack per day (`weekN.ts`) tying that day's words, Part 2 items, optional Part 3/4 talk, Part 5 items and a Part 7 passage to one theme. Pack words are merged into `vocabulary`. Write the correct option first; sessions shuffle options (`shuffleOptions`).
- `web/src/data/fullTests.ts`: three fixed 200-question tests (ids per Part; no item in two tests; test n
  only uses sets of days up to its `unlockDay` 45 / 51 / 56). `buildFullTest` (lib/papers.ts) builds them with a
  seeded option order. `fullTests.test.ts` checks the layout (6/25/39/30/30/16/54) and the rules above.
- `web/src/lib/examSession.ts`: the exam in progress is saved after every change (separate localStorage key,
  not in backups) and offered as "Làm tiếp"; the Reading clock counts to a saved deadline; leaving asks first.
- `web/src/domain/`: pure logic with tests (SRS, missions, games, scoring).
- `web/src/domain/progress.ts`: day-by-day gating. A day is complete when its words are learned and grammar/listening/reading (plus the mini test on day 7, 14…) are done; the next day opens on a later date. Pages only offer content of days already reached.
- `web/src/lib/`: app state (`state.ts`, zod schema + `recordAnswer`, `gradeVocab`…), store, speech.
- `web/src/pages/`: one page per route; `pages/vocab/` holds the vocabulary modes and games.
- Routes are in `web/src/App.tsx`, nav tabs in `web/src/components/Layout.tsx`.
- `web/src/voice/`: the Gen Z voice. `lines.ts` is the line bank per situation (each line has a
  spice level 0–3; 0 = neutral, used when humour is off), `engine.ts` picks lines without repeats,
  `coach.ts` chooses what to say from the learner's behaviour (miss streaks, same-skill misses with a
  study tip, combos, comebacks), `greeting.ts` the welcome line, `copy.ts` the playful microcopy.
  Add lines by appending to `LINES`; every context needs at least one spice-0 and one playful line (tested).
- `web/src/lib/gamify.ts`: XP, levels, daily quests, weekly challenge, badges (some secret). The store
  derives rewards from real state changes (`applyGamification(prev, next)`), so reloads never pay twice;
  one-off rewards are keyed by date. `replaceState` (backup import/reset) never awards anything.
- `web/src/components/Mascot.tsx`: "Tám", the SVG mascot with moods; `Voice.tsx` has the coach bubble,
  start line, session result and empty state; `Celebrations.tsx` shows level-ups, badges and quests.
- No-voice devices: `checkVoices()`/`voiceStatusOf()` (lib/speech.ts) tell apart "unsupported", "no-voices",
  "no-english"; `VoiceCheck` (components) shows the warning with fixes on the Listening page and the exam's
  Listening intro, where Start is disabled and "Bỏ qua phần Nghe" records Reading only (no total score saved).
- Voices: English (listening lines, words) is read by the browser, preferring Google's voices
  (`lib/speech.ts`: `voiceFor`, `wordVoice`). VieNeu mispronounced short English, so it is not used for it.
  Tám's Vietnamese lines are recorded with VieNeu-TTS in `web/public/tts/*.mp3`; after adding mascot lines
  run `npm run tts:export` then `python tools/tts/generate.py --prune` (see `tools/tts/README.md`).
- `web/src/lib/music.ts`: background music for the vocab games, synthesised with Web Audio (original
  pieces, no audio files): Vinahouse-style remixes (pentatonic hooks on sáo/đàn bầu/saw, build and drop)
  and soft piano; `useGameMusic`/`MusicControls` in `pages/vocab/shared.tsx`, `prefs.music`/`musicStyle`.
  Never add copyrighted songs or remixes (TikTok's licence covers TikTok only).

## Rules

- **Voice:** playful, Gen Z Vietnamese only in greetings, reactions, notifications, buttons, empty
  states and gamification. TOEIC content and `explainVi` stay accurate and plain. Errors about saving,
  backups, imports and data loss stay clear and serious. The owner wants hard cà khịa (roasting answers
  and study habits); rude words only as nói lái or minced oaths; never looks, body, family, money, gender, origin.
- **Content must be original.** Never copy questions, passages or explanations from ETS, Study4,
  dethitracnghiem.vn or any other test site or book, even if asked. The repo and site are public.
  Lists of common words and topics are fine to use as a reference; write meanings and examples yourself.
- Every question carries a skill code that exists in `curriculum.ts` and a Vietnamese explanation
  (`explainVi`). Answers feed `recordAnswer()` so the Dashboard can find weak skills.
- Saved state must stay backward compatible: add new fields to `stateSchema` with `.default(...)`,
  never rename or remove existing ones without a migration.
- Styling: Tailwind, flat colours. One blue accent (`brand-*`), soft per-category chip colours.
  No gradients, glows or blur.
- Keep `api/` and `docker-compose.yml` (the earlier backend design). They are not in every local
  copy, so stage with `git add web` (or specific paths), never `git add -A`.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml` (typecheck, test, build, deploy `web/dist`).
The Pages source must be **GitHub Actions** (Settings → Pages). If the live site shows the README
instead of the app, that setting is still "Deploy from a branch".

Project skills in `.claude/skills/`: `add-vocab`, `add-questions`, `ship`.
