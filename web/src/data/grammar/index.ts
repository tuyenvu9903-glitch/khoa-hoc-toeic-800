import type { GrammarLesson } from "./types";
import { weeks1to4 } from "./weeks1to4";
import { weeks5to8 } from "./weeks5to8";
import { lessonTips } from "./tips";

export type { GrammarCheck, GrammarLesson, GrammarTip } from "./types";

export const grammarLessons: GrammarLesson[] = [...weeks1to4, ...weeks5to8]
  .map((l) => ({ ...l, ...lessonTips[l.day] }))
  .sort((a, b) => a.day - b.day);
export const lessonByDay = new Map(grammarLessons.map((l) => [l.day, l]));

/** Id under which a lesson's quick-check answer is recorded (and found again in the error log). */
export const checkId = (day: number, i: number) => `gl-${day}-q${i + 1}`;
