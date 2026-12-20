<template>
  <LayoutLegalPage v-bind="cguPage" />
</template>

<script setup lang="ts">
import { cguPage } from '~/data/legalPages'

useSeoMeta({
  title: `${cguPage.title} — Objectif Sport`,
  description: cguPage.description,
})
</script>
