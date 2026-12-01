// Validator for Part 7: enough single, double and triple sets for three full tests, question types
// that need real reading (cross-document, NOT/EXCEPT, vocabulary in context, sentence insertion).
import { describe, expect, it } from "vitest";
import { skillRows } from "./curriculum";
import { dayPacks } from "./dayPacks";
import { allPart7Sets, docsOf, part7ForDay, part7More } from "./reading";

const skillByCode = new Map(skillRows.map((s) => [s.code, s]));
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

describe("Part 7 bank", () => {
  const all = [...allPart7Sets, ...dayPacks.map((p) => p.part7)];
  const multi = all.filter((s) => docsOf(s).length > 1);

  it("has unique ids, valid skills, four distinct options and an explanation", () => {
    const ids = all.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of all) {
      for (const q of s.questions) {
        expect(skillByCode.get(q.skill)?.part, `${s.id} ${q.skill}`).toBe("7");
        expect(new Set(q.options).size, s.id).toBe(4);
        expect(q.explainVi.length, s.id).toBeGreaterThan(10);
      }
    }
  });

  it("has enough sets for three full tests: 30 single, 6 double and 9 triple", () => {
    expect(all.filter((s) => docsOf(s).length === 1).length).toBeGreaterThanOrEqual(30);
    expect(all.filter((s) => docsOf(s).length === 2).length).toBeGreaterThanOrEqual(6);
    expect(all.filter((s) => docsOf(s).length === 3).length).toBeGreaterThanOrEqual(9);
  });

  it("asks 5 questions per multi-passage set, with at least one that links the documents", () => {
    for (const s of multi) {
      expect(s.questions, s.id).toHaveLength(5);
      const link = docsOf(s).length === 2 ? "R.P7.double" : "R.P7.triple";
      expect(s.questions.some((q) => q.skill === link), `${s.id} needs a ${link} question`).toBe(true);
    }
  });

  it("writes the new single passages at real test length (at least 120 words)", () => {
    for (const s of part7More.filter((x) => docsOf(x).length === 1)) expect(words(s.passage), s.id).toBeGreaterThanOrEqual(120);
  });

  it("marks four insertion points for sentence-insertion questions, used once each", () => {
    for (const s of all) {
      for (const q of s.questions.filter((x) => x.skill === "R.P7.insert")) {
        for (const m of ["[1]", "[2]", "[3]", "[4]"]) expect(s.passage.split(m).length - 1, `${s.id} ${m}`).toBe(1);
        expect([...q.options].sort(), s.id).toEqual(["[1]", "[2]", "[3]", "[4]"]);
      }
    }
  });

  it("quotes a word that is really in the text for vocabulary questions", () => {
    for (const s of all) {
      const text = docsOf(s).map((d) => d.text).join(" ").toLowerCase();
      for (const q of s.questions.filter((x) => x.skill === "R.P7.vocab")) {
        const w = q.question.match(/"([^"]+)"/)?.[1];
        expect(w, s.id).toBeDefined();
        expect(text.includes(w!.toLowerCase()), `${s.id}: "${w}"`).toBe(true);
      }
    }
  });

  it("covers the main question types", () => {
    const skills = new Set(all.flatMap((s) => s.questions.map((q) => q.skill)));
    for (const k of ["detail", "inference", "notexcept", "vocab", "insert", "double", "triple"]) expect(skills.has(`R.P7.${k}`), k).toBe(true);
  });

  it("gives each new set a course day between 15 and 56, one set per day", () => {
    const days = part7More.map((s) => s.day);
    for (const d of days) expect(d !== undefined && d >= 15 && d <= 56).toBe(true);
    expect(new Set(days).size).toBe(days.length);
    for (const d of days) expect(part7ForDay(d!)).toHaveLength(1);
  });
});
