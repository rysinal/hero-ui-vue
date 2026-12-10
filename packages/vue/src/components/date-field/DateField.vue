<script setup lang="ts">
import { computed, provide, ref, shallowRef, useId } from 'vue'
import { getLocalTimeZone, today, type DateValue } from '@internationalized/date'
import { dateFieldVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { buildSegments, type DateGranularity } from '../date-input-group/segments'
import type { DateSegmentType } from '../date-input-group/context'
import { adjustDateSegment, editDateInLocale, setDateSegment } from '../date-input-group/date-edits'
import { useSegmentDraft } from '../date-input-group/useSegmentDraft'
import { LABEL_TEXT_ONLY_KEY } from '../label/context'
import { provideFieldLabels } from '../select/useSelectFieldId'
import { DATE_FIELD_CONTEXT_KEY } from './context'

interface DateFieldProps {
  class?: string
  /** Current date. Supports `v-model`. */
  modelValue?: DateValue | null
  defaultValue?: DateValue | null
  minValue?: DateValue
  maxValue?: DateValue
  granularity?: DateGranularity
  hourCycle?: 12 | 24
  hideTimeZone?: boolean
  shouldForceLeadingZeros?: boolean
  locale?: string
  name?: string
  isDisabled?: boolean
  isReadOnly?: boolean
  isRequired?: boolean
  isInvalid?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<DateFieldProps>(), {
  defaultValue: null,
  fullWidth: false,
  granularity: 'day',
  hourCycle: 12,
  shouldForceLeadingZeros: undefined,
  isDisabled: false,
  isInvalid: false,
  isReadOnly: false,
  isRequired: false,
  locale: 'en-US',
  maxValue: undefined,
  minValue: undefined,
  modelValue: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: DateValue | null]
  change: [value: DateValue | null]
}>()

const internalValue = shallowRef<DateValue | null>(props.defaultValue)
const value = computed(() =>
  props.modelValue === undefined ? internalValue.value : props.modelValue,
)

const fieldClass = computed(() =>
  composeTwClasses(props.class, dateFieldVariants({ fullWidth: props.fullWidth })),
)

const isOutOfRange = computed(() => {
  const current = value.value
  if (!current) return false
  if (props.minValue && current.compare(props.minValue) < 0) return true
  if (props.maxValue && current.compare(props.maxValue) > 0) return true
  return false
})

const commit = (next: DateValue | null) => {
  if (props.modelValue === undefined) internalValue.value = next
  emit('update:modelValue', next)
  emit('change', next)
}

const draft = useSegmentDraft({
  value,
  buildSegments: (current) => buildSegments(current, props.locale, props.granularity, props.hourCycle, props),
  baseline: () => today(getLocalTimeZone()),
  commit,
})

const applySegment = (type: DateSegmentType, apply: (current: DateValue) => DateValue) => {
  if (props.isDisabled || props.isReadOnly) return
  if (type === 'literal') return
  draft.edit(type, (current) => editDateInLocale(current, props.locale, apply))
}

const setSegment = (type: DateSegmentType, next: number) => {
  applySegment(type, (current) => setDateSegment(current, type, next, props.hourCycle))
}

const adjustSegment = (type: DateSegmentType, delta: number) => {
  applySegment(type, (current) => adjustDateSegment(current, type, delta))
}

provideFieldLabels(ref(`heroui-date-field-${useId()}`))
provide(LABEL_TEXT_ONLY_KEY, 'group')
provide(DATE_FIELD_CONTEXT_KEY, {
  adjustSegment,
  clearSegment: (type) => { if (!props.isDisabled && !props.isReadOnly) draft.clear(type) },
  isDisabled: computed(() => props.isDisabled),
  isInvalid: computed(() => props.isInvalid || isOutOfRange.value),
  isReadOnly: computed(() => props.isReadOnly),
  isRequired: computed(() => props.isRequired),
  segments: draft.segments,
  setSegment,
  value,
})
</script>

<template>
  <div
    :class="fieldClass"
    :data-disabled="dataAttr(props.isDisabled)"
    :data-invalid="dataAttr(props.isInvalid || isOutOfRange)"
    :data-required="dataAttr(props.isRequired)"
    data-slot="date-field"
  >
    <slot :is-invalid="props.isInvalid || isOutOfRange" :segments="draft.segments.value" :value="value" />
    <input v-if="props.name" :disabled="props.isDisabled" :name="props.name" :value="value?.toString() ?? ''" type="hidden" />
  </div>
</template>
