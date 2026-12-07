<script setup lang="ts">
import { computed, inject, provide } from 'vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { CHECKBOX_CONTENT_KEY, CHECKBOX_CONTEXT_KEY } from './context'
import { LABEL_TEXT_ONLY_KEY } from '../label/context'

interface CheckboxContentProps {
  class?: string
}

const props = defineProps<CheckboxContentProps>()
const context = inject(CHECKBOX_CONTEXT_KEY, null)
const element = computed(() => context && !context.labelRoot.value ? 'label' : 'span')
provide(LABEL_TEXT_ONLY_KEY, 'composed')
provide(CHECKBOX_CONTENT_KEY, true)

const contentClass = computed(() =>
  composeTwClasses(props.class, context?.slots.value.content()),
)
</script>

<template>
  <component
    :is="element"
    :class="contentClass"
    :for="element === 'label' ? context?.inputId.value : undefined"
    :data-selected="dataAttr(context?.state.value.isSelected)"
    :data-disabled="dataAttr(context?.state.value.isDisabled)"
    :data-indeterminate="dataAttr(context?.state.value.isIndeterminate)"
    :data-invalid="dataAttr(context?.state.value.isInvalid)"
    :data-readonly="dataAttr(context?.state.value.isReadOnly)"
    data-slot="checkbox-content"
  >
    <slot v-bind="context?.state.value ?? {}" />
  </component>
</template>
