// P0 content-accuracy guards: lesson wording, grammar tips, Part 5/6 items, vocabulary groups,
// the word → day schedule and compatibility with what learners already have saved.
// Grammar points that matter are tested case by case, not only with a broad regex.
import { describe, expect, it } from "vitest";
import legacyRaw from "./__fixtures__/legacy-main.json?raw";
import { dailyPlan } from "./dailyPlan";
import { dayPacks } from "./dayPacks";
import { grammarLessons, lessonByDay } from "./grammar";
import { lessonTips } from "./grammar/tips";
import { skillRows } from "./curriculum";
import { part5Items, type Part5Item } from "./reading";
import { part6Sets } from "./part6";
import { TOPIC_LABEL, VOCAB_GROUPS, topicFit, vocabulary } from "./vocabulary";
import { PROGRAM_DAYS, buildWordSchedule, topicForDay, wordSchedule, wordsForDay } from "../domain/progress";
import { STATE_VERSION, STORAGE_KEY, emptyState, parseState } from "../lib/state";

type Legacy = { stateVersion: number; stateKeys: string[]; skills: string[]; ids: string[]; schedule: string[][] };
const legacy = JSON.parse(legacyRaw) as Legacy;

/** Absolute claims that English grammar does not support. */
const ABSOLUTE = /(loại ngay|không bao giờ|luôn sai|luôn là|luôn đi với|chắc chắn số nhiều|ăn điểm nhanh nhất)/i;

/** Every Part 5-style item: day-pack Part 5, the Part 5 bank and the grammar quick checks. */
type Item = { id: string; sentence: string; options: readonly string[]; answer: number; explainVi: string };
const packP5: (Part5Item & { day: number })[] = dayPacks.flatMap((p) => p.part5.map((q) => ({ ...q, day: p.day })));
const checks: Item[] = grammarLessons.flatMap((l) => l.checks.map((c, i) => ({ id: `gl-${l.day}-q${i + 1}`, ...c })));
const allItems: Item[] = [...packP5, ...part5Items, ...checks];
const byId = new Map(allItems.map((q) => [q.id, q]));
const answerOf = (q: Item) => q.options[q.answer]!;

// ---------------------------------------------------------------- lessons and tips

describe("lessons and grammar checks", () => {
  it("has all 56 lessons, each with a skill code that still exists in the curriculum", () => {
    expect(grammarLessons).toHaveLength(56);
    expect(grammarLessons.map((l) => l.day)).toEqual(Array.from({ length: 56 }, (_, i) => i + 1));
    const codes = new Set(skillRows.map((s) => s.code));
    for (const l of grammarLessons) expect(codes.has(l.skill), `day ${l.day}: ${l.skill}`).toBe(true);
  });

  it("gives every grammar check four distinct options and a valid answer", () => {
    for (const q of checks) {
      expect(new Set(q.options.map((o) => o.toLowerCase())).size, q.id).toBe(4);
      expect([0, 1, 2, 3], q.id).toContain(q.answer);
    }
  });

  it("has no nonsense distractors that mix two prepositions or an impossible form", () => {
    const banned = ["throughout of", "increased by", "Since to", "so that not", "is expiring by", "been rising by", "to be open by"];
    const text = JSON.stringify(grammarLessons);
    for (const b of banned) expect(text.includes(`"${b}"`), b).toBe(false);
  });

  it("does not turn tendencies into absolute rules in lesson notes, lessons or tips", () => {
    const notes = dailyPlan.flatMap((p) => p.lesson.map((t) => `plan day ${p.day}: ${t}`));
    const lessons = grammarLessons.flatMap((l) =>
      [l.headline ?? "", l.trap, ...l.points, ...(l.intro ?? []), ...(l.steps ?? []), ...(l.tips ?? []).flatMap((t) => [t.see, t.pick])].map((t) => `lesson ${l.day}: ${t}`),
    );
    expect([...notes, ...lessons].filter((n) => ABSOLUTE.test(n))).toEqual([]);
  });

  it("keeps the corrected rules: time clauses, must/should have been, noun-clause exception", () => {
    const all = JSON.stringify(grammarLessons);
    expect(all).toContain("should have been + V3");
    expect(all).toContain("must have been + V3");
    expect(all).toContain("mệnh đề danh từ");
    expect(all).toContain("nội động từ");
  });
});

describe("grammar tips (tips.ts)", () => {
  // Tips are written for days 1-28. Days 29-56 show the lesson without a tip box (known gap, not P0).
  const TIP_DAYS = Array.from({ length: 28 }, (_, i) => i + 1);

  it("has a tip box for exactly days 1-28", () => {
    expect(Object.keys(lessonTips).map(Number).sort((a, b) => a - b)).toEqual(TIP_DAYS);
  });

  it("gives each tip box a headline and at least three complete rows", () => {
    for (const day of TIP_DAYS) {
      const box = lessonTips[day]!;
      expect(box.headline.trim().length, `day ${day}`).toBeGreaterThan(10);
      expect(box.tips.length, `day ${day}`).toBeGreaterThanOrEqual(3);
      for (const t of box.tips) {
        expect(t.see.trim(), `day ${day}`).not.toBe("");
        expect(t.pick.trim(), `day ${day}`).not.toBe("");
      }
    }
  });

  it("puts the tips on the lesson of the same day and the same skill", () => {
    for (const day of TIP_DAYS) {
      const l = lessonByDay.get(day)!;
      expect(l.headline, `day ${day}`).toBe(lessonTips[day]!.headline);
      expect(l.tips, `day ${day}`).toBe(lessonTips[day]!.tips);
    }
  });

  it("has no absolute claim in any headline or row", () => {
    const rows = TIP_DAYS.flatMap((d) => [lessonTips[d]!.headline, ...lessonTips[d]!.tips.flatMap((t) => [t.see, t.pick, t.ex ?? ""])].map((t) => `day ${d}: ${t}`));
    expect(rows.filter((r) => ABSOLUTE.test(r))).toEqual([]);
  });

  it("day 14 describes what spotting a pair actually gains, consistent with the lesson", () => {
    const tip = lessonTips[14]!;
    expect(tip.headline).not.toMatch(/nhanh nhất/);
    expect(tip.headline).toMatch(/loại nhanh/);
    expect(tip.headline).toMatch(/song song/);
    expect(lessonByDay.get(14)!.trap).toMatch(/loại nhanh/);
    expect(lessonByDay.get(14)!.trap).toMatch(/song song/);
    expect(tip.tips.some((t) => /accurately/.test(t.ex ?? ""))).toBe(true);
  });
});

// ---------------------------------------------------------------- subject-verb agreement with "of"

/** Number of the verb that starts an option: "has improved" → singular, "have raised" → plural. */
function verbNumber(option: string): "sg" | "pl" | null {
  const w = option.toLowerCase().split(/\s+/)[0]!;
  if (["is", "was", "has", "does"].includes(w)) return "sg";
  if (["are", "were", "have", "do"].includes(w)) return "pl";
  if (/^(will|would|can|could|may|might|must|should|had)$/.test(w)) return null; // same form for both
  if (/(ss|us)$/.test(w)) return null;
  if (/[^s]s$/.test(w)) return "sg"; // includes, travels, meets
  return "pl"; // include, travel, meet
}

const UNCOUNTABLE = new Set(["equipment", "information", "money", "furniture", "advice", "luggage", "feedback", "budget", "staff", "work", "news", "input", "research"]);

/** What a quantity-of subject at the start of a sentence requires, or null when no rule applies. */
function ofRule(sentence: string): "sg" | "pl" | null {
  if (/^A number of /i.test(sentence)) return "pl";
  if (/^(The number of|One of|Each of|Either of|Neither of) /i.test(sentence)) return "sg";
  const m = /^(Most|Some|All|Half|The majority) of (?:the |our |their |its |this |these )?(?:[a-z-]+ )*?([a-z]+)(?= in | of | on | at |\s*-------)/i.exec(sentence);
  if (m) {
    const noun = m[2]!.toLowerCase();
    return UNCOUNTABLE.has(noun) || !noun.endsWith("s") ? "sg" : "pl";
  }
  return null;
}

describe("subject-verb agreement: each 'of' structure has its own rule", () => {
  const day4 = lessonByDay.get(4)!;
  const table = day4.table ?? [];
  const row = (structure: RegExp) => table.slice(1).find((r) => structure.test(r[0]!));
  const bolded = (text: string) => [...text.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1]!);

  const CASES: { name: string; structure: RegExp; verdict: RegExp; number: "sg" | "pl" | "by-noun" }[] = [
    { name: "The quality of + N → the noun before of", structure: /^The quality/, verdict: /trước of/, number: "sg" },
    { name: "A number of + plural → plural", structure: /^A number of/, verdict: /Số nhiều/, number: "pl" },
    { name: "The number of + plural → singular", structure: /^The number of/, verdict: /Số ít/, number: "sg" },
    { name: "One of + plural → singular", structure: /^One of/, verdict: /Số ít/, number: "sg" },
    { name: "Each/Either/Neither of → usually singular", structure: /^Each \/ Either \/ Neither of/, verdict: /Thông thường \*\*số ít\*\*/, number: "sg" },
    { name: "Most/Some/All/Half/The majority of → by the noun after of", structure: /^Most \/ Some \/ All \/ Half \/ The majority of/, verdict: /danh từ sau of/, number: "by-noun" },
  ];

  for (const c of CASES) {
    it(`day 4 table: ${c.name}`, () => {
      const r = row(c.structure);
      expect(r, c.name).toBeDefined();
      expect(r![1], c.name).toMatch(c.verdict);
      // Every example verb in the row has the number the rule gives, and comes with a Vietnamese translation.
      const verbs = bolded(r![2]!);
      expect(verbs.length, c.name).toBeGreaterThan(0);
      expect(r![2], c.name).toMatch(/\(.+\)/);
      expect(r![3]!.length, `${c.name}: why`).toBeGreaterThan(20);
      if (c.number !== "by-noun") for (const v of verbs) expect(verbNumber(v), `${c.name}: ${v}`).toBe(c.number);
    });
  }

  it("day 4 'most of' examples show both a plural and a singular/uncountable noun", () => {
    const cell = row(/^Most/)![2]!;
    expect(cell).toMatch(/Most of the employees \*\*work\*\*/);
    expect(cell).toMatch(/Most of the money \*\*was\*\*/);
  });

  it("day 4 no longer tells learners to cross out every 'of' phrase", () => {
    const text = [day4.headline, day4.trap, ...(day4.intro ?? []), ...(day4.steps ?? [])].join(" ");
    expect(text).not.toMatch(/danh từ đầu tiên/);
    expect(text).toMatch(/không phải cụm \\"of\\" nào|KHÔNG gạch được|không gạch được/i);
    expect(lessonTips[4]!.tips.map((t) => t.see).join(" ")).toMatch(/A number of[\s\S]*The number of \/ One of[\s\S]*Each \/ Either \/ Neither of[\s\S]*Most \/ Some \/ All \/ Half \/ The majority of/);
  });

  it("days 4, 13 and 45 agree with each other", () => {
    const d13 = JSON.stringify(lessonByDay.get(13));
    const d45 = JSON.stringify(lessonByDay.get(45));
    expect(d13).toMatch(/A number of \+ N số nhiều \+ V số nhiều/);
    expect(d13).toMatch(/The number of \+ N số nhiều \+ V số ít/);
    expect(d13).toMatch(/Each \/ Either \/ Neither of \+ N số nhiều \+ thông thường V số ít/);
    expect(d45).toMatch(/the majority of \+ N → chia theo danh từ sau of/);
    expect(d45).toMatch(/one of the \+ N số nhiều \+ V số ít/i);
    expect(d45).toMatch(/most of the money IS/);
    expect(d45).toMatch(/most of the employees ARE/);
  });

  it("every quiz item that starts with a quantity-of subject uses the matching verb number", () => {
    const tested: string[] = [];
    for (const q of allItems) {
      const want = ofRule(q.sentence);
      if (!want) continue;
      tested.push(q.id);
      expect(verbNumber(answerOf(q)), `${q.id}: ${q.sentence} → ${answerOf(q)}`).toBe(want);
    }
    // gl-13-q1/q2, gl-45-q1/q3, w1d4-p5-2/6, w2d13-p5-1, p5-sv-01/04 at least.
    expect(tested.length).toBeGreaterThanOrEqual(8);
  });

  it("the verb-number helper classifies the forms it is used on", () => {
    expect(verbNumber("has improved")).toBe("sg");
    expect(verbNumber("have raised")).toBe("pl");
    expect(verbNumber("includes")).toBe("sg");
    expect(verbNumber("include")).toBe("pl");
    expect(verbNumber("comes with")).toBe("sg");
    expect(verbNumber("will discuss")).toBeNull();
    expect(ofRule("Most of the equipment in the lab ------- new.")).toBe("sg");
    expect(ofRule("Most of the printers ------- new.")).toBe("pl");
    expect(ofRule("A number of representatives ------- concerns.")).toBe("pl");
    expect(ofRule("One of the main entrances ------- closed.")).toBe("sg");
  });
});

// ---------------------------------------------------------------- Part 5 items

describe("Part 5 items in the day packs", () => {
  it("covers every day pack and gives each item a unique id", () => {
    expect(new Set(packP5.map((q) => q.day)).size).toBe(dayPacks.length);
    expect(new Set(allItems.map((q) => q.id)).size).toBe(allItems.length);
  });

  for (const q of packP5) {
    it(`${q.id}: one blank, four distinct options, the answer explained`, () => {
      expect(q.sentence.split("-------").length - 1).toBe(1);
      expect(new Set(q.options.map((o) => o.toLowerCase())).size).toBe(4);
      expect([0, 1, 2, 3]).toContain(q.answer);
      expect(q.explainVi.length).toBeGreaterThan(15);
      // The explanation names the right option (in any case), so the learner sees why it fits.
      expect(q.explainVi.toLowerCase()).toContain(answerOf(q).toLowerCase());
    });
  }

  it("has no distractor that is the same word as the answer with a different case or spacing", () => {
    for (const q of packP5) {
      const norm = q.options.map((o) => o.toLowerCase().replace(/\s+/g, " ").trim());
      expect(new Set(norm).size, q.id).toBe(4);
    }
  });
});

/**
 * Items that used to have a second valid reading. Each case says which reading was possible and
 * pins the fix, so the ambiguity cannot come back.
 */
const ONE_READING: { id: string; why: string; sentence: RegExp; notAnOption: string[] }[] = [
  { id: "w1d4-p5-3", why: "\"has met every three months\" was a possible present perfect; a plural verb is possible in British English unless the sentence marks the board as one unit", sentence: /its bylaws/, notAnOption: ["has met", "have met", "are meeting"] },
  { id: "w1d2-p5-1", why: "\"a locking cabinet\" is a real phrase", sentence: /remains ------- at all times/, notAnOption: [] },
  { id: "w1d6-p5-1", why: "\"small, so it is always full\" was a valid cause and effect", sentence: /rather expensive/, notAnOption: [] },
  { id: "w2d9-p5-2", why: "\"the boxes returned to the supplier\" (intransitive) was possible", sentence: /by our warehouse team/, notAnOption: [] },
  { id: "w2d9-p5-3", why: "\"your order will ship\" (intransitive, US usage) was valid", sentence: /by our warehouse staff/, notAnOption: ["ship"] },
  { id: "w2d10-p5-3", why: "\"worked … for over ten years\" (finished period) was valid", sentence: /since 2014/, notAnOption: [] },
  { id: "w2d13-p5-3", why: "\"the staff has trained to …\" (active) was possible", sentence: /trained by the guest relations manager/, notAnOption: [] },
  { id: "p5-pv-05", why: "\"your order will ship / will be shipping\" was valid without an agent", sentence: /by our warehouse team/, notAnOption: [] },
  { id: "gl-44-q1", why: "\"If you have any questions\" was correct next to \"Should\"", sentence: /you have any questions/, notAnOption: ["If"] },
  { id: "gl-52-q3", why: "\"three hours were not enough\" is common", sentence: /Three hours/, notAnOption: ["were"] },
];

describe("Part 5 items have only one valid reading", () => {
  for (const c of ONE_READING) {
    it(`${c.id}: ${c.why}`, () => {
      const q = byId.get(c.id);
      expect(q, c.id).toBeDefined();
      expect(q!.sentence).toMatch(c.sentence);
      for (const bad of c.notAnOption) expect(q!.options, `${c.id} offers "${bad}"`).not.toContain(bad);
    });
  }

  it("an agent phrase (by + people) after a voice choice always comes with a passive answer", () => {
    const agent = /------- (?:[a-z]+ )*?by (?:our|the|a) (?:[a-z]+ )*(?:team|staff|manager|employees|company|judges)\b/;
    const passive = /\b(be|is|are|was|were|been|being)\b/;
    let tested = 0;
    for (const q of allItems) {
      // Only items that ask active vs passive: some options are passive, some are not.
      const voices = q.options.map((o) => passive.test(o));
      if (!agent.test(q.sentence) || voices.every(Boolean) || !voices.some(Boolean)) continue;
      tested++;
      expect(passive.test(answerOf(q)), `${q.id}: ${answerOf(q)}`).toBe(true);
    }
    expect(tested).toBeGreaterThanOrEqual(4);
  });

  it("an inversion item never offers a plain conditional word that would also fit", () => {
    for (const q of checks.filter((c) => /^------- (you|we|they|he|she|the)/.test(c.sentence) && ["Should", "Had", "Were"].includes(answerOf(c)))) {
      const rest = q.sentence.replace(/^------- /, "");
      // "If" + the same words is grammatical whenever the clause has a finite verb (you have, we received).
      if (/^(you|we|they) (have|received|had)\b/.test(rest)) expect(q.options, q.id).not.toContain("If");
    }
  });

  it("a collective-noun subject offered with a plural verb is marked as one unit (its …)", () => {
    for (const q of allItems) {
      // The blank is the verb right after the collective subject (The board of directors -------).
      const m = /^(?:According to [^,]+, )?the (?:[a-z]+ )?(board|staff|team|committee|company|management)(?: of [a-z]+)? -------/i.exec(q.sentence);
      if (!m) continue;
      const hasPluralDistractor = q.options.some((o, i) => i !== q.answer && verbNumber(o) === "pl" && !/^(being|to|meeting)/.test(o));
      if (hasPluralDistractor) expect(q.sentence, q.id).toMatch(/\bits\b/);
    }
  });
});

// ---------------------------------------------------------------- Part 6

describe("Part 6 answers do not stand out by length", () => {
  const all = part6Sets.flatMap((s) => s.questions.map((q) => ({ set: s.id, ...q })));
  const uniquelyLongest = (q: { options: readonly string[]; answer: number }) =>
    q.options.every((o, i) => i === q.answer || q.options[q.answer]!.length > o.length);

  it("never makes the right insert sentence the longest one", () => {
    const inserts = all.filter((q) => q.skill === "R.P6.insert");
    expect(inserts.length).toBeGreaterThan(0);
    expect(inserts.filter(uniquelyLongest).map((q) => q.set)).toEqual([]);
  });

  it("keeps the right insert within the length range of the wrong ones", () => {
    for (const q of all.filter((x) => x.skill === "R.P6.insert")) {
      const wrong = q.options.filter((_, i) => i !== q.answer).map((o) => o.length);
      expect(q.options[q.answer]!.length, q.set).toBeLessThanOrEqual(Math.max(...wrong) * 1.1);
    }
  });

  it("makes the right word or form the longest option in at most a third of the other questions", () => {
    const rest = all.filter((q) => q.skill !== "R.P6.insert");
    const longest = rest.filter(uniquelyLongest);
    expect(longest.length, longest.map((q) => `${q.set} ${q.skill}: ${q.options[q.answer]}`).join("\n")).toBeLessThanOrEqual(Math.floor(rest.length / 3));
  });
});

// ---------------------------------------------------------------- vocabulary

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
  it("leaves only a few words on a day whose topic they do not fit", () => {
    const bad: string[] = [];
    for (let d = 1; d <= PROGRAM_DAYS; d++) {
      const dayTopic = topicForDay(d);
      for (const w of wordsForDay(d)) {
        if (topicFit(dayTopic, w.topic) === null) bad.push(`day ${d} (${TOPIC_LABEL[dayTopic]}): ${w.word} [${w.topic}]`);
      }
    }
    // Words only move to later days (see compatibility), so misfits with no later fitting day stay.
    expect(bad.length, bad.join("\n")).toBeLessThanOrEqual(45);
  });

  it("schedules every word exactly once", () => {
    const seen = new Map<string, number>();
    for (let d = 1; d <= PROGRAM_DAYS; d++) for (const w of wordsForDay(d)) seen.set(w.id, (seen.get(w.id) ?? 0) + 1);
    expect(seen.size).toBe(vocabulary.length);
    expect([...seen.values()].every((n) => n === 1)).toBe(true);
  });
});

// ---------------------------------------------------------------- compatibility with saved progress

describe("compatibility with what learners already have saved (snapshot of main before P0)", () => {
  it("keeps every vocabulary id, so SRS cards and answer history still point at the same words", () => {
    expect(vocabulary.map((w) => w.id)).toEqual(legacy.ids);
  });

  it("keeps every skill code (skill stats and the error log are keyed by them)", () => {
    const now = new Set(skillRows.map((s) => s.code));
    expect(legacy.skills.filter((c) => !now.has(c))).toEqual([]);
  });

  it("keeps the saved-state format: same storage key and version, old fields kept, new ones only added", () => {
    expect(STORAGE_KEY).toBe("toeic800.state");
    expect(STATE_VERSION).toBe(legacy.stateVersion);
    const keys = Object.keys(emptyState());
    expect(keys.slice(0, legacy.stateKeys.length)).toEqual(legacy.stateKeys);
    // Fields added after the snapshot (all optional with a default in the schema).
    expect(keys.slice(legacy.stateKeys.length)).toEqual(["library"]);
  });

  it("opens a save written before the new fields existed", () => {
    const { library: _library, ...old } = emptyState();
    const parsed = parseState(JSON.parse(JSON.stringify(old)));
    expect(parsed.library).toEqual({});
    expect(Object.keys(parsed).sort()).toEqual(Object.keys(emptyState()).sort());
  });

  it("builds the same base schedule as before; only the topic fix moves words", () => {
    expect(buildWordSchedule(undefined, undefined, { fitTopics: false })).toEqual(legacy.schedule);
  });

  it("moves a word only to a LATER day, so nobody skips it or loses a finished day", () => {
    const oldDay = new Map(legacy.schedule.flatMap((ids, d) => ids.map((id) => [id, d + 1] as const)));
    const earlier: string[] = [];
    wordSchedule.forEach((ids, d) => {
      for (const id of ids) if ((oldDay.get(id) ?? 0) > d + 1) earlier.push(`${id}: day ${oldDay.get(id)} → ${d + 1}`);
    });
    expect(earlier).toEqual([]);
  });

  it("keeps every finished day finished for a learner at any point of the course", () => {
    // A learner on day D learned every word of days 1..D-1 under the old plan. Under the new plan,
    // every word of days 1..D-1 must still be among those learned words.
    for (let D = 2; D <= PROGRAM_DAYS; D++) {
      const learned = new Set(legacy.schedule.slice(0, D - 1).flat());
      const missing = wordSchedule.slice(0, D - 1).flat().filter((id) => !learned.has(id));
      expect(missing, `learner on day ${D}`).toEqual([]);
    }
  });

  it("does not add unlearned words to the day a learner is on", () => {
    // Words that arrive on day D come from earlier days only if the learner already has them;
    // since moves only go later, day D under the new plan ⊆ old day D ∪ old days before D.
    for (let D = 1; D <= PROGRAM_DAYS; D++) {
      const before = new Set(legacy.schedule.slice(0, D).flat());
      const extra = wordSchedule[D - 1]!.filter((id) => !before.has(id));
      expect(extra, `day ${D}`).toEqual([]);
    }
  });
});
