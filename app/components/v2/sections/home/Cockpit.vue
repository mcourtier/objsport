<template>
  <V2Section id="cockpit" class="ht-cockpit" data-animate>
    <V2SectionIntro
      :title="content.cockpit.title"
      :promise="content.cockpit.promise"
      :lead="content.cockpit.lead"
      :image="content.cockpit.dashboard"
      :image-alt="content.cockpit.dashboardAlt"
    >
      <template #cta>
        <img src="/images/logo-eztm.png" alt="EZTM" class="ht-cockpit-logo" />
        <NuxtLink :to="routes.cockpit" class="ht-btn">
          Découvrir notre app
        </NuxtLink>
      </template>
    </V2SectionIntro>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content, v2Routes } from '~/data/v2'

const content = v2Content
const routes = v2Routes
</script>
