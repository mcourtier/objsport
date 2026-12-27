<template>
  <div ref="root">
    <V2Back />
    <V2Section class="ht-staff">
      <V2SectionIntro
        as="h1"
        :title="content.staff.title"
        :promise="content.staff.promise"
        :lead="content.staff.lead"
        :image="content.staff.image"
        :image-alt="content.staff.imageAlt"
        cta-to="/equipe"
        cta-label="Je recherche mon staff"
      >
        <p style="margin-top: 14px">{{ content.staff.text }}</p>
        <p style="margin-top: 18px; font-weight: 700">
          {{ content.staff.founder }}
        </p>
      </V2SectionIntro>
      <ul class="ht-team-list">
        <li v-for="role in content.staff.roles" :key="role">{{ role }}</li>
      </ul>
    </V2Section>
  </div>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

definePageMeta({ layout: 'v2' })

const content = v2Content

useSeoMeta({
  title: 'Nos staffs — Objectif Sport',
  description: content.staff.lead,
  robots: 'noindex, nofollow',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
