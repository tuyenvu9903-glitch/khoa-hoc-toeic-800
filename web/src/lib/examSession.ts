// An exam in progress, saved after every change so a reload or a closed tab does not lose it.
// Kept apart from the app state (and from backups): it only matters until the paper is submitted.
import type { ExamPaper } from "../domain/exam";

export type ExamSnapshot = {
  sectionIndex: number;
  /** The current section has started (past its intro screen). */
  started: boolean;
  answers: Record<string, number>;
  listeningIndex: number;
  readingIndex: number;
  /** When the Reading section ends (epoch ms); the clock keeps running while the page is closed. */
  readingDeadline: number | null;
  flags: string[];
  /** The learner skipped Listening because the device has no English voice (no total score then). */
  listeningSkipped?: boolean;
};

export type SavedExam = { kind: "mock" | "mini"; paper: ExamPaper; snapshot: ExamSnapshot; savedAt: string };

const KEY = "toeic800.examSession.v1";

export const emptySnapshot = (): ExamSnapshot => ({
  sectionIndex: 0,
  started: false,
  answers: {},
  listeningIndex: 0,
  readingIndex: 0,
  readingDeadline: null,
  flags: [],
});

export function saveExam(saved: SavedExam): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    // Storage full or blocked: the exam still runs, it just cannot be resumed.
  }
}

/** The saved exam of this kind, or null (also when the stored value is broken). */
export function loadExam(kind: SavedExam["kind"]): SavedExam | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as SavedExam;
    if (s.kind !== kind || !s.paper?.sections?.length || typeof s.snapshot?.sectionIndex !== "number") return null;
    return s;
  } catch {
    return null;
  }
}

export function clearExam(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
