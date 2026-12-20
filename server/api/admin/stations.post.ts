import { useSupabaseService } from '../../utils/supabase'
import { slugify } from '../../utils/slug'
import { mapStation, type StationRow } from '../../utils/stations'

interface StationPayload {
  name?: string
  location?: string
  description?: string
  image?: string
  imageAlt?: string
  website?: string
}

export default defineEventHandler(async (event) => {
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
  const baseId = slugify(name) || crypto.randomUUID()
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
      name,
      location,
      description,
      image,
      image_alt: imageAlt,
      website,
      sort_order: ((last?.sort_order as number | undefined) ?? 0) + 1,
    })
    .select(
      'id, name, location, description, image, image_alt, website, sort_order',
    )
    .single()

  if (error) {
    throw createError({ statusCode: 502, statusMessage: error.message })
  }

  return mapStation(data as StationRow)
})
