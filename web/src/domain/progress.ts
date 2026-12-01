// Day-by-day progression. A day must be finished before the next one opens, and the next day
// opens on a later calendar date, so the course really is one lesson per day.
import { dailyPlan, planForDay, type DayPlan } from "../data/dailyPlan";
import { packByDay, type DayPack } from "../data/dayPacks";
import { wordListByDay } from "../data/dayWords";
import type { VocabTopic } from "../data/vocabulary";
import { topicFit, vocabulary, type VocabWord } from "../data/vocabulary";
import type { SrsCard } from "./srs";

export const PROGRAM_DAYS = 56;

export type Progress = {
  /** The day the learner is on (1..56). */
  day: number;
  /** Local date (YYYY-MM-DD) on which the current day was opened. */
  dayStartedOn: string | null;
  /** Mission kinds finished, keyed by program day. Vocabulary is computed from the SRS cards instead. */
  done: Record<string, string[]>;
};

export const initialProgress = (): Progress => ({ day: 1, dayStartedOn: null, done: {} });

export type MissionKindTracked = "vocab" | "grammar" | "listening" | "reading" | "mini_test";

// ---------------------------------------------------------------- vocabulary schedule

/**
 * Split the whole word list over the 56 days. A day with a pack or a word list gets its own words;
 * the original topic words are spread over the days whose plan topic matches, so every word has a day.
 */
export function buildWordSchedule(words: readonly VocabWord[] = vocabulary, days = PROGRAM_DAYS, { fitTopics = true } = {}): string[][] {
  const idByWord = new Map(words.map((w) => [w.word, w.id]));
  const packIds = new Set<string>();
  const schedule: string[][] = Array.from({ length: days }, (_, i) => {
    const own = packByDay.get(i + 1)?.words ?? wordListByDay.get(i + 1)?.words ?? [];
    const ids = own.map(([word]) => idByWord.get(word)).filter((id): id is string => !!id);
    ids.forEach((id) => packIds.add(id));
    return ids;
  });

  const queues = new Map<string, string[]>();
  for (const w of words) {
    if (packIds.has(w.id)) continue;
    const q = queues.get(w.topic) ?? [];
    q.push(w.id);
    queues.set(w.topic, q);
  }
  const legacyTotal = [...queues.values()].reduce((n, q) => n + q.length, 0);
  const perDay = Math.ceil(legacyTotal / days);

  for (let d = 0; d < days; d++) {
    const topic = packByDay.get(d + 1)?.topic ?? planForDay(d + 1).vocabTopic;
    let need = perDay;
    const own = queues.get(topic) ?? [];
    while (need > 0 && own.length > 0) {
      schedule[d]!.push(own.shift()!);
      need--;
    }
    while (need > 0) {
      const biggest = [...queues.values()].sort((a, b) => b.length - a.length)[0];
      if (!biggest || biggest.length === 0) break;
      schedule[d]!.push(biggest.shift()!);
      need--;
    }
  }
  // Anything left goes to the lightest days.
  for (const q of queues.values()) {
    while (q.length > 0) {
      const lightest = schedule.reduce((best, s, i) => (s.length < schedule[best]!.length ? i : best), 0);
      schedule[lightest]!.push(q.shift()!);
    }
  }
  return fitTopics ? moveMisfits(schedule, words, packIds) : schedule;
}

/** A day may grow up to this many words when misplaced words move onto it (days run 30–43 words). */
const MAX_DAY_WORDS = 45;

/**
 * The original topic words are spread out by count, so a few land on a day whose theme is far from
 * their own (hotel words on a tech day). Move each such word to the closest-fitting day: the same
 * topic first, then the same group, then a near topic; the nearest day wins, then the lightest.
 * Words of the day packs and word lists never move, and a word that already fits stays where it is.
 *
 * A word only ever moves to a LATER day. Learners already in the course were scheduled with the old
 * plan: a word moved to an earlier day would never be shown to someone who has passed that day, and
 * one moved onto their current day would turn a finished vocabulary step back into "not done".
 * Moving later is safe: whoever passed the old day already has the word in SRS.
 * A misfit with no later fitting day stays where it is.
 */
function moveMisfits(schedule: string[][], words: readonly VocabWord[], fixedIds: ReadonlySet<string>): string[][] {
  const topicOf = new Map(words.map((w) => [w.id, w.topic]));
  const dayTopics = schedule.map((_, i) => topicForDay(i + 1));
  const result = schedule.map((ids) => [...ids]);
  for (let d = 0; d < schedule.length; d++) {
    for (const id of schedule[d]!) {
      const topic = topicOf.get(id);
      if (!topic || fixedIds.has(id) || topicFit(dayTopics[d]!, topic) !== null) continue;
      let best = -1;
      let bestKey: [number, number, number] | null = null;
      for (let t = d + 1; t < result.length; t++) {
        const fit = topicFit(dayTopics[t]!, topic);
        if (fit === null || result[t]!.length >= MAX_DAY_WORDS) continue;
        const key: [number, number, number] = [fit, Math.abs(t - d), result[t]!.length];
        if (!bestKey || key[0] < bestKey[0] || (key[0] === bestKey[0] && (key[1] < bestKey[1] || (key[1] === bestKey[1] && key[2] < bestKey[2])))) {
          best = t;
          bestKey = key;
        }
      }
      if (best >= 0) {
        result[d] = result[d]!.filter((x) => x !== id);
        result[best]!.push(id);
      }
    }
  }
  return result;
}

export const wordSchedule = buildWordSchedule();

/** The topic of a day's words: its pack's or word list's, else the plan's. */
export function topicForDay(day: number): VocabTopic {
  return packByDay.get(day)?.topic ?? wordListByDay.get(day)?.topic ?? planForDay(day).vocabTopic;
}

const wordById = new Map(vocabulary.map((w) => [w.id, w]));

export function wordsForDay(day: number): VocabWord[] {
  return (wordSchedule[day - 1] ?? []).map((id) => wordById.get(id)!).filter(Boolean);
}

/** Words of every day up to and including `day`. */
export function unlockedWords(day: number): VocabWord[] {
  return wordSchedule.slice(0, Math.max(0, day)).flatMap((ids) => ids.map((id) => wordById.get(id)!));
}

export function dayVocabDone(srs: Record<string, SrsCard>, day: number): boolean {
  return wordsForDay(day).every((w) => srs[w.id]);
}

/** Marker in `progress.done[day]` once that day's vocabulary test is passed. */
export const VOCAB_TEST = "vocab_test";
/** Share of correct answers (in %) needed to pass a day's vocabulary test. */
export const DAY_TEST_PASS = 80;

/**
 * A day's vocabulary test is passed. Days before the current one count as passed: they were
 * finished before the test existed, or the learner could not have moved past them without it.
 */
export function dayTestPassed(progress: Progress, day: number): boolean {
  return day < progress.day || (progress.done[String(day)] ?? []).includes(VOCAB_TEST);
}

/** Marker in `progress.done[day]` once that day's grammar lesson (and its quick check) is finished. */
export const GRAMMAR_LESSON = "grammar_lesson";

/**
 * A day's grammar lesson is finished. As with the vocabulary test, days before the current one
 * count as finished (they were completed before lessons existed, or could not be passed without it).
 */
export function grammarLessonDone(progress: Progress, day: number): boolean {
  return day < progress.day || (progress.done[String(day)] ?? []).includes(GRAMMAR_LESSON);
}

/** Mark a kind done on a given day (not only the current one). */
export function markDayKindDone(progress: Progress, day: number, kind: string): Progress {
  const key = String(day);
  const current = progress.done[key] ?? [];
  return current.includes(kind) ? progress : { ...progress, done: { ...progress.done, [key]: [...current, kind] } };
}

// ---------------------------------------------------------------- completion

export function requiredKinds(plan: DayPlan): MissionKindTracked[] {
  const kinds: MissionKindTracked[] = ["vocab", "grammar", "listening", "reading"];
  if (plan.test) kinds.push("mini_test");
  return kinds;
}

export function isKindDone(progress: Progress, srs: Record<string, SrsCard>, day: number, kind: string): boolean {
  // Vocabulary counts only when the day's words are learned and its test is passed.
  if (kind === "vocab") return dayVocabDone(srs, day) && dayTestPassed(progress, day);
  // Grammar counts only once the day's lesson is studied and its practice is done.
  if (kind === "grammar") return grammarLessonDone(progress, day) && (progress.done[String(day)] ?? []).includes(kind);
  return (progress.done[String(day)] ?? []).includes(kind);
}

export function remainingKinds(progress: Progress, srs: Record<string, SrsCard>, day = progress.day): MissionKindTracked[] {
  return requiredKinds(planForDay(day)).filter((k) => !isKindDone(progress, srs, day, k));
}

export function isDayComplete(progress: Progress, srs: Record<string, SrsCard>, day = progress.day): boolean {
  return remainingKinds(progress, srs, day).length === 0;
}

export function markKindDone(progress: Progress, kind: string): Progress {
  const key = String(progress.day);
  const current = progress.done[key] ?? [];
  return current.includes(kind) ? progress : { ...progress, done: { ...progress.done, [key]: [...current, kind] } };
}

/**
 * Open today's day if needed, and move to the next day when the current one is complete and it
 * was opened on an earlier date. Returns the same object when nothing changes.
 */
export function advanceProgress(progress: Progress, srs: Record<string, SrsCard>, today: string): Progress {
  if (progress.dayStartedOn === null) return { ...progress, dayStartedOn: today };
  if (progress.day >= PROGRAM_DAYS) return progress;
  if (today > progress.dayStartedOn && isDayComplete(progress, srs)) {
    return { ...progress, day: progress.day + 1, dayStartedOn: today };
  }
  return progress;
}

/**
 * "Học vượt": open the next day right now, without waiting for a new calendar date. Only when the
 * current day is complete; returns the same object otherwise.
 */
export function studyAhead(progress: Progress, srs: Record<string, SrsCard>, today: string): Progress {
  if (progress.day >= PROGRAM_DAYS || !isDayComplete(progress, srs)) return progress;
  return { ...progress, day: progress.day + 1, dayStartedOn: today };
}

export function programFinished(progress: Progress, srs: Record<string, SrsCard>): boolean {
  return progress.day >= PROGRAM_DAYS && isDayComplete(progress, srs);
}

// ---------------------------------------------------------------- what is open

const plansUpTo = (day: number) => dailyPlan.filter((p) => p.day <= day);
const packsUpTo = (day: number): DayPack[] => plansUpTo(day).flatMap((p) => packByDay.get(p.day) ?? []);

/**
 * First day on which a listening part is studied (null if never). Part 1 is taught on day 1
 * (lesson notes of "Làm quen đề TOEIC") although week 1's listening missions are Part 2 packs.
 */
export function firstListeningDay(part: "1" | "2" | "3" | "4"): number | null {
  if (part === "1") return 1;
  return dailyPlan.find((p) => p.listeningPart === part)?.day ?? null;
}

export function listeningUnlocked(day: number, part: "1" | "2" | "3" | "4"): boolean {
  const first = firstListeningDay(part);
  return first !== null && first <= day;
}

/** Part 5 skills studied so far (from the plan and from the packs' questions). */
export function unlockedGrammar(day: number): Set<string> {
  const skills = new Set(plansUpTo(day).map((p) => p.grammar));
  for (const pack of packsUpTo(day)) pack.part5.forEach((i) => skills.add(i.skill));
  return skills;
}

export function firstGrammarDay(skill: string): number | null {
  return dailyPlan.find((p) => p.grammar === skill)?.day ?? null;
}

/** The general Part 7 bank opens with the first Part 7 day; packs bring their own passage earlier. */
export function part7BankUnlocked(day: number): boolean {
  const first = dailyPlan.find((p) => p.readingPart === "7")?.day;
  return first !== undefined && first <= day;
}

/** First day of Part 6 (text completion) in the plan, or null if never. */
export function firstPart6Day(): number | null {
  return dailyPlan.find((p) => p.readingPart === "6")?.day ?? null;
}

export function part6Unlocked(day: number): boolean {
  const first = firstPart6Day();
  return first !== null && first <= day;
}

export function firstTestDay(): number {
  return dailyPlan.find((p) => p.test)?.day ?? PROGRAM_DAYS;
}

export function miniTestUnlocked(day: number): boolean {
  return firstTestDay() <= day;
}

/** Listening parts studied so far, for building a mini test from known material only. */
export function studiedListeningParts(day: number): ("1" | "2" | "3" | "4")[] {
  return (["1", "2", "3", "4"] as const).filter((p) => listeningUnlocked(day, p));
}
