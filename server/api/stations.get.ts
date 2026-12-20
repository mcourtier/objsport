import { fetchStations } from '../utils/stations'

export default defineEventHandler(async () => {
  return fetchStations()
})
