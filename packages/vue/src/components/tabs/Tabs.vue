<script setup lang="ts">
import { computed, onMounted, provide, ref, useTemplateRef, watch } from 'vue'
import { TabsRoot } from 'radix-vue'
import { tabsVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import { TABS_CONTEXT_KEY } from './context'

interface TabsProps {
  align?: 'center' | 'start' | 'end'
  class?: string
  defaultValue?: string
  disabled?: boolean
  isDisabled?: boolean
  orientation?: 'horizontal' | 'vertical'
  keyboardActivation?: 'automatic' | 'manual'
  value?: string
  variant?: 'primary' | 'secondary'
}

const props = withDefaults(defineProps<TabsProps>(), {
  disabled: undefined,
  isDisabled: undefined,
  orientation: 'horizontal',
})

const emit = defineEmits<{
  'update:value': [value: string]
}>()

const internalValue = ref(props.defaultValue)
const selectedValue = computed(() => props.value ?? internalValue.value)
const finalIsDisabled = computed(() => props.disabled ?? props.isDisabled)
const slots = computed(() => tabsVariants({ align: props.align, variant: props.variant }))
const rootRef = useTemplateRef<{ $el: HTMLElement }>('rootRef')

onMounted(() => {
  if (selectedValue.value !== undefined) return
  const root = rootRef.value?.$el
  const first = root?.querySelector<HTMLElement>('[data-slot="tabs-tab"]:not([disabled])')
  internalValue.value = first?.getAttribute('data-value') ?? undefined
})

watch(
  () => props.defaultValue,
  (value) => {
    if (props.value === undefined) internalValue.value = value
  },
)

provide(TABS_CONTEXT_KEY, {
  isDisabled: finalIsDisabled,
  orientation: computed(() => props.orientation),
  selectedValue,
  get slots() { return slots.value },
})

const tabsClass = computed(() => composeTwClasses(props.class, slots.value.base()))

const handleValueChange = (value: string | number) => {
  const nextValue = String(value)
  internalValue.value = nextValue
  emit('update:value', nextValue)
}
</script>

<template>
  <TabsRoot
    ref="rootRef"
    :activation-mode="props.keyboardActivation"
    :class="tabsClass"
    :aria-disabled="finalIsDisabled || undefined"
    :model-value="selectedValue"
    :orientation="props.orientation"
    data-slot="tabs"
    @update:model-value="handleValueChange"
  >
    <slot :selected-value="selectedValue" />
  </TabsRoot>
</template>
