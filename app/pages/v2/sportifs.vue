<template>
  <div ref="root">
    <V2Back />
    <V2Section>
      <V2SectionIntro
        as="h1"
        :title="content.sportifs.title"
        :promise="content.sportifs.promise"
        :lead="content.sportifs.lead"
        :image="content.sportifs.image"
        :image-alt="content.sportifs.imageAlt"
      >
        <template #cta>
          <NuxtLink
            :to="`${routes.stations}#controle-technique`"
            class="ht-btn"
          >
            Commencer mon parcours en Station
          </NuxtLink>
        </template>
      </V2SectionIntro>
      <div class="ht-service-grid">
        <V2Block
          v-for="item in content.sportifs.items"
          :key="item.title"
          :icon="item.icon"
          :title="item.title"
          :description="item.text"
        />
      </div>
      <div class="ht-action-row">
        <NuxtLink :to="`${routes.stations}#collection`" class="ht-text-link">
          Voir la Collection ↗
        </NuxtLink>
        <p class="ht-inline-note">{{ content.sportifs.note }}</p>
      </div>
    </V2Section>
  </div>
</template>

<script setup lang="ts">
import { v2Content, v2Routes } from '~/data/v2'

definePageMeta({ layout: 'v2' })

const content = v2Content
const routes = v2Routes

useSeoMeta({
  title: 'Particuliers & sportifs — Objectif Sport',
  description: content.sportifs.lead,
  robots: 'noindex, nofollow',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
