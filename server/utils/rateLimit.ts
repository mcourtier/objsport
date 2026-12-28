import { useSupabaseService } from './supabase'

const buckets = new Map<string, { count: number; resetAt: number }>()
const MAX_BUCKETS = 10_000

function pruneExpired(now: number) {
  if (buckets.size < MAX_BUCKETS) return
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key)
  }
}

function hitMemoryBucket(key: string, windowMs: number): number {
  const now = Date.now()
  pruneExpired(now)
  const current = buckets.get(key)

  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return 1
  }

  current.count += 1
  return current.count
}

async function hitSharedBucket(
  key: string,
  windowMs: number,
): Promise<number | null> {
  try {
    const supabase = useSupabaseService()
    const { data, error } = await supabase.rpc('hit_rate_limit', {
      p_key: key,
      p_window_ms: windowMs,
    })
    if (error || typeof data !== 'number') return null
    return data
  } catch {
    return null
  }
}

export async function assertRateLimit(
  key: string,
  max: number,
  windowMs: number,
  message = 'Trop de tentatives. Réessayez plus tard.',
) {
  const sharedCount = await hitSharedBucket(key, windowMs)
  const count = sharedCount ?? hitMemoryBucket(key, windowMs)

  if (count > max) {
    throw createError({
      statusCode: 429,
      statusMessage: message,
    })
  }
}
