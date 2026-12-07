<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { toastVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr } from '../../utils'
import { DEFAULT_GAP, DEFAULT_MAX_VISIBLE_TOAST, DEFAULT_SCALE_FACTOR, DEFAULT_TOAST_WIDTH } from './constants'
import { TOAST_PROVIDER_KEY, type ToastPlacement } from './context'
import { globalToastQueue, type ToastQueue } from './queue'
import ToastItem from './Toast.vue'
import ToastActionButton from './ToastActionButton.vue'
import ToastCloseButton from './ToastCloseButton.vue'
import ToastContent from './ToastContent.vue'
import ToastDescription from './ToastDescription.vue'
import ToastIndicator from './ToastIndicator.vue'
import ToastTitle from './ToastTitle.vue'
import { useToastHeights } from './useToastHeights'
import { useToastInteraction } from './useToastInteraction'

interface ToastProviderProps {
  class?: string
  toastClass?: string
  isExpanded?: boolean
  hotkey?: string[]
  placement?: ToastPlacement
  /** Supply a custom queue instead of the shared global one. */
  queue?: ToastQueue
  /** Maximum number of toasts shown in the stack. */
  maxVisibleToasts?: number
  /** Gap between stacked toasts, in pixels. */
  gap?: number
  /** How much each toast further back shrinks, as a fraction. */
  scaleFactor?: number
  /** Toast width. A number is treated as pixels. */
  width?: number | string
}

const props = withDefaults(defineProps<ToastProviderProps>(), {
  gap: DEFAULT_GAP,
  hotkey: () => ['altKey', 'KeyT'],
  placement: 'bottom',
  queue: undefined,
  scaleFactor: DEFAULT_SCALE_FACTOR,
  width: DEFAULT_TOAST_WIDTH,
})

const queue = computed(() => props.queue ?? globalToastQueue)
const slots = computed(() => toastVariants({ placement: props.placement }))
const regionRef = ref<HTMLElement | null>(null)
const visibleLimit = computed(() => props.maxVisibleToasts ?? queue.value.maxVisibleToasts ?? DEFAULT_MAX_VISIBLE_TOAST)

provide(TOAST_PROVIDER_KEY, {
  placement: computed(() => props.placement),
  queue,
  region: regionRef,
  slots,
})

const regionClass = computed(() => composeTwClasses(props.class, slots.value.region()))

const regionStyle = computed(() => ({
  '--gap': `${props.gap}px`,
  '--toast-width': typeof props.width === 'number' ? `${props.width}px` : props.width,
}))

// Newest first, so the most recent toast is the one in front.
const stack = computed(() => [...queue.value.toasts].reverse())

const interaction = useToastInteraction(regionRef, queue, () => props.hotkey)
const expanded = computed(() => (props.isExpanded || interaction.interacting.value) && Math.min(stack.value.length, visibleLimit.value) > 1)
const heights = useToastHeights(regionRef)
const positions = computed(() => {
  const front = heights.value.get(stack.value[0]?.key ?? '') || 48
  let expandedOffset = 0
  return stack.value.map((item, index) => {
    const height = heights.value.get(item.key)
    const style = {
      '--front-height': `${front}px`,
      '--offset-collapsed': `${index * props.gap}px`,
      '--offset-expanded': `${expandedOffset}px`,
      '--scale-collapsed': String(Math.max(0, 1 - index * props.scaleFactor)),
      '--toast-height': height ? `${height}px` : undefined,
      zIndex: stack.value.length - index,
    }
    expandedOffset += (height || front) + props.gap
    return style
  })
})

function markExiting(el: Element) {
  if (el.contains(document.activeElement)) (document.activeElement as HTMLElement).blur()
  el.setAttribute('data-exiting', 'true')
  el.setAttribute('aria-hidden', 'true')
  el.setAttribute('inert', '')
}
</script>

<template>
  <div
    ref="regionRef"
    aria-label="Notifications"
    aria-live="polite"
    aria-relevant="additions"
    :class="regionClass"
    :data-expanded="dataAttr(expanded)"
    :data-placement="props.placement"
    :style="regionStyle"
    data-slot="toast-region"
    role="region"
    tabindex="-1"
    @focusin="interaction.syncFocus"
    @focusout="interaction.focusOut"
    @keydown="interaction.escape"
    @pointerenter="interaction.pointerEnter"
    @pointerleave="interaction.pointerLeave"
    @pointermove="interaction.pointerEnter"
  >
    <TransitionGroup name="toast-stack" @before-leave="markExiting">
      <ToastItem
        v-for="(item, index) in stack"
        :key="item.key"
        :class="props.toastClass"
        :data-index="index"
        :expanded="expanded"
        :frontmost="index === 0"
        :hidden="index >= visibleLimit"
        :style="positions[index]"
        :toast="item"
      >
        <slot :toast="item">
          <ToastIndicator />
          <ToastContent>
            <ToastTitle v-if="item.title" />
            <ToastDescription />
          </ToastContent>
          <ToastActionButton />
          <ToastCloseButton />
        </slot>
      </ToastItem>
    </TransitionGroup>
  </div>
</template>
