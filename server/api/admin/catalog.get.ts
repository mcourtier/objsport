import { useSupabaseService } from '../../utils/supabase'
import { mapStation, type StationRow } from '../../utils/stations'
import type { TeamMemberRow } from '../../utils/teamMembers'

export default defineEventHandler(async () => {
  const supabase = useSupabaseService()

  const [stationsResult, membersResult] = await Promise.all([
    supabase
      .from('stations')
      .select(
        'id, name, location, description, image, image_alt, website, sort_order',
      )
      .order('sort_order', { ascending: true }),
    supabase
      .from('team_members')
      .select(
        'id, name, slug, role, photo, email, phone, region, station_id, sort_order, excerpt, title, description, biography',
      )
      .order('sort_order', { ascending: true }),
  ])

  if (stationsResult.error) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Impossible de charger les stations.',
    })
  }

  if (membersResult.error) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Impossible de charger les membres.',
    })
  }

  const stations = ((stationsResult.data ?? []) as StationRow[]).map(mapStation)
  const members = ((membersResult.data ?? []) as TeamMemberRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    role: row.role,
    photo: row.photo,
    email: row.email ?? '',
    phone: row.phone ?? '',
    region: row.region,
    stationId: row.station_id,
    biography: row.biography,
    excerpt: row.excerpt,
    title: row.title,
    description: row.description,
    sortOrder: row.sort_order,
  }))

  return { stations, members }
})
