<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { DATE_INPUT_GROUP_KEY, type DateSegment } from './context'

interface DateInputGroupSegmentProps {
  class?: string
  segment: DateSegment
}

const props = defineProps<DateInputGroupSegmentProps>()
const context = inject(DATE_INPUT_GROUP_KEY, null)

const isDisabled = computed(() => context?.isDisabled.value ?? false)
const isEditable = computed(() => props.segment.isEditable && !isDisabled.value)

const { interactionAttrs, interactionHandlers } = useInteractionStates(() => isDisabled.value)

const segmentClass = computed(() =>
  composeTwClasses(props.class, context?.slots.value.segment()),
)

/** Digits typed so far, so "0" then "9" reads as September. */
const typed = ref('')

function focusNextSegment(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return
  const input = target.closest('[data-slot="date-input-group-input"]')
  const parts = input ? Array.from(input.querySelectorAll<HTMLElement>('[data-slot="date-input-group-segment"][role="spinbutton"]')) : []
  const index = parts.indexOf(target)
  if (index !== -1) parts[index + 1]?.focus()
}

const commitTyped = (next: string, target: EventTarget | null) => {
  const { maxValue = 9999, minValue = 0, type } = props.segment
  const numeric = Number.parseInt(next, 10)
  if (Number.isNaN(numeric)) return

  const complete = next.length >= String(maxValue).length || numeric * 10 > maxValue
  typed.value = complete ? '' : next
  if (numeric < minValue || numeric > maxValue) return
  context?.setSegment(type, numeric, props.segment.end)
  if (complete) focusNextSegment(target)
}

const deleteDigit = () => {
  const { minValue = 0, type, value, end } = props.segment
  const previous = typed.value || (value === undefined ? '' : String(value))
  typed.value = previous.slice(0, -1)
  const next = Number.parseInt(typed.value, 10)
  if (!Number.isNaN(next) && next >= minValue) context?.setSegment(type, next, end)
  else context?.clearSegment?.(type, end)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (!isEditable.value || context?.isReadOnly.value) return

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    typed.value = ''
    context?.adjustSegment(props.segment.type, props.segment.isPlaceholder ? 0 : 1, props.segment.end)
    return
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    typed.value = ''
    context?.adjustSegment(props.segment.type, props.segment.isPlaceholder ? 0 : -1, props.segment.end)
    return
  }
  if (props.segment.type === 'dayPeriod' && /^[ap]$/i.test(event.key)) {
    event.preventDefault()
    context?.setSegment('dayPeriod', Number(event.key.toLowerCase() === 'p'), props.segment.end)
    return
  }
  if (/^[0-9]$/.test(event.key)) {
    event.preventDefault()
    commitTyped(typed.value + event.key, event.currentTarget)
    return
  }
  if (event.key === 'Backspace') {
    event.preventDefault()
    deleteDigit()
  }
}
</script>

<template>
  <span
    :aria-disabled="dataAttr(isDisabled)"
    :aria-label="props.segment.type"
    :aria-readonly="isEditable ? dataAttr(context?.isReadOnly.value) : undefined"
    :aria-valuemax="props.segment.maxValue"
    :aria-valuemin="props.segment.minValue"
    :aria-valuenow="props.segment.value"
    :aria-valuetext="props.segment.type === 'dayPeriod' ? props.segment.text : undefined"
    :class="segmentClass"
    :data-disabled="dataAttr(isDisabled)"
    :data-placeholder="dataAttr(props.segment.isPlaceholder)"
    :data-type="props.segment.type"
    :role="isEditable ? 'spinbutton' : undefined"
    :tabindex="isEditable ? 0 : undefined"
    data-slot="date-input-group-segment"
    v-bind="interactionAttrs"
    @blur="typed = ''"
    @keydown="handleKeydown"
    v-on="interactionHandlers"
  >{{ props.segment.text }}</span>
</template>
