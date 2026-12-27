<template>
  <header class="ht-header">
    <div class="ht-wrap ht-header-inner">
      <div class="ht-brand">
        <NuxtLink
          to="/v2"
          class="ht-brand-logo"
          aria-label="Objectif Sport — Accueil v2"
        >
          <img src="/logo.svg" alt="Objectif Sport" />
        </NuxtLink>
        <NuxtLink to="/v2" class="ht-brand-text">
          Agence santé<br />de performance
        </NuxtLink>
      </div>

      <button
        class="ht-menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="v2-navigation"
        :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="menuOpen = !menuOpen"
      >
        <Icon
          :name="
            menuOpen ? 'material-symbols:close' : 'material-symbols:menu'
          "
          aria-hidden="true"
        />
      </button>

      <div ref="panelRef" class="ht-nav-panel">
        <nav
          id="v2-navigation"
          class="ht-nav"
          aria-label="Navigation v2"
          :data-open="menuOpen"
          :inert="compact && !menuOpen"
        >
          <NuxtLink
            v-for="link in v2Nav"
            :key="link.to"
            :to="link.to"
            :class="{ 'ht-nav-active': isActive(link.chapter) }"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>

      <NuxtLink
        to="/contact"
        class="ht-btn ht-btn-plain ht-header-contact"
        aria-label="Nous contacter"
      >
        <span class="ht-header-contact-label">Nous contacter</span>
        <Icon
          name="material-symbols:call"
          class="ht-header-contact-icon"
          aria-hidden="true"
        />
      </NuxtLink>
    </div>
  </header>
</template>

<script setup lang="ts">
import gsap from 'gsap'
import { v2ChapterByPath, v2Nav } from '~/data/v2'
import { ANIMATION, prefersReducedMotion } from '~/utils/animation'

const COMPACT_MQ = '(max-width: 1250px)'

const route = useRoute()
const menuOpen = ref(false)
const compact = ref(false)
const panelRef = ref<HTMLElement | null>(null)

let gsapCtx: gsap.Context | null = null
let compactMq: MediaQueryList | null = null

function isActive(chapter: string) {
  return v2ChapterByPath[route.path] === chapter
}

function syncCompact() {
  compact.value = compactMq?.matches ?? false
}

function setNavOpen(open: boolean, animate: boolean) {
  const panel = panelRef.value
  if (!panel) return

  if (!compact.value) {
    gsap.set(panel, { clearProps: 'height,overflow,transform' })
    return
  }

  const instant = !animate || prefersReducedMotion()
  gsap.killTweensOf(panel)

  if (open) {
    gsap.to(panel, {
      height: 'auto',
      duration: instant ? 0 : ANIMATION.duration.micro,
      ease: ANIMATION.ease.default,
      force3D: true,
      overwrite: true,
    })
    return
  }

  gsap.to(panel, {
    height: 0,
    duration: instant ? 0 : ANIMATION.duration.micro,
    ease: ANIMATION.ease.exit,
    force3D: true,
    overwrite: true,
  })
}

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)

watch(menuOpen, (open) => {
  setNavOpen(open, true)
})

watch(compact, (isCompact) => {
  if (!isCompact) menuOpen.value = false
  setNavOpen(menuOpen.value && isCompact, false)
})

onMounted(() => {
  compactMq = window.matchMedia(COMPACT_MQ)
  syncCompact()
  compactMq.addEventListener('change', syncCompact)

  gsapCtx = gsap.context(() => {
    setNavOpen(false, false)
  }, panelRef)
})

onUnmounted(() => {
  compactMq?.removeEventListener('change', syncCompact)
  gsapCtx?.revert()
  gsapCtx = null
})
</script>
