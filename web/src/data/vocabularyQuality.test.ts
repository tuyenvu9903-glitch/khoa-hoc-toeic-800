// Data checks for the word bank (duplicates, missing fields, schedule coverage), so the
// "2,000 words" goal is backed by real, distinct headwords.
import { describe, expect, it } from "vitest";
import { wordsForDay, PROGRAM_DAYS } from "../domain/progress";
import { TOPIC_LABEL, VOCAB_GROUPS, vocabulary } from "./vocabulary";

/** Lower case, hyphen as space: "check-in" and "check in" are the same headword ("checkout" stays a separate noun). */
const norm = (w: string) => w.toLowerCase().replace(/-/g, " ").replace(/[^a-z0-9 ]/g, "").trim();
/** Simple inflections of a headword: plural, past, -ing. These must not be counted as new words. */
const inflections = (w: string) => {
  const b = norm(w);
  return [b + "s", b + "es", b + "d", b + "ed", b + "ing", b.replace(/e$/, "") + "ing", b.replace(/y$/, "ies"), b.replace(/y$/, "ied")];
};

/**
 * Forms that look like inflections but are words of their own in TOEIC, with a meaning the base
 * word does not have (accounting = the profession, not "counting"; supplies = office materials).
 */
const OWN_MEANING = new Set(["accounting", "billing", "packaging", "networking", "pricing", "staffing", "merchandising", "supplies", "estimated"]);

describe("vocabulary bank", () => {
  it("has unique ids and unique headwords", () => {
    const ids = vocabulary.map((w) => w.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
    const heads = vocabulary.map((w) => norm(w.word));
    expect(heads.filter((h, i) => heads.indexOf(h) !== i)).toEqual([]);
  });

  it("does not count a simple inflection of another headword as a new word", () => {
    const heads = new Set(vocabulary.map((w) => norm(w.word)));
    const clashes = vocabulary.flatMap((w) =>
      inflections(w.word)
        .filter((f) => f !== norm(w.word) && heads.has(f) && !OWN_MEANING.has(f))
        .map((f) => `${w.word} → ${f}`),
    );
    expect(clashes).toEqual([]);
  });

  it("gives every word a meaning, a definition, an example and a known topic", () => {
    for (const w of vocabulary) {
      expect(w.meaningVi.trim().length, w.word).toBeGreaterThan(1);
      expect(w.meaningEn.trim().length, w.word).toBeGreaterThan(5);
      expect(w.example.trim().split(" ").length, w.word).toBeGreaterThanOrEqual(4);
      expect(TOPIC_LABEL[w.topic], w.word).toBeDefined();
    }
  });

  it("uses each example sentence only once", () => {
    const ex = vocabulary.map((w) => w.example.toLowerCase());
    expect(ex.filter((e, i) => ex.indexOf(e) !== i)).toEqual([]);
  });

  it("reaches the 2,000-word goal", () => {
    expect(vocabulary.length).toBeGreaterThanOrEqual(VOCAB_GROUPS.reduce((n, g) => n + g.target, 0));
  });

  it("gives every day of the 56 its own words, and every word a day", () => {
    const seen = new Set<string>();
    for (let d = 1; d <= PROGRAM_DAYS; d++) {
      const words = wordsForDay(d);
      expect(words.length, `day ${d}`).toBeGreaterThanOrEqual(25);
      for (const w of words) seen.add(w.id);
    }
    expect(seen.size).toBe(vocabulary.length);
  });
});
