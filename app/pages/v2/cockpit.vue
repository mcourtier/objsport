<template>
  <div ref="root">
    <V2Back />
    <V2Section tone="dark" class="ht-cockpit">
      <V2SectionIntro
        as="h1"
        :title="content.cockpit.title"
        :promise="content.cockpit.promise"
        :lead="content.cockpit.lead"
        :image="content.cockpit.dashboard"
        :image-alt="content.cockpit.dashboardAlt"
      >
        <template #before-title>
          <img
            src="/images/logo-eztm.png"
            alt="EZTM"
            class="ht-cockpit-logo"
          />
        </template>
        <p class="ht-inline-note" style="margin-top: 15px">
          {{ content.cockpit.intro }}
        </p>
        <template #cta>
          <a href="https://www.eztm.fr/" class="ht-btn">Découvrir EZTM</a>
        </template>
      </V2SectionIntro>

      <div class="ht-eztm-views">
        <figure>
          <img :src="content.cockpit.roster" :alt="content.cockpit.rosterAlt" />
          <figcaption>Sur ordinateur · vue équipe</figcaption>
        </figure>
        <figure>
          <div class="ht-eztm-phones">
            <img
              v-for="phone in content.cockpit.phones"
              :key="phone.src"
              :src="phone.src"
              :alt="phone.alt"
            />
          </div>
          <figcaption>Sur mobile · les interfaces de l’application</figcaption>
        </figure>
      </div>

      <div class="ht-cockpit-use">
        <V2Block
          v-for="item in content.cockpit.uses"
          :key="item.title"
          :title="item.title"
          :description="item.text"
        />
      </div>
      <p class="ht-inline-note" style="margin-top: 22px">
        {{ content.cockpit.note }}
      </p>
    </V2Section>
  </div>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

definePageMeta({ layout: 'v2' })

const content = v2Content

useSeoMeta({
  title: 'Notre cockpit — Objectif Sport',
  description: content.cockpit.lead,
  robots: 'noindex, nofollow',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
