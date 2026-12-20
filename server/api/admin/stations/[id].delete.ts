import { useSupabaseService } from '../../../utils/supabase'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Identifiant requis' })
  }

  const supabase = useSupabaseService()
  const { count, error: countError } = await supabase
    .from('team_members')
    .select('id', { count: 'exact', head: true })
    .eq('station_id', id)

  if (countError) {
    throw createError({ statusCode: 502, statusMessage: countError.message })
  }

  if ((count ?? 0) > 0) {
    throw createError({
      statusCode: 409,
      statusMessage: `Impossible de supprimer : ${count} membre(s) sont associés à cette station.`,
    })
  }

  const { error } = await supabase.from('stations').delete().eq('id', id)
  if (error) {
    throw createError({ statusCode: 502, statusMessage: error.message })
  }

  return { success: true }
})
