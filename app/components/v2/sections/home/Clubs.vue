<template>
  <V2Section
    id="clubs"
    data-animate
  >
    <V2SectionIntro
      title="Clubs & fédérations"
      :promise="content.clubs.promise"
      :lead="content.clubs.lead"
      :image="content.clubs.photos[1].src"
      :image-alt="content.clubs.photos[1].alt"
      :cta-to="routes.clubs"
      cta-label="Découvrir l’offre clubs"
    />
    <div class="ht-info-grid">
      <V2Block
        v-for="item in content.clubs.items"
        :key="item.title"
        :icon="item.icon"
        :title="item.title"
        :description="item.text"
      />
    </div>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content, v2Routes } from '~/data/v2'

const content = v2Content
const routes = v2Routes
</script>
