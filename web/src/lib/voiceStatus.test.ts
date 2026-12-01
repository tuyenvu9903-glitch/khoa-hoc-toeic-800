import { describe, expect, it } from "vitest";
import { voiceStatusOf } from "./speech";

describe("voice status", () => {
  it("tells apart no support, no voices, no English voice and ready", () => {
    expect(voiceStatusOf(null)).toBe("unsupported");
    expect(voiceStatusOf([])).toBe("no-voices");
    expect(voiceStatusOf([{ lang: "vi-VN" }, { lang: "ja-JP" }])).toBe("no-english");
    expect(voiceStatusOf([{ lang: "vi-VN" }, { lang: "en_GB" }])).toBe("ok");
    expect(voiceStatusOf([{ lang: "EN-us" }])).toBe("ok");
  });
});
