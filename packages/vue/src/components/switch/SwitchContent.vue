<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { LABEL_TEXT_ONLY_KEY } from '../label/context'
import { SWITCH_CONTENT_KEY, SWITCH_CONTEXT_KEY } from './context'

interface SwitchContentProps {
  class?: string
}

const props = defineProps<SwitchContentProps>()
const context = inject(SWITCH_CONTEXT_KEY, null)
const elementClass = computed(() => composeTwClasses(props.class, context?.slots.value.content()))
const element = computed(() => context && !context.labelRoot.value ? 'label' : 'span')
provide(LABEL_TEXT_ONLY_KEY, 'composed')
provide(SWITCH_CONTENT_KEY, true)
</script>

<template>
  <component
    :is="element"
    :class="elementClass"
    :for="element === 'label' ? context?.inputId.value : undefined"
    :data-selected="dataAttr(context?.state.value.isSelected)"
    :data-disabled="dataAttr(context?.state.value.isDisabled)"
    :data-invalid="dataAttr(context?.state.value.isInvalid)"
    :data-readonly="dataAttr(context?.state.value.isReadOnly)"
    data-slot="switch-content"
    v-bind="context?.interactionAttrs.value ?? {}"
  >
    <slot v-bind="context?.state.value ?? {}" />
  </component>
</template>
