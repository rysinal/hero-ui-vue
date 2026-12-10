<script setup lang="ts">
import { Label } from '../../label'
import { NumberField } from '../index'

interface BasicNumberFieldProps {
  defaultValue?: number
  formatOptions?: Intl.NumberFormatOptions
  isDisabled?: boolean
  isReadOnly?: boolean
  locale?: string
  max?: number
  min?: number
  name?: string
  step?: number
}

defineProps<BasicNumberFieldProps>()
</script>

<template>
  <NumberField
    :default-value="defaultValue"
    :format-options="formatOptions"
    :is-disabled="isDisabled"
    :is-read-only="isReadOnly"
    :locale="locale"
    :max-value="max"
    :min-value="min"
    :name="name"
    :step="step"
  >
    <Label>Quantity</Label>
    <NumberField.Group>
      <NumberField.Input />
      <NumberField.IncrementButton />
      <NumberField.DecrementButton />
    </NumberField.Group>
  </NumberField>
</template>
