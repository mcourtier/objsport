import { validateContactForm } from '~/utils/validateContactForm'
import { sendSiteEmail } from '../utils/mail'
import { assertRateLimit } from '../utils/rateLimit'
import { getClientIp } from '../utils/clientIp'

const ALLOWED_TOPICS = new Set(['Contact', 'Demande d’audit'])

interface ContactPayload {
  name?: string
  email?: string
  phone?: string
  message?: string
  company?: string
  topic?: string
}

export default defineEventHandler(async (event) => {
  await assertRateLimit(`contact:${getClientIp(event)}`, 8, 15 * 60 * 1000)

  const body = await readBody<ContactPayload>(event)

  if (body.company?.trim()) {
    return { success: true }
  }

  const fields = {
    name: body.name ?? '',
    email: body.email ?? '',
    phone: body.phone ?? '',
    message: body.message ?? '',
  }

  const errors = validateContactForm(fields)

  if (Object.keys(errors).length > 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Données du formulaire invalides',
      data: { errors },
    })
  }

  const topic = body.topic?.trim() || 'Contact'
  if (!ALLOWED_TOPICS.has(topic)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Sujet invalide',
    })
  }

  await sendSiteEmail(
    `[Objectif Sport] ${topic} — ${fields.name.trim()}`,
    [
      `Sujet : ${topic}`,
      `Nom : ${fields.name.trim()}`,
      `E-mail : ${fields.email.trim()}`,
      `Téléphone : ${fields.phone.trim() || '—'}`,
      '',
      fields.message.trim(),
    ].join('\n'),
  )

  return { success: true }
})
