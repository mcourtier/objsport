import { Resend } from 'resend'

const MAIL_TO = 'contact@objsport.fr'

export async function sendSiteEmail(subject: string, text: string) {
  const apiKey = useRuntimeConfig().resendApiKey?.trim()
  const from = useRuntimeConfig().mailFrom?.trim()

  if (!apiKey || !from) {
    throw createError({
      statusCode: 503,
      statusMessage:
        'L’envoi d’e-mail n’est pas configuré (NUXT_RESEND_API_KEY, NUXT_MAIL_FROM).',
    })
  }

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from,
    to: MAIL_TO,
    subject,
    text,
  })

  if (error) {
    throw createError({
      statusCode: 502,
      statusMessage: `Échec de l’envoi : ${error.message}`,
    })
  }
}
