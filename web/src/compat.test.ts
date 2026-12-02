import { describe, expect, it } from "vitest";

// Older iPhone Safari (before 16.4) cannot parse regex lookbehind: one occurrence anywhere in the
// bundle and the whole app fails to load (docs/HANDOFF.md). The patterns are built from pieces so
// that this file does not trip its own check.
const LOOKBEHIND = ["(?" + "<=", "(?" + "<!"];

const sources = import.meta.glob<string>(["./**/*.ts", "./**/*.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
});

describe("browser compatibility", () => {
  it("reads the source files", () => {
    expect(Object.keys(sources).length).toBeGreaterThan(50);
  });

  it("has no regex lookbehind in any source file", () => {
    const found = Object.entries(sources).flatMap(([file, text]) =>
      text
        .split("\n")
        .map((line, i) => ({ line, n: i + 1 }))
        .filter(({ line }) => LOOKBEHIND.some((p) => line.includes(p)))
        .map(({ n }) => `${file}:${n}`),
    );
    expect(found).toEqual([]);
  });
});
