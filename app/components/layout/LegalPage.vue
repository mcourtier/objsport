<template>
  <div ref="root" class="flex flex-col gap-4 lg:gap-5">
    <PageHero
      :title="title"
      :description="description"
      background-image="/images/athlete.png"
      background-image-alt="Sportif en action — Objectif Sport"
    />

    <Card>
      <div class="flex flex-col gap-8">
        <section
          v-for="section in sections"
          :key="section.heading"
        >
          <h2 class="font-display text-xl font-bold tracking-wide text-neutral-100 uppercase italic">
            {{ section.heading }}
          </h2>
          <p
            v-for="(paragraph, index) in section.paragraphs"
            :key="index"
            class="mt-3 text-sm leading-relaxed text-neutral-400"
          >
            {{ paragraph }}
          </p>
        </section>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
  sections: { heading: string; paragraphs: string[] }[]
}>()

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
