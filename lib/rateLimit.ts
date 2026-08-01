/**
 * Minimal in-memory rate limiter, keyed by IP + form name.
 * ------------------------------------------------------------------
 * Suitable for a single-instance deployment or local development.
 * For a multi-instance production deployment, replace this with a
 * shared store (Redis/Upstash) — the function signature is designed
 * to be a drop-in swap.
 */

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

export function checkRateLimit(key: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const timestamps = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    hits.set(key, timestamps);
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return { allowed: true, remaining: MAX_REQUESTS - timestamps.length };
}
