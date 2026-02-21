const bucket = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const state = bucket.get(key);
  if (!state || state.reset < now) {
    bucket.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  if (state.count >= max) return false;
  state.count += 1;
  return true;
}
