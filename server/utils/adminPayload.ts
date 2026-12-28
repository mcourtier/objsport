import { isHttpUrl, isSafeImageUrl } from './safeUrl'
import { slugify } from './slug'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ID_PATTERN = /^[a-zA-Z0-9_-]+$/

export interface MemberPayload {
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

export interface StationPayload {
  name?: string
  location?: string
  description?: string
  image?: string
  imageAlt?: string
  website?: string
}

function requireText(
  value: string | undefined,
  label: string,
  max: number,
): string {
  const text = value?.trim() ?? ''
  if (!text) {
    throw createError({
      statusCode: 400,
      statusMessage: `${label} est requis`,
    })
  }
  if (text.length > max) {
    throw createError({
      statusCode: 400,
      statusMessage: `${label} est trop long`,
    })
  }
  return text
}

function optionalText(value: string | undefined, label: string, max: number) {
  const text = value?.trim() ?? ''
  if (text.length > max) {
    throw createError({
      statusCode: 400,
      statusMessage: `${label} est trop long`,
    })
  }
  return text
}

export function assertSafeId(id: string | undefined): string {
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Identifiant requis' })
  }
  if (!ID_PATTERN.test(id) || id.length > 120) {
    throw createError({ statusCode: 400, statusMessage: 'Identifiant invalide' })
  }
  return id
}

export function parseMemberPayload(body: MemberPayload) {
  const name = requireText(body.name, 'Le nom', 120)
  const role = requireText(body.role, 'Le rôle', 200)
  const region = requireText(body.region, 'La région', 120)
  const stationId = requireText(body.stationId, 'La station', 120)
  if (!ID_PATTERN.test(stationId)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Identifiant de station invalide',
    })
  }

  const email = optionalText(body.email, 'L’e-mail', 254)
  if (email && !EMAIL_PATTERN.test(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'L’e-mail n’est pas valide',
    })
  }

  const phone = optionalText(body.phone, 'Le téléphone', 40)
  const photo = optionalText(body.photo, 'La photo', 2000)
  if (photo && !isSafeImageUrl(photo)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'URL de photo invalide',
    })
  }

  const slugSource = optionalText(body.slug, 'Le slug', 120) || name
  const slug = slugify(slugSource)
  const excerpt = optionalText(body.excerpt, 'L’extrait', 500)
  const title = optionalText(body.title, 'Le titre', 200)
  const description = optionalText(body.description, 'La description', 500)
  const biography = body.biography ?? ''
  if (biography.length > 20_000) {
    throw createError({
      statusCode: 400,
      statusMessage: 'La biographie est trop longue',
    })
  }

  return {
    name,
    slug,
    role,
    photo,
    email: email || null,
    phone: phone || null,
    region,
    stationId,
    excerpt,
    title,
    description,
    biography,
  }
}

export function parseStationPayload(body: StationPayload) {
  const name = requireText(body.name, 'Le nom', 200)
  const location = requireText(body.location, 'La localisation', 200)
  const description = requireText(body.description, 'La description', 2000)
  const image = requireText(body.image, 'L’image', 2000)
  const imageAlt = requireText(body.imageAlt, 'Le texte alternatif', 300)
  const website = requireText(body.website, 'Le site web', 2000)

  if (!isSafeImageUrl(image)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'URL d’image invalide',
    })
  }
  if (!isHttpUrl(website)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Le site web doit être une URL http(s)',
    })
  }

  return { name, location, description, image, imageAlt, website }
}
