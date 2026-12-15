import "server-only";

/* Small fixed-window limiter. State is per server instance, so it slows abuse
   rather than guaranteeing a global cap; put a WAF rule in front for that. */
const hits = new Map<string, { n: number; reset: number }>();

export function clientIp(req: Request): string {
  return (
    req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"
  );
}

/** Counts one attempt. Returns true once `key` is over `max` in the window. */
export function rateLimited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const h = hits.get(key);
  if (!h || h.reset < now) {
    hits.set(key, { n: 1, reset: now + windowMs });
    return false;
  }
  h.n += 1;
  return h.n > max;
}
