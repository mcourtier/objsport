import { useSupabaseService } from '../../utils/supabase'
import { slugify } from '../../utils/slug'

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
  const slug = slugify(body.slug?.trim() || name) || crypto.randomUUID()
  const id = `member-${crypto.randomUUID().slice(0, 8)}`

  const { data: last } = await supabase
    .from('team_members')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle()

  const sortOrder = ((last?.sort_order as number | undefined) ?? 0) + 1
  const excerpt = body.excerpt?.trim() ?? ''
  const biography = body.biography ?? ''

  const { data, error } = await supabase
    .from('team_members')
    .insert({
      id,
      name,
      slug,
      role,
      photo: body.photo ?? '',
      email: body.email?.trim() || null,
      phone: body.phone?.trim() || null,
      region,
      station_id: stationId,
      sort_order: sortOrder,
      excerpt,
      title: body.title?.trim() || `${name} — Objectif Sport`,
      description: body.description?.trim() || excerpt || role,
      biography,
    })
    .select(
      'id, name, slug, role, photo, email, phone, region, station_id, sort_order, excerpt, title, description, biography',
    )
    .single()

  if (error) {
    throw createError({
      statusCode: 502,
      statusMessage: error.message,
    })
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
