import { describe, expect, it } from "vitest";
import { wordsForDay } from "../domain/progress";
import { stories } from "./stories";

const words = (day: number) => wordsForDay(day).map((w) => w.word.toLowerCase());
/** A highlighted term belongs to the day's words if it starts with a word's stem (book → booked, pallet → pallets). */
const fromPack = (term: string, raw: string[]) => {
  const list = raw.map((w) => w.replace(/-/g, " "));
  term = term.replace(/-/g, " ").replace(/^(took|taken)\b/i, "take").replace(/^(paid)\b/i, "pay").replace(/^(sent)\b/i, "send");
  // Compare the first word by its stem so "running late" matches "run late".
  const stem = (x: string) => x.toLowerCase().replace(/^(\w{3,}?)(ning|ing|ed|s)\b/, "$1");
  const t = term.toLowerCase();
  return list.some((w) => t === w || t.startsWith(w.slice(0, Math.max(4, w.length - 2))) || w.startsWith(t) || stem(t) === stem(w));
};

describe("stories", () => {
  it("has one story for each of days 1-28, in order", () => {
    expect(stories.map((s) => s.day)).toEqual(Array.from({ length: 28 }, (_, i) => i + 1));
  });

  it("highlights only that day's words: at least six, or all of them on days with fewer", () => {
    for (const s of stories) {
      const terms = s.lines.flatMap((l) => [...l.en.matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]!));
      expect(terms.length, `day ${s.day}`).toBeGreaterThanOrEqual(Math.min(6, words(s.day).length));
      for (const t of terms) expect(fromPack(t, words(s.day)), `day ${s.day}: ${t}`).toBe(true);
    }
  });

  it("has a Vietnamese line for every English line and well-formed questions", () => {
    for (const s of stories) {
      for (const l of s.lines) expect(l.vi.length, `day ${s.day}`).toBeGreaterThan(5);
      expect(s.questions.length).toBeGreaterThanOrEqual(2);
      for (const q of s.questions) expect(new Set(q.options).size).toBe(4);
    }
  });
});
