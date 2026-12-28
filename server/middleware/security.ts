export default defineEventHandler((event) => {
  setHeader(event, 'X-Content-Type-Options', 'nosniff')
  setHeader(event, 'X-Frame-Options', 'DENY')
  setHeader(event, 'Referrer-Policy', 'strict-origin-when-cross-origin')
  setHeader(
    event,
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()',
  )
  setHeader(event, 'X-Permitted-Cross-Domain-Policies', 'none')
  setHeader(event, 'Cross-Origin-Opener-Policy', 'same-origin')

  const method = event.method
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return

  const path = getRequestURL(event).pathname
  if (!path.startsWith('/api/')) return

  const origin = getHeader(event, 'origin')
  if (!origin) return

  const expected = getRequestURL(event).origin
  if (origin !== expected) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Origine non autorisée',
    })
  }
})
