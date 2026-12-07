<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { COLOR_FIELD_CONTEXT_KEY } from '../color-field/context'
import { SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { COLOR_INPUT_GROUP_KEY } from './context'

interface ColorInputGroupInputProps {
  class?: string
}

const props = defineProps<ColorInputGroupInputProps>()
const group = inject(COLOR_INPUT_GROUP_KEY, null)
// Inside a ColorField the input reads and writes the field's colour text.
const field = inject(COLOR_FIELD_CONTEXT_KEY, null)
const labels = field ? inject(SELECT_FIELD_CONTEXT_KEY, null) : null
const describedBy = computed(() => [
  labels?.descriptionId.value, labels?.errorId.value,
].filter(Boolean).join(' ') || undefined)

const inputClass = computed(() => composeTwClasses(props.class, group?.slots.value.input()))

const handleInput = (event: Event) => {
  field?.setText((event.target as HTMLInputElement).value)
}
</script>

<template>
  <input
    :id="labels?.triggerId.value"
    :aria-describedby="describedBy"
    :aria-invalid="dataAttr(field?.isInvalid.value)"
    :class="inputClass"
    :data-disabled="dataAttr(field?.isDisabled.value)"
    :disabled="field?.isDisabled.value"
    :placeholder="field?.placeholder.value"
    :required="field?.isRequired.value"
    :value="field?.text.value"
    data-slot="color-input-group-input"
    type="text"
    @input="handleInput"
  />
</template>
