import { requireAdminUser } from '../utils/adminAuth'

export default defineEventHandler(async (event) => {
  const path = getRequestURL(event).pathname
  if (!path.startsWith('/api/admin')) return
  if (path === '/api/admin/login' || path === '/api/admin/logout') return
  await requireAdminUser(event)
})
