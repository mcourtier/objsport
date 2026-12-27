<template>
  <V2Section
    class="ht-choice"
    data-animate
  >
    <V2SectionIntro
      :title="content.choiceTitle"
      :promise="content.choiceLead"
      :image="content.choiceImage"
      :image-alt="content.choiceImageAlt"
    />

    <nav class="ht-info-grid" aria-label="Choisir votre profil">
      <V2Block
        v-for="audience in content.audiences"
        :key="audience.id"
        :to="audience.to"
        :icon="audience.icon"
        :title="audience.title"
        :subtitle="audience.question"
        :description="audience.description"
      >
        <span class="ht-text-link">
          {{ audience.cta }} ↗
        </span>
      </V2Block>
    </nav>

    <div class="ht-footerline">
      <span>Un projet particulier ?</span>
      <NuxtLink to="/v2#contact">Construisons-le ensemble ↗</NuxtLink>
      <NuxtLink :to="routes.academie">Découvrir L’Académie ↗</NuxtLink>
    </div>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content, v2Routes } from '~/data/v2'

const content = v2Content
const routes = v2Routes
</script>
