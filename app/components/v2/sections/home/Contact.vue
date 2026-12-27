<template>
  <V2Section
    id="contact"
    class="ht-contact"
    data-animate
  >
    <div class="ht-contact-layout">
      <V2SectionIntro
        :title="content.contact.title"
        :promise="content.contact.promise"
        :lead="content.contact.lead"
      >
        <a class="ht-mail" :href="`mailto:${content.contact.email}`">
          {{ content.contact.email }}
        </a>
      </V2SectionIntro>
      <V2Block
        as="form"
        class="ht-contact-form"
        @submit.prevent="onSubmit"
      >
        <div class="ht-form-field">
          <label for="ht-name">Nom / prénom</label>
          <input id="ht-name" v-model="form.name" name="name" required />
        </div>
        <div class="ht-form-field">
          <label for="ht-email">Adresse e-mail</label>
          <input
            id="ht-email"
            v-model="form.email"
            name="email"
            type="email"
            required
          />
        </div>
        <div class="ht-form-field">
          <label for="ht-message">Votre projet</label>
          <textarea
            id="ht-message"
            v-model="form.message"
            name="message"
            required
          />
        </div>
        <p class="ht-inline-note">
          N’indiquez aucune information médicale ou donnée de santé
          nominative.
        </p>
        <p v-if="formStatus === 'success'" class="ht-inline-note" role="status">
          Message envoyé.
        </p>
        <p v-else-if="formStatus === 'error'" class="ht-inline-note" role="alert">
          Envoi impossible. Réessayez ou écrivez-nous par e-mail.
        </p>
        <button class="ht-btn" type="submit" :disabled="formStatus === 'sending'">
          Envoyer mon message
        </button>
      </V2Block>
    </div>
  </V2Section>
</template>

<script setup lang="ts">
import { v2Content } from '~/data/v2'

const content = v2Content

const form = reactive({
  name: '',
  email: '',
  message: '',
  company: '',
})
const formStatus = ref<'idle' | 'sending' | 'success' | 'error'>('idle')

async function onSubmit() {
  formStatus.value = 'sending'
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        phone: '',
        message: form.message,
        company: form.company,
      },
    })
    formStatus.value = 'success'
  } catch {
    formStatus.value = 'error'
  }
}
</script>
