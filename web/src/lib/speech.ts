// English speech for listening practice: plays a script line by line with the browser's voices,
// preferring Google's (the Google Translate voice in Chrome and on Android), one voice per speaker
// where the device has several. Recorded clips are used only if a line has one (none in English now).
import type { Speaker } from "../data/listening";
import { duckForVoice } from "./music";
import { clipKey, letterText, loadClips, playClip, ROLE_VOICE, splitLetter } from "./tts";

let clips: Set<string> = new Set();
let activeStop: (() => void) | null = null;
void loadClips().then((c) => (clips = c));

/** Clip keys to play for a line in a recorded voice, or null to use speech synthesis. */
function clipsFor(line: ScriptLine): string[] | null {
  const own = ROLE_VOICE[line.speaker];
  const [letter, rest] = splitLetter(line.text);
  // Prefer the speaker's own voice; any recorded voice beats synthesis.
  const voices = [own, ...Object.values(ROLE_VOICE).filter((v) => v !== own)];
  const restVoice = voices.find((v) => clips.has(clipKey(v, rest)));
  if (!restVoice) return null;
  if (!letter) return [clipKey(restVoice, rest)];
  const lk = clipKey(restVoice, letterText(letter));
  return clips.has(lk) ? [lk, clipKey(restVoice, rest)] : null;
}

export const canSpeech = typeof window !== "undefined" && "speechSynthesis" in window;

const FEMALE = /zira|aria|jenny|samantha|karen|susan|hazel|libby|sonia|female|woman|victoria|allison|ava|emma|michelle|natasha|clara/i;
const MALE = /david|mark|guy|daniel|george|ryan|alex|fred|male|man\b|james|thomas|christopher|eric|roger|brian|andrew/i;

function englishVoices(): SpeechSynthesisVoice[] {
  if (!canSpeech) return [];
  return window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
}

/** Google's voices (Chrome, Android) sound like Google Translate: clearest, so they come first. */
const isGoogle = (v: SpeechSynthesisVoice) => /google/i.test(v.name) || /google/i.test(v.voiceURI);

/** English voices, best first: Google, then US English, then the rest. */
function rankedVoices(): SpeechSynthesisVoice[] {
  const score = (v: SpeechSynthesisVoice) => (isGoogle(v) ? 0 : 2) + (v.lang.toLowerCase().replace("_", "-") === "en-us" ? 0 : 1);
  return englishVoices().sort((a, b) => score(a) - score(b));
}

/** The voice for single words and example sentences (Google US English when available). */
export function wordVoice(): SpeechSynthesisVoice | null {
  return rankedVoices()[0] ?? null;
}

/** Pick a voice (and a pitch fallback) for each speaker role. */
function voiceFor(speaker: Speaker): { voice: SpeechSynthesisVoice | null; pitch: number } {
  const pool = rankedVoices();
  const female = speaker === "W" || speaker === "W2";
  const second = speaker === "W2" || speaker === "M2";
  // Chrome's Google voices: "Google US English" is a woman, "Google UK English Male/Female".
  const isFemale = (v: SpeechSynthesisVoice) => FEMALE.test(v.name) || /google us english/i.test(v.name);
  const women = pool.filter(isFemale);
  const men = pool.filter((v) => MALE.test(v.name) && !isFemale(v));
  const list = female ? women : men;
  const voice = list[second ? 1 : 0] ?? list[0] ?? pool[0] ?? null;
  // Without a matching voice, shift the pitch so speakers still sound different.
  const pitch = list.length > 0 ? 1 : female ? 1.25 : 0.8;
  return { voice, pitch: second && list.length < 2 ? pitch + 0.1 : pitch };
}

/** Voices load asynchronously in some browsers; resolve once they are available (or after a short wait). */
export function voicesReady(): Promise<void> {
  if (!canSpeech || window.speechSynthesis.getVoices().length > 0) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => {
      window.speechSynthesis.removeEventListener("voiceschanged", done);
      resolve();
    };
    window.speechSynthesis.addEventListener("voiceschanged", done);
    setTimeout(done, 1500);
  });
}

/**
 * Can this device read English aloud? Listening depends on the browser's voices: some browsers
 * (and many Linux or in-app browsers) have none, and then the audio is silent.
 */
export type VoiceStatus = "ok" | "unsupported" | "no-voices" | "no-english";

export function voiceStatusOf(voices: readonly { lang: string }[] | null): VoiceStatus {
  if (voices === null) return "unsupported";
  if (voices.length === 0) return "no-voices";
  return voices.some((v) => v.lang.toLowerCase().startsWith("en")) ? "ok" : "no-english";
}

export async function checkVoices(): Promise<VoiceStatus> {
  if (!canSpeech) return "unsupported";
  await voicesReady();
  return voiceStatusOf(window.speechSynthesis.getVoices());
}

export type ScriptLine = { speaker: Speaker; text: string };

/**
 * Speak lines in order. Returns a function that stops playback.
 * `onLine` reports the index being spoken; `onEnd` fires after the last line (not when stopped).
 */
export function playScript(
  lines: ScriptLine[],
  opts: { rate?: number; onLine?: (i: number) => void; onEnd?: () => void } = {},
): () => void {
  // Only one script plays at a time: starting one ends the previous (fast clicks, replay buttons).
  activeStop?.();
  if (lines.length === 0) {
    opts.onEnd?.();
    return () => {};
  }
  const synth = canSpeech ? window.speechSynthesis : null;
  synth?.cancel();
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let stopClip: (() => void) | null = null;

  const say = (i: number) => {
    if (stopped) return;
    if (i >= lines.length) {
      if (activeStop === stop) activeStop = null;
      opts.onEnd?.();
      return;
    }
    const line = lines[i]!;
    const keys = typeof Audio !== "undefined" ? clipsFor(line) : null;
    if (keys) {
      opts.onLine?.(i);
      void (async () => {
        for (const k of keys) {
          if (stopped) return;
          const c = playClip(k, opts.rate ?? 1);
          stopClip = c.stop;
          await c.done;
        }
        if (!stopped) timer = setTimeout(() => say(i + 1), 450);
      })();
      return;
    }
    if (!synth) {
      timer = setTimeout(() => say(i + 1), 50);
      return;
    }
    const { voice, pitch } = voiceFor(line.speaker);
    const u = new SpeechSynthesisUtterance(line.text);
    u.lang = voice?.lang ?? "en-US";
    if (voice) u.voice = voice;
    u.pitch = pitch;
    u.rate = opts.rate ?? 0.95;
    // A cancelled utterance still fires onend/onerror: ignore it once this script is stopped.
    const release = duckForVoice();
    u.onstart = () => {
      if (!stopped) opts.onLine?.(i);
    };
    // A short pause between lines, like a recorded test.
    u.onend = () => {
      release();
      if (!stopped) timer = setTimeout(() => say(i + 1), 450);
    };
    u.onerror = () => {
      release();
      if (!stopped) timer = setTimeout(() => say(i + 1), 50);
    };
    synth.speak(u);
  };
  // Wait for the clip list (first play only) so recorded voices are used from the first line.
  // Browser voices are only needed for lines without a recording.
  void loadClips()
    .then((c) => {
      clips = c;
      return lines.every((l) => clipsFor(l)) ? undefined : voicesReady();
    })
    .then(() => say(0));

  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (timer) clearTimeout(timer);
    stopClip?.();
    synth?.cancel();
    if (activeStop === stop) activeStop = null;
  };
  activeStop = stop;
  return stop;
}

/** Stop whatever script is playing. */
export function stopSpeech(): void {
  activeStop?.();
}

/**
 * Play a recorded file when one is given (e.g. "audio/p3-01.mp3" under web/public), falling back
 * to speech synthesis of the script if there is no file or it fails to load. Returns a stop function.
 */
export function playAudioOrScript(
  src: string | undefined,
  lines: ScriptLine[],
  opts: { rate?: number; onLine?: (i: number) => void; onEnd?: () => void } = {},
): () => void {
  if (!src || typeof Audio === "undefined") return playScript(lines, opts);
  let stopFallback: (() => void) | null = null;
  let stopped = false;
  const audio = new Audio(`${import.meta.env.BASE_URL}${src}`);
  audio.playbackRate = opts.rate ?? 1;
  audio.onended = () => opts.onEnd?.();
  const fallback = () => {
    if (!stopped && !stopFallback) stopFallback = playScript(lines, opts);
  };
  audio.onerror = fallback;
  audio.play().catch(fallback);
  return () => {
    stopped = true;
    audio.pause();
    stopFallback?.();
  };
}
