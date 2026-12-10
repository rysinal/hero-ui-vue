<script setup lang="ts">
import { computed, inject, nextTick, onBeforeUnmount, onMounted, provide, ref, shallowRef, watch } from 'vue'
import { colorSwatchPickerVariants } from '@rysinal/heroui-vue-styles'
import { useCollectionNavigation } from '../../composables'
import { composeTwClasses, dataAttr, toColor, type Color } from '../../utils'
import { COLOR_PICKER_CONTEXT_KEY } from '../color-picker/context'
import { COLOR_SWATCH_PICKER_KEY } from './context'

interface ColorSwatchPickerProps {
  class?: string
  /**
   * Swatches per row for two-dimensional arrow navigation. When omitted the
   * picker measures the first wrapped row from the laid-out DOM; a `stack`
   * layout is always one column.
   */
  columns?: number
  /** Selected colour. Supports `v-model`. */
  modelValue?: string | Color | null
  defaultValue?: string | Color | null
  layout?: 'grid' | 'stack'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'circle' | 'square'
  isDisabled?: boolean
}

const props = withDefaults(defineProps<ColorSwatchPickerProps>(), {
  columns: undefined,
  defaultValue: null,
  isDisabled: false,
  layout: 'grid',
  modelValue: undefined,
  variant: 'circle',
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [value: Color]
  change: [value: Color]
}>()

const normalize = (value: string | Color | null | undefined) =>
  value === null || value === undefined ? null : toColor(value)

const internalValue = shallowRef<Color | null>(normalize(props.defaultValue))
const picker = inject(COLOR_PICKER_CONTEXT_KEY, null)
const value = computed(() =>
  props.modelValue === undefined ? picker?.value.value ?? internalValue.value : normalize(props.modelValue),
)

const slots = computed(() =>
  colorSwatchPickerVariants({ layout: props.layout, size: props.size, variant: props.variant }),
)
const pickerClass = computed(() => composeTwClasses(props.class, slots.value.base()))

const select = (color: Color) => {
  if (props.isDisabled) return
  if (props.modelValue === undefined) {
    if (picker) picker.setValue(color)
    else internalValue.value = color
  }
  emit('update:modelValue', color)
  emit('change', color)
}

/**
 * Roving-tabindex grid: one tab stop for the whole picker, arrow/Home/End
 * movement that skips disabled swatches, and colour-value type-ahead. The
 * initial spotlight prefers the current selection.
 */
const navigation = useCollectionNavigation({
  loop: true,
  columnCount: () => measuredColumns.value,
  defaultActiveKey: () => value.value?.toString('css'),
})

const rootRef = ref<HTMLElement | null>(null)
const measuredColumns = ref(1)

/** Count the swatches sharing the first row's offset, i.e. items per row. */
const measureColumns = () => {
  if (props.columns != null) {
    measuredColumns.value = Math.max(1, Math.floor(props.columns))
    return
  }
  if (props.layout === 'stack') {
    measuredColumns.value = 1
    return
  }

  const items = rootRef.value?.querySelectorAll('[data-slot="color-swatch-picker-item"]')
  if (!items || items.length === 0) {
    measuredColumns.value = 1
    return
  }

  const firstTop = (items[0] as HTMLElement).offsetTop
  let columns = 0
  items.forEach((item) => {
    if ((item as HTMLElement).offsetTop === firstTop) columns += 1
  })
  // All-zero offsets mean no layout engine (e.g. jsdom): fall back to one row.
  measuredColumns.value = Math.max(1, columns)
}

let frame = 0
const remeasure = () => {
  if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
    measureColumns()
    return
  }
  window.cancelAnimationFrame(frame)
  frame = window.requestAnimationFrame(measureColumns)
}

let resizeObserver: ResizeObserver | undefined
onMounted(() => {
  measureColumns()
  // Swatch items mount before their parent; place the roving spotlight once
  // they are all registered (selected colour, otherwise the first swatch).
  void nextTick(() => navigation.reset())
  if (typeof ResizeObserver !== 'undefined' && rootRef.value) {
    resizeObserver = new ResizeObserver(() => measureColumns())
    resizeObserver.observe(rootRef.value)
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  if (typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
    window.cancelAnimationFrame(frame)
  }
})

watch(
  () => props.columns,
  () => remeasure(),
)

const handleKeydown = (event: KeyboardEvent) => {
  // A swatch that claimed the key (Enter/Space) owns it; skip type-ahead.
  if (event.defaultPrevented) return
  navigation.onKeydown(event)
}

provide(COLOR_SWATCH_PICKER_KEY, {
  isDisabled: computed(() => props.isDisabled),
  // Compare by css string; two Colors for the same colour are not identical.
  isSelected: (color: Color) => value.value?.toString('rgb') === color.toString('rgb'),
  navigation,
  remeasure,
  select,
  slots,
  value,
})
</script>

<template>
  <div
    ref="rootRef"
    :class="pickerClass"
    :data-disabled="dataAttr(props.isDisabled)"
    :data-layout="props.layout"
    data-slot="color-swatch-picker"
    role="listbox"
    @keydown="handleKeydown"
  >
    <slot :value="value" />
  </div>
</template>
