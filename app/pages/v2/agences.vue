<template>
  <div ref="root">
    <V2Back />
    <V2Section class="ht-khaki">
      <V2SectionIntro
        as="h1"
        :title="content.agencies.title"
        :lead="content.agencies.lead"
        :image="content.agencies.image"
        :image-alt="content.agencies.imageAlt"
        cta-to="/contact"
        cta-label="Construisons le staff de vos talents"
      />
      <div class="ht-service-grid">
        <V2Block
          v-for="item in content.agencies.items"
          :key="item.title"
          :icon="item.icon"
          :title="item.title"
          :description="item.text"
        />
      </div>
      <p class="ht-inline-note" style="margin-top: 22px">
        {{ content.agencies.note }}
      </p>
    </V2Section>
  </div>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

definePageMeta({ layout: 'v2' })

const content = v2Content

useSeoMeta({
  title: 'Agences & agents — Objectif Sport',
  description: content.agencies.lead,
  robots: 'noindex, nofollow',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
