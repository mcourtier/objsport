import { validateRdvForm } from '~/utils/validateRdvForm'
import { fetchTeamMemberBySlug } from '../utils/teamMembers'
import { sendSiteEmail } from '../utils/mail'
import { assertRateLimit } from '../utils/rateLimit'

interface RdvPayload {
  name?: string
  email?: string
  phone?: string
  memberId?: string
  preferredDate?: string
  message?: string
  company?: string
}

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  assertRateLimit(`rdv:${ip}`, 8, 15 * 60 * 1000)

  const body = await readBody<RdvPayload>(event)

  if (body.company?.trim()) {
    return { success: true }
  }

  const fields = {
    name: body.name ?? '',
    email: body.email ?? '',
    phone: body.phone ?? '',
    memberId: body.memberId ?? '',
    preferredDate: body.preferredDate ?? '',
    message: body.message ?? '',
  }

  const errors = validateRdvForm(fields)

  if (Object.keys(errors).length > 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Données du formulaire invalides',
      data: { errors },
    })
  }

  const member = await fetchTeamMemberBySlug(fields.memberId.trim())
  if (!member) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Praticien introuvable',
      data: { errors: { memberId: 'Praticien introuvable.' } },
    })
  }

  await sendSiteEmail(
    `[Objectif Sport] RDV — ${fields.name.trim()} avec ${member.name}`,
    [
      `Nom : ${fields.name.trim()}`,
      `E-mail : ${fields.email.trim()}`,
      `Téléphone : ${fields.phone.trim() || '—'}`,
      `Praticien : ${member.name} (${member.slug})`,
      `Date souhaitée : ${fields.preferredDate.trim() || '—'}`,
      '',
      fields.message.trim(),
    ].join('\n'),
  )

  return { success: true }
})
