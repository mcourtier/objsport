import { revokeAdminSession } from '../../utils/adminAuth'

export default defineEventHandler(async (event) => {
  await revokeAdminSession(event)
  return { success: true }
})
