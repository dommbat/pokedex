import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  let cache: Cache;

  beforeEach(() => {
    cache = new Cache(10);
  });

  afterEach(() => {
    cache.stopReapLoop();
  });

  test("adds and retrieves cached entries", () => {
    cache.add("key-1", { value: 123 });

    const entry = cache.get<{ value: number }>("key-1");

    expect(entry).toBeDefined();
    expect(entry?.val).toEqual({ value: 123 });
    expect(typeof entry?.createdAt).toBe("number");
  });

  test.concurrent("reaps entries older than the interval", async () => {
    vi.useFakeTimers();
    cache = new Cache(50);
    cache.add("stale-key", { value: "old" });

    vi.advanceTimersByTime(100);
    await vi.runOnlyPendingTimersAsync();

    expect(cache.get("stale-key")).toBeUndefined();
    cache.stopReapLoop();
    vi.useRealTimers();
  });
});
