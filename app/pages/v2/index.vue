<template>
  <div ref="root" class="ht-home">
    <V2SectionsHomeHero />
    <V2SectionsHomeChoice />
    <V2SectionsHomeModel />
    <V2SectionsHomeStrip />
    <V2SectionsHomeStations />
    <V2SectionsHomeSportifs />
    <V2SectionsHomeClubs />
    <V2SectionsHomeAgences />
    <V2SectionsHomeEntreprise />
    <V2SectionsHomeAcademie />
    <V2SectionsHomeCockpit />
    <V2SectionsHomeStaff />
    <V2SectionsHomeContact />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'v2',
})

useSeoMeta({
  title: 'Objectif Sport — Agence santé de performance',
  description:
    'Objectif Sport construit et coordonne un staff santé-performance adapté à votre ambition.',
  robots: 'noindex, nofollow',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
