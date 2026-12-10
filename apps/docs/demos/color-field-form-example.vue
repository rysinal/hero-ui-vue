<template>
  <Form class="flex w-[280px] flex-col gap-4" @submit.prevent="submit">
    <ColorField v-model="color" full-width is-required name="brand-color" placeholder="#000000">
      <Label>Brand Color</Label>
      <ColorField.Group>
        <ColorField.Prefix>
          <ColorSwatch :color="color ?? undefined" size="xs" />
        </ColorField.Prefix>
        <ColorField.Input />
      </ColorField.Group>
      <Description>Choose your brand's primary color</Description>
    </ColorField>
    <Button :is-disabled="!color" :is-pending="isSubmitting" class="w-full" type="submit">
      {{ isSubmitting ? 'Saving...' : 'Save Color' }}
    </Button>
  </Form>
</template>

<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import {
  Button,
  ColorField,
  ColorSwatch,
  Description,
  Form,
  Label,
  type Color,
} from '@rysinal/heroui-vue'

const color = shallowRef<Color | null>(null)
const isSubmitting = ref(false)
const submit = () => {
  if (!color.value || isSubmitting.value) return
  isSubmitting.value = true
  window.setTimeout(() => {
    color.value = null
    isSubmitting.value = false
  }, 1500)
}
</script>
