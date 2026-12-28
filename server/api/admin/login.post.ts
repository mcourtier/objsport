import { useSupabaseAnon } from '../../utils/supabase'
import {
  isAuthorizedAdmin,
  setAdminSession,
} from '../../utils/adminAuth'
import { assertRateLimit } from '../../utils/rateLimit'
import { getClientIp } from '../../utils/clientIp'

interface LoginPayload {
  email?: string
  password?: string
}

export default defineEventHandler(async (event) => {
  await assertRateLimit(`login:${getClientIp(event)}`, 10, 15 * 60 * 1000)

  const body = await readBody<LoginPayload>(event)
  const email = body.email?.trim() ?? ''
  const password = body.password ?? ''

  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'E-mail et mot de passe requis',
    })
  }

  if (email.length > 254 || password.length > 200) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Identifiants invalides',
    })
  }

  const supabase = useSupabaseAnon()
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error || !data.session || !data.user || !isAuthorizedAdmin(data.user)) {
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
