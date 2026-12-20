import type { Station } from './station'

export interface TeamMember {
  id: string
  name: string
  slug: string
  role: string
  region: string
  stationId: string
  biography: string
  photo: string
  email: string
  phone: string
  excerpt: string
  title: string
  description: string
  sortOrder: number
}

export type TeamMemberInput = Omit<TeamMember, 'id' | 'sortOrder'>
export type StationInput = Omit<Station, 'id'>

export interface AdminState {
  stations: Station[]
  members: TeamMember[]
}

export const FRENCH_REGIONS = [
  'Auvergne-Rhône-Alpes',
  'Bourgogne-Franche-Comté',
  'Bretagne',
  'Centre-Val de Loire',
  'Corse',
  'Grand Est',
  'Hauts-de-France',
  'Île-de-France',
  'Normandie',
  'Nouvelle-Aquitaine',
  'Occitanie',
  'Pays de la Loire',
  "Provence-Alpes-Côte d'Azur",
] as const
