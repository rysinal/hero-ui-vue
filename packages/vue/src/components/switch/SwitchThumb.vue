<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses } from '../../utils'
import { SWITCH_CONTEXT_KEY } from './context'

interface SwitchThumbProps {
  class?: string
}

const props = defineProps<SwitchThumbProps>()
const context = inject(SWITCH_CONTEXT_KEY, null)
const thumbClass = computed(() => composeTwClasses(props.class, context?.slots.value.thumb()))
</script>

<template>
  <span :class="thumbClass" :data-state="context?.state.value.isSelected ? 'checked' : 'unchecked'" data-slot="switch-thumb">
    <slot v-bind="context?.state.value ?? {}" />
  </span>
</template>
