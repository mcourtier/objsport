<template>
  <LayoutLegalPage v-bind="confidentialitePage" />
</template>

<script setup lang="ts">
import { confidentialitePage } from '~/data/legalPages'

useSeoMeta({
  title: `${confidentialitePage.title} — Objectif Sport`,
  description: confidentialitePage.description,
})
</script>
