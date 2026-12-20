import type { Station } from '../../app/types/station'
import { useSupabaseAnon } from './supabase'

export interface StationRow {
  id: string
  name: string
  location: string
  description: string
  image: string
  image_alt: string
  website: string
  sort_order: number
}

const STATION_COLUMNS =
  'id, name, location, description, image, image_alt, website, sort_order'

export function mapStation(row: StationRow): Station {
  return {
    id: row.id,
    name: row.name,
    location: row.location,
    description: row.description,
    image: row.image,
    imageAlt: row.image_alt,
    website: row.website,
  }
}

export async function fetchStations(): Promise<Station[]> {
  const supabase = useSupabaseAnon()
  const { data, error } = await supabase
    .from('stations')
    .select(STATION_COLUMNS)
    .order('sort_order', { ascending: true })

  if (error) {
    throw createError({
      statusCode: 502,
      statusMessage: `Impossible de charger les stations : ${error.message}`,
    })
  }

  return ((data ?? []) as StationRow[]).map(mapStation)
}
