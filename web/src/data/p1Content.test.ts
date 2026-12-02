// P1 content guards: collocations, word families, Part 5 vocabulary in context, the 28 grammar tip
// boxes and the extra grammar lessons, plus how they plug into progress and the error notebook.
import { describe, expect, it } from "vitest";
import { COLLOCATION_TOPICS, collocationSentence, collocations, keyPositions } from "./collocations";
import { CONTEXT_KINDS, LEVELS, contextAsPart5, contextItems } from "./part5Context";
import { POSITION_GUIDE, SUFFIX_GUIDE, wordFamilies } from "./wordFamilies";
import { grammarLessons, lessonByDay } from "./grammar";
import { lessonTips } from "./grammar/tips";
import { bonusLessons } from "./grammar/bonus";
import { skillRows } from "./curriculum";
import { part5Items, part5SkillLabel } from "./reading";
import { dayPacks } from "./dayPacks";
import { singlePassages } from "./readingMore/single";
import { part4More } from "./listeningMore/part4";
import { collocationQuiz, contextQuiz, countMarks, familyQuiz, libraryIdOf, libraryQuestions, reviewQuiz } from "../lib/library";
import { questionById } from "../lib/questionIndex";
import { emptyState, recordAnswer, recordLibraryAnswer, setLibraryStatus } from "../lib/state";

const skillCodes = new Set(skillRows.map((s) => s.code));
const lower = (s: string) => s.toLowerCase();

// ---------------------------------------------------------------- collocations

describe("collocations", () => {
  it("has 85+ entries over the six topics, with unique ids and phrases", () => {
    expect(collocations.length).toBeGreaterThanOrEqual(85);
    expect(new Set(collocations.map((c) => c.id)).size).toBe(collocations.length);
    expect(new Set(collocations.map((c) => lower(c.phrase))).size).toBe(collocations.length);
    for (const t of COLLOCATION_TOPICS) expect(collocations.filter((c) => c.topic === t.id).length, t.id).toBeGreaterThanOrEqual(14);
  });

  for (const c of collocations) {
    it(`${c.phrase}: complete entry and a quiz with one blank and four distinct options`, () => {
      expect(c.vi.length).toBeGreaterThan(2);
      expect(c.exampleVi.length).toBeGreaterThan(10);
      expect(c.context.length).toBeGreaterThan(10);
      expect(c.trap.length).toBeGreaterThan(10);
      expect(c.partners.length).toBeGreaterThanOrEqual(2);
      expect(keyPositions(c), `"${c.key}" must appear exactly once as a whole word`).toHaveLength(1);
      expect(collocationSentence(c).split("-------").length - 1).toBe(1);
      const options = [c.key, ...c.distractors].map(lower);
      expect(new Set(options).size).toBe(4);
    });
  }

  /**
   * Words that would ALSO be correct in a sentence (a second valid reading). None may be a distractor.
   * Each line is a real alternative in English (often British usage) checked when writing the item.
   */
  const ALSO_CORRECT: Record<string, string[]> = {
    "meet a deadline": ["hit", "make"],
    "submit a report": ["send", "deliver", "hand"],
    "attend a meeting": ["join"],
    "take notes": ["make"],
    "hold a meeting": ["have", "call"],
    "make a decision": ["take", "reach"],
    "take a day off": ["having", "getting"],
    "work overtime": ["do"],
    "fill out a form": ["in"],
    "make a profit": ["earn", "earned", "turn", "turned"],
    "sign a contract": ["draw"],
    "boost sales": ["increase", "raise", "grow", "drive"],
    "cut costs": ["reduce", "lower", "drop"],
    "make a reservation": ["book"],
    "rent a car": ["hire", "lease"],
    "take a taxi": ["caught", "catch", "got"],
    "conduct an interview": ["do", "run", "hold"],
    "hire staff": ["employ", "recruit"],
    "offer someone a position": ["gave"],
    "accept an offer": ["received"],
    "issue a refund": ["give", "make", "provide"],
    "make a payment": ["take", "send"],
    "place an order": ["put", "made"],
    "receive a discount": ["reduction"],
    "warranty covers": ["includes"],
    "ship an order": ["sent", "posted", "dispatched", "delivered"],
    "track a package": ["trace", "follow"],
    "make a phone call": ["take", "give", "place"],
    "give a presentation": ["make", "do", "deliver"],
    "address a problem": ["solved", "handled", "fixed"],
    "file a complaint": ["make", "lodge"],
    "provide feedback": ["give", "send", "offer"],
    "reach someone by phone": ["call", "contact", "get"],
    "in charge of": ["control", "care"],
    "hold a press conference": ["give", "call"],
    "leave a message": ["drop", "send"],
    "keep track of": ["tabs"],
    "return policy": ["returns"],
    "conduct a survey": ["do", "carry"],
  };

  it("never offers as a distractor a word that also makes a correct phrase", () => {
    const byPhrase = new Map(collocations.map((c) => [c.phrase, c]));
    for (const [phrase, alternatives] of Object.entries(ALSO_CORRECT)) {
      const c = byPhrase.get(phrase);
      if (!c) continue;
      for (const alt of alternatives) expect(c.distractors.map(lower), `${phrase} offers "${alt}"`).not.toContain(alt);
    }
    // The table must keep covering most of the bank, so new entries get checked too.
    expect(Object.keys(ALSO_CORRECT).filter((p) => byPhrase.has(p)).length).toBeGreaterThanOrEqual(35);
  });

  it("keeps distractors in the same form as the key (all past tense when the key is)", () => {
    const irregularPast = new Set(["took", "made", "drew", "struck", "hit", "beat", "knocked", "won", "caught", "brought", "held", "kept", "wrote", "rose", "grew", "arose", "spoke", "went", "did", "gave", "put", "set", "done", "run"]);
    const isPast = (w: string) => /ed$/.test(w) || irregularPast.has(w);
    for (const c of collocations) {
      // Only verb keys; "informed" (keep someone informed) is an adjective with other word forms as distractors.
      if (!/ed$/.test(c.key) || c.phrase === "keep someone informed") continue;
      for (const d of c.distractors) expect(isPast(d), `${c.phrase}: ${d}`).toBe(true);
    }
  });
});

// ---------------------------------------------------------------- word families

/** A word belongs to a family when it starts like the root, possibly after a negative prefix (inaccurate). */
const inFamily = (w: string, prefix: string) => [w, w.replace(/^(in|ir|un)/i, "")].some((x) => x.toLowerCase().startsWith(prefix));

describe("word families", () => {
  it("has 30 families with unique roots, a position guide and a suffix guide for all four parts of speech", () => {
    expect(wordFamilies).toHaveLength(30);
    expect(new Set(wordFamilies.map((f) => f.root)).size).toBe(30);
    expect(POSITION_GUIDE.map((g) => g.pos).sort()).toEqual(["adj", "adv", "noun", "verb"]);
    expect(SUFFIX_GUIDE.map((g) => g.pos).sort()).toEqual(["adj", "adv", "noun", "verb"]);
  });

  for (const f of wordFamilies) {
    it(`${f.root}: forms, mistake, examples and two exercises built from the family`, () => {
      expect(f.forms.length).toBeGreaterThanOrEqual(2);
      expect(f.forms.flatMap((x) => x.word.split("/")).length).toBeGreaterThanOrEqual(3);
      expect(f.mistake.length).toBeGreaterThan(15);
      expect(f.examples).toHaveLength(2);
      const prefix = f.root.slice(0, 3);
      for (const x of f.exercises) {
        expect(x.sentence.split("-------").length - 1).toBe(1);
        expect(new Set(x.options.map(lower)).size).toBe(4);
        for (const o of x.options) expect(inFamily(o, prefix), `${f.root}: "${o}" is not of this family`).toBe(true);
        expect(lower(x.explainVi)).toContain(lower(x.options[0]));
      }
    });
  }

  it("lists the correct option of each exercise among the family's forms (or an inflection of one)", () => {
    for (const f of wordFamilies) {
      const forms = f.forms.flatMap((x) => x.word.split(/\s*\/\s*/)).map((w) => w.replace(/\s*\(.*\)$/, "").toLowerCase());
      for (const x of f.exercises) {
        const a = lower(x.options[0]);
        const ok = forms.some((w) => a === w || a === `${w}s` || a === `${w}es` || a === w.replace(/y$/, "ies"));
        expect(ok, `${f.root}: ${x.options[0]} not in ${forms.join(", ")}`).toBe(true);
      }
    }
  });
});

// ---------------------------------------------------------------- Part 5 vocabulary in context

describe("Part 5 vocabulary in context", () => {
  it("has two items for every kind at every level (60), 450 → 800+", () => {
    expect(contextItems).toHaveLength(CONTEXT_KINDS.length * LEVELS.length * 2);
    for (const k of CONTEXT_KINDS) for (const lv of LEVELS) expect(contextItems.filter((q) => q.kind === k.id && q.level === lv), `${k.id} ${lv}`).toHaveLength(2);
  });

  it("uses skill codes that exist and have a Vietnamese label", () => {
    for (const k of CONTEXT_KINDS) {
      expect(skillCodes.has(k.skill), k.skill).toBe(true);
      expect(part5SkillLabel(k.skill), k.skill).toBeTruthy();
    }
  });

  for (const q of contextItems) {
    it(`${q.id}: one blank, four options, a reason for each wrong one and a translation`, () => {
      expect(q.sentence.split("-------").length - 1).toBe(1);
      expect(new Set(q.options.map(lower)).size).toBe(4);
      expect(Object.keys(q.wrong).sort()).toEqual([...q.options.slice(1)].sort());
      for (const why of Object.values(q.wrong)) expect(why.length).toBeGreaterThan(10);
      // The reason names the right word (its base form is enough: "reach" for "reached").
      expect(lower(q.why)).toContain(lower(q.options[0]).slice(0, 4));
      expect(q.translation.length).toBeGreaterThan(10);
    });
  }

  it("orders a mixed session from easy to hard", () => {
    const levels = contextQuiz({}).map((i) => contextItems.find((q) => q.id === i.id)!.level);
    expect(levels).toEqual([...levels].sort((a, b) => a - b));
  });

  it("does not repeat a sentence already used elsewhere in the app", () => {
    const existing = new Set([...part5Items, ...dayPacks.flatMap((p) => p.part5)].map((q) => q.sentence));
    for (const l of grammarLessons) for (const c of l.checks) existing.add(c.sentence);
    const all = [...contextItems.map((q) => q.sentence), ...libraryQuestions.filter((q) => !q.id.startsWith("p5c-")).map((q) => q.sentence)];
    expect(all.filter((s) => existing.has(s))).toEqual([]);
    expect(new Set(contextItems.map((q) => q.sentence)).size).toBe(contextItems.length);
  });

  it("puts the right option first and builds a full text explanation", () => {
    for (const q of contextItems) {
      const p5 = contextAsPart5(q);
      expect(p5.answer).toBe(0);
      expect(p5.explainVi).toContain(q.translation);
      for (const o of q.options.slice(1)) expect(p5.explainVi).toContain(o);
    }
  });
});

// ---------------------------------------------------------------- the 28 grammar tip boxes

describe("grammar tips: every row has a right and a wrong example, and the box has an exercise", () => {
  for (let day = 1; day <= 28; day++) {
    it(`day ${day}`, () => {
      const box = lessonTips[day]!;
      for (const t of box.tips) {
        expect(t.ex?.trim(), `day ${day}: ${t.see}`).toBeTruthy();
        expect(t.bad?.trim(), `day ${day}: ${t.see}`).toBeTruthy();
        expect(t.bad).not.toBe(t.ex);
      }
      expect(lessonByDay.get(day)!.checks).toHaveLength(3);
    });
  }

  it("fixes the rows that contradicted the lessons", () => {
    // Day 1: "is/was + ___ → adjective" missed the passive (was approved), "___ + noun → adjective"
    // missed noun + noun (a sales report).
    expect(lessonTips[1]!.tips.some((t) => /V3/.test(t.pick) && /approved/.test(t.ex ?? ""))).toBe(true);
    expect(lessonTips[1]!.tips.some((t) => /Thường là \*\*tính từ/.test(t.pick) && /sales\*\* report/.test(t.pick))).toBe(true);
    // Day 10: recently also goes with the past simple; day 11: blank + adjective + noun can be an adjective.
    expect(lessonTips[10]!.tips.some((t) => /recently \*\*opened\*\*/.test(t.pick))).toBe(true);
    expect(lessonTips[11]!.tips.some((t) => /^Thường là \*\*trạng từ/.test(t.pick) && /financial/.test(t.pick))).toBe(true);
    // Day 9: "is/was + ___ → V3" ignored active continuous (is reviewing the files).
    expect(lessonTips[9]!.tips.some((t) => /^is \/ was/.test(t.see))).toBe(false);
    expect(lessonTips[9]!.tips.some((t) => /been \/ being/.test(t.see))).toBe(true);
    // Day 11 vs day 7: verb + object + blank is an adverb, except make/keep/find + object + adjective.
    expect(lessonTips[11]!.tips.some((t) => /make \/ keep \/ find/.test(t.pick) && /Ngày 7/.test(t.pick))).toBe(true);
    // Day 21: after + past was said to make the OTHER clause past perfect.
    expect(lessonTips[21]!.headline).not.toMatch(/before \/ after \+ quá khứ\*\* → vế kia/);
    expect(lessonTips[21]!.headline).toMatch(/quá khứ đơn cũng thường đúng/);
    expect(lessonByDay.get(21)!.points.join(" ")).toMatch(/quá khứ đơn cũng thường đúng/);
    // Day 5: on + street, but at + a street address with a number.
    expect(lessonTips[5]!.tips.some((t) => /at 25 Main Street/.test(t.bad ?? ""))).toBe(true);
    // Day 3/10: for + period only with present perfect when it lasts until now.
    expect(lessonTips[10]!.headline).toMatch(/for khi việc còn kéo dài tới nay/);
  });

  it("days 1–14: quick checks and day packs keep one valid answer", () => {
    const options = (day: number) => lessonByDay.get(day)!.checks.map((c) => c.sentence + " | " + c.options.join(","));
    // Day 5: "leave your keys on the reception desk" was also right; day 12: "in behalf of" is still used.
    expect(options(5).join(" ")).not.toMatch(/leave your keys/);
    expect(options(12).find((o) => /behalf/.test(o))).not.toMatch(/\bin\b,/);
    const pack = (day: number) => dayPacks.find((p) => p.day === day)!;
    // Day 11: 20% off plus "an extra 10 percent" is 28%, not the 30% the answer said.
    expect(pack(11).part7.passage).not.toMatch(/extra 10 percent/);
    expect(pack(11).part7.passage).toMatch(/Members get 30 percent off/);
    // Day 5: "runs through A and B" and "sold until the flight" could be read as right.
    const p5 = (day: number) => pack(day).part5.map((i) => i.options.join(","));
    expect(p5(5)).not.toContain("between,among,through,across");
    expect(p5(5)).not.toContain("during,while,among,until");
    // "ask for directions to the front desk" also worked.
    expect(options(5).join(" ")).not.toMatch(/ask for directions/);
    // "usually checked / changed" is a past habit: the sentence needs a present-time marker.
    for (const [day, id] of [[3, "w1d3-p5-4"], [10, "w2d10-p5-4"]] as const)
      expect(pack(day).part5.find((i) => i.id === id)!.sentence, id).toMatch(/^These days/);
    // "How long will the briefing last?" → "It's very brief." is an indirect but valid answer.
    expect(pack(4).part2.find((i) => i.id === "w1d4-p2-5")!.options).not.toContain("It's very brief.");
    // Day 1: no made-up word forms as distractors.
    expect(p5(1).join(" ")).not.toMatch(/outstand\b|outstands/);
  });
});

// ---------------------------------------------------------------- extra grammar lessons

describe("extra grammar lessons (topics the day plan lacked)", () => {
  it("adds articles, determiners and substitute pronouns, numbered from 101", () => {
    expect(bonusLessons.map((l) => l.day)).toEqual([101, 102, 103]);
    const existing = new Set(grammarLessons.map((l) => lower(l.title)));
    for (const l of bonusLessons) {
      expect(existing.has(lower(l.title)), l.title).toBe(false);
      expect(skillCodes.has(l.skill), l.skill).toBe(true);
      expect(l.table!.length).toBeGreaterThanOrEqual(4);
      expect(l.tips!.every((t) => t.ex && t.bad)).toBe(true);
      for (const c of l.checks) {
        expect(new Set(c.options.map(lower)).size).toBe(4);
        expect(c.answer).toBe(0);
      }
    }
  });

  it("has no lesson in the 56-day plan on articles or determiners (so the extra ones are not duplicates)", () => {
    expect(grammarLessons.filter((l) => /mạo từ|another|the other|that of|those of/i.test(l.title))).toEqual([]);
  });

  it("indexes the extra lessons' checks for the error notebook", () => {
    for (const l of bonusLessons) for (let i = 0; i < 3; i++) expect(questionById.has(`gl-${l.day}-q${i + 1}`)).toBe(true);
  });
});

// ---------------------------------------------------------------- integration with progress

describe("library integration: marks, review list and the error notebook", () => {
  it("indexes every library question, with a known skill", () => {
    expect(new Set(libraryQuestions.map((q) => q.id)).size).toBe(libraryQuestions.length);
    for (const q of libraryQuestions) {
      expect(questionById.has(q.id), q.id).toBe(true);
      expect(skillCodes.has(q.skill), q.skill).toBe(true);
    }
    expect(libraryQuestions.length).toBe(collocations.length + wordFamilies.length * 2 + contextItems.length);
  });

  it("maps every quiz question back to its library item", () => {
    for (const c of collocations) expect(libraryIdOf(collocationQuiz(c).id)).toBe(c.id);
    for (const f of wordFamilies) for (const q of familyQuiz(f)) expect(libraryIdOf(q.id)).toBe(f.id);
    for (const q of contextItems) expect(libraryIdOf(q.id)).toBe(q.id);
    expect(libraryIdOf("w1d4-p5-3")).toBeNull();
    expect(libraryIdOf("gl-4-q1")).toBeNull();
  });

  it("marks a new item learned on a right answer and puts it on the review list on a wrong one", () => {
    const now = new Date("2026-12-01T10:00:00Z");
    let s = recordLibraryAnswer(emptyState(), "col-meet-a-deadline", true, now);
    expect(s.library["col-meet-a-deadline"]).toMatchObject({ status: "learned", seen: 1, correct: 1, streak: 1 });
    s = recordLibraryAnswer(s, "col-meet-a-deadline", false, now);
    expect(s.library["col-meet-a-deadline"]).toMatchObject({ status: "review", seen: 2, correct: 1, streak: 0 });
    s = recordLibraryAnswer(s, "col-meet-a-deadline", true, now);
    expect(s.library["col-meet-a-deadline"]!.status).toBe("review"); // one right answer is not enough
    s = recordLibraryAnswer(s, "col-meet-a-deadline", true, now);
    expect(s.library["col-meet-a-deadline"]!.status).toBe("learned");
  });

  it("updates the mark through recordAnswer, so error-notebook retries count too", () => {
    const q = collocationQuiz(collocations[0]!);
    let s = recordAnswer(emptyState(), { questionId: q.id, skillCode: q.skill, part: "5", correct: false, responseMs: 3000 });
    expect(s.library[collocations[0]!.id]!.status).toBe("review");
    expect(s.errors).toHaveLength(1);
    expect(reviewQuiz(s).map((x) => x.id)).toEqual([q.id]);
    s = recordAnswer(s, { questionId: "w1d4-p5-3", skillCode: "R.P5.sva", part: "5", correct: false, responseMs: 3000 });
    expect(Object.keys(s.library)).toEqual([collocations[0]!.id]);
  });

  it("lets the learner set and clear a mark by hand without losing answer counts", () => {
    const id = wordFamilies[0]!.id;
    let s = recordLibraryAnswer(emptyState(), id, false);
    s = setLibraryStatus(s, id, "learned");
    expect(s.library[id]).toMatchObject({ status: "learned", seen: 1, correct: 0 });
    expect(countMarks(s, wordFamilies.map((f) => f.id))).toEqual({ total: 30, learned: 1, review: 0 });
    s = setLibraryStatus(s, id, null);
    expect(s.library[id]).toBeUndefined();
  });
});

// ---------------------------------------------------------------- days 15–28 review

describe("days 15–28: tips state tendencies, items keep one reading", () => {
  const pick = (day: number, see: RegExp) => lessonTips[day]!.tips.find((t) => see.test(t.see))!.pick;

  it("tip rows name their exceptions", () => {
    expect(pick(15, /^Vế còn lại/)).toMatch(/mệnh lệnh/); // "please return…" is not will + V
    expect(pick(16, /^hire \/ contact/)).toMatch(/^Thường là/); // contact customer service
    expect(lessonTips[19]!.tips.map((t) => t.see).join(" ")).toMatch(/kéo dài suốt khoảng đó/); // vs within + 24 hours
    expect(pick(20, /^A and B/)).toMatch(/CEO and founder/);
    expect(lessonByDay.get(20)!.points[0]).toMatch(/CEO and founder/);
    expect(pick(24, /demand/)).toMatch(/increased demand/);
    expect(lessonTips[28]!.headline).toMatch(/không có the \/ a/); // "the report that the manager wrote"
  });

  it("day 20 insert sentence points back to the backlog", () => {
    const q = singlePassages.find((s) => s.id === "p7-d20")!.questions.find((x) => x.skill === "R.P7.insert")!;
    expect(q.question).toMatch(/this backlog/);
  });

  it("questions about details are not tagged as 'what happens next'", () => {
    for (const id of ["p4-d15", "p4-d20"]) {
      const set = part4More.find((s) => s.id === id)!;
      expect(set.questions.filter((x) => /^Why (should|would)/.test(x.question)).map((x) => x.skill), id).toEqual(["L.P4.detail"]);
    }
  });
});
