<script setup lang="ts">
import { computed, inject, useId, watchEffect } from 'vue'
import { labelVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import { useMenuSlotId } from '../menu/slotIds'
import { SELECT_FIELD_CONTEXT_KEY, SELECT_TRIGGER_DISABLED_KEY } from '../select/context'
import { useSelectFieldId } from '../select/useSelectFieldId'
import { SLIDER_CONTEXT_KEY } from '../slider/context'
import { TEXT_FIELD_CONTEXT_KEY } from '../textfield/context'
import { LABEL_TEXT_ONLY_KEY } from './context'

interface LabelProps {
  for?: string
  id?: string
  class?: string
  isRequired?: boolean
  required?: boolean
  isDisabled?: boolean
  isInvalid?: boolean
}

const props = withDefaults(defineProps<LabelProps>(), {
  isDisabled: undefined,
  isInvalid: undefined,
  isRequired: undefined,
  required: undefined,
})

const field = inject(TEXT_FIELD_CONTEXT_KEY, null)
const labelMode = inject(LABEL_TEXT_ONLY_KEY, undefined)
const textOnly = computed(() => labelMode === 'composed' || (labelMode === 'group' && !props.for))
const select = inject(SELECT_TRIGGER_DISABLED_KEY, null) ? null : inject(SELECT_FIELD_CONTEXT_KEY, null)
const slider = inject(SLIDER_CONTEXT_KEY, null)
const sliderLabelId = slider ? `heroui-slider-label-${useId()}` : undefined
const labelFor = computed(() => props.for ?? (slider ? undefined : select?.triggerId.value ?? field?.inputId.value))
const labelId = useSelectFieldId(slider ? null : select, 'labelId', () => props.id ?? sliderLabelId, () => labelFor.value === select?.triggerId.value)
const id = useMenuSlotId('label', () => labelId.value)
if (slider) watchEffect((cleanup) => {
  const id = labelId.value
  slider.labelId.value = id
  cleanup(() => { if (slider.labelId.value === id) slider.labelId.value = undefined })
}, { flush: 'sync' })

const labelClass = computed(() => {
  const styles = labelVariants({
    isDisabled: props.isDisabled,
    isInvalid: props.isInvalid,
    isRequired: props.isRequired ?? props.required,
  })

  return composeTwClasses(props.class, styles)
})
</script>

<template>
  <component :is="textOnly ? 'span' : 'label'" :id="id" :class="labelClass" :for="textOnly ? undefined : labelFor" data-slot="label">
    <slot />
  </component>
</template>
