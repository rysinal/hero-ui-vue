<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses } from '../../utils'
import { SWITCH_CONTENT_KEY, SWITCH_CONTEXT_KEY } from './context'

interface SwitchControlProps {
  class?: string
}

const props = defineProps<SwitchControlProps>()
const context = inject(SWITCH_CONTEXT_KEY, null)
const insideContent = inject(SWITCH_CONTENT_KEY, false)
const element = computed(() => context && !context.labelRoot.value && !insideContent ? 'label' : 'span')
const elementClass = computed(() => composeTwClasses(props.class, context?.slots.value.control()))
</script>

<template>
  <component :is="element" :for="element === 'label' ? context?.inputId.value : undefined" :class="elementClass" data-slot="switch-control">
    <slot v-bind="context?.state.value ?? {}" />
  </component>
</template>
