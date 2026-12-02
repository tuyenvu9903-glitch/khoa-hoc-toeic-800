// Automatic checks for mistakes found in the review of 2026-12-01: items where two options are right.
import { describe, expect, it } from "vitest";
import { dayPacks } from "./dayPacks";
import { grammarLessons } from "./grammar";
import { part5Items } from "./reading";

const items = [
  ...[...part5Items, ...dayPacks.flatMap((p) => p.part5)].map((i) => ({ id: i.id, sentence: i.sentence, options: [...i.options] })),
  ...grammarLessons.flatMap((l) => l.checks.map((c, k) => ({ id: `gl-${l.day}-q${k + 1}`, sentence: c.sentence, options: [...c.options] }))),
];

// Verbs that also work without an object ("Your order will ship", "The rate changes"), so the
// active form is correct too when the item expects the passive.
const BOTH_WAYS = ["ship", "sell", "open", "close", "change", "begin", "start", "increase", "decrease", "grow", "move", "run", "improve", "end", "finish", "continue"];

/** The verb whose active and passive forms both appear among the options, if any. */
export function activeAndPassive(options: readonly string[]): string | null {
  const opts = options.map((o) => o.toLowerCase());
  // Same tense only: "will ship" + "will be shipped", or "changes" + "is changed". Different tenses
  // ("closes" + "has been closed" with "since") are told apart by the tense, so they are fine.
  const pp = (v: string) => `${v}(p?ed|d)`;
  for (const v of BOTH_WAYS) {
    const future = opts.includes(`will ${v}`) && opts.some((o) => new RegExp(`^will be ${pp(v)}$`).test(o));
    const present = opts.some((o) => new RegExp(`^${v}(s|es)?$`).test(o)) && opts.some((o) => new RegExp(`^(is|are) ${pp(v)}$`).test(o));
    const past = opts.some((o) => new RegExp(`^${pp(v)}$`).test(o)) && opts.some((o) => new RegExp(`^(was|were) ${pp(v)}$`).test(o));
    if (future || present || past) return v;
  }
  return null;
}

describe("Part 5 and quick-check quality", () => {
  it("catches the active/passive trap it is meant for", () => {
    expect(activeAndPassive(["will ship", "will be shipped", "shipping", "has shipping"])).toBe("ship");
    expect(activeAndPassive(["changes", "changed", "is changed", "has changed"])).toBe("change");
    expect(activeAndPassive(["opens", "opened", "will have opened", "has opened"])).toBeNull();
    expect(activeAndPassive(["have been closed", "has been closed", "is closing", "closes"])).toBeNull();
  });

  it("never offers both an active and a passive form of a verb that can be used without an object", () => {
    // After request / recommend / require / suggest / insist / ask that…, the base form (subjunctive) is the
    // only TOEIC answer, so indicative "is moved" / "moves" are both wrong there.
    const subjunctive = /\b(request|recommend|require|suggest|insist|ask|demand|propose)(s|ed)? that\b/i;
    // A "by + doer" phrase after the blank ("by our warehouse team") rules the active form out: this is
    // how P0 fixed such items (docs/HANDOFF.md: add context to the sentence).
    const agent = /------- by (our|the|a|an|its|their) [a-z ]*?(team|staff|crew|department|manager|committee|board|company|supplier|technician|director)s?\b/i;
    for (const it of items) {
      if (subjunctive.test(it.sentence) || agent.test(it.sentence)) continue;
      expect(activeAndPassive(it.options), `${it.id}: "${it.sentence}" → ${it.options.join(" / ")}`).toBeNull();
    }
  });

  it("does not offer both an inverted Should and If for the same blank", () => {
    for (const it of items) expect(it.options.includes("Should") && it.options.includes("If"), it.id).toBe(false);
  });

  it("has one blank and four different options in every item", () => {
    for (const it of items) {
      expect(it.sentence.split("-------").length, it.id).toBe(2);
      expect(new Set(it.options.map((o) => o.toLowerCase())).size, it.id).toBe(4);
    }
  });
});
