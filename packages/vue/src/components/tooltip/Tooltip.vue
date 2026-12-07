<script setup lang="ts">
import { computed, onBeforeUnmount, provide, ref, useSlots, watch } from 'vue'
import { TooltipProvider, TooltipRoot } from 'radix-vue'
import { tooltipVariants } from '@rysinal/heroui-vue-styles'
import { useCSSVariable } from '../../composables'
import TooltipTrigger from './TooltipTrigger.vue'
import { TOOLTIP_CONTEXT_KEY } from './context'

interface TooltipProps {
  /** Controlled open state. Supports `v-model:is-open`. */
  isOpen?: boolean
  defaultOpen?: boolean
  /** Delay before the tooltip opens, in milliseconds. */
  delay?: number
  /** Delay before it closes once the pointer leaves. */
  closeDelay?: number
  isDisabled?: boolean
}

const props = withDefaults(defineProps<TooltipProps>(), {
  closeDelay: undefined,
  defaultOpen: false,
  delay: undefined,
  isDisabled: false,
  isOpen: undefined,
})

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
  openChange: [value: boolean]
}>()

const slots = computed(() => tooltipVariants())
const delayToken = useCSSVariable('--tooltip-delay')
const closeDelayToken = useCSSVariable('--tooltip-close-delay')
const cssTime = (token: string | undefined, fallback: number) => {
  const time = Number.parseFloat(token ?? '')
  if (!Number.isFinite(time)) return fallback
  return Math.max(0, token?.endsWith('s') && !token.endsWith('ms') ? time * 1000 : time)
}
const openingDelay = computed(() => props.delay ?? cssTime(delayToken.value, 1500))
const closingDelay = computed(() => props.closeDelay ?? cssTime(closeDelayToken.value, 500))
const internalOpen = ref(props.defaultOpen)
const isOpen = computed(() => props.isOpen ?? internalOpen.value)
let closeTimer: ReturnType<typeof setTimeout> | undefined
let hoverClose = false

const cancelClose = () => {
  clearTimeout(closeTimer)
  closeTimer = undefined
}

const commitOpen = (value: boolean) => {
  cancelClose()
  if (value === isOpen.value) return
  if (props.isOpen === undefined) internalOpen.value = value
  emit('update:isOpen', value)
  emit('openChange', value)
}

provide(TOOLTIP_CONTEXT_KEY, {
  slots,
  beginHover(event) {
    if (event.pointerType === 'touch') return
    hoverClose = true
    cancelClose()
  },
  cancelClose,
  dismissWithoutDelay() {
    hoverClose = false
    if (closeTimer !== undefined) commitOpen(false)
  },
  leaveTrigger(event) {
    const next = event.relatedTarget
    if (next instanceof Element && next.closest('[data-tooltip-trigger]')) hoverClose = false
  },
})

watch(() => props.isOpen, cancelClose)
onBeforeUnmount(cancelClose)

const slotContent = useSlots()

/**
 * React lets a bare control sit directly inside Tooltip; only the content is
 * required to be a named part. Detect an explicit Trigger so we know whether
 * to wrap the first child ourselves.
 */
const hasComposedTrigger = computed(() => {
  const containsTrigger = (list: unknown): boolean => {
    if (Array.isArray(list)) return list.some(containsTrigger)
    const vnode = list as { type?: unknown; children?: unknown } | null
    if (!vnode || typeof vnode !== 'object') return false
    if (vnode.type === TooltipTrigger) return true
    return containsTrigger(vnode.children)
  }
  try {
    return containsTrigger(slotContent.default?.({}) ?? [])
  } catch {
    return false
  }
})

const handleOpenChange = (value: boolean) => {
  if (value || !hoverClose || closingDelay.value <= 0) {
    commitOpen(value)
  } else if (isOpen.value && closeTimer === undefined) {
    closeTimer = setTimeout(() => commitOpen(false), closingDelay.value)
  }
}
</script>

<template>
  <TooltipProvider :delay-duration="openingDelay" :skip-delay-duration="500">
    <TooltipRoot
      :disabled="props.isDisabled"
      :open="isOpen"
      data-slot="tooltip-root"
      @update:open="handleOpenChange"
    >
      <!-- Composed: the caller supplied Tooltip.Trigger. Otherwise wrap the
           children so a bare control still acts as the trigger. -->
      <slot v-if="hasComposedTrigger" />
      <TooltipTrigger v-else>
        <slot />
      </TooltipTrigger>
    </TooltipRoot>
  </TooltipProvider>
</template>
