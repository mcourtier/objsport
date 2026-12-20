import { requireAdminUser } from '../../utils/adminAuth'

export default defineEventHandler(async (event) => {
  const user = await requireAdminUser(event)
  return { email: user.email ?? '' }
})
