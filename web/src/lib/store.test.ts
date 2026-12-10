import { beforeEach, describe, expect, it, vi } from "vitest";
import { createProfile, emptyState, STORAGE_KEY } from "./state";

// Tests run in Node: an in-memory localStorage and a window that can fire "storage" events.
const store = new Map<string, string>();
globalThis.localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
  clear: () => store.clear(),
  key: () => null,
  length: 0,
} as Storage;
let storageListeners: ((e: { key: string | null; newValue: string | null }) => void)[] = [];
globalThis.window = {
  addEventListener: (type: string, l: (e: { key: string | null; newValue: string | null }) => void) => {
    if (type === "storage") storageListeners.push(l);
  },
} as unknown as Window & typeof globalThis;

/** A fresh copy of the store module, which reads localStorage when it loads. */
async function freshStore() {
  vi.resetModules();
  storageListeners = [];
  return import("./store");
}

const profile = () => createProfile(emptyState(), { displayName: "Lan", targetScore: 800, dailyMinutesTarget: 60 }, new Date("2026-03-02T08:00:00Z"));

describe("store", () => {
  beforeEach(() => store.clear());

  it("loads the saved progress", async () => {
    store.set(STORAGE_KEY, JSON.stringify(profile()));
    const s = await freshStore();
    expect(s.getLoadError()).toBeNull();
    expect(s.exportJson()).toContain('"displayName": "Lan"');
  });

  it("keeps an unreadable save aside, so the next save cannot destroy it, and says so", async () => {
    store.set(STORAGE_KEY, '{"profile": 42');
    const s = await freshStore();
    expect(s.getLoadError()).not.toBeNull();
    expect(s.brokenCopy()).toBe('{"profile": 42');
    s.replaceState(profile());
    expect(store.get(s.BROKEN_KEY)).toBe('{"profile": 42');
  });

  it("takes the state another tab saved instead of overwriting it later", async () => {
    const s = await freshStore();
    const ws = JSON.stringify(profile());
    storageListeners.forEach((l) => l({ key: STORAGE_KEY, newValue: ws }));
    expect(s.exportJson()).toContain('"displayName": "Lan"');
    // A broken value from elsewhere is ignored rather than wiping this tab.
    storageListeners.forEach((l) => l({ key: STORAGE_KEY, newValue: "{broken" }));
    storageListeners.forEach((l) => l({ key: "other", newValue: "{}" }));
    expect(s.exportJson()).toContain('"displayName": "Lan"');
  });
});
