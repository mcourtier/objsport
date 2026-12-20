import { useSupabaseAnon } from '../../utils/supabase'
import { setAdminSession } from '../../utils/adminAuth'

interface LoginPayload {
  email?: string
  password?: string
}

const attempts = new Map<string, { count: number; resetAt: number }>()
const WINDOW_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 10

function clientKey(event: Parameters<typeof getRequestIP>[0]) {
  return getRequestIP(event, { xForwardedFor: true }) || 'unknown'
}

function assertNotRateLimited(event: Parameters<typeof getRequestIP>[0]) {
  const key = clientKey(event)
  const now = Date.now()
  const current = attempts.get(key)

  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS })
    return
  }

  current.count += 1
  if (current.count > MAX_ATTEMPTS) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Trop de tentatives. Réessayez plus tard.',
    })
  }
}

export default defineEventHandler(async (event) => {
  assertNotRateLimited(event)

  const body = await readBody<LoginPayload>(event)
  const email = body.email?.trim() ?? ''
  const password = body.password ?? ''

  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'E-mail et mot de passe requis',
    })
  }

  const supabase = useSupabaseAnon()
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error || !data.session || !data.user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Identifiants invalides',
    })
  }

  setAdminSession(
    event,
    data.session.access_token,
    data.session.refresh_token,
  )

  return { email: data.user.email ?? email }
})
