import { useSupabaseService } from '../../../utils/supabase'
import {
  assertSafeId,
  parseMemberPayload,
  type MemberPayload,
} from '../../../utils/adminPayload'

export default defineEventHandler(async (event) => {
  const id = assertSafeId(getRouterParam(event, 'id'))
  const body = await readBody<MemberPayload>(event)
  const member = parseMemberPayload(body)
  const slug = member.slug || id

  const supabase = useSupabaseService()
  const { data, error } = await supabase
    .from('team_members')
    .update({
      name: member.name,
      slug,
      role: member.role,
      photo: member.photo,
      email: member.email,
      phone: member.phone,
      region: member.region,
      station_id: member.stationId,
      excerpt: member.excerpt,
      title: member.title || `${member.name} — Objectif Sport`,
      description: member.description || member.excerpt || member.role,
      biography: member.biography,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select(
      'id, name, slug, role, photo, email, phone, region, station_id, sort_order, excerpt, title, description, biography',
    )
    .maybeSingle()

  if (error) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Impossible de mettre à jour le membre.',
    })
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
