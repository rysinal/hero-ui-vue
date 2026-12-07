<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted } from 'vue'
import { Primitive } from 'radix-vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_CONTEXT_KEY, SELECT_TRIGGER_DISABLED_KEY } from './context'

const props = withDefaults(defineProps<{ as?: string, asChild?: boolean, class?: string }>(), { as: 'span' })
const context = inject(SELECT_CONTEXT_KEY, null)
const triggerDisabled = inject(SELECT_TRIGGER_DISABLED_KEY, null)
const isEmpty = computed(() => !context?.hasSelection.value)
const isDisabled = computed(() => triggerDisabled?.value ?? context?.isDisabled.value)
const buttonClass = computed(() => composeTwClasses(props.class, context?.slots.value.clearButton()))
let unregister: (() => void) | undefined

onMounted(() => { unregister = context?.registerClearButton?.() })
onBeforeUnmount(() => unregister?.())

function handleClear(event: MouseEvent) {
  if (event.button === 0 && !isDisabled.value && !isEmpty.value) context?.clearSelection?.()
}
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    aria-hidden="true"
    :class="buttonClass"
    :data-empty="dataAttr(isEmpty)"
    data-slot="select-clear-button"
    @click.prevent.stop="handleClear"
    @pointerdown.stop
  >
    <slot>
      <svg data-slot="select-clear-button-icon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24">
        <path d="m18 6-12 12M6 6l12 12" />
      </svg>
    </slot>
  </Primitive>
</template>
