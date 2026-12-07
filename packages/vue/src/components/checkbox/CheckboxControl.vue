<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses } from '../../utils'
import { CHECKBOX_CONTENT_KEY, CHECKBOX_CONTEXT_KEY } from './context'

interface CheckboxControlProps {
  class?: string
}

const props = defineProps<CheckboxControlProps>()
const context = inject(CHECKBOX_CONTEXT_KEY, null)
const insideContent = inject(CHECKBOX_CONTENT_KEY, false)
const element = computed(() => context && !context.labelRoot.value && !insideContent ? 'label' : 'span')

const controlClass = computed(() =>
  composeTwClasses(props.class, context?.slots.value.control()),
)
</script>

<template>
  <component :is="element" :class="controlClass" :for="element === 'label' ? context?.inputId.value : undefined" data-slot="checkbox-control">
    <slot />
  </component>
</template>
