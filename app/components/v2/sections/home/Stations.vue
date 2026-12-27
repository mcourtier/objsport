<template>
  <V2Section
    id="stations"
    class="ht-stations"
    data-animate
  >
    <V2SectionIntro
      title="Les Stations"
      :promise="content.stations.promise"
      :lead="content.stations.lead"
      :image="content.stations.image"
      :image-alt="content.stations.imageAlt"
      :cta-to="routes.stations"
      cta-label="Découvrir les Stations"
    />
    <div class="ht-spaces">
      <V2Block
        v-for="space in content.stations.spaces"
        :key="space.name"
        :to="routes.stations"
        class="ht-space"
        :color="space.color"
        :icon="space.icon"
        :title="space.name"
        :subtitle="space.purpose"
        :description="space.text"
      />
    </div>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content, v2Routes } from '~/data/v2'

const content = v2Content
const routes = v2Routes
</script>
