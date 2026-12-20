<template>
  <div ref="root" class="flex flex-col gap-4 lg:gap-5">
    <PageHero v-bind="content.hero" />

    <Card
      class="stations-network"
      :ui="networkCardUi"
      aria-labelledby="stations-intro-heading"
    >
      <div class="grid gap-8 md:grid-cols-2 md:items-center lg:gap-10">
        <StationsIntro v-bind="content.intro" />
        <StationsFranceMap :stations="stations ?? []" />
      </div>
    </Card>

    <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <UInput
        v-model="search"
        icon="material-symbols:search"
        placeholder="Rechercher une station, une ville…"
        size="xl"
        class="w-full max-w-md"
      />

      <div
        class="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrer les stations"
      >
        <UButton
          v-for="item in categoryFilters"
          :key="item.id"
          size="lg"
          :color="category === item.id ? 'primary' : 'neutral'"
          :variant="category === item.id ? 'solid' : 'outline'"
          @click="category = item.id"
        >
          {{ item.label }}
        </UButton>
      </div>
    </div>

    <ul
      v-if="visibleStations.length"
      class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
      aria-label="Liste des stations"
    >
      <li
        v-for="station in visibleStations"
        :key="station.id"
        class="min-w-0"
      >
        <CardStation :station="station" />
      </li>
    </ul>

    <p
      v-else
      class="text-neutral-400"
    >
      Aucune station ne correspond à cette recherche.
    </p>

    <div v-if="hasMoreStations" class="flex justify-center">
      <UButton
        size="xl"
        color="neutral"
        variant="outline"
        @click="showMoreStations"
      >
        Afficher plus
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { stationsPageContent } from '~/data/stationsPage'
import type { Station } from '~/types/station'

const content = stationsPageContent

const { data: stations } = await useAsyncData('stations', () =>
  $fetch<Station[]>('/api/stations'),
)

const pageSize = 12
const visibleCount = ref(pageSize)
const search = ref('')
const category = ref<(typeof categoryFilters)[number]['id']>('all')

const categoryFilters = [
  { id: 'all', label: 'Toutes' },
  { id: 'smr', label: 'SMR' },
  { id: 'mental', label: 'Santé mentale' },
  { id: 'other', label: 'Autre' },
] as const

function stationCategory(description: string) {
  const value = description.toLowerCase()
  if (
    value.includes('smr') ||
    value.includes('réadaptation') ||
    value.includes('readaptation')
  ) {
    return 'smr'
  }
  if (value.includes('santé mentale') || value.includes('sante mentale')) {
    return 'mental'
  }
  return 'other'
}

const filteredStations = computed(() => {
  const query = search.value.trim().toLowerCase()
  const list = stations.value ?? []
  return list.filter((station) => {
    if (
      category.value !== 'all' &&
      stationCategory(station.description) !== category.value
    ) {
      return false
    }
    if (!query) return true
    return [station.name, station.location, station.description]
      .join(' ')
      .toLowerCase()
      .includes(query)
  })
})

const visibleStations = computed(() =>
  filteredStations.value.slice(0, visibleCount.value),
)

const hasMoreStations = computed(
  () => visibleCount.value < filteredStations.value.length,
)

watch([search, category], () => {
  visibleCount.value = pageSize
})

function showMoreStations() {
  visibleCount.value = Math.min(
    visibleCount.value + pageSize,
    filteredStations.value.length,
  )
}

const networkCardUi = {
  body: 'p-6 md:p-8 lg:p-10',
}

useSeoMeta({
  title: () => `${content.title} — Objectif Sport`,
  description: () => content.description,
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
