<script setup lang="ts">
import { computed, inject, provide, shallowRef, useId, watch } from 'vue'
import { sheetVariants } from '@rysinal/heroui-vue-styles'
import { useOverlayState } from '../../composables'
import { SHEET_CONTEXT, type SheetProps } from './context'
import { normalizeSnapPoints } from './geometry'

const props = withDefaults(defineProps<SheetProps & { isNested?: boolean }>(), {
  defaultOpen: false,
  isDetached: false,
  isDismissable: true,
  isOpen: undefined,
  modelValue: undefined,
  placement: 'bottom',
})
const emit = defineEmits<{
  'update:modelValue': [open: boolean]
  'update:isOpen': [open: boolean]
  openChange: [open: boolean]
  close: []
  animationEnd: [open: boolean]
}>()

const parent = inject(SHEET_CONTEXT, null)
if (props.isNested && !parent) throw new Error('Sheet.NestedRoot must be inside another Sheet')
const trigger = shallowRef<HTMLElement>()
const descendants = shallowRef(0)
const { isOpen, setOpen } = useOverlayState({
  isOpen: () => props.modelValue ?? props.isOpen,
  defaultOpen: props.defaultOpen,
  onOpenChange(next) {
    emit('update:modelValue', next)
    emit('update:isOpen', next)
    emit('openChange', next)
    if (!next) emit('close')
  },
})

function open(element?: HTMLElement) {
  trigger.value = element
  if (!isOpen.value) setOpen(true)
}

function close() {
  if (isOpen.value) setOpen(false)
}

if (parent && props.isNested) {
  watch(isOpen, (open, _previous, cleanup) => {
    if (!open) return
    parent.updateDescendants(1)
    cleanup(() => parent.updateDescendants(-1))
  }, { immediate: true })
}

provide(SHEET_CONTEXT, {
  open,
  close,
  isOpen,
  animationEnd: (next) => emit('animationEnd', next),
  isDetached: computed(() => props.isDetached),
  isDismissable: computed(() => props.isDismissable),
  placement: computed(() => props.placement),
  snapPoints: computed(() => normalizeSnapPoints(props.snapPoints)),
  slots: computed(() => sheetVariants({ placement: props.placement })),
  dialogId: `heroui-sheet-${useId()}`,
  trigger: computed(() => trigger.value),
  stackIndex: props.isNested && parent ? parent.stackIndex + 1 : 0,
  descendants: computed(() => descendants.value),
  updateDescendants(change) {
    descendants.value += change
    if (props.isNested) parent?.updateDescendants(change)
  },
})
</script>

<template>
  <slot :close="close" :is-open="isOpen" :open="open" />
</template>
