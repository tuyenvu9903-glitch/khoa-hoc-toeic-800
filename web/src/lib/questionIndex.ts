// Look up any practice question by the id stored in the error log, across banks and day packs.
import { dayPacks } from "../data/dayPacks";
import { allListeningSets, part2Items, type ListeningSet, type Part2Item } from "../data/listening";
import { part1Items, type Part1Item, type Part1Scene } from "../data/part1";
import { fillBlanks, part6Sets, type Part6Set } from "../data/part6";
import { checkId, grammarLessons } from "../data/grammar";
import { bonusLessons } from "../data/grammar/bonus";
import { libraryQuestions } from "./library";
import { part5Items, type Part5Item, type Part7Set, allPart7Sets, docsOf } from "../data/reading";
import type { ScriptLine } from "./speech";

export type IndexedQuestion = {
  id: string;
  part: "1" | "2" | "3" | "4" | "5" | "6" | "7";
  skill: string;
  /** Printed question, or the spoken prompt for Part 2. */
  question: string;
  options: string[];
  answer: number;
  explainVi: string;
  /** Listening script or reading passage the question belongs to. */
  script?: ScriptLine[];
  passage?: { title: string; text: string };
  /** Part 1 picture. */
  picture?: { scene: Part1Scene; alt: string };
};

function fromPart1(i: Part1Item): IndexedQuestion {
  return {
    id: i.id,
    part: "1",
    skill: i.skill,
    question: "Chọn câu mô tả đúng nhất bức tranh.",
    options: [...i.options],
    answer: i.answer,
    explainVi: i.explainVi,
    picture: { scene: i.scene, alt: i.alt },
  };
}
function fromPart6(s: Part6Set): IndexedQuestion[] {
  return s.questions.map((q, n) => ({
    id: `${s.id}-q${n + 1}`,
    part: "6",
    skill: q.skill,
    question: `Chỗ trống (${n + 1}) trong đoạn văn.`,
    options: [...q.options],
    answer: q.answer,
    explainVi: q.explainVi,
    // The blank being reviewed is numbered; the other blanks show their answers.
    passage: { title: s.title, text: fillBlanks(s.passage, (k) => (k === n + 1 ? `-------(${k})-------` : s.questions[k - 1]!.options[s.questions[k - 1]!.answer])) },
  }));
}

function fromPart2(i: Part2Item): IndexedQuestion {
  return { id: i.id, part: "2", skill: i.skill, question: i.prompt, options: [...i.options], answer: i.answer, explainVi: i.explainVi };
}
function fromTalk(s: ListeningSet): IndexedQuestion[] {
  return s.questions.map((q, n) => ({
    id: `${s.id}-q${n + 1}`,
    part: s.part,
    skill: q.skill,
    question: q.question,
    options: [...q.options],
    answer: q.answer,
    explainVi: q.explainVi,
    script: s.lines,
  }));
}
function fromPart5(i: Part5Item): IndexedQuestion {
  return { id: i.id, part: "5", skill: i.skill, question: i.sentence, options: [...i.options], answer: i.answer, explainVi: i.explainVi };
}
function fromPart7(s: Part7Set): IndexedQuestion[] {
  return s.questions.map((q, n) => ({
    id: `${s.id}-q${n + 1}`,
    part: "7",
    skill: q.skill,
    question: q.question,
    options: [...q.options],
    answer: q.answer,
    explainVi: q.explainVi,
    passage: { title: s.title, text: docsOf(s).map((d, i) => (i === 0 ? d.text : `— ${d.title} —\n\n${d.text}`)).join("\n\n") },
  }));
}

const all: IndexedQuestion[] = [
  ...part1Items.map(fromPart1),
  ...part6Sets.flatMap(fromPart6),
  ...[...grammarLessons, ...bonusLessons].flatMap((l) =>
    l.checks.map((c, i) => ({ id: checkId(l.day, i), part: "5" as const, skill: l.skill, question: c.sentence, options: [...c.options], answer: c.answer, explainVi: c.explainVi })),
  ),
  ...part2Items.map(fromPart2),
  ...allListeningSets.flatMap(fromTalk),
  ...part5Items.map(fromPart5),
  ...libraryQuestions.map(fromPart5),
  ...allPart7Sets.flatMap(fromPart7),
  ...dayPacks.flatMap((p) => [
    ...p.part2.map(fromPart2),
    ...(p.talk ? fromTalk(p.talk) : []),
    ...p.part5.map(fromPart5),
    ...fromPart7(p.part7),
  ]),
];

export const questionById = new Map(all.map((q) => [q.id, q]));
