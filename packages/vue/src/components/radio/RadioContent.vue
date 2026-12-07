<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { LABEL_TEXT_ONLY_KEY } from '../label/context'
import { RADIO_CONTENT_KEY, RADIO_CONTEXT_KEY } from './context'

interface RadioContentProps {
  class?: string
}

const props = defineProps<RadioContentProps>()
const context = inject(RADIO_CONTEXT_KEY, null)
const contentClass = computed(() => composeTwClasses(props.class, context?.slots.value.content()))
provide(LABEL_TEXT_ONLY_KEY, 'composed')
provide(RADIO_CONTENT_KEY, true)
</script>

<template>
  <label
    :class="contentClass"
    :for="context?.inputId.value"
    :data-selected="dataAttr(context?.state.value.isSelected)"
    :data-disabled="dataAttr(context?.state.value.isDisabled)"
    :data-invalid="dataAttr(context?.state.value.isInvalid)"
    :data-readonly="dataAttr(context?.state.value.isReadOnly)"
    data-slot="radio-content"
    v-bind="context?.interactionAttrs.value ?? {}"
    v-on="context?.interactionHandlers ?? {}"
  >
    <slot v-bind="context?.state.value ?? {}" />
  </label>
</template>
