<template>
  <V2Section
    id="formations"
    tone="dark"
    data-animate
  >
    <V2SectionIntro
      title="L’Académie"
      :promise="content.academy.promise"
      :lead="content.academy.lead"
      :image="content.academy.image"
      :image-alt="content.academy.imageAlt"
      :cta-to="routes.academie"
      cta-label="Découvrir L’Académie"
    />
    <div class="ht-info-grid">
      <V2Block
        v-for="item in content.academy.items"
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
