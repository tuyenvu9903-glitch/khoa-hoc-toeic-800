// One short grammar lesson per program day, studied before that day's Part 5 practice.
// Original content written for this app.
import type { AnswerIndex, Choice4 } from "../reading";

/** A quick check after the lesson: a Part 5-style sentence with one blank ("-------"). */
export type GrammarCheck = {
  sentence: string;
  options: Choice4;
  answer: AnswerIndex;
  explainVi: string;
};

/** Example sentence. Wrap the word to notice in **double stars**; `why` explains it step by step. */
export type GrammarExample = { en: string; vi: string; why?: string };

/** A pattern-spotting trick: what you see around the blank → what to choose. */
export type GrammarTip = { see: string; pick: string; ex?: string; /** A typical wrong version (✗) or a near miss to avoid. */ bad?: string };

export type GrammarLesson = {
  day: number;
  /** The Part 5 skill this lesson belongs to (same as the day's plan.grammar). */
  skill: string;
  title: string;
  /** The one trick to remember (shown first). **double stars** = bold. */
  headline?: string;
  /** "Mẹo": when you SEE this around the blank, PICK that; `ex` is a short example. */
  tips?: GrammarTip[];
  /** "Hiểu nhanh": what the point is, in plain Vietnamese, for a beginner. **double stars** = bold. */
  intro?: string[];
  /** An optional summary table (first row is the header). */
  table?: string[][];
  /** "Cách làm câu Part 5": the steps to follow in the test. */
  steps?: string[];
  /** "Ghi nhớ": short rules. A line may hold a pattern such as "S + have/has + V3". */
  points: string[];
  examples: GrammarExample[];
  /** The trap TOEIC sets with this point. */
  trap: string;
  checks: [GrammarCheck, GrammarCheck, GrammarCheck];
};

type CheckRow = [sentence: string, options: Choice4, explainVi: string];

/** Write the correct option first; the lesson screen shuffles the options. */
export const lesson = (
  day: number,
  skill: string,
  title: string,
  points: string[],
  examples: [en: string, vi: string][],
  trap: string,
  checks: [CheckRow, CheckRow, CheckRow],
): GrammarLesson => ({
  day,
  skill: `R.P5.${skill}`,
  title,
  points,
  examples: examples.map(([en, vi]) => ({ en, vi })),
  trap,
  checks: checks.map(([sentence, options, explainVi]) => ({ sentence, options, answer: 0, explainVi })) as GrammarLesson["checks"],
});

/** A lesson written in the beginner-friendly format: plain explanation, table, steps, examples with reasons. */
export const richLesson = (
  l: Omit<GrammarLesson, "skill" | "checks" | "points"> & { skill: string; points?: string[]; checks: [CheckRow, CheckRow, CheckRow] },
): GrammarLesson => ({
  ...l,
  skill: `R.P5.${l.skill}`,
  points: l.points ?? [],
  checks: l.checks.map(([sentence, options, explainVi]) => ({ sentence, options, answer: 0, explainVi })) as GrammarLesson["checks"],
});
