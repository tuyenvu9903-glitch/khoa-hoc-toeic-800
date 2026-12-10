import { beforeEach, describe, expect, it, vi } from "vitest";

// Only one voice at a time: Tám (recorded mp3) and the English read by the browser.
let busy = false;
const stopEnglish = vi.fn();
const played: string[] = [];
vi.mock("../lib/speech", () => ({ englishBusy: () => busy, stopEnglish: () => stopEnglish() }));
vi.mock("../lib/tts", () => ({
  MASCOT_VOICE: "Trúc Ly",
  loadClips: () => Promise.resolve(new Set()),
  hasClip: (_v: string, text: string) => `k-${text}`,
  playClip: (key: string) => {
    played.push(key);
    return { done: new Promise(() => {}), stop: () => {} };
  },
}));

beforeEach(() => {
  busy = false;
  played.length = 0;
  stopEnglish.mockClear();
  vi.stubGlobal("Audio", class {});
});

describe("sayMascot", () => {
  it("stays quiet on an automatic line while English is being read", async () => {
    const { sayMascot } = await import("./mascotVoice");
    busy = true;
    expect(sayMascot("Đúng rồi!", { auto: true })).toBe(false);
    expect(played).toEqual([]);
    expect(stopEnglish).not.toHaveBeenCalled();
  });

  it("speaks an automatic line when nothing else is talking", async () => {
    const { sayMascot } = await import("./mascotVoice");
    expect(sayMascot("Đúng rồi!", { auto: true })).toBe(true);
    expect(played).toEqual(["k-Đúng rồi!"]);
  });

  it("a 🔊 tap silences the English first", async () => {
    const { sayMascot } = await import("./mascotVoice");
    busy = true;
    expect(sayMascot("Đúng rồi!")).toBe(true);
    expect(stopEnglish).toHaveBeenCalledOnce();
    expect(played).toEqual(["k-Đúng rồi!"]);
  });
});
