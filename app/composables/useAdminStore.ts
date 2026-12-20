import type {
  AdminState,
  StationInput,
  TeamMember,
  TeamMemberInput,
} from '~/types/admin'
import type { Station } from '~/types/station'

export function useAdminStore() {
  const state = useState<AdminState>('admin-store', () => ({
    stations: [],
    members: [],
  }))
  const loaded = useState('admin-store-loaded', () => false)

  async function hydrate() {
    if (!import.meta.client) return
    const catalog = await $fetch<AdminState>('/api/admin/catalog')
    state.value = catalog
    loaded.value = true
  }

  function stationById(id: string) {
    return state.value.stations.find((station) => station.id === id)
  }

  function stationName(id: string) {
    return stationById(id)?.name ?? '—'
  }

  async function addMember(input: TeamMemberInput) {
    const member = await $fetch<TeamMember>('/api/admin/members', {
      method: 'POST',
      body: input,
    })
    state.value.members = [...state.value.members, member]
    return member
  }

  async function updateMember(id: string, input: TeamMemberInput) {
    const member = await $fetch<TeamMember>(`/api/admin/members/${id}`, {
      method: 'PUT',
      body: input,
    })
    state.value.members = state.value.members.map((item) =>
      item.id === id ? member : item,
    )
  }

  async function removeMember(id: string) {
    await $fetch(`/api/admin/members/${id}`, { method: 'DELETE' })
    state.value.members = state.value.members.filter(
      (member) => member.id !== id,
    )
  }

  async function addStation(input: StationInput) {
    const station = await $fetch<Station>('/api/admin/stations', {
      method: 'POST',
      body: input,
    })
    state.value.stations = [...state.value.stations, station]
    return station
  }

  async function updateStation(id: string, input: StationInput) {
    const station = await $fetch<Station>(`/api/admin/stations/${id}`, {
      method: 'PUT',
      body: input,
    })
    state.value.stations = state.value.stations.map((item) =>
      item.id === id ? station : item,
    )
  }

  async function removeStation(id: string) {
    await $fetch(`/api/admin/stations/${id}`, { method: 'DELETE' })
    state.value.stations = state.value.stations.filter(
      (station) => station.id !== id,
    )
  }

  return {
    state,
    loaded,
    stations: computed(() => state.value.stations),
    members: computed(() => state.value.members),
    hydrate,
    stationById,
    stationName,
    addMember,
    updateMember,
    removeMember,
    addStation,
    updateStation,
    removeStation,
  }
}
