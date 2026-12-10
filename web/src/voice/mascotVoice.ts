// Tám's recorded Vietnamese voice (VieNeu-TTS). Only lines without placeholders have clips.
import { englishBusy, stopEnglish } from "../lib/speech";
import { hasClip, loadClips, MASCOT_VOICE, playClip } from "../lib/tts";

void loadClips();
let stopCurrent: (() => void) | null = null;
let speaking: Promise<unknown> | null = null;

export function mascotClip(text: string): string | null {
  return typeof Audio !== "undefined" ? hasClip(MASCOT_VOICE, text) : null;
}

/**
 * Say a line in Tám's voice (cuts off her previous one). Returns false when there is no clip or she stays quiet.
 * Only one voice talks at a time: an automatic line is skipped while English is being read (a listening
 * script, a word), so she never talks over it; a 🔊 tap (`auto: false`) silences the English first.
 */
export function sayMascot(text: string, { auto = false }: { auto?: boolean } = {}): boolean {
  const key = mascotClip(text);
  if (!key) return false;
  if (auto && englishBusy()) return false;
  if (!auto) stopEnglish();
  stopCurrent?.();
  const clip = playClip(key);
  stopCurrent = clip.stop;
  const done: Promise<unknown> = clip.done.finally(() => {
    if (speaking === done) speaking = null;
  });
  speaking = done;
  return true;
}

/** Resolves when Tám's current line ends (or was cut off); at once when she is quiet. */
export function mascotDone(): Promise<void> {
  return (speaking ?? Promise.resolve()).then(() => undefined);
}

export function stopMascot(): void {
  stopCurrent?.();
  stopCurrent = null;
  speaking = null;
}
