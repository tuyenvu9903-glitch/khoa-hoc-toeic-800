// Validator for the word details: every word has a translated example, IPA from the dictionary,
// collocations that really contain the word, and well-formed family/synonym/level/Part fields.
import { describe, expect, it } from "vitest";
import { vocabById, vocabulary } from "../vocabulary";
import { detailRows, detailsOf, IPA, LEVELS } from ".";

const stem = (w: string) => w.toLowerCase().split(/[\s-]/)[0]!.slice(0, 4);

describe("word details", () => {
  it("cover every word in the bank (translation, IPA and all fields)", () => {
    const missing = vocabulary.filter((w) => !detailRows[w.id]).map((w) => w.id);
    expect(missing.length, `${missing.length} words without details, e.g. ${missing.slice(0, 5).join(", ")}`).toBe(0);
    const noIpa = vocabulary.filter((w) => !IPA[w.id]).map((w) => w.id);
    expect(noIpa).toEqual([]);
  });

  it("only describe words that exist", () => {
    expect(Object.keys(detailRows).filter((id) => !vocabById.has(id))).toEqual([]);
  });

  it("have well-formed fields", () => {
    for (const [id, row] of Object.entries(detailRows)) {
      const w = vocabById.get(id)!;
      const d = detailsOf(id)!;
      expect(row.length, id).toBe(7);
      expect(d.exampleVi.trim().length, id).toBeGreaterThan(10);
      expect(/[ăâđêôơưáàảãạéèẻẽẹíìỉĩịóòỏõọúùủũụýỳỷỹỵ]/i.test(d.exampleVi), `${id}: example translation is not Vietnamese`).toBe(true);
      expect(d.exampleVi.toLowerCase(), `${id}: translation copies the English`).not.toBe(w.example.toLowerCase());
      expect(LEVELS, id).toContain(d.level);
      expect(d.parts.length, id).toBeGreaterThan(0);
      for (const p of d.parts) expect(p >= 1 && p <= 7, `${id}: Part ${p}`).toBe(true);
      expect(new Set(d.parts).size, id).toBe(d.parts.length);
      for (const m of d.family ?? []) {
        // The same spelling may appear as another part of speech (order v → order n), never the same one.
        expect(m.word.toLowerCase() === w.word.toLowerCase() && m.pos === w.pos, `${id}: family repeats the headword`).toBe(false);
        expect(["n", "v", "adj", "adv", "prep", "phr"], `${id}: family pos "${m.pos}"`).toContain(m.pos);
      }
      for (const s of [...(d.synonyms ?? []), ...(d.antonyms ?? [])]) {
        expect(s.toLowerCase(), `${id}: synonym/antonym repeats the headword`).not.toBe(w.word.toLowerCase());
      }
    }
  });

  it("have at least one collocation, each containing the word or one of its family", () => {
    for (const id of Object.keys(detailRows)) {
      const w = vocabById.get(id)!;
      const d = detailsOf(id)!;
      expect(d.collocations.length, id).toBeGreaterThan(0);
      const stems = [w.word, ...(d.family ?? []).map((m) => m.word)].map(stem);
      for (const c of d.collocations) expect(stems.some((s) => c.toLowerCase().includes(s)), `${id}: "${c}"`).toBe(true);
    }
  });

  it("use each example translation only once", () => {
    const vi = Object.values(detailRows).map((r) => r[0].toLowerCase());
    expect(vi.filter((v, i) => vi.indexOf(v) !== i)).toEqual([]);
  });

  it("write IPA between slashes, with at most one primary stress per word", () => {
    for (const [id, ipa] of Object.entries(IPA)) {
      expect(ipa, id).toMatch(/^\/[^/]+\/$/);
      for (const part of ipa.slice(1, -1).split(" ")) expect((part.match(/ˈ/g) ?? []).length, id).toBeLessThanOrEqual(1);
    }
  });
});
