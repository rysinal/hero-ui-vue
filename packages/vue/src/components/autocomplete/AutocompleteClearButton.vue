<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { SELECT_CONTEXT_KEY, SELECT_TRIGGER_DISABLED_KEY } from '../select/context'
import { AUTOCOMPLETE_CONTEXT_KEY } from './context'

interface AutocompleteClearButtonProps {
  ariaLabel?: string
  class?: string
}

const props = withDefaults(defineProps<AutocompleteClearButtonProps>(), {
  ariaLabel: 'Clear selection',
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const selectContext = inject(SELECT_CONTEXT_KEY, null)
const triggerDisabled = inject(SELECT_TRIGGER_DISABLED_KEY, null)
const autocompleteContext = inject(AUTOCOMPLETE_CONTEXT_KEY, null)
const isEmpty = computed(() => !selectContext?.hasSelection.value)
const isDisabled = computed(() => triggerDisabled?.value ?? selectContext?.isDisabled.value)
const clearButtonClass = computed(() =>
  composeTwClasses(props.class, autocompleteContext?.slots.value.clearButton()),
)
const { interactionAttrs, interactionHandlers } = useInteractionStates(
  () => isDisabled.value,
)

const handleClick = (event: MouseEvent) => {
  // The trigger would otherwise toggle the popover open again.
  event.stopPropagation()
  if (isDisabled.value || isEmpty.value) return
  autocompleteContext?.clear()
  emit('click', event)
}
</script>

<template>
  <button
    :aria-hidden="isEmpty || undefined"
    :aria-label="props.ariaLabel"
    :class="clearButtonClass"
    :data-empty="dataAttr(isEmpty)"
    :disabled="isDisabled"
    data-slot="autocomplete-clear-button"
    tabindex="-1"
    type="button"
    v-bind="interactionAttrs"
    @click="handleClick"
    v-on="interactionHandlers"
  >
    <slot>
      <svg aria-hidden="true" data-slot="autocomplete-clear-button-icon" fill="none" viewBox="0 0 16 16">
        <path
          d="m4.5 4.5 7 7M11.5 4.5l-7 7"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-width="1.8"
        />
      </svg>
    </slot>
  </button>
</template>
