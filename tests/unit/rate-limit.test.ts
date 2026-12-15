import { describe, expect, it } from "vitest";
import { clientIp, createMemoryRateLimiter } from "@/lib/rate-limit";

describe("createMemoryRateLimiter", () => {
  it("allows max hits per window, then blocks until the window resets", () => {
    let time = 0;
    const limiter = createMemoryRateLimiter({ max: 2, windowMs: 1000, now: () => time });

    expect(limiter.hit("a")).toBe(false);
    expect(limiter.hit("a")).toBe(false);
    expect(limiter.hit("a")).toBe(true);
    expect(limiter.hit("b")).toBe(false);

    time = 1000;
    expect(limiter.hit("a")).toBe(false);
  });

  it("prunes expired keys when full", () => {
    let time = 0;
    const limiter = createMemoryRateLimiter({ max: 1, windowMs: 10, now: () => time, maxKeys: 2 });
    limiter.hit("a");
    limiter.hit("b");
    time = 20;
    expect(limiter.hit("c")).toBe(false);
    expect(limiter.hit("a")).toBe(false);
  });
});

describe("clientIp", () => {
  const headers = (entries: Record<string, string>) => new Headers(entries);

  it("prefers x-real-ip", () => {
    expect(clientIp(headers({ "x-real-ip": "1.1.1.1", "x-forwarded-for": "9.9.9.9" }))).toBe("1.1.1.1");
  });

  it("uses the right-most forwarded hop, which the visitor cannot forge", () => {
    expect(clientIp(headers({ "x-forwarded-for": "6.6.6.6, 2.2.2.2" }))).toBe("2.2.2.2");
  });

  it("falls back to unknown", () => {
    expect(clientIp(headers({}))).toBe("unknown");
  });
});
