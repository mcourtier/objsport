<template>
  <div ref="root" class="flex flex-col gap-4 lg:gap-5">
    <PageHero v-bind="content.hero" />

    <section
      class="grid gap-4 lg:gap-5 xl:grid-cols-2"
      aria-label="Notre approche"
    >
      <ClubObjectifs
        :objectifs="content.objectifs"
        class="order-2 xl:order-1"
      />
      <ClubApproach :approach="content.approach" class="order-1 xl:order-2" />
    </section>

    <div class="grid gap-4 md:grid-cols-3 lg:gap-5">
      <NuxtLink
        v-for="service in clubServices"
        :key="service.to"
        :to="service.to"
        class="block"
      >
        <Card class="h-full">
          <h2 class="font-display text-primary text-xl font-bold uppercase italic">
            {{ service.title }}
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-neutral-400">
            {{ service.description }}
          </p>
        </Card>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { clubPageContent } from '~/data/clubPage'

const content = clubPageContent

const clubServices = [
  {
    title: 'Monitoring',
    description: 'Constat, suivi digital et rapports en temps réel.',
    to: '/club/monitoring',
  },
  {
    title: 'Staffing',
    description: 'Renfort, assistance, permanence, coordination et training.',
    to: '/club/staffing',
  },
  {
    title: 'Événementiel',
    description: 'Matchs, shows, stages et résidences.',
    to: '/club/evenementiel',
  },
]

useSeoMeta({
  title: () => `${content.title} — Objectif Sport`,
  description: () => content.description,
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
