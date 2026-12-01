import { beforeEach, describe, expect, it } from "vitest";
import { fullTests } from "../data/fullTests";
import { buildFullTest } from "./papers";
import { clearExam, emptySnapshot, loadExam, saveExam } from "./examSession";

// Tests run in Node: give the module a small in-memory localStorage.
const store = new Map<string, string>();
globalThis.localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
  clear: () => store.clear(),
  key: () => null,
  length: 0,
} as Storage;

describe("exam session", () => {
  beforeEach(() => store.clear());

  it("saves and restores an exam in progress, including the reading deadline", () => {
    const paper = buildFullTest(fullTests[0]!);
    const snapshot = { ...emptySnapshot(), sectionIndex: 1, started: true, answers: { [paper.sections[1]!.groups[0]!.questions[0]!.id]: 2 }, readingIndex: 7, readingDeadline: 1_900_000_000_000, flags: ["x"] };
    saveExam({ kind: "mock", paper, snapshot, savedAt: "2026-12-01T10:00:00Z" });
    const back = loadExam("mock")!;
    expect(back.paper.id).toBe("full-1");
    expect(back.snapshot).toEqual(snapshot);
  });

  it("does not hand a mock exam to the mini test page, and ignores broken data", () => {
    saveExam({ kind: "mock", paper: buildFullTest(fullTests[0]!), snapshot: emptySnapshot(), savedAt: "x" });
    expect(loadExam("mini")).toBeNull();
    store.set("toeic800.examSession.v1", "{broken");
    expect(loadExam("mock")).toBeNull();
  });

  it("clears the exam once it is submitted", () => {
    saveExam({ kind: "mini", paper: buildFullTest(fullTests[1]!), snapshot: emptySnapshot(), savedAt: "x" });
    clearExam();
    expect(loadExam("mini")).toBeNull();
  });
});
