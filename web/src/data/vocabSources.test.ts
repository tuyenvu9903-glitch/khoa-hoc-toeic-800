// The source audit must cover every word and use only the agreed labels (see docs/vocab-audit).
import { describe, expect, it } from "vitest";
import { VOCAB_SOURCES } from "./vocabSources";
import { vocabulary } from "./vocabulary";

const TYPES = ["toeic-prep-list", "business-list", "general-list", "dictionary", "phrase-components", "unverified"];
const STATUS = ["list-verified", "dictionary-verified", "components-only", "unverified"];

describe("vocabulary source audit", () => {
  it("has a source row for every word and none for removed words", () => {
    expect(vocabulary.filter((w) => !VOCAB_SOURCES[w.id]).map((w) => w.id)).toEqual([]);
    const ids = new Set(vocabulary.map((w) => w.id));
    expect(Object.keys(VOCAB_SOURCES).filter((id) => !ids.has(id))).toEqual([]);
  });

  it("uses known labels, and says 'unverified' instead of inventing a source", () => {
    for (const [id, [type, name, ref, , freq, , status]] of Object.entries(VOCAB_SOURCES)) {
      expect(TYPES, id).toContain(type);
      expect(STATUS, id).toContain(status);
      if (status !== "list-verified") {
        expect([name, ref, freq], id).toEqual(["unverified", "unverified", "unverified"]);
      } else {
        expect(ref, id).toMatch(/^https:\/\/www\.newgeneralservicelist\.com\//);
        expect(freq, id).toMatch(/^(TSL|BSL|NGSL) rank \d+/);
      }
    }
  });
});
