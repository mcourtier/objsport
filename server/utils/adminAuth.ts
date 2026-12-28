import type { H3Event } from 'h3'
import type { User } from '@supabase/supabase-js'
import { useSupabaseAnon } from './supabase'

export const ADMIN_ACCESS_COOKIE = 'os-admin-access'
export const ADMIN_REFRESH_COOKIE = 'os-admin-refresh'

const ACCESS_MAX_AGE = 60 * 60
const REFRESH_MAX_AGE = 60 * 60 * 24 * 7

function cookieBase() {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  }
}

function adminEmailAllowlist(): string[] {
  return (useRuntimeConfig().adminEmails ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

export function isAuthorizedAdmin(user: User): boolean {
  if (user.app_metadata?.admin === true || user.app_metadata?.role === 'admin') {
    return true
  }
  const email = user.email?.trim().toLowerCase()
  if (!email) return false
  return adminEmailAllowlist().includes(email)
}

export function setAdminSession(
  event: H3Event,
  accessToken: string,
  refreshToken: string,
) {
  setCookie(event, ADMIN_ACCESS_COOKIE, accessToken, {
    ...cookieBase(),
    maxAge: ACCESS_MAX_AGE,
  })
  setCookie(event, ADMIN_REFRESH_COOKIE, refreshToken, {
    ...cookieBase(),
    maxAge: REFRESH_MAX_AGE,
  })
}

export function clearAdminSession(event: H3Event) {
  deleteCookie(event, ADMIN_ACCESS_COOKIE, cookieBase())
  deleteCookie(event, ADMIN_REFRESH_COOKIE, cookieBase())
}

export async function revokeAdminSession(event: H3Event) {
  const accessToken = getCookie(event, ADMIN_ACCESS_COOKIE) ?? ''
  const refreshToken = getCookie(event, ADMIN_REFRESH_COOKIE)
  if (refreshToken) {
    try {
      const supabase = useSupabaseAnon()
      await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      })
      await supabase.auth.signOut()
    } catch {
      // Cookie clearing still happens if the identity provider is unreachable.
    }
  }
  clearAdminSession(event)
}

async function userFromAccessToken(accessToken: string): Promise<User | null> {
  const supabase = useSupabaseAnon()
  const { data, error } = await supabase.auth.getUser(accessToken)
  if (error || !data.user) return null
  return data.user
}

export async function getAdminUser(event: H3Event): Promise<User | null> {
  const accessToken = getCookie(event, ADMIN_ACCESS_COOKIE)
  if (accessToken) {
    const user = await userFromAccessToken(accessToken)
    if (user) return user
  }

  const refreshToken = getCookie(event, ADMIN_REFRESH_COOKIE)
  if (!refreshToken) {
    clearAdminSession(event)
    return null
  }

  const supabase = useSupabaseAnon()
  const { data, error } = await supabase.auth.refreshSession({
    refresh_token: refreshToken,
  })

  if (error || !data.session || !data.user) {
    clearAdminSession(event)
    return null
  }

  setAdminSession(
    event,
    data.session.access_token,
    data.session.refresh_token,
  )
  return data.user
}

export async function requireAdminUser(event: H3Event): Promise<User> {
  const user = await getAdminUser(event)
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Authentification requise',
    })
  }
  if (!isAuthorizedAdmin(user)) {
    clearAdminSession(event)
    throw createError({
      statusCode: 403,
      statusMessage: 'Accès administrateur requis',
    })
  }
  return user
}
