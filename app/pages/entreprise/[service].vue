<template>
  <ServicePageView :page="page" />
</template>

<script setup lang="ts">
import { getEntrepriseServicePage } from '~/data/servicePages'

const route = useRoute()
const page = computed(() =>
  getEntrepriseServicePage(route.params.service as string),
)
</script>
