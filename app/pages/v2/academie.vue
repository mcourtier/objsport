<template>
  <div ref="root">
    <V2Back />
    <V2Section class="ht-stations">
      <V2SectionIntro
        as="h1"
        :title="content.academy.title"
        :promise="content.academy.promise"
        :lead="content.academy.lead"
        :image="content.academy.image"
        :image-alt="content.academy.imageAlt"
        cta-to="/contact"
        cta-label="Parlons de votre formation"
      />
      <div class="ht-service-grid">
        <V2Block
          v-for="item in content.academy.items"
          :key="item.title"
          :icon="item.icon"
          :title="item.title"
          :description="item.text"
        />
      </div>
    </V2Section>
  </div>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

definePageMeta({ layout: 'v2' })

const content = v2Content

useSeoMeta({
  title: 'L’Académie — Objectif Sport',
  description: content.academy.lead,
  robots: 'noindex, nofollow',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
