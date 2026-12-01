import { describe, expect, it } from "vitest";
import { dailyPlan } from "../dailyPlan";
import { checkId, grammarLessons, lessonByDay } from ".";

describe("grammar lessons", () => {
  it("has one lesson per program day, on that day's Part 5 skill", () => {
    expect(grammarLessons.map((l) => l.day)).toEqual(dailyPlan.map((d) => d.day));
    for (const d of dailyPlan) expect(lessonByDay.get(d.day)!.skill, `day ${d.day}`).toBe(d.grammar);
  });

  it("never repeats a title", () => {
    expect(new Set(grammarLessons.map((l) => l.title)).size).toBe(grammarLessons.length);
  });

  it("has rules, examples, a trap and three well-formed checks", () => {
    for (const l of grammarLessons) {
      expect(l.points.length + (l.steps?.length ?? 0), `day ${l.day}`).toBeGreaterThanOrEqual(2);
      expect(l.examples.length + (l.tips?.length ?? 0), `day ${l.day}`).toBeGreaterThanOrEqual(2);
      if (l.day <= 14) expect(l.tips?.length, `day ${l.day} tips`).toBeGreaterThanOrEqual(3);
      expect(l.trap.length, `day ${l.day}`).toBeGreaterThan(20);
      for (const c of l.checks) {
        expect(c.sentence.split("-------"), `day ${l.day}: ${c.sentence}`).toHaveLength(2);
        expect(new Set(c.options).size, `day ${l.day}: ${c.sentence}`).toBe(4);
        expect(c.explainVi.length, `day ${l.day}`).toBeGreaterThan(5);
      }
    }
    expect(new Set(grammarLessons.flatMap((l) => l.checks.map((_, i) => checkId(l.day, i)))).size).toBe(grammarLessons.length * 3);
  });
});
