/**
 * Fixed-window rate limiter kept in process memory.
 *
 * Fits this site's deployment: one standalone Node container, where the proxy
 * runs in the same process. With several instances each keeps its own counters,
 * so the effective limit multiplies; then move limits to Cloudflare or Redis.
 */

type Bucket = { count: number; resetAt: number }

export const MAX_KEYS = 50_000

export function createRateLimiter(limit: number, windowMs: number) {
  const buckets = new Map<string, Bucket>()

  function prune(now: number) {
    for (const [key, bucket] of buckets) if (bucket.resetAt <= now) buckets.delete(key)
    if (buckets.size >= MAX_KEYS) {
      // Still full of live keys (a spread-out flood): drop the oldest tenth.
      let drop = Math.ceil(MAX_KEYS / 10)
      for (const key of buckets.keys()) {
        if (drop-- <= 0) break
        buckets.delete(key)
      }
    }
  }

  /** Counts one request. `retryAfter` is in whole seconds when blocked. */
  return function hit(key: string, now = Date.now()): { ok: boolean; retryAfter: number } {
    const bucket = buckets.get(key)
    if (!bucket || bucket.resetAt <= now) {
      if (buckets.size >= MAX_KEYS) prune(now)
      buckets.set(key, { count: 1, resetAt: now + windowMs })
      return { ok: true, retryAfter: 0 }
    }
    bucket.count += 1
    return bucket.count <= limit
      ? { ok: true, retryAfter: 0 }
      : { ok: false, retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) }
  }
}

/**
 * The visitor's IP as set by the reverse proxy in front of the container.
 * That proxy (Cloudflare, nginx, Caddy…) must overwrite these headers rather
 * than pass on what the client sent, or the limit can be dodged.
 */
export function clientIp(headers: Headers): string {
  const ip = headers.get('cf-connecting-ip') || headers.get('x-real-ip') || headers.get('x-forwarded-for')?.split(',')[0]
  return (ip?.trim() || 'unknown').slice(0, 64)
}
