<template>
  <div class="flex min-h-dvh items-center justify-center bg-neutral-950 px-4">
    <UPageCard class="w-full max-w-md">
      <UAuthForm
        :schema="schema"
        :fields="fields"
        :loading="loading"
        title="Admin Objectif Sport"
        description="Connectez-vous avec votre compte."
        icon="material-symbols:lock-outline"
        :submit="{ label: 'Se connecter', block: true }"
        @submit="onSubmit"
      >
        <template #validation>
          <UAlert
            v-if="errorMessage"
            color="error"
            variant="subtle"
            :description="errorMessage"
          />
        </template>
      </UAuthForm>
    </UPageCard>
  </div>
</template>

<script setup lang="ts">
import * as z from 'zod'
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'

definePageMeta({
  layout: false,
  pageTransition: false,
})

useSeoMeta({
  title: 'Connexion admin — Objectif Sport',
  robots: 'noindex, nofollow',
})

const schema = z.object({
  email: z.email('E-mail invalide'),
  password: z.string().min(1, 'Le mot de passe est requis'),
})

type Schema = z.output<typeof schema>

const fields: AuthFormField[] = [
  {
    name: 'email',
    type: 'email',
    label: 'E-mail',
    placeholder: 'admin@objsport.fr',
    required: true,
  },
  {
    name: 'password',
    type: 'password',
    label: 'Mot de passe',
    required: true,
  },
]

const loading = ref(false)
const errorMessage = ref('')

async function onSubmit(event: FormSubmitEvent<Schema>) {
  loading.value = true
  errorMessage.value = ''

  try {
    await $fetch('/api/admin/login', {
      method: 'POST',
      body: event.data,
    })
    await navigateTo('/admin/membres')
  } catch {
    errorMessage.value = 'Identifiants invalides.'
  } finally {
    loading.value = false
  }
}
</script>
