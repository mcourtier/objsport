<template>
  <V2Section
    id="agences-talents"
    tone="dark"
    data-animate
  >
    <V2SectionIntro
      :title="content.agencies.title"
      :lead="content.agencies.lead"
      :image="content.agencies.image"
      :image-alt="content.agencies.imageAlt"
      :cta-to="routes.agences"
      cta-label="Le staff de mes talents"
    />
    <div class="ht-info-grid">
      <V2Block
        v-for="item in content.agencies.items"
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
