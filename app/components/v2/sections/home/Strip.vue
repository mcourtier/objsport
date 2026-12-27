<template>
  <V2Section
    variant="strip"
    data-animate
  >
    <strong>{{ content.strip.strong }}</strong>
    <span>{{ content.strip.text }}</span>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

const content = v2Content
</script>
