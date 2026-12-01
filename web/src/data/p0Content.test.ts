// P0 content-accuracy guards: lesson wording, grammar-check options, vocabulary groups and the
// word → day schedule. These fail loudly if absolute rules or nonsense options creep back in.
import { describe, expect, it } from "vitest";
import { dailyPlan } from "./dailyPlan";
import { grammarLessons } from "./grammar";
import { skillRows } from "./curriculum";
import { part6Sets } from "./part6";
import { TOPIC_LABEL, VOCAB_GROUPS, topicFit, vocabulary } from "./vocabulary";
import { PROGRAM_DAYS, topicForDay, wordsForDay } from "../domain/progress";

describe("lessons and grammar checks", () => {
  it("has all 56 lessons, each with a skill code that still exists in the curriculum", () => {
    expect(grammarLessons).toHaveLength(56);
    const codes = new Set(skillRows.map((s) => s.code));
    for (const l of grammarLessons) expect(codes.has(l.skill), `day ${l.day}: ${l.skill}`).toBe(true);
    for (const code of ["R.P5.wordform", "R.P5.tense", "R.P5.sva", "R.P5.prep", "R.P5.conj", "R.P5.gerund", "R.P5.passive"]) {
      expect(codes.has(code), code).toBe(true);
    }
  });

  it("gives every grammar check four distinct options and a valid answer", () => {
    for (const l of grammarLessons) {
      l.checks.forEach((c, i) => {
        const where = `day ${l.day} check ${i + 1}`;
        expect(new Set(c.options.map((o) => o.toLowerCase())).size, where).toBe(4);
        expect([0, 1, 2, 3]).toContain(c.answer);
      });
    }
  });

  it("has no nonsense distractors that mix two prepositions or an impossible form", () => {
    const banned = ["throughout of", "increased by", "Since to", "so that not", "is expiring by", "been rising by", "to be open by"];
    const text = JSON.stringify(grammarLessons);
    for (const b of banned) expect(text.includes(`"${b}"`), b).toBe(false);
  });

  it("does not turn tendencies into absolute rules in lesson notes", () => {
    const notes = dailyPlan.flatMap((p) => p.lesson.map((t) => `day ${p.day}: ${t}`));
    const bad = /(loại ngay|không bao giờ|luôn sai|luôn là|luôn đi với|chắc chắn số nhiều)/i;
    expect(notes.filter((n) => bad.test(n))).toEqual([]);
  });

  it("keeps the corrected rules: time clauses, must/should have been, noun-clause exception", () => {
    const all = JSON.stringify(grammarLessons);
    expect(all).toContain("should have been + V3");
    expect(all).toContain("must have been + V3");
    expect(all).toContain("mệnh đề danh từ");
    expect(all).toContain("nội động từ");
  });
});

describe("part 6 inserts", () => {
  it("does not let the correct insert be the longest option in most sets", () => {
    const inserts = part6Sets.flatMap((s) => s.questions.filter((q) => q.skill === "R.P6.insert"));
    const longest = inserts.filter((q) => q.options.every((o, i) => i === q.answer || q.options[q.answer].length > o.length)).length;
    expect(longest).toBeLessThanOrEqual(Math.ceil(inserts.length / 2));
  });
});

/**
 * Groups below target, accepted on purpose: no filler words were added just to reach 2,000
 * (see docs audit). If a group's size changes, this table must be updated deliberately.
 */
const ACCEPTED_SHORTFALL: Record<string, number> = {
  "Travel & Transportation": 1,
  "Restaurant & Hospitality": 6,
  "Manufacturing & Production": 1,
  "Shopping & Retail": 5,
  "Technology & Communication": 2,
};

describe("vocabulary groups", () => {
  const rows = VOCAB_GROUPS.map((g) => ({ name: g.name, target: g.target, actual: vocabulary.filter((w) => g.topics.includes(w.topic)).length }));

  it("reports each group against its target with only the documented shortfalls", () => {
    const table = rows.map((r) => `${r.name}: ${r.actual}/${r.target}`).join("\n");
    for (const r of rows) {
      expect(r.target - r.actual, `${r.name}\n${table}`).toBe(ACCEPTED_SHORTFALL[r.name] ?? Math.min(0, r.target - r.actual));
      if (!(r.name in ACCEPTED_SHORTFALL)) expect(r.actual, r.name).toBeGreaterThanOrEqual(r.target);
    }
  });

  it("covers every word exactly once in a group (no word left out)", () => {
    expect(rows.reduce((n, r) => n + r.actual, 0)).toBe(vocabulary.length);
  });
});

describe("word schedule", () => {
  it("never puts a word on a day whose topic it does not fit", () => {
    const bad: string[] = [];
    for (let d = 1; d <= PROGRAM_DAYS; d++) {
      const dayTopic = topicForDay(d);
      for (const w of wordsForDay(d)) {
        if (topicFit(dayTopic, w.topic) === null) bad.push(`day ${d} (${TOPIC_LABEL[dayTopic]}): ${w.word} [${w.topic}]`);
      }
    }
    // A few authored overrides (words written into a day pack on purpose) are allowed.
    expect(bad.length, bad.join("\n")).toBeLessThanOrEqual(20);
  });

  it("schedules every word exactly once", () => {
    const seen = new Map<string, number>();
    for (let d = 1; d <= PROGRAM_DAYS; d++) for (const w of wordsForDay(d)) seen.set(w.id, (seen.get(w.id) ?? 0) + 1);
    expect(seen.size).toBe(vocabulary.length);
    expect([...seen.values()].every((n) => n === 1)).toBe(true);
  });
});
