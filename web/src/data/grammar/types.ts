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

export type GrammarLesson = {
  day: number;
  /** The Part 5 skill this lesson belongs to (same as the day's plan.grammar). */
  skill: string;
  title: string;
  /** Rules in Vietnamese, short. A line may hold a pattern such as "S + have/has + V3". */
  points: string[];
  examples: { en: string; vi: string }[];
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
