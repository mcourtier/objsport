import { useSupabaseService } from '../../../utils/supabase'
import { mapStation, type StationRow } from '../../../utils/stations'
import {
  assertSafeId,
  parseStationPayload,
  type StationPayload,
} from '../../../utils/adminPayload'

export default defineEventHandler(async (event) => {
  const id = assertSafeId(getRouterParam(event, 'id'))
  const body = await readBody<StationPayload>(event)
  const station = parseStationPayload(body)

  const supabase = useSupabaseService()
  const { data, error } = await supabase
    .from('stations')
    .update({
      name: station.name,
      location: station.location,
      description: station.description,
      image: station.image,
      image_alt: station.imageAlt,
      website: station.website,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select(
      'id, name, location, description, image, image_alt, website, sort_order',
    )
    .maybeSingle()

  if (error) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Impossible de mettre à jour la station.',
    })
  }

  if (!data) {
    throw createError({ statusCode: 404, statusMessage: 'Station introuvable' })
  }

  return mapStation(data as StationRow)
})
