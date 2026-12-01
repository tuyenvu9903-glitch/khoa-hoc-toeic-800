// The practice library: collocations, word families, Part 5 vocabulary in context and the extra
// grammar lessons, turned into Part 5 items so the shared practice screen, the error log and the
// learned / review marks all work the same way for them.
import { collocationSentence, collocations, type Collocation } from "../data/collocations";
import { contextAsPart5, contextItems, type ContextKind, type Level } from "../data/part5Context";
import { familyExerciseId, wordFamilies, type WordFamily } from "../data/wordFamilies";
import type { Part5Item } from "../data/reading";
import type { AppState } from "./state";

/** A collocation as a Part 5 item: its example with the key word blanked (correct option first). */
export function collocationQuiz(c: Collocation): Part5Item {
  return {
    id: `${c.id}-q`,
    skill: "R.P5.collocation",
    sentence: collocationSentence(c),
    options: [c.key, ...c.distractors],
    answer: 0,
    explainVi: `Cụm cố định: ${c.phrase} = ${c.vi}. ${c.trap} Dịch: ${c.exampleVi}`,
  };
}

export function familyQuiz(f: WordFamily): Part5Item[] {
  return f.exercises.map((x, i) => ({ id: familyExerciseId(f.id, i), skill: "R.P5.wordform", sentence: x.sentence, options: x.options, answer: 0, explainVi: x.explainVi }));
}

/** Which library item (collocation, family, context item) a quiz question belongs to. */
export function libraryIdOf(questionId: string): string | null {
  if (questionId.startsWith("col-") && questionId.endsWith("-q")) return questionId.slice(0, -2);
  if (questionId.startsWith("wf-")) return questionId.replace(/-x\d+$/, "");
  if (questionId.startsWith("p5c-")) return questionId;
  return null;
}

export const allCollocationQuiz: Part5Item[] = collocations.map(collocationQuiz);
export const allFamilyQuiz: Part5Item[] = wordFamilies.flatMap(familyQuiz);
export const allContextQuiz: Part5Item[] = contextItems.map(contextAsPart5);

/** Every library quiz question, for the error log's question index. */
export const libraryQuestions: Part5Item[] = [...allCollocationQuiz, ...allFamilyQuiz, ...allContextQuiz];

export function contextQuiz(filter: { kind?: ContextKind | null; level?: Level | null }): Part5Item[] {
  return contextItems
    .filter((q) => (!filter.kind || q.kind === filter.kind) && (!filter.level || q.level === filter.level))
    .sort((a, b) => a.level - b.level)
    .map(contextAsPart5);
}

export type LibraryCounts = { total: number; learned: number; review: number };

export function countMarks(state: Pick<AppState, "library">, ids: readonly string[]): LibraryCounts {
  let learned = 0;
  let review = 0;
  for (const id of ids) {
    const s = state.library[id]?.status;
    if (s === "learned") learned++;
    else if (s === "review") review++;
  }
  return { total: ids.length, learned, review };
}

/** Quiz questions of the items marked "to review", in a stable order (collocations, families, context). */
export function reviewQuiz(state: Pick<AppState, "library">): Part5Item[] {
  return libraryQuestions.filter((q) => {
    const id = libraryIdOf(q.id);
    return id !== null && state.library[id]?.status === "review";
  });
}
