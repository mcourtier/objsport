<template>
  <ServicePageView :page="page" />
</template>

<script setup lang="ts">
import { getClubServicePage } from '~/data/servicePages'

const route = useRoute()
const page = computed(() => getClubServicePage(route.params.service as string))
</script>
