import { useSyncExternalStore } from "react";
import { applyGamification, type GameEvent } from "./gamify";
import { emptyState, parseState, STORAGE_KEY, type AppState } from "./state";

/** Where a saved state that could not be read is copied, so the next save cannot destroy it. */
export const BROKEN_KEY = "toeic800.state.broken";

/** Why the saved progress could not be opened at start-up (null when it opened fine or there was none). */
let loadError: string | null = null;

function load(): AppState {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage blocked: run without it (saving will fail too, and the Dashboard says so).
    return emptyState();
  }
  if (!raw) return emptyState();
  try {
    return parseState(JSON.parse(raw));
  } catch (e) {
    // Start empty rather than crash, but the next save would overwrite the learner's progress:
    // keep a copy aside first and tell them (see LoadProblem).
    loadError = e instanceof Error ? e.message : "invalid state";
    try {
      localStorage.setItem(BROKEN_KEY, raw);
    } catch {
      loadError += " (không giữ được bản sao)";
    }
    return emptyState();
  }
}

let current: AppState = load();
let saveError: string | null = null;
const listeners = new Set<() => void>();

function persist(next: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    saveError = null;
  } catch (e) {
    saveError = e instanceof Error ? e.message : "save_failed";
  }
}

const eventListeners = new Set<(events: GameEvent[]) => void>();

function commit(next: AppState): void {
  current = next;
  persist(current);
  listeners.forEach((l) => l());
}

/** Apply a change. XP, quests and badges are derived from the change itself (see gamify.ts). */
export function update(fn: (s: AppState) => AppState): void {
  const raw = fn(current);
  if (raw === current) return;
  const { state, events } = applyGamification(current, raw, new Date());
  commit(state);
  if (events.length > 0) eventListeners.forEach((l) => l(events));
}

/** Replace the whole state (backup import, reset). Never awards anything. */
export function replaceState(next: AppState): void {
  if (next === current) return;
  commit(next);
}

/** Listen for level-ups, badges and quests to celebrate them. */
export function onGameEvents(l: (events: GameEvent[]) => void): () => void {
  eventListeners.add(l);
  return () => {
    eventListeners.delete(l);
  };
}

// Another tab of the app saved: take its state, or this tab's next save would undo that tab's work.
// Not saved again and no rewards: the other tab already did both.
if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY || e.newValue === null) return;
    try {
      current = parseState(JSON.parse(e.newValue));
    } catch {
      return;
    }
    listeners.forEach((l) => l());
  });
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, () => current);
}

export function getSaveError(): string | null {
  return saveError;
}

export function getLoadError(): string | null {
  return loadError;
}

/** The saved state that could not be read at start-up, kept under BROKEN_KEY. */
export function brokenCopy(): string | null {
  try {
    return localStorage.getItem(BROKEN_KEY);
  } catch {
    return null;
  }
}

export function exportJson(): string {
  return JSON.stringify({ ...current, exportedAt: new Date().toISOString() }, null, 2);
}
