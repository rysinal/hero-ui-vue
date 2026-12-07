<script setup lang="ts">
import { computed, inject, watchEffect } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_CONTEXT_KEY, SELECT_FIELD_CONTEXT_KEY } from './context'

interface SelectValueProps {
  class?: string
  id?: string
  placeholder?: string
}

const props = defineProps<SelectValueProps>()
const context = inject(SELECT_CONTEXT_KEY, null)
const field = inject(SELECT_FIELD_CONTEXT_KEY, null)
const valueId = field?.valueId.value
watchEffect(() => {
  if (field && valueId) field.valueId.value = props.id ?? valueId
})
const isPlaceholder = computed(() => !context?.hasSelection.value)
const defaultChildren = computed(() => {
  if (!context?.hasSelection.value) return props.placeholder ?? context?.placeholder.value

  return context.selectedItems.value.map((item) => item.textValue).join(', ')
})
const valueClass = computed(() => composeTwClasses(props.class, context?.slots.value.value()))
const state = computed(() => ({
  selectedItems: context?.selectedItems.value ?? [],
  selectedKeys: context?.selectedKeys.value ?? [],
  selectionMode: context?.selectionMode.value,
}))
</script>

<template>
  <span
    :id="field?.valueId.value ?? props.id"
    :class="valueClass"
    :data-placeholder="dataAttr(isPlaceholder)"
    data-slot="select-value"
  >
    <slot
      :default-children="defaultChildren"
      :is-placeholder="isPlaceholder"
      :state="state"
    >
      {{ defaultChildren }}
    </slot>
  </span>
</template>
