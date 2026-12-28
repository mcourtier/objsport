import { useSupabaseService } from '../../utils/supabase'
import { slugify } from '../../utils/slug'
import { mapStation, type StationRow } from '../../utils/stations'
import {
  parseStationPayload,
  type StationPayload,
} from '../../utils/adminPayload'

export default defineEventHandler(async (event) => {
  const body = await readBody<StationPayload>(event)
  const station = parseStationPayload(body)

  const supabase = useSupabaseService()
  const baseId = slugify(station.name) || crypto.randomUUID()
  const { data: existing } = await supabase
    .from('stations')
    .select('id')
    .eq('id', baseId)
    .maybeSingle()
  const id = existing ? `${baseId}-${crypto.randomUUID().slice(0, 6)}` : baseId

  const { data: last } = await supabase
    .from('stations')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle()

  const { data, error } = await supabase
    .from('stations')
    .insert({
      id,
      name: station.name,
      location: station.location,
      description: station.description,
      image: station.image,
      image_alt: station.imageAlt,
      website: station.website,
      sort_order: ((last?.sort_order as number | undefined) ?? 0) + 1,
    })
    .select(
      'id, name, location, description, image, image_alt, website, sort_order',
    )
    .single()

  if (error) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Impossible d’enregistrer la station.',
    })
  }

  return mapStation(data as StationRow)
})
