<template>
  <LayoutLegalPage v-bind="mentionsLegalesPage" />
</template>

<script setup lang="ts">
import { mentionsLegalesPage } from '~/data/legalPages'

useSeoMeta({
  title: `${mentionsLegalesPage.title} — Objectif Sport`,
  description: mentionsLegalesPage.description,
})
</script>
