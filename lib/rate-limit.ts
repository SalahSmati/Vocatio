export type RateLimiter = {
  /** Records one hit for `key`; returns true when the key is over its limit. */
  hit(key: string): boolean;
};

type Options = { max: number; windowMs: number; now?: () => number; maxKeys?: number };

/**
 * Fixed-window limiter kept in process memory. Good for a single server; on serverless or
 * multi-instance hosting, implement `RateLimiter` on a shared store (e.g. Redis) instead.
 */
export function createMemoryRateLimiter({ max, windowMs, now = Date.now, maxKeys = 1000 }: Options): RateLimiter {
  const entries = new Map<string, { count: number; resetAt: number }>();

  return {
    hit(key) {
      const time = now();
      if (entries.size >= maxKeys) {
        for (const [k, entry] of entries) if (entry.resetAt <= time) entries.delete(k);
      }
      const entry = entries.get(key);
      if (!entry || entry.resetAt <= time) {
        entries.set(key, { count: 1, resetAt: time + windowMs });
        return false;
      }
      if (entry.count >= max) return true;
      entry.count += 1;
      return false;
    },
  };
}

/**
 * Client IP for rate limiting. Prefers `x-real-ip` (set by Vercel, nginx and most proxies), then
 * the right-most `x-forwarded-for` hop – the one added by our own proxy, which a visitor cannot forge.
 */
export function clientIp(headers: Pick<Headers, "get">): string {
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const hops = headers.get("x-forwarded-for")?.split(",").map((hop) => hop.trim()).filter(Boolean) ?? [];
  return hops.at(-1) ?? "unknown";
}
