<template>
  <V2Section
    id="entreprise"
    data-animate
  >
    <V2SectionIntro
      title="Entreprises"
      :promise="content.entreprise.promise"
      :lead="content.entreprise.lead"
      :image="content.entreprise.photos[0].src"
      :image-alt="content.entreprise.photos[0].alt"
      :cta-to="routes.entreprise"
      cta-label="Découvrir l’offre entreprises"
    />
    <div class="ht-ent-key">
      <V2Block v-for="key in content.entreprise.keys" :key="key.value">
        <b>{{ key.value }}</b>
        <span>{{ key.label }}</span>
      </V2Block>
    </div>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content, v2Routes } from '~/data/v2'

const content = v2Content
const routes = v2Routes
</script>
