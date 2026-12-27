<template>
  <V2Section
    id="staff"
    tone="dark"
    class="ht-staff"
    data-animate
  >
    <V2SectionIntro
      :title="content.staff.title"
      :promise="content.staff.promise"
      :lead="content.staff.lead"
      :image="content.staff.image"
      :image-alt="content.staff.imageAlt"
      :cta-to="routes.staff"
      cta-label="Découvrir nos staffs"
    />
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content, v2Routes } from '~/data/v2'

const content = v2Content
const routes = v2Routes
</script>
