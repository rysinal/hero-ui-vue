<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, provide, ref } from 'vue'
import { composeTwClasses, dataAttr, toColor, type Color } from '../../utils'
import { COLOR_SWATCH_PICKER_ITEM_KEY, COLOR_SWATCH_PICKER_KEY } from './context'

interface ColorSwatchPickerItemProps {
  class?: string
  color: string | Color
  isDisabled?: boolean
}

const props = withDefaults(defineProps<ColorSwatchPickerItemProps>(), {
  isDisabled: false,
})

const picker = inject(COLOR_SWATCH_PICKER_KEY, null)
const itemRef = ref<HTMLElement | null>(null)

const color = computed(() => toColor(props.color))
const colorKey = computed(() => color.value.toString('css'))
const isSelected = computed(() => picker?.isSelected(color.value) ?? false)
const isDisabled = computed(() => props.isDisabled || (picker?.isDisabled.value ?? false))

const itemClass = computed(() => composeTwClasses(props.class, picker?.slots.value.item()))

provide(COLOR_SWATCH_PICKER_ITEM_KEY, {
  color,
  isSelected,
  slots: computed(() => picker?.slots.value ?? ({} as never)),
})

const isActive = computed(() => picker?.navigation.isActive(colorKey.value) === true)

onMounted(() => {
  const el = itemRef.value
  if (!el || !picker) return
  picker.navigation.register(colorKey.value, {
    el,
    isDisabled: () => isDisabled.value,
    textValue: () => colorKey.value,
  })
  // A newly added/removed swatch can change how many fit on the first row.
  picker.remeasure()
})

onBeforeUnmount(() => {
  if (!picker) return
  picker.navigation.unregister(colorKey.value)
  picker.remeasure()
})

const choose = () => {
  if (isDisabled.value) return
  picker?.select(color.value)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key !== 'Enter' && event.key !== ' ') return
  if (isDisabled.value) return
  event.preventDefault()
  choose()
}
</script>

<template>
  <div
    ref="itemRef"
    :aria-disabled="dataAttr(isDisabled)"
    :aria-label="color.toString('css')"
    :aria-selected="isSelected"
    :class="itemClass"
    :data-disabled="dataAttr(isDisabled)"
    :data-focus="dataAttr(isActive)"
    :data-selected="dataAttr(isSelected)"
    :style="{ '--color-swatch-current': color.toString('css') }"
    :tabindex="isDisabled ? undefined : isActive ? 0 : -1"
    data-slot="color-swatch-picker-item"
    role="option"
    @click="choose"
    @focus="picker?.navigation.setActive(colorKey)"
    @keydown="handleKeydown"
  >
    <slot :color="color" :is-selected="isSelected" />
  </div>
</template>
