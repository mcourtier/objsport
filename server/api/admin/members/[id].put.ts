import { useSupabaseService } from '../../../utils/supabase'
import { slugify } from '../../../utils/slug'

interface MemberPayload {
  name?: string
  slug?: string
  role?: string
  photo?: string
  email?: string
  phone?: string
  region?: string
  stationId?: string
  biography?: string
  excerpt?: string
  title?: string
  description?: string
}

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Identifiant requis' })
  }

  const body = await readBody<MemberPayload>(event)
  const name = body.name?.trim() ?? ''
  const role = body.role?.trim() ?? ''
  const region = body.region?.trim() ?? ''
  const stationId = body.stationId?.trim() ?? ''

  if (!name || !role || !region || !stationId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Nom, rôle, région et station sont requis',
    })
  }

  const supabase = useSupabaseService()
  const slug = slugify(body.slug?.trim() || name) || id
  const excerpt = body.excerpt?.trim() ?? ''

  const { data, error } = await supabase
    .from('team_members')
    .update({
      name,
      slug,
      role,
      photo: body.photo ?? '',
      email: body.email?.trim() || null,
      phone: body.phone?.trim() || null,
      region,
      station_id: stationId,
      excerpt,
      title: body.title?.trim() || `${name} — Objectif Sport`,
      description: body.description?.trim() || excerpt || role,
      biography: body.biography ?? '',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select(
      'id, name, slug, role, photo, email, phone, region, station_id, sort_order, excerpt, title, description, biography',
    )
    .maybeSingle()

  if (error) {
    throw createError({ statusCode: 502, statusMessage: error.message })
  }

  if (!data) {
    throw createError({ statusCode: 404, statusMessage: 'Membre introuvable' })
  }

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    role: data.role,
    photo: data.photo,
    email: data.email ?? '',
    phone: data.phone ?? '',
    region: data.region,
    stationId: data.station_id,
    biography: data.biography,
    excerpt: data.excerpt,
    title: data.title,
    description: data.description,
    sortOrder: data.sort_order,
  }
})
