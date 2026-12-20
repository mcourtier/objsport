<template>
  <div v-if="page" ref="root" class="flex flex-col gap-4 lg:gap-5">
    <PageHero
      :title="page.hero.title"
      :title-accent="page.hero.titleAccent"
      :tagline="page.hero.tagline"
      show-tagline
      :description="page.hero.description"
      :background-image="page.hero.backgroundImage"
      :background-image-alt="page.hero.backgroundImageAlt"
      :cta-label="page.ctaLabel"
      :cta-to="page.ctaTo"
    />

    <Card>
      <p class="max-w-prose text-neutral-300">
        {{ page.intro }}
      </p>
      <ul class="mt-6 grid gap-4 md:grid-cols-2">
        <li
          v-for="item in page.items"
          :key="item.title"
        >
          <p class="font-display text-sm font-bold tracking-wide text-neutral-100 uppercase">
            {{ item.title }}
          </p>
          <p class="mt-1 text-sm leading-relaxed text-neutral-400">
            {{ item.description }}
          </p>
        </li>
      </ul>
    </Card>
  </div>
</template>

<script setup lang="ts">
import type { ServicePageContent } from '~/data/servicePages'

const props = defineProps<{
  page: ServicePageContent | undefined
}>()

if (!props.page) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page introuvable',
    fatal: true,
  })
}

useSeoMeta({
  title: () => `${props.page?.title} — Objectif Sport`,
  description: () => props.page?.description,
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
