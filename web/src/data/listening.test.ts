import { describe, expect, it } from "vitest";
import { skillRows } from "./curriculum";
import { allListeningSets, part2Items, part3Sets, part4Sets, setsForDay } from "./listening";

const skillByCode = new Map(skillRows.map((s) => [s.code, s]));

describe("listening bank", () => {
  it("has unique ids", () => {
    const ids = [...part2Items.map((i) => i.id), ...allListeningSets.map((s) => s.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("tags every item with an existing skill of the right part", () => {
    for (const i of part2Items) expect(skillByCode.get(i.skill)?.part).toBe("2");
    for (const s of allListeningSets) {
      for (const q of s.questions) expect(skillByCode.get(q.skill)?.part, `${s.id} ${q.skill}`).toBe(s.part);
    }
  });

  it("has distinct options and a valid answer index", () => {
    for (const i of part2Items) {
      expect(new Set(i.options).size).toBe(3);
      expect(i.options[i.answer]).toBeDefined();
    }
    for (const s of allListeningSets) {
      expect(s.lines.length).toBeGreaterThan(0);
      if (s.part === "4") expect(s.lines, s.id).toHaveLength(1);
      for (const q of s.questions) {
        expect(new Set(q.options).size, s.id).toBe(4);
        expect(q.options[q.answer], s.id).toBeDefined();
        expect(q.explainVi.length, s.id).toBeGreaterThan(10);
      }
    }
  });

  it("has enough Part 3 and Part 4 sets for three full tests (13 + 10 sets each)", () => {
    expect(part3Sets.length).toBeGreaterThanOrEqual(39);
    expect(part4Sets.length).toBeGreaterThanOrEqual(30);
  });

  it("gives every day from 15 to 56 at least one conversation or talk of its own", () => {
    for (let d = 15; d <= 56; d++) expect(setsForDay(d).length, `day ${d}`).toBeGreaterThan(0);
    for (const s of allListeningSets) if (s.day !== undefined) expect(s.day >= 15 && s.day <= 56, s.id).toBe(true);
  });

  it("asks graphic questions only with a graphic, and quotes the script in implied-meaning questions", () => {
    for (const s of allListeningSets) {
      const graphicQs = s.questions.filter((q) => q.skill.endsWith(".graphic"));
      if (graphicQs.length) {
        expect(s.graphic, s.id).toBeDefined();
        expect(graphicQs[0]!.question, s.id).toMatch(/^Look at the graphic\./);
        for (const r of s.graphic!.rows) expect(r.length, s.id).toBe(s.graphic!.header.length);
        // the right answer must be one of the values printed in the graphic
        const cells = new Set(s.graphic!.rows.flat().map((c) => c.toLowerCase()));
        const ans = graphicQs[0]!.options[graphicQs[0]!.answer]!.toLowerCase();
        expect([...cells].some((c) => ans.includes(c) || c.includes(ans)), `${s.id}: ${ans}`).toBe(true);
      } else expect(s.graphic, s.id).toBeUndefined();
      for (const q of s.questions.filter((x) => x.skill.endsWith(".implied"))) {
        const quote = q.question.match(/"([^"]+)"/)?.[1];
        expect(quote, s.id).toBeDefined();
        const script = s.lines.map((l) => l.text).join(" ");
        // "…" marks a cut inside the quote: every part must be in the script
        for (const part of quote!.split("…").map((x) => x.trim()).filter(Boolean)) expect(script.includes(part), `${s.id}: "${part}"`).toBe(true);
      }
    }
  });

  it("has conversations with three speakers and talks with one", () => {
    const three = part3Sets.filter((s) => new Set(s.lines.map((l) => l.speaker)).size === 3);
    expect(three.length).toBeGreaterThanOrEqual(6);
  });
});
