<script setup lang="ts">
import { Label } from '../../label'
import { NumberField } from '../index'

interface BasicNumberFieldProps {
  defaultValue?: number
  formatOptions?: Intl.NumberFormatOptions
  isDisabled?: boolean
  max?: number
  min?: number
  step?: number
}

defineProps<BasicNumberFieldProps>()
</script>

<template>
  <NumberField
    :default-value="defaultValue"
    :format-options="formatOptions"
    :is-disabled="isDisabled"
    :max-value="max"
    :min-value="min"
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
