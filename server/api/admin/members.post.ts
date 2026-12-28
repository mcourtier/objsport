import { useSupabaseService } from '../../utils/supabase'
import { parseMemberPayload, type MemberPayload } from '../../utils/adminPayload'

export default defineEventHandler(async (event) => {
  const body = await readBody<MemberPayload>(event)
  const member = parseMemberPayload(body)

  const supabase = useSupabaseService()
  const slug = member.slug || crypto.randomUUID()
  const id = `member-${crypto.randomUUID().slice(0, 8)}`

  const { data: last } = await supabase
    .from('team_members')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle()

  const sortOrder = ((last?.sort_order as number | undefined) ?? 0) + 1

  const { data, error } = await supabase
    .from('team_members')
    .insert({
      id,
      name: member.name,
      slug,
      role: member.role,
      photo: member.photo,
      email: member.email,
      phone: member.phone,
      region: member.region,
      station_id: member.stationId,
      sort_order: sortOrder,
      excerpt: member.excerpt,
      title: member.title || `${member.name} — Objectif Sport`,
      description: member.description || member.excerpt || member.role,
      biography: member.biography,
    })
    .select(
      'id, name, slug, role, photo, email, phone, region, station_id, sort_order, excerpt, title, description, biography',
    )
    .single()

  if (error) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Impossible d’enregistrer le membre.',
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
