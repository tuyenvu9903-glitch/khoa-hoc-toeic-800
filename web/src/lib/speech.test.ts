import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** A fake speechSynthesis where cancel() fires onerror on pending utterances, like browsers do. */
class FakeSynth {
  spoken: string[] = [];
  queue: SpeechSynthesisUtterance[] = [];
  getVoices() {
    return [];
  }
  addEventListener() {}
  removeEventListener() {}
  speak(u: SpeechSynthesisUtterance) {
    this.spoken.push(u.text);
    this.queue.push(u);
    u.onstart?.({} as SpeechSynthesisEvent);
  }
  /** Finish the utterance currently speaking. */
  finish() {
    const u = this.queue.shift();
    u?.onend?.({} as SpeechSynthesisEvent);
  }
  cancel() {
    const q = this.queue;
    this.queue = [];
    for (const u of q) u.onerror?.({} as SpeechSynthesisErrorEvent);
  }
}

let synth: FakeSynth;

beforeEach(() => {
  vi.useFakeTimers();
  vi.resetModules();
  synth = new FakeSynth();
  vi.stubGlobal("window", { speechSynthesis: synth });
  vi.stubGlobal(
    "SpeechSynthesisUtterance",
    class {
      text: string;
      lang = "";
      pitch = 1;
      rate = 1;
      voice: unknown = null;
      onstart?: (e: unknown) => void;
      onend?: (e: unknown) => void;
      onerror?: (e: unknown) => void;
      constructor(t: string) {
        this.text = t;
      }
    },
  );
  vi.stubGlobal("fetch", () => Promise.resolve({ ok: true, json: () => Promise.resolve({ keys: [] }) }));
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const lines = (p: string) => [
  { speaker: "W" as const, text: `${p}1` },
  { speaker: "M" as const, text: `${p}2` },
  { speaker: "M" as const, text: `${p}3` },
];

describe("playScript", () => {
  it("starting a new script ends the previous one (no interleaving)", async () => {
    const { playScript } = await import("./speech");
    const seenA: number[] = [];
    playScript(lines("a"), { onLine: (i) => seenA.push(i) });
    await vi.runAllTimersAsync();
    expect(synth.spoken).toEqual(["a1"]);

    playScript(lines("b"));
    await vi.runAllTimersAsync();
    // a1 was cancelled; its onerror must not move script A on to a2.
    for (let i = 0; i < 3; i++) {
      synth.finish();
      await vi.runAllTimersAsync();
    }
    expect(synth.spoken).toEqual(["a1", "b1", "b2", "b3"]);
    expect(seenA).toEqual([0]);
  });

  it("a stopped script never starts, even if stop comes before it begins", async () => {
    const { playScript } = await import("./speech");
    const onEnd = vi.fn();
    const stop = playScript(lines("x"), { onEnd });
    stop();
    await vi.runAllTimersAsync();
    expect(synth.spoken).toEqual([]);
    expect(onEnd).not.toHaveBeenCalled();
  });
});

describe("English voice choice", () => {
  const v = (name: string, lang: string) => ({ name, lang, voiceURI: name }) as SpeechSynthesisVoice;
  const chrome = [
    v("Microsoft David - English (United States)", "en-US"),
    v("Microsoft Zira - English (United States)", "en-US"),
    v("Google Deutsch", "de-DE"),
    v("Google UK English Female", "en-GB"),
    v("Google UK English Male", "en-GB"),
    v("Google US English", "en-US"),
  ];

  it("uses Google US English for words and Google voices for speakers", async () => {
    synth.getVoices = () => chrome as never;
    const { wordVoice, playScript } = await import("./speech");
    expect(wordVoice()?.name).toBe("Google US English");
    const voices: string[] = [];
    const speak = synth.speak.bind(synth);
    synth.speak = (u) => {
      voices.push((u.voice as SpeechSynthesisVoice | null)?.name ?? "");
      speak(u);
    };
    playScript([
      { speaker: "W", text: "Hi." },
      { speaker: "M", text: "Hello." },
    ]);
    await vi.runAllTimersAsync();
    synth.finish();
    await vi.runAllTimersAsync();
    expect(voices).toEqual(["Google US English", "Google UK English Male"]);
  });
});

describe("phones", () => {
  const v = (name: string, lang: string) => ({ name, lang, voiceURI: name }) as SpeechSynthesisVoice;

  it("skips the novelty voices an iPhone lists as English (Bells, Fred…)", async () => {
    const iphone = [v("Albert", "en-US"), v("Bells", "en-US"), v("Fred", "en-US"), v("Aaron", "en-US"), v("Samantha", "en-US"), v("Daniel", "en-GB")];
    synth.getVoices = () => iphone as never;
    const { wordVoice, playScript } = await import("./speech");
    expect(wordVoice()?.name).toBe("Aaron");
    const voices: string[] = [];
    const speak = synth.speak.bind(synth);
    synth.speak = (u) => {
      voices.push((u.voice as SpeechSynthesisVoice | null)?.name ?? "");
      speak(u);
    };
    playScript([
      { speaker: "W", text: "Hi." },
      { speaker: "M", text: "Hello." },
    ]);
    await vi.runAllTimersAsync();
    synth.finish();
    await vi.runAllTimersAsync();
    expect(voices).toEqual(["Samantha", "Aaron"]);
  });

  it("moves on when the browser never fires onend (Chrome on Android)", async () => {
    // A synth that reports it is idle but drops the end event.
    const quiet = Object.assign(synth, { speaking: false, pending: false });
    quiet.speak = (u) => {
      quiet.spoken.push(u.text);
    };
    const { playScript } = await import("./speech");
    const onEnd = vi.fn();
    playScript(lines("q"), { onEnd });
    await vi.advanceTimersByTimeAsync(15_000);
    expect(quiet.spoken).toEqual(["q1", "q2", "q3"]);
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it("unlocks speech with a silent utterance on the first tap (iPhone)", async () => {
    const handlers: Record<string, () => void> = {};
    vi.stubGlobal("document", {
      addEventListener: (type: string, h: () => void) => (handlers[type] = h),
      removeEventListener: (type: string) => delete handlers[type],
    });
    await import("./speech");
    handlers.touchend!();
    expect(synth.spoken).toEqual([" "]);
    expect(handlers.click).toBeUndefined();
  });

  it("does not count the silent unlock utterance as English playing (Tám may still talk)", async () => {
    const handlers: Record<string, () => void> = {};
    vi.stubGlobal("document", {
      addEventListener: (type: string, h: () => void) => (handlers[type] = h),
      removeEventListener: (type: string) => delete handlers[type],
    });
    const { englishBusy } = await import("./speech");
    handlers.touchend!();
    // The browser now reports it is speaking (the silent " ").
    Object.assign(synth, { speaking: true, pending: false });
    expect(englishBusy()).toBe(false);
  });
});

describe("one voice at a time", () => {
  it("a script cuts off Tám's recorded line before reading", async () => {
    vi.stubGlobal(
      "Audio",
      class {
        playbackRate = 1;
        play() {
          return Promise.resolve();
        }
        pause() {}
        removeAttribute() {}
      },
    );
    const tts = await import("./tts");
    const tam = tts.playClip("tam-line");
    let ended: boolean | null = null;
    void tam.done.then((ok) => (ended = ok));
    const { playScript, englishBusy } = await import("./speech");
    playScript(lines("s"));
    await vi.runAllTimersAsync();
    expect(ended).toBe(false);
    expect(synth.spoken).toEqual(["s1"]);
    expect(englishBusy()).toBe(true);
  });
});
