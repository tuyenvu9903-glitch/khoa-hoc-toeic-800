import { describe, expect, it } from "vitest";
import { setsForDay } from "./listening";
import { sceneIds } from "../components/Part1Scene";
import { skillRows } from "./curriculum";
import { dailyPlan, missionLink } from "./dailyPlan";
import { PART1_SCENES, PHOTO_CREDITS, part1Items } from "./part1";
import { BLANK_RE, PART6_SKILLS, fillBlanks, part6Sets } from "./part6";

const skillByCode = new Map(skillRows.map((s) => [s.code, s]));
const photoFiles = Object.keys(import.meta.glob("../../public/photos/*.jpg"));

describe("Part 1 bank", () => {
  it("has unique ids, Part 1 skills, four distinct options and an explanation", () => {
    expect(new Set(part1Items.map((i) => i.id)).size).toBe(part1Items.length);
    for (const i of part1Items) {
      expect(skillByCode.get(i.skill)?.part, i.id).toBe("1");
      expect(new Set(i.options).size, i.id).toBe(4);
      expect(i.explainVi.length, i.id).toBeGreaterThan(20);
      expect(i.alt.length, i.id).toBeGreaterThan(20);
    }
  });

  it("has a photo file and a credit for every scene, and uses every scene", () => {
    expect(new Set(sceneIds)).toEqual(new Set(PART1_SCENES));
    expect(new Set(part1Items.map((i) => i.scene))).toEqual(new Set(PART1_SCENES));
    for (const scene of PART1_SCENES) {
      expect(photoFiles, scene).toContain(`../../public/photos/${scene}.jpg`);
      expect(PHOTO_CREDITS[scene].url, scene).toMatch(/^https:\/\/unsplash\.com\/photos\//);
    }
  });

  it("does not always put the answer in the same place", () => {
    expect(new Set(part1Items.map((i) => i.answer)).size).toBe(4);
  });
});

describe("Part 6 bank", () => {
  it("has unique ids, Part 6 skills and four distinct options per blank", () => {
    expect(new Set(part6Sets.map((s) => s.id)).size).toBe(part6Sets.length);
    for (const s of part6Sets) {
      for (const q of s.questions) {
        expect(skillByCode.get(q.skill)?.part, s.id).toBe("6");
        expect(new Set(q.options).size, s.id).toBe(4);
      }
    }
    for (const sk of PART6_SKILLS) expect(skillByCode.has(sk.code)).toBe(true);
  });

  it("has blanks {1}…{4} exactly once each, in order, and one sentence-insertion question", () => {
    for (const s of part6Sets) {
      const blanks = [...s.passage.matchAll(BLANK_RE)].map((m) => Number(m[1]));
      expect(blanks, s.id).toEqual([1, 2, 3, 4]);
      expect(s.questions.filter((q) => q.skill === "R.P6.insert"), s.id).toHaveLength(1);
      expect(fillBlanks(s.passage, () => "_")).not.toMatch(BLANK_RE);
    }
  });
});

describe("Part 6 originality", () => {
  const words = (t: string) => t.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
  const shingles = (t: string) => {
    const w = words(t);
    return new Set(Array.from({ length: Math.max(0, w.length - 5) }, (_, i) => w.slice(i, i + 6).join(" ")));
  };

  it("has no two passages that share long runs of words (no near-copies)", () => {
    const grams = part6Sets.map((s) => shingles(s.passage));
    for (let a = 0; a < part6Sets.length; a++) {
      for (let b = a + 1; b < part6Sets.length; b++) {
        const shared = [...grams[a]!].filter((g) => grams[b]!.has(g)).length;
        expect(shared, `${part6Sets[a]!.id} vs ${part6Sets[b]!.id}`).toBeLessThanOrEqual(2);
      }
    }
  });

  it("never offers the same sentence as the right insert in two passages", () => {
    const right = part6Sets.flatMap((s) => s.questions.filter((q) => q.skill === "R.P6.insert").map((q) => q.options[q.answer]));
    expect(new Set(right).size).toBe(right.length);
  });
});

describe("plan", () => {
  it("schedules Part 6 in week 4 and links Part 1/6 days to their practice", () => {
    const p6 = dailyPlan.filter((d) => d.readingPart === "6");
    expect(p6[0]!.week).toBe(4);
    for (const d of p6) expect(missionLink("reading", d)).toBe("/reading?part=6");
    const p1 = dailyPlan.filter((d) => d.listeningPart === "1");
    expect(p1.length).toBeGreaterThan(0);
    // Days with their own Part 3/4 set open the day session, which starts with the plan's Part 1 practice.
    for (const d of p1) expect(missionLink("listening", d)).toBe(setsForDay(d.day).length ? "/listening?today=1" : "/listening?part=1");
  });
});

import { part1ForDay } from "./part1";

describe("daily Part 1 pictures", () => {
  it("gives each of days 1-14 its own two pictures", () => {
    const ids = Array.from({ length: 14 }, (_, d) => part1ForDay(d + 1).map((i) => i.id)).flat();
    expect(ids).toHaveLength(28);
    expect(new Set(ids).size).toBe(28);
  });
});
