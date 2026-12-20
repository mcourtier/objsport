<template>
  <div ref="root" class="flex flex-col gap-4 lg:gap-5">
    <PageHero
      title="Demande d’audit"
      title-accent="Entreprise"
      tagline="Consulting"
      show-tagline
      description="Décrivez votre organisation et vos besoins. Nous revenons vers vous pour cadrer l’audit."
      background-image="/images/hero/entreprise.png"
      background-image-alt="Sportif en étirements dynamiques — demande d’audit Objectif Sport"
    />

    <ContactForm
      heading="Demande d’audit"
      intro="Indiquez le contexte, le nombre de collaborateurs et vos objectifs Santé & Performance."
      submit-label="Envoyer la demande"
      success-message="Merci ! Votre demande d’audit a bien été envoyée."
      topic="Demande d’audit"
    />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Demande d’audit — Objectif Sport',
  description:
    'Formulaire de demande d’audit entreprise auprès d’Objectif Sport.',
})

const root = ref<HTMLElement | null>(null)
usePageAnimations(root)
</script>
