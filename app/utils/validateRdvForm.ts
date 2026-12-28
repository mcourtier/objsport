export interface RdvFormFields {
  name: string
  email: string
  phone: string
  memberId: string
  preferredDate: string
  message: string
}

export type RdvFormField = keyof RdvFormFields

export type RdvFormErrors = Partial<Record<RdvFormField, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateRdvForm(fields: RdvFormFields): RdvFormErrors {
  const errors: RdvFormErrors = {}

  const name = fields.name.trim()
  if (!name) {
    errors.name = 'Le nom est requis.'
  } else if (name.length < 2) {
    errors.name = 'Le nom doit contenir au moins 2 caractères.'
  } else if (name.length > 120) {
    errors.name = 'Le nom est trop long.'
  }

  const email = fields.email.trim()
  if (!email) {
    errors.email = 'L’adresse e-mail est requise.'
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'L’adresse e-mail n’est pas valide.'
  }

  const phone = fields.phone.trim()
  if (phone && (phone.length < 6 || phone.length > 40)) {
    errors.phone = 'Le numéro de téléphone n’est pas valide.'
  }

  const memberId = fields.memberId.trim()
  if (!memberId) {
    errors.memberId = 'Veuillez sélectionner un praticien.'
  } else if (memberId.length > 120 || !/^[a-zA-Z0-9_-]+$/.test(memberId)) {
    errors.memberId = 'Praticien introuvable.'
  }

  const preferredDate = fields.preferredDate.trim()
  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    errors.preferredDate = 'La date doit être au format AAAA-MM-JJ.'
  }

  const message = fields.message.trim()
  if (!message) {
    errors.message = 'Le message est requis.'
  } else if (message.length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères.'
  } else if (message.length > 5000) {
    errors.message = 'Le message est trop long.'
  }

  return errors
}
