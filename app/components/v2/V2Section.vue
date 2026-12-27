<template>
  <section
    :class="[
      variant === 'section' ? 'ht-section' : `ht-${variant}`,
      tone === 'dark' && 'ht-dark',
    ]"
  >
    <div
      class="ht-wrap"
      :class="wrapClass"
    >
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'light' | 'dark'
    variant?: 'section' | 'hero' | 'model' | 'strip'
    wrapClass?: string
  }>(),
  {
    tone: 'light',
    variant: 'section',
    wrapClass: undefined,
  },
)
</script>
