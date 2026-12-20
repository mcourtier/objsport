import { useSupabaseService } from '../../../utils/supabase'
import { mapStation, type StationRow } from '../../../utils/stations'

interface StationPayload {
  name?: string
  location?: string
  description?: string
  image?: string
  imageAlt?: string
  website?: string
}

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Identifiant requis' })
  }

  const body = await readBody<StationPayload>(event)
  const name = body.name?.trim() ?? ''
  const location = body.location?.trim() ?? ''
  const description = body.description?.trim() ?? ''
  const image = body.image?.trim() ?? ''
  const imageAlt = body.imageAlt?.trim() ?? ''
  const website = body.website?.trim() ?? ''

  if (!name || !location || !description || !image || !imageAlt || !website) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tous les champs station sont requis',
    })
  }

  const supabase = useSupabaseService()
  const { data, error } = await supabase
    .from('stations')
    .update({
      name,
      location,
      description,
      image,
      image_alt: imageAlt,
      website,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select(
      'id, name, location, description, image, image_alt, website, sort_order',
    )
    .maybeSingle()

  if (error) {
    throw createError({ statusCode: 502, statusMessage: error.message })
  }

  if (!data) {
    throw createError({ statusCode: 404, statusMessage: 'Station introuvable' })
  }

  return mapStation(data as StationRow)
})
