// Assembling exam papers from the question banks and day packs.
import { dayPacks } from "../data/dayPacks";
import { allListeningSets, openSets, part2Items } from "../data/listening";
import type { FullTest } from "../data/fullTests";
import { part1Items } from "../data/part1";
import { part6Sets } from "../data/part6";
import { allPart7Sets, openDayPart7, part5Items, part7Sets } from "../data/reading";
import { buildPaper, groupFromPart1, groupFromPart2, groupFromPart5, groupFromPart6, groupFromPart7, groupFromTalk, paperQuestions, type ExamPaper } from "../domain/exam";
import { shuffle } from "../domain/learn";
import { listeningUnlocked, part6Unlocked, part7BankUnlocked, unlockedGrammar } from "../domain/progress";
import { localDateKey, recordAnswer, type AppState } from "./state";

/** Real TOEIC pace for Reading: 75 minutes for 100 questions. */
const readingMinutes = (questions: number) => Math.max(5, Math.ceil(questions * 0.75));

/** The weekly mini test: only parts, skills and day packs already reached on `day`. */
export function buildMiniPaper(day: number): ExamPaper {
  const packs = dayPacks.filter((p) => p.day <= day);
  const skills = unlockedGrammar(day);
  const hasP3 = listeningUnlocked(day, "3");
  const p1 = listeningUnlocked(day, "1") ? shuffle(part1Items).slice(0, 2) : [];
  const p6 = part6Unlocked(day) ? shuffle(part6Sets).slice(0, 1) : [];
  const p2 = shuffle([...part2Items, ...packs.flatMap((p) => p.part2)]).slice(0, hasP3 ? 5 : 8);
  const talks = hasP3 ? shuffle([...openSets("3", day), ...openSets("4", day).filter(() => listeningUnlocked(day, "4")), ...packs.flatMap((p) => (p.talk ? [p.talk] : []))]).slice(0, 1) : [];
  const p5 = shuffle([...part5Items.filter((i) => skills.has(i.skill)), ...packs.flatMap((p) => p.part5)]).slice(0, 6);
  const p7 = shuffle([...(part7BankUnlocked(day) ? part7Sets : []), ...openDayPart7(day), ...packs.map((p) => p.part7)]).slice(0, 1);
  const readingQ = p5.length + p6.length * 4 + p7.reduce((n, s) => n + s.questions.length, 0);
  return buildPaper(`mini-${day}`, `Mini test · Ngày ${day}`, [
    { kind: "listening", minutes: 7, groups: [...p1.map((i) => groupFromPart1(i)), ...p2.map((i) => groupFromPart2(i)), ...talks.map((t) => groupFromTalk(t))] },
    { kind: "reading", minutes: readingMinutes(readingQ), groups: [...p5.map((i) => groupFromPart5(i)), ...p6.map((s) => groupFromPart6(s)), ...p7.map((s) => groupFromPart7(s))] },
  ]);
}

/** A practice paper of about 50 questions, a quarter of the real test, with all seven parts (only sets of days reached). */
export function buildShortMock(day: number): ExamPaper {
  const p1 = shuffle(part1Items).slice(0, 3);
  const p2 = shuffle([...part2Items, ...dayPacks.flatMap((p) => p.part2)]).slice(0, 7);
  const p3 = shuffle([...openSets("3", day), ...dayPacks.flatMap((p) => (p.talk?.part === "3" ? [p.talk] : []))]).slice(0, 3);
  const p4 = shuffle([...openSets("4", day), ...dayPacks.flatMap((p) => (p.talk?.part === "4" ? [p.talk] : []))]).slice(0, 2);
  const p5 = shuffle([...part5Items, ...dayPacks.flatMap((p) => p.part5)]).slice(0, 12);
  const p6 = shuffle(part6Sets).slice(0, 1);
  const p7 = shuffle([...part7Sets, ...openDayPart7(day), ...dayPacks.map((p) => p.part7)]).slice(0, 3);
  const readingQ = p5.length + p6.length * 4 + p7.reduce((n, s) => n + s.questions.length, 0);
  return buildPaper("short-mock", "Đề thi thử rút gọn", [
    {
      kind: "listening",
      minutes: 20,
      groups: [...p1.map((i) => groupFromPart1(i)), ...p2.map((i) => groupFromPart2(i)), ...p3.map((s) => groupFromTalk(s)), ...p4.map((s) => groupFromTalk(s))],
    },
    { kind: "reading", minutes: readingMinutes(readingQ), groups: [...p5.map((i) => groupFromPart5(i)), ...p6.map((s) => groupFromPart6(s)), ...p7.map((s) => groupFromPart7(s))] },
  ]);
}

// ------------------------------------------------------------------ full tests

/** Small seeded generator, so a full test always has the same option order. */
function seeded(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const byId = <T extends { id: string }>(items: T[]) => new Map(items.map((i) => [i.id, i]));
const pick = <T>(map: Map<string, T>, ids: string[], what: string): T[] =>
  ids.map((id) => {
    const v = map.get(id);
    if (!v) throw new Error(`Full test: unknown ${what} ${id}`);
    return v;
  });

/** A fixed 200-question test: Listening 100 (about 45 minutes), Reading 100 (75 minutes). */
export function buildFullTest(test: FullTest): ExamPaper {
  const rng = seeded(test.id);
  const sets = byId([...allListeningSets, ...dayPacks.flatMap((p) => (p.talk ? [p.talk] : []))]);
  const p1 = pick(byId(part1Items), test.part1, "Part 1 item");
  const p2 = pick(byId([...part2Items, ...dayPacks.flatMap((p) => p.part2)]), test.part2, "Part 2 item");
  const p3 = pick(sets, test.part3, "Part 3 set");
  const p4 = pick(sets, test.part4, "Part 4 set");
  const p5 = pick(byId([...part5Items, ...dayPacks.flatMap((p) => p.part5)]), test.part5, "Part 5 item");
  const p6 = pick(byId(part6Sets), test.part6, "Part 6 set");
  const p7 = pick(byId([...allPart7Sets, ...dayPacks.map((p) => p.part7)]), test.part7, "Part 7 set");
  return buildPaper(test.id, test.title, [
    {
      kind: "listening",
      minutes: 45,
      groups: [
        ...p1.map((i) => groupFromPart1(i, rng)),
        ...p2.map((i) => groupFromPart2(i, rng)),
        ...p3.map((s) => groupFromTalk(s, rng)),
        ...p4.map((s) => groupFromTalk(s, rng)),
      ],
    },
    {
      kind: "reading",
      minutes: 75,
      groups: [...p5.map((i) => groupFromPart5(i, rng)), ...p6.map((s) => groupFromPart6(s, rng)), ...p7.map((s) => groupFromPart7(s, rng))],
    },
  ]);
}

/**
 * Store a finished paper: every answer updates skill stats and the error log; mock tests also
 * save the estimated score so the Dashboard shows it as the current estimate.
 */
export function recordExam(
  state: AppState,
  paper: ExamPaper,
  answers: Record<string, number>,
  estimate: { listening: number; reading: number } | null,
  now: Date = new Date(),
): AppState {
  let s = state;
  for (const q of paperQuestions(paper)) {
    s = recordAnswer(
      s,
      {
        questionId: q.id,
        skillCode: q.skill,
        part: q.part,
        correct: answers[q.id] === q.answer,
        chosen: answers[q.id] !== undefined ? q.options[answers[q.id]!] : undefined,
        responseMs: 30_000,
        errorClass: Number(q.part) <= 4 ? "listening_gap" : q.part === "5" ? "grammar_gap" : "reading_gap",
      },
      now,
    );
  }
  if (estimate) {
    s = {
      ...s,
      scores: [
        ...s.scores,
        { at: now.toISOString(), listening: estimate.listening, reading: estimate.reading, total: estimate.listening + estimate.reading, source: `${paper.id}@${localDateKey(now)}` },
      ],
    };
  }
  return s;
}
