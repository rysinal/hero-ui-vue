<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { scrollShadowVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'

type ScrollShadowVisibility = 'auto' | 'both' | 'top' | 'bottom' | 'left' | 'right' | 'none'

interface ScrollShadowProps {
  class?: string
  hideScrollBar?: boolean
  isEnabled?: boolean
  offset?: number
  orientation?: 'vertical' | 'horizontal'
  size?: number
  variant?: 'fade'
  visibility?: ScrollShadowVisibility
}

const emit = defineEmits<{
  visibilityChange: [visibility: ScrollShadowVisibility]
}>()

const props = withDefaults(defineProps<ScrollShadowProps>(), {
  hideScrollBar: false,
  isEnabled: true,
  offset: 0,
  orientation: 'vertical',
  size: 40,
  variant: 'fade',
  visibility: 'auto',
})

const rootRef = ref<HTMLDivElement | null>(null)
const currentVisibility = ref<ScrollShadowVisibility>('none')
const measured = ref(false)
const automatic = computed(() => props.isEnabled && props.visibility === 'auto')

const shadowClass = computed(() =>
  composeTwClasses(
    props.class,
    scrollShadowVariants({
      hideScrollBar: props.hideScrollBar,
      orientation: props.orientation,
      variant: props.variant,
    }).base(),
  ),
)

const controlledVisibility = computed(() =>
  props.visibility === 'auto' ? (props.isEnabled ? currentVisibility.value : 'none') : props.visibility,
)

const shadowAttrs = computed(() => {
  const vertical = props.orientation === 'vertical'
  const before = vertical ? 'top' : 'left'
  const after = vertical ? 'bottom' : 'right'
  const visible = controlledVisibility.value
  if (visible === 'both') return { [`data-${before}-${after}-scroll`]: 'true' }
  if (automatic.value && measured.value) {
    return { [`data-${before}-scroll`]: String(visible === before), [`data-${after}-scroll`]: String(visible === after) }
  }
  return visible === before || visible === after ? { [`data-${visible}-scroll`]: 'true' } : {}
})

const updateVisibility = () => {
  const el = rootRef.value

  if (!el || !automatic.value) {
    currentVisibility.value = 'none'
    measured.value = false
    return
  }
  const vertical = props.orientation === 'vertical'
  const start = vertical ? el.scrollTop : Math.abs(el.scrollLeft)
  const visibleSize = vertical ? el.clientHeight : el.clientWidth
  const contentSize = vertical ? el.scrollHeight : el.scrollWidth
  const before = start > props.offset
  const after = start + visibleSize + props.offset < contentSize - 1
  currentVisibility.value = before && after ? 'both' : before ? (vertical ? 'top' : 'left') : after ? (vertical ? 'bottom' : 'right') : 'none'
  measured.value = true
}

// Report visibility changes so callers can react, matching React's
// onVisibilityChange.
watch(controlledVisibility, (visibility) => {
  emit('visibilityChange', visibility)
})

// Batch scroll-driven recalculation into a frame.
let frameId: number | null = null
const scheduleUpdate = () => {
  if (!automatic.value || frameId !== null) return
  frameId = requestAnimationFrame(() => {
    frameId = null
    updateVisibility()
  })
}

let resizeObserver: ResizeObserver | undefined
let mutationObserver: MutationObserver | undefined

onMounted(() => {
  void nextTick(updateVisibility)

  // Content and size changes both alter whether the element can scroll.
  const el = rootRef.value
  if (!el) return
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(el)
    for (const child of Array.from(el.children)) {
      resizeObserver.observe(child)
    }
  }
  if (typeof MutationObserver !== 'undefined') {
    // A fixed-size viewport does not resize when its contents are replaced.
    mutationObserver = new MutationObserver(scheduleUpdate)
    mutationObserver.observe(el, { subtree: true, childList: true, characterData: true, attributeFilter: ['class', 'style'] })
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  mutationObserver?.disconnect()
  if (frameId !== null) cancelAnimationFrame(frameId)
})

watch(
  () => [props.isEnabled, props.offset, props.orientation, props.visibility],
  () => void nextTick(updateVisibility),
)
</script>

<template>
  <div
    ref="rootRef"
    v-bind="shadowAttrs"
    :class="shadowClass"
    :data-orientation="props.orientation"
    :data-scroll-shadow-mode="automatic ? 'auto' : 'manual'"
    :data-scroll-shadow-size="props.size"
    :style="{ '--scroll-shadow-size': `${props.size}px`, '--scroll-shadow-offset': `${props.offset}px` }"
    data-slot="scroll-shadow"
    @scroll.passive="scheduleUpdate"
  >
    <slot />
  </div>
</template>
