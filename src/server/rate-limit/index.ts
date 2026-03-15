type Bucket = {
  count: number;
  expiresAt: number;
};

const buckets = new Map<string, Bucket>();

export function takeRateLimitToken(options: {
  key: string;
  limit: number;
  windowMs: number;
}): { allowed: boolean; remaining: number; resetAt: number } {
  const { key, limit, windowMs } = options;
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || current.expiresAt <= now) {
    const freshBucket: Bucket = { count: 1, expiresAt: now + windowMs };
    buckets.set(key, freshBucket);
    return {
      allowed: true,
      remaining: limit - 1,
      resetAt: freshBucket.expiresAt,
    };
  }

  if (current.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: current.expiresAt };
  }

  current.count += 1;
  buckets.set(key, current);
  return {
    allowed: true,
    remaining: limit - current.count,
    resetAt: current.expiresAt,
  };
}
