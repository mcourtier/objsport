<template>
  <div ref="root">
    <V2Back />
    <V2Section tone="dark" class="ht-clubs">
      <V2SectionIntro
        as="h1"
        :title="content.clubs.title"
        :promise="content.clubs.promise"
        :lead="content.clubs.lead"
        :image="content.clubs.photos[1].src"
        :image-alt="content.clubs.photos[1].alt"
        cta-to="/contact"
        cta-label="Échanger sur mon projet sportif"
      />
      <div class="ht-service-grid">
        <V2Block
          v-for="item in content.clubs.items"
          :key="item.title"
          :icon="item.icon"
          :title="item.title"
          :description="item.text"
        />
      </div>
      <p class="ht-inline-note" style="margin-top: 22px">
        {{ content.clubs.note }}
      </p>
    </V2Section>
  </div>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

definePageMeta({ layout: 'v2' })

const content = v2Content

useSeoMeta({
  title: 'Clubs & fédérations — Objectif Sport',
  description: content.clubs.lead,
  robots: 'noindex, nofollow',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
