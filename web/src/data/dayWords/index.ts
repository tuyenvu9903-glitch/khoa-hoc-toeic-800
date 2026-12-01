// Word lists for the days without a full day pack (days 15–56). Each day gets one topic and its
// own words, so the whole course reaches the 2,000-word goal. Listening and reading for these
// days still come from the general banks.
import type { WordRow } from "../dayPacks/types";
import type { VocabTopic } from "../vocabulary";
import { week3 } from "./week3";
import { week4 } from "./week4";
import { week5 } from "./week5";
import { week6 } from "./week6";
import { week7 } from "./week7";
import { week8 } from "./week8";

export type DayWords = { day: number; topic: VocabTopic; words: WordRow[] };

export const dayWordLists: DayWords[] = [...week3, ...week4, ...week5, ...week6, ...week7, ...week8].sort((a, b) => a.day - b.day);

export const wordListByDay = new Map(dayWordLists.map((d) => [d.day, d]));
