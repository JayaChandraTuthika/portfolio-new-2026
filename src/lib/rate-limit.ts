import "server-only";

/**
 * Sliding-window, in-memory rate limiter.
 * Per server instance — good enough for a portfolio; swap for a shared store
 * (e.g. Redis / Upstash) if you run multiple instances.
 */
const buckets = new Map<string, number[]>();
let lastSweep = 0;

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  if (now - lastSweep > windowMs) {
    for (const [k, hits] of buckets) {
      if (!hits.some((t) => now - t < windowMs)) buckets.delete(k);
    }
    lastSweep = now;
  }
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    const retryAfter = Math.ceil((windowMs - (now - hits[0])) / 1000);
    buckets.set(key, hits);
    return { ok: false as const, retryAfter, remaining: 0 };
  }
  hits.push(now);
  buckets.set(key, hits);
  return { ok: true as const, retryAfter: 0, remaining: limit - hits.length };
}
