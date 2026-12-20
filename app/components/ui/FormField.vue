<template>
  <UFormField
    :label="label"
    :name="name"
    :required="required"
    :error="error"
    size="xl"
  >
    <UTextarea
      v-if="multiline"
      :id="id"
      :name="name"
      :model-value="modelValue"
      :required="required"
      :rows="rows"
      :autocomplete="autocomplete"
      size="xl"
      class="w-full"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <UInput
      v-else
      :id="id"
      :name="name"
      :type="type"
      :model-value="modelValue"
      :required="required"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      size="xl"
      class="w-full"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </UFormField>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    id: string
    name: string
    label: string
    modelValue: string
    error?: string
    required?: boolean
    multiline?: boolean
    rows?: number
    type?: 'text' | 'email' | 'tel' | 'date'
    autocomplete?: string
    inputmode?: 'text' | 'email' | 'tel'
  }>(),
  {
    required: false,
    multiline: false,
    rows: 5,
    type: 'text',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
