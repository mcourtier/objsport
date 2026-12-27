<template>
  <V2Section
    id="sportifs"
    tone="dark"
    data-animate
  >
    <V2SectionIntro
      title="Particuliers & sportifs"
      :promise="content.sportifs.promise"
      :lead="content.sportifs.lead"
      :image="content.sportifs.image"
      :image-alt="content.sportifs.imageAlt"
      :cta-to="routes.sportifs"
      cta-label="Découvrir le parcours sportifs"
    />
    <div class="ht-info-grid">
      <V2Block
        v-for="item in content.sportifs.items"
        :key="item.title"
        :icon="item.icon"
        :title="item.title"
        :description="item.text"
      />
    </div>
    <nav class="ht-chapter-links" aria-label="Parcours en Station">
      <NuxtLink :to="`${routes.stations}#collection`">
        La Collection ↗
      </NuxtLink>
      <NuxtLink :to="`${routes.stations}#controle-technique`">
        Le Contrôle Technique ↗
      </NuxtLink>
      <NuxtLink :to="`${routes.stations}#commotion`">
        Assistance Commotion AC2C ↗
      </NuxtLink>
    </nav>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content, v2Routes } from '~/data/v2'

const content = v2Content
const routes = v2Routes
</script>
