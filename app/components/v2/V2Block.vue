<template>
  <component
    :is="tag"
    v-bind="linkProps"
    class="ht-block"
    :class="color ? `ht-block--${color}` : undefined"
  >
    <p
      v-if="eyebrow"
      class="ht-block-eyebrow"
    >
      {{ eyebrow }}
    </p>
    <div
      v-if="icon || title"
      class="ht-block-heading"
    >
      <div
        v-if="icon"
        class="ht-block-icon"
        aria-hidden="true"
      >
        <Icon :name="icon" />
      </div>
      <component
        :is="titleAs"
        v-if="title"
        class="ht-block-title"
      >
        {{ title }}
      </component>
    </div>
    <p
      v-if="subtitle"
      class="ht-block-subtitle"
    >
      {{ subtitle }}
    </p>
    <p
      v-if="description"
      class="ht-block-description"
    >
      {{ description }}
    </p>
    <slot />
  </component>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    as?: string
    to?: string
    href?: string
    icon?: string
    title?: string
    titleAs?: 'h3' | 'h4'
    eyebrow?: string
    subtitle?: string
    description?: string
    color?: 'lab' | 'gym' | 'studio'
  }>(),
  {
    as: 'article',
    to: undefined,
    href: undefined,
    icon: undefined,
    title: undefined,
    titleAs: 'h3',
    eyebrow: undefined,
    subtitle: undefined,
    description: undefined,
    color: undefined,
  },
)

const tag = computed(() => {
  if (props.to) return resolveComponent('NuxtLink')
  if (props.href) return 'a'
  return props.as
})

const linkProps = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href }
  return {}
})
</script>
