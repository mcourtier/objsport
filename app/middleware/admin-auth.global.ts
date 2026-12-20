export default defineNuxtRouteMiddleware(async (to) => {
  if (!to.path.startsWith('/admin')) return

  const isLogin = to.path === '/admin/login'
  const session = await $fetch<{ email: string }>('/api/admin/session').catch(
    () => null,
  )

  if (session) {
    if (isLogin) return navigateTo('/admin/membres')
    return
  }

  if (!isLogin) {
    return navigateTo('/admin/login')
  }
})
