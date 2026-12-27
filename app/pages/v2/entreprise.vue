<template>
  <div ref="root">
    <V2Back />
    <V2Section>
      <V2SectionIntro
        as="h1"
        title="Entreprises"
        :promise="content.entreprise.promise"
        :lead="content.entreprise.lead"
        :image="content.entreprise.photos[0].src"
        :image-alt="content.entreprise.photos[0].alt"
      />
      <div class="ht-ent-key">
        <V2Block v-for="key in content.entreprise.keys" :key="key.value">
          <b>{{ key.value }}</b>
          <span>{{ key.label }}</span>
        </V2Block>
      </div>
      <p class="ht-inline-note" style="margin-top: 12px">
        {{ content.entreprise.keysNote }}
      </p>
      <div class="ht-ent-method">
        <div v-for="item in content.entreprise.method" :key="item.title">
          <strong>{{ item.title }}</strong>
          <p>{{ item.text }}</p>
        </div>
      </div>
      <h2 class="ht-subheading">{{ content.entreprise.workshopsTitle }}</h2>
      <p class="ht-subchapter-promise">
        {{ content.entreprise.workshopsPromise }}
      </p>
      <p class="ht-lead" style="margin: 12px 0 22px">
        {{ content.entreprise.workshopsLead }}
      </p>
      <div class="ht-service-grid">
        <V2Block
          v-for="workshop in content.entreprise.workshops"
          :key="workshop.title"
          :title="workshop.title"
          :subtitle="workshop.slogan"
          :description="workshop.text"
        />
      </div>
    </V2Section>

    <V2Section class="ht-khaki">
      <h2 class="ht-subheading">{{ content.entreprise.journeyTitle }}</h2>
      <p class="ht-subchapter-promise">
        {{ content.entreprise.journeyPromise }}
      </p>
      <p class="ht-lead" style="margin-top: 12px">
        {{ content.entreprise.journeyLead }}
      </p>
      <div class="ht-journey" style="margin-top: 28px">
        <V2Block
          v-for="step in content.entreprise.journey"
          :key="step.title"
          class="ht-step"
          title-as="h4"
          :title="step.title"
          :description="step.text"
        />
      </div>
      <details class="ht-schedule">
        <summary>Découvrir le déroulé type d’une journée Signature</summary>
        <div class="ht-schedule-content">
          <p>{{ content.entreprise.agendaIntro }}</p>
          <table class="ht-agenda">
            <thead>
              <tr>
                <th scope="col">Matin</th>
                <th scope="col">Après-midi</th>
                <th scope="col">Séquence</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in content.entreprise.agenda" :key="row.sequence">
                <td :colspan="row.afternoon ? 1 : 2">{{ row.morning }}</td>
                <td v-if="row.afternoon">{{ row.afternoon }}</td>
                <td>{{ row.sequence }}</td>
              </tr>
            </tbody>
          </table>
          <p>{{ content.entreprise.agendaNote }}</p>
        </div>
      </details>
    </V2Section>

    <V2Section tone="dark">
      <h2 class="ht-subheading">{{ content.entreprise.formatsTitle }}</h2>
      <p class="ht-subchapter-promise">
        {{ content.entreprise.formatsPromise }}
      </p>
      <div class="ht-formats" style="margin-top: 27px">
        <V2Block
          v-for="format in content.entreprise.formats"
          :key="format.title"
          class="ht-format"
          :class="{ 'ht-featured': format.featured }"
        >
          <h4>{{ format.title }}</h4>
          <p class="ht-meta">{{ format.meta }}</p>
          <ul>
            <li v-for="line in format.items" :key="line">{{ line }}</li>
          </ul>
          <NuxtLink to="/contact" class="ht-text-link" style="margin-top: auto">
            {{ format.cta }} ↗
          </NuxtLink>
        </V2Block>
      </div>
      <p class="ht-inline-note" style="margin-top: 18px">
        {{ content.entreprise.formatsNote }}
      </p>
    </V2Section>

    <V2Section>
      <h2 class="ht-subheading">{{ content.entreprise.foodTitle }}</h2>
      <p class="ht-subchapter-promise">{{ content.entreprise.foodPromise }}</p>
      <p class="ht-lead" style="margin-top: 12px">
        {{ content.entreprise.foodLead }}
      </p>
      <div class="ht-food">
        <div>
          <div
            v-for="item in content.entreprise.foodItems"
            :key="item.title"
            style="margin-top: 14px"
          >
            <strong>{{ item.title }}</strong>
            <p class="ht-inline-note">{{ item.text }}</p>
          </div>
        </div>
        <div>
          <V2Block
            v-for="card in content.entreprise.foodCards"
            :key="card.title"
            class="ht-food-card"
            title-as="h4"
            :title="card.title"
            :description="card.text"
            style="margin-bottom: 10px"
          />
        </div>
      </div>
      <NuxtLink to="/contact" class="ht-btn" style="margin-top: 28px">
        Construire mon événement
      </NuxtLink>
    </V2Section>
  </div>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

definePageMeta({ layout: 'v2' })

const content = v2Content

useSeoMeta({
  title: 'Entreprises — Objectif Sport',
  description: content.entreprise.lead,
  robots: 'noindex, nofollow',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
