import { useSupabaseService } from '../../../utils/supabase'
import { assertSafeId } from '../../../utils/adminPayload'

export default defineEventHandler(async (event) => {
  const id = assertSafeId(getRouterParam(event, 'id'))

  const supabase = useSupabaseService()
  const { error } = await supabase.from('team_members').delete().eq('id', id)

  if (error) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Impossible de supprimer le membre.',
    })
  }

  return { success: true }
})
