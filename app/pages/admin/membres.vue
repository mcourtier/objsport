<template>
  <UDashboardPanel id="admin-membres">
    <template #header>
      <UDashboardNavbar title="Membres d'équipe">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
        <template #right>
          <UButton
            icon="material-symbols:add"
            label="Ajouter"
            @click="openCreate"
          />
        </template>
      </UDashboardNavbar>

      <UDashboardToolbar>
        <UInput
          v-model="search"
          icon="material-symbols:search"
          placeholder="Rechercher un membre…"
          class="max-w-xs"
        />
      </UDashboardToolbar>
    </template>

    <template #body>
      <UTable
        :data="filteredMembers"
        :columns="columns"
        class="shrink-0"
        :ui="{
          base: 'table-fixed border-separate border-spacing-0',
          thead: '[&>tr]:bg-elevated/50 [&>tr]:after:content-none',
          tbody: '[&>tr]:last:[&>td]:border-b-0',
          th: 'py-3.5 text-lg first:rounded-l-lg last:rounded-r-lg border-y border-default first:border-l last:border-r',
          td: 'py-4 text-lg border-b border-default',
          tr: 'cursor-pointer',
        }"
        @select="onRowSelect"
      />

      <USlideover
        v-model:open="formOpen"
        :title="editing ? 'Modifier le membre' : 'Nouveau membre'"
        :description="
          editing
            ? 'Mettez à jour les informations du membre.'
            : 'Renseignez le nom, le rôle, la biographie, la région et la station.'
        "
        :ui="{
          content: 'w-3/4 max-w-none bg-neutral-900',
          body: 'flex flex-col overflow-hidden',
          footer: 'justify-end gap-2',
        }"
      >
        <template #body>
          <UForm
            id="member-form"
            :schema="schema"
            :state="form"
            class="flex min-h-0 flex-1 flex-col gap-4"
            @submit="onSubmit"
          >
            <div class="flex min-h-0 flex-1 flex-col gap-4 sm:flex-row">
              <UFormField name="photo" label="Photo" size="xl" class="w-48 shrink-0">
                <div
                  class="bg-elevated border-default group/photo relative aspect-square w-full overflow-hidden rounded-lg border"
                >
                  <template v-if="form.photo">
                    <img
                      :src="form.photo"
                      alt=""
                      class="size-full object-cover"
                    />
                    <button
                      type="button"
                      class="absolute top-1.5 right-1.5 opacity-0 transition-opacity group-hover/photo:opacity-100 focus-visible:opacity-100 disabled:pointer-events-none"
                      :disabled="photoUploading"
                      aria-label="Retirer la photo"
                      @click="clearPhoto"
                    >
                      <UIcon
                        name="material-symbols:close"
                        class="size-5 text-white drop-shadow-sm"
                      />
                    </button>
                    <p
                      v-if="photoUploading"
                      class="absolute inset-x-0 bottom-0 bg-default/80 px-2 py-1 text-center text-xs"
                    >
                      Envoi en cours…
                    </p>
                  </template>
                  <UFileUpload
                    v-else
                    v-model="photoFile"
                    accept="image/jpeg,image/png,image/webp"
                    label="Choisir une photo"
                    description="JPEG, PNG ou WebP — max 5 Mo"
                    size="sm"
                    class="size-full"
                    :disabled="photoUploading"
                    :ui="{
                      root: 'size-full',
                      base: 'size-full border-0 rounded-none justify-center p-3',
                      wrapper: 'px-1 py-1',
                    }"
                  />
                </div>
              </UFormField>

              <div class="flex min-h-0 min-w-0 flex-1 flex-col gap-4">
                <div class="grid shrink-0 grid-cols-1 gap-4 sm:grid-cols-2">
                  <div class="space-y-4">
                    <UFormField name="name" label="Nom" required size="xl">
                      <UInput
                        v-model="form.name"
                        placeholder="Prénom Nom"
                        class="w-full"
                      />
                    </UFormField>

                    <UFormField name="role" label="Rôle" required size="xl">
                      <UInput
                        v-model="form.role"
                        placeholder="Ex. Kinésithérapeute du sport"
                        class="w-full"
                      />
                    </UFormField>

                    <UFormField name="slug" label="Slug" size="xl">
                      <UInput
                        v-model="form.slug"
                        placeholder="prenom-nom"
                        class="w-full"
                      />
                    </UFormField>
                  </div>

                  <div class="space-y-4">
                    <UFormField name="region" label="Région" required size="xl">
                      <USelect
                        v-model="form.region"
                        :items="regionItems"
                        placeholder="Choisir une région"
                        class="w-full"
                      />
                    </UFormField>

                    <UFormField name="stationId" label="Station" required size="xl">
                      <USelect
                        v-model="form.stationId"
                        :items="stationItems"
                        placeholder="Choisir une station"
                        class="w-full"
                      />
                    </UFormField>

                    <UFormField name="email" label="E-mail" size="xl">
                      <UInput
                        v-model="form.email"
                        type="email"
                        placeholder="contact@objsport.fr"
                        class="w-full"
                      />
                    </UFormField>

                    <UFormField name="phone" label="Téléphone" size="xl">
                      <UInput
                        v-model="form.phone"
                        placeholder="06 00 00 00 00"
                        class="w-full"
                      />
                    </UFormField>
                  </div>
                </div>

                <UFormField name="excerpt" label="Accroche" size="xl">
                  <UInput
                    v-model="form.excerpt"
                    placeholder="Courte présentation"
                    class="w-full"
                  />
                </UFormField>

                <UFormField
                  name="biography"
                  label="Biographie"
                  size="xl"
                  class="flex min-h-0 flex-1 flex-col"
                  :ui="{
                    root: 'flex min-h-0 flex-1 flex-col',
                    container: 'flex min-h-0 flex-1 flex-col',
                  }"
                >
                  <UTextarea
                    v-model="form.biography"
                    placeholder="Présentation du membre…"
                    class="min-h-0 w-full flex-1"
                    :ui="{
                      root: 'flex h-full min-h-0 w-full flex-1 flex-col',
                      base: 'h-full min-h-0 flex-1 resize-none',
                    }"
                  />
                </UFormField>
              </div>
            </div>
          </UForm>
        </template>

        <template #footer>
          <UButton
            label="Annuler"
            color="neutral"
            variant="outline"
            @click="formOpen = false"
          />
          <UButton
            type="submit"
            form="member-form"
            :label="editing ? 'Enregistrer' : 'Créer'"
          />
        </template>
      </USlideover>

      <UModal
        v-model:open="deleteOpen"
        title="Supprimer le membre"
        :description="
          pendingDelete
            ? `Supprimer « ${pendingDelete.name} » ? Cette action est irréversible.`
            : undefined
        "
        :ui="{ footer: 'justify-end gap-2' }"
      >
        <template #footer>
          <UButton
            label="Annuler"
            color="neutral"
            variant="outline"
            @click="deleteOpen = false"
          />
          <UButton label="Supprimer" color="error" @click="confirmDelete" />
        </template>
      </UModal>
    </template>
  </UDashboardPanel>
</template>

<script setup lang="ts">
import * as z from 'zod'
import { h, resolveComponent } from 'vue'
import type { FormSubmitEvent, TableColumn, TableRow } from '@nuxt/ui'
import { FRENCH_REGIONS } from '~/types/admin'
import type { TeamMember, TeamMemberInput } from '~/types/admin'

definePageMeta({
  layout: 'admin',
  pageTransition: false,
})

useSeoMeta({
  title: 'Objectif Sport - Admin — Membres',
  robots: 'noindex, nofollow',
})

const UButton = resolveComponent('UButton')
const toast = useToast()
const {
  members,
  stations,
  stationName,
  hydrate,
  addMember,
  updateMember,
  removeMember,
} = useAdminStore()

onMounted(() => {
  void hydrate()
})

const search = ref('')
const formOpen = ref(false)
const deleteOpen = ref(false)
const editing = ref<TeamMember | null>(null)
const pendingDelete = ref<TeamMember | null>(null)
const photoFile = ref<File | null>(null)
const photoUploading = ref(false)

const schema = z.object({
  name: z.string().min(1, 'Le nom est requis'),
  slug: z.string().default(''),
  role: z.string().min(1, 'Le rôle est requis'),
  biography: z.string().default(''),
  excerpt: z.string().default(''),
  email: z.string().default(''),
  phone: z.string().default(''),
  region: z.string().min(1, 'La région est requise'),
  stationId: z.string().min(1, 'La station est requise'),
  photo: z.string().default(''),
  title: z.string().default(''),
  description: z.string().default(''),
})

const form = reactive<Partial<TeamMemberInput>>({
  name: '',
  slug: '',
  role: '',
  biography: '',
  excerpt: '',
  email: '',
  phone: '',
  region: undefined,
  stationId: undefined,
  photo: '',
  title: '',
  description: '',
})

const regionItems: string[] = [...FRENCH_REGIONS]

const stationItems = computed(() =>
  stations.value.map((station) => ({
    label: station.name,
    value: station.id,
  })),
)

const filteredMembers = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return members.value
  return members.value.filter((member) => {
    const haystack = [
      member.name,
      member.role,
      member.biography,
      member.region,
      stationName(member.stationId),
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

const columns: TableColumn<TeamMember>[] = [
  {
    id: 'photo',
    header: '',
    cell: ({ row }) => {
      const photo = row.original.photo
      if (!photo) {
        return h(
          'div',
          {
            class:
              'bg-elevated text-muted flex size-16 items-center justify-center rounded-lg',
          },
          [
            h(resolveComponent('UIcon'), {
              name: 'material-symbols:person-outline',
              class: 'size-8',
            }),
          ],
        )
      }
      return h('img', {
        src: photo,
        alt: '',
        class: 'size-16 rounded-lg object-cover',
      })
    },
  },
  {
    accessorKey: 'name',
    header: 'Nom',
  },
  {
    accessorKey: 'role',
    header: 'Rôle',
  },
  {
    accessorKey: 'region',
    header: 'Région',
  },
  {
    id: 'station',
    header: 'Station',
    cell: ({ row }) => stationName(row.original.stationId),
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end gap-1' }, [
        h(UButton, {
          icon: 'material-symbols:delete-outline',
          color: 'error',
          variant: 'ghost',
          size: 'sm',
          square: true,
          onClick: (e: MouseEvent) => {
            e.stopPropagation()
            askDelete(row.original)
          },
        }),
      ]),
  },
]

function resetForm() {
  form.name = ''
  form.slug = ''
  form.role = ''
  form.biography = ''
  form.excerpt = ''
  form.email = ''
  form.phone = ''
  form.region = undefined
  form.stationId = stations.value[0]?.id
  form.photo = ''
  form.title = ''
  form.description = ''
  photoFile.value = null
}

function openCreate() {
  if (!stations.value.length) {
    toast.add({
      title: 'Aucune station',
      description: 'Créez d’abord une station avant d’ajouter un membre.',
      color: 'warning',
    })
    return
  }
  editing.value = null
  resetForm()
  formOpen.value = true
}

function openEdit(member: TeamMember) {
  editing.value = member
  form.name = member.name
  form.slug = member.slug
  form.role = member.role
  form.biography = member.biography ?? ''
  form.excerpt = member.excerpt ?? ''
  form.email = member.email ?? ''
  form.phone = member.phone ?? ''
  form.region = member.region
  form.stationId = member.stationId
  form.photo = member.photo ?? ''
  form.title = member.title ?? ''
  form.description = member.description ?? ''
  photoFile.value = null
  formOpen.value = true
}

function onRowSelect(e: Event, row: TableRow<TeamMember>) {
  const target = e.target as HTMLElement | null
  if (target?.closest('button, a, input, textarea, [role="checkbox"]')) return
  openEdit(row.original)
}

async function uploadPhoto(file: File) {
  const body = new FormData()
  body.append('file', file)
  if (form.photo) body.append('previousUrl', form.photo)
  if (editing.value?.id) body.append('memberId', editing.value.id)

  photoUploading.value = true
  try {
    const result = await $fetch<{ url: string }>('/api/admin/member-photo', {
      method: 'POST',
      body,
    })
    form.photo = result.url
    toast.add({ title: 'Photo envoyée', color: 'success' })
  } catch (error: unknown) {
    const fetchError = error as {
      statusMessage?: string
      data?: { statusMessage?: string; message?: string }
      message?: string
    }
    const message =
      fetchError.data?.statusMessage ||
      fetchError.statusMessage ||
      fetchError.message ||
      'Échec de l’envoi'
    toast.add({
      title: 'Upload impossible',
      description: message,
      color: 'error',
    })
    photoFile.value = null
  } finally {
    photoUploading.value = false
  }
}

watch(photoFile, (file) => {
  if (!file || photoUploading.value) return
  void uploadPhoto(file)
})

function clearPhoto() {
  form.photo = ''
  photoFile.value = null
}

async function onSubmit(event: FormSubmitEvent<TeamMemberInput>) {
  const data: TeamMemberInput = {
    ...event.data,
    biography: event.data.biography ?? '',
    excerpt: event.data.excerpt ?? '',
    email: event.data.email ?? '',
    phone: event.data.phone ?? '',
    slug: event.data.slug ?? '',
    title: event.data.title ?? '',
    description: event.data.description ?? '',
    photo: form.photo ?? '',
  }

  try {
    if (editing.value) {
      await updateMember(editing.value.id, data)
      toast.add({ title: 'Membre mis à jour', color: 'success' })
    } else {
      await addMember(data)
      toast.add({ title: 'Membre créé', color: 'success' })
    }
    formOpen.value = false
  } catch (error: unknown) {
    const fetchError = error as { data?: { statusMessage?: string }; statusMessage?: string }
    toast.add({
      title: 'Enregistrement impossible',
      description:
        fetchError.data?.statusMessage ||
        fetchError.statusMessage ||
        'Une erreur est survenue.',
      color: 'error',
    })
  }
}

function askDelete(member: TeamMember) {
  pendingDelete.value = member
  deleteOpen.value = true
}

async function confirmDelete() {
  if (!pendingDelete.value) return
  try {
    await removeMember(pendingDelete.value.id)
    toast.add({ title: 'Membre supprimé', color: 'success' })
    deleteOpen.value = false
    pendingDelete.value = null
  } catch (error: unknown) {
    const fetchError = error as { data?: { statusMessage?: string }; statusMessage?: string }
    toast.add({
      title: 'Suppression impossible',
      description:
        fetchError.data?.statusMessage ||
        fetchError.statusMessage ||
        'Une erreur est survenue.',
      color: 'error',
    })
  }
}
</script>
