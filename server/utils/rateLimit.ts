const buckets = new Map<string, { count: number; resetAt: number }>()

export function assertRateLimit(
  key: string,
  max: number,
  windowMs: number,
  message = 'Trop de tentatives. Réessayez plus tard.',
) {
  const now = Date.now()
  const current = buckets.get(key)

  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return
  }

  current.count += 1
  if (current.count > max) {
    throw createError({
      statusCode: 429,
      statusMessage: message,
    })
  }
}
