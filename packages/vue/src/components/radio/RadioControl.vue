<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses } from '../../utils'
import { RADIO_CONTENT_KEY, RADIO_CONTEXT_KEY } from './context'

interface RadioControlProps {
  class?: string
}

const props = defineProps<RadioControlProps>()
const context = inject(RADIO_CONTEXT_KEY, null)
const element = context && !inject(RADIO_CONTENT_KEY, false) ? 'label' : 'span'
const controlClass = computed(() => composeTwClasses(props.class, context?.slots.value.control()))
</script>

<template>
  <component :is="element" :for="element === 'label' ? context?.inputId.value : undefined" :class="controlClass" data-slot="radio-control">
    <slot />
  </component>
</template>
