import type { H3Event } from 'h3'

/** Trust X-Forwarded-For only behind a known reverse proxy (Vercel, etc.). */
export function getClientIp(event: H3Event): string {
  const trustProxy =
    process.env.VERCEL === '1' || process.env.TRUST_PROXY === '1'
  const ip = getRequestIP(event, { xForwardedFor: trustProxy })
  if (ip) return ip

  // `nuxt dev` leaves socket.remoteAddress empty and puts the peer in X-Forwarded-For.
  if (process.env.NODE_ENV === 'development') {
    const forwarded = getHeader(event, 'x-forwarded-for')?.split(',')[0]?.trim()
    if (forwarded) return forwarded
  }

  return 'unknown'
}
