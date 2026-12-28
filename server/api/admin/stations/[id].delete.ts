import { useSupabaseService } from '../../../utils/supabase'
import { assertSafeId } from '../../../utils/adminPayload'

export default defineEventHandler(async (event) => {
  const id = assertSafeId(getRouterParam(event, 'id'))

  const supabase = useSupabaseService()
  const { count, error: countError } = await supabase
    .from('team_members')
    .select('id', { count: 'exact', head: true })
    .eq('station_id', id)

  if (countError) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Impossible de vérifier les membres associés.',
    })
  }

  if ((count ?? 0) > 0) {
    throw createError({
      statusCode: 409,
      statusMessage: `Impossible de supprimer : ${count} membre(s) sont associés à cette station.`,
    })
  }

  const { error } = await supabase.from('stations').delete().eq('id', id)
  if (error) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Impossible de supprimer la station.',
    })
  }

  return { success: true }
})
