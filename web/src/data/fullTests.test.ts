// The three full tests must match the real test layout, never share a question, and only use sets
// of days the learner has reached when the test opens.
import { describe, expect, it } from "vitest";
import { paperQuestions } from "../domain/exam";
import { buildFullTest } from "../lib/papers";
import { allListeningSets } from "./listening";
import { allPart7Sets } from "./reading";
import { fullTests } from "./fullTests";

const PER_PART = { "1": 6, "2": 25, "3": 39, "4": 30, "5": 30, "6": 16, "7": 54 } as const;
const dayOf = new Map([...allListeningSets, ...allPart7Sets].map((s) => [s.id, s.day]));

describe("full tests", () => {
  it("has three tests of exactly 200 questions in the real Part layout and timing", () => {
    expect(fullTests).toHaveLength(3);
    for (const t of fullTests) {
      const paper = buildFullTest(t);
      const qs = paperQuestions(paper);
      expect(qs, t.id).toHaveLength(200);
      for (const [part, n] of Object.entries(PER_PART)) expect(qs.filter((q) => q.part === part), `${t.id} Part ${part}`).toHaveLength(n);
      expect(paper.sections.map((s) => [s.kind, s.minutes])).toEqual([["listening", 45], ["reading", 75]]);
      expect(new Set(qs.map((q) => q.id)).size, t.id).toBe(200);
    }
  });

  it("never uses the same item or set in two tests", () => {
    const all = fullTests.flatMap((t) => [...t.part1, ...t.part2, ...t.part3, ...t.part4, ...t.part5, ...t.part6, ...t.part7]);
    expect(new Set(all).size).toBe(all.length);
  });

  it("only uses sets of days up to the unlock day", () => {
    for (const t of fullTests) {
      for (const id of [...t.part3, ...t.part4, ...t.part7]) {
        const d = dayOf.get(id);
        if (d !== undefined) expect(d, `${t.id} ${id}`).toBeLessThanOrEqual(t.unlockDay);
      }
    }
  });

  it("builds the same paper every time (fixed option order)", () => {
    const a = paperQuestions(buildFullTest(fullTests[0]!)).map((q) => q.options.join("|"));
    const b = paperQuestions(buildFullTest(fullTests[0]!)).map((q) => q.options.join("|"));
    expect(a).toEqual(b);
  });

  it("does not always put the right answer in the same position", () => {
    for (const t of fullTests) {
      const pos = new Set(paperQuestions(buildFullTest(t)).map((q) => q.answer));
      expect(pos.size, t.id).toBeGreaterThanOrEqual(3);
    }
  });
});
