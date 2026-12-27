<template>
  <div ref="root">
    <V2Back />
    <V2Section class="ht-stations">
      <V2SectionIntro
        as="h1"
        title="Les Stations"
        :promise="content.stations.promise"
        :lead="content.stations.lead"
        :image="content.stations.image"
        :image-alt="content.stations.imageAlt"
        cta-to="/contact"
        cta-label="Je suis un pro, je veux rentrer dans le réseau"
      />

      <nav class="ht-chapter-links">
        <a href="#collection">La Collection ↗</a>
        <a href="#controle-technique">Le Contrôle Technique ↗</a>
        <a href="#commotion">Assistance Commotion AC2C ↗</a>
        <NuxtLink to="/stations">Le réseau ↗</NuxtLink>
      </nav>

      <div class="ht-station-access">
        <div v-for="item in content.stations.access" :key="item.title">
          <h3>{{ item.title }}</h3>
          <p>
            <strong v-if="'strong' in item">{{ item.strong }} </strong>
            {{ item.text }}
          </p>
        </div>
      </div>

      <div>
        <h3 class="ht-subheading">{{ content.stations.reception.title }}</h3>
        <p class="ht-lead">
          <strong>{{ content.stations.reception.strong }} </strong>
          {{ content.stations.reception.text }}
        </p>
      </div>

      <div class="ht-spaces">
        <V2Block
          v-for="space in content.stations.spaces"
          :key="space.name"
          :to="space.to"
          class="ht-space"
          :color="space.color"
          :icon="space.icon"
          :title="space.name"
          :subtitle="space.purpose"
          :description="space.text"
        />
      </div>
    </V2Section>

    <V2Section id="collection">
      <p class="ht-chapter-parent">{{ content.collection.parent }}</p>
      <h2 class="ht-subchapter-title">{{ content.collection.title }}</h2>
      <BrandBrushLine />
      <p class="ht-subchapter-promise">{{ content.collection.promise }}</p>
      <p class="ht-lead" style="margin: 16px 0 28px">
        {{ content.collection.lead }}
      </p>
      <div class="ht-service-grid ht-collection-axes">
        <V2Block
          v-for="axis in content.collection.axes"
          :key="axis.title"
          :title="axis.title"
          :description="axis.text"
        />
      </div>
      <h3 class="ht-subheading">{{ content.collection.sessionsTitle }}</h3>
      <div class="ht-session-grid">
        <V2Block
          v-for="session in content.collection.sessions"
          :key="session.title"
          class="ht-session-card"
        >
          <h4>{{ session.title }}</h4>
          <div class="ht-session-duration">
            <strong>{{ session.duration }}</strong>
            <span>{{ session.meta }}</span>
          </div>
          <p>{{ session.text }}</p>
          <NuxtLink to="/contact" class="ht-text-link">
            {{ session.cta }} ↗
          </NuxtLink>
        </V2Block>
      </div>
      <p class="ht-inline-note">{{ content.collection.note }}</p>
      <div class="ht-action-row">
        <div>
          <h3>{{ content.collection.modulesTitle }}</h3>
          <p class="ht-inline-note">{{ content.collection.modules }}</p>
        </div>
        <NuxtLink to="/contact" class="ht-text-link">
          Échanger sur mon besoin ↗
        </NuxtLink>
      </div>
    </V2Section>

    <V2Section
      id="controle-technique"
      tone="dark"
      class="ht-control"
      wrap-class="ht-split"
    >
      <div>
        <p class="ht-chapter-parent">{{ content.controle.parent }}</p>
        <h2 class="ht-subchapter-title">{{ content.controle.title }}</h2>
        <BrandBrushLine />
        <p class="ht-lead" style="margin-top: 16px">
          {{ content.controle.lead }}
        </p>
        <div class="ht-control-duration">
          <strong>{{ content.controle.duration }}</strong>
          <span>{{ content.controle.durationLabel }}</span>
        </div>
        <p>{{ content.controle.description }}</p>
        <NuxtLink to="/rdv" class="ht-btn" style="margin-top: 22px">
          Demander mon Contrôle Technique
        </NuxtLink>
      </div>
      <ol class="ht-control-steps">
        <li v-for="step in content.controle.steps" :key="step.title">
          <div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </V2Section>

    <V2Section id="commotion" class="ht-khaki" wrap-class="ht-split">
      <div>
        <p class="ht-chapter-parent">{{ content.commotion.parent }}</p>
        <img
          :src="content.commotion.image"
          :alt="content.commotion.imageAlt"
          class="ht-ac2c-logo"
        />
        <h2 class="ht-subchapter-title">{{ content.commotion.title }}</h2>
        <BrandBrushLine />
        <p class="ht-subchapter-promise">{{ content.commotion.promise }}</p>
        <p class="ht-lead" style="margin-top: 16px">
          {{ content.commotion.lead }}
        </p>
        <p style="margin-top: 12px">{{ content.commotion.text }}</p>
        <NuxtLink to="/contact" class="ht-btn" style="margin-top: 22px">
          En savoir plus sur AC2C
        </NuxtLink>
        <p class="ht-inline-note" style="margin-top: 14px">
          {{ content.commotion.note }}
        </p>
      </div>
      <div class="ht-concussion-path">
        <V2Block
          v-for="step in content.commotion.steps"
          :key="step.title"
          :title="step.title"
          :description="step.text"
        />
      </div>
    </V2Section>

    <V2Section>
      <h3>Un SQUAD dans chaque Station.</h3>
      <p class="ht-lead" style="margin-top: 10px">
        {{ content.stations.partners }}
      </p>
      <NuxtLink to="/contact" class="ht-btn" style="margin-top: 22px">
        Je représente une clinique et je veux intégrer une station
      </NuxtLink>
    </V2Section>
  </div>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

definePageMeta({ layout: 'v2' })

const content = v2Content

useSeoMeta({
  title: 'Les Stations — Objectif Sport',
  description: content.stations.lead,
  robots: 'noindex, nofollow',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
