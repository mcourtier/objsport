import { useSupabaseService } from '../../../utils/supabase'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Identifiant requis' })
  }

  const supabase = useSupabaseService()
  const { error } = await supabase.from('team_members').delete().eq('id', id)

  if (error) {
    throw createError({ statusCode: 502, statusMessage: error.message })
  }

  return { success: true }
})
