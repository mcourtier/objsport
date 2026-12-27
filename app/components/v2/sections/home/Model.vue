<template>
  <V2Section
    variant="model"
    data-animate
  >
    <V2SectionIntro
      :title="content.model.title"
      :lead="content.model.lead"
      :image="content.model.image"
      :image-alt="content.model.imageAlt"
    />
    <div class="ht-model-grid">
      <V2Block
        v-for="item in content.model.items"
        :key="item.title"
        class="ht-model-item"
        :icon="item.icon"
        :eyebrow="item.role"
        :title="item.title"
        :description="item.text"
      >
        <NuxtLink :to="item.href" class="ht-text-link">
          {{ item.cta }} ↗
        </NuxtLink>
      </V2Block>
    </div>
    <V2Block class="ht-adn-cockpit">
      <img src="/images/logo-eztm.png" alt="EZTM" />
      <div>
        <h3>{{ content.model.cockpitTitle }}</h3>
        <p>{{ content.model.cockpitText }}</p>
      </div>
      <NuxtLink :to="routes.cockpit" class="ht-btn">
        Découvrir notre cockpit
      </NuxtLink>
    </V2Block>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content, v2Routes } from '~/data/v2'

const content = v2Content
const routes = v2Routes
</script>
