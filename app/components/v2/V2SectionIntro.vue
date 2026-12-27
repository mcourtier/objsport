<template>
  <div
    class="ht-section-intro"
    :class="image && 'ht-split'"
  >
    <div class="ht-section-copy">
      <p
        v-if="eyebrow"
        class="ht-chapter-parent"
      >
        {{ eyebrow }}
      </p>
      <slot name="before-title" />
      <component
        :is="as"
        class="ht-chapter-title"
      >
        {{ withNbspBeforeQuestion(title) }}
      </component>
      <BrandBrushLine />
      <p
        v-if="promise"
        class="ht-chapter-promise"
      >
        {{ promise }}
      </p>
      <p
        v-if="lead"
        class="ht-lead"
      >
        {{ lead }}
      </p>
      <slot />
      <div
        v-if="ctaTo && ctaLabel"
        class="ht-section-cta"
      >
        <NuxtLink
          :to="ctaTo"
          class="ht-btn"
        >
          {{ ctaLabel }}
        </NuxtLink>
      </div>
      <div
        v-else-if="$slots.cta"
        class="ht-section-cta"
      >
        <slot name="cta" />
      </div>
    </div>
    <figure
      v-if="image"
      class="ht-photo"
    >
      <img
        :src="image"
        :alt="imageAlt"
      />
    </figure>
  </div>
</template>

<script setup lang="ts">
import { withNbspBeforeQuestion } from '~/utils/typography'

withDefaults(
  defineProps<{
    title: string
    image?: string
    imageAlt?: string
    promise?: string
    lead?: string
    ctaTo?: string
    ctaLabel?: string
    eyebrow?: string
    as?: 'h1' | 'h2'
  }>(),
  {
    as: 'h2',
    image: undefined,
    imageAlt: undefined,
    promise: undefined,
    lead: undefined,
    ctaTo: undefined,
    ctaLabel: undefined,
    eyebrow: undefined,
  },
)
</script>
