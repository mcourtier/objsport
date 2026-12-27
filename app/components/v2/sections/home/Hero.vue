<template>
  <V2Section
    id="savoir-faire"
    variant="hero"
    data-animate
  >
    <div class="ht-hero-intro">
      <div class="ht-hero-copy">
        <h1>
          Et si vous aviez le staff du haut niveau
          <span>à vos côtés ?</span>
        </h1>
        <BrandBrushLine />
        <p class="ht-statement">{{ content.hero.tagline }}</p>
        <p>{{ content.hero.description }}</p>
      </div>
      <figure class="ht-hero-visual">
        <img
          :src="content.hero.backgroundImage"
          :alt="content.hero.backgroundImageAlt"
          width="1536"
          height="1024"
        />
        <figcaption>Visuel d’illustration</figcaption>
      </figure>
    </div>

    <div class="ht-ways">
      <V2Block
        v-for="way in content.ways"
        :key="way.title"
        class="ht-way"
        :icon="way.icon"
        :title="way.title"
        :description="way.text"
      />
    </div>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

const content = v2Content
</script>
