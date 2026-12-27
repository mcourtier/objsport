<template>
  <div class="v2">
    <a class="ht-skip" href="#main">Aller au contenu</a>
    <V2Nav />
    <main id="main">
      <slot />
    </main>
    <footer class="ht-footer">
      <div class="ht-wrap">
        <div class="ht-footer-inner">
          <NuxtLink to="/v2">
            <img src="/logo.svg" alt="Objectif Sport" />
          </NuxtLink>
          <p class="ht-footer-note">
            Objectif Sport · Agence santé de performance. Le haut niveau sur tous
            les terrains.
          </p>
        </div>
        <nav class="ht-footer-nav" aria-label="Pages">
          <NuxtLink
            v-for="link in v2Nav"
            :key="link.to"
            :to="link.to"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import '~/assets/css/v2.css'
import { v2Nav } from '~/data/v2'

useHead({
  bodyAttrs: {
    class: 'min-h-screen v2-body',
  },
})
</script>
