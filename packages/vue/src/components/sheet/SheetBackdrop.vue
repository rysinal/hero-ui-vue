<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, provide, shallowRef, useTemplateRef, watch } from 'vue'
import { sheetVariants } from '@rysinal/heroui-vue-styles'
import { useFocusTrap } from '../../composables'
import { useSheetContext, type SheetBackdropVariant } from './context'
import { isTopSheet, mountSheetLayer } from './layer'
import { SHEET_BEHAVIOR } from './overlayContext'
import { useSheetScroll } from './useSheetScroll'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  isExiting?: boolean
  portalContainer?: string | HTMLElement
  variant?: SheetBackdropVariant
}>(), { variant: 'opaque', portalContainer: 'body' })

const context = useSheetContext()
const overlay = useTemplateRef<HTMLElement>('overlay')
const scroller = useTemplateRef<HTMLElement>('scrollViewport')
const contentDirection = shallowRef<'ltr' | 'rtl'>('ltr')
const seen = shallowRef(false)
const phase = shallowRef<'hidden' | 'entering' | 'opened' | 'exiting'>('hidden')
const rendered = computed(() => phase.value !== 'hidden' || (seen.value && props.isExiting))
const style = computed(() => sheetVariants({ backdrop: props.variant }))
const scroll = useSheetScroll(scroller, context)
const activeDialog = shallowRef<HTMLElement | null>(null)
const focus = useFocusTrap({ container: activeDialog, lockScroll: false })
let releaseLayer: (() => void) | undefined
let restoreFocus: HTMLElement | undefined
let observer: ResizeObserver | undefined
let generation = 0

provide(SHEET_BEHAVIOR, {
  scroll,
  isEntering: computed(() => phase.value === 'entering'),
  isExiting: computed(() => phase.value === 'exiting'),
})

function release() {
  observer?.disconnect()
  releaseLayer?.()
  releaseLayer = undefined
  activeDialog.value = null
  if (restoreFocus?.isConnected) restoreFocus.focus({ preventScroll: true })
  restoreFocus = undefined
}

function refreshGeometry() {
  if (phase.value !== 'opened' || scroll.dragging.value || scroll.moving.value) return
  const wasExpanded = scroll.expanded.value
  const current = scroll.reveal.value
  scroll.measure()
  void nextTick(() => {
    if (phase.value === 'opened') scroll.writeReveal(wasExpanded ? scroll.maximum.value : current)
  })
}

function observeSize() {
  if (typeof ResizeObserver === 'undefined') return
  const panel = scroll.panel()
  const container = scroller.value
  if (!panel || !container) return
  observer = new ResizeObserver(refreshGeometry)
  observer.observe(panel)
  observer.observe(container)
}

async function enter(run: number) {
  phase.value = 'entering'
  seen.value = true
  const lastActive = document.activeElement
  restoreFocus = context.trigger.value ?? (lastActive instanceof HTMLElement ? lastActive : undefined)

  await nextTick()
  if (run !== generation || !overlay.value) return
  contentDirection.value = getComputedStyle(overlay.value).direction === 'rtl' ? 'rtl' : 'ltr'
  scroll.measure()
  await nextTick()
  if (run !== generation || !overlay.value) return

  scroll.writeReveal(0)
  activeDialog.value = scroll.dialog() ?? null
  const initialFocus = activeDialog.value?.querySelector<HTMLElement>('[autofocus]') ?? activeDialog.value
  initialFocus?.focus({ preventScroll: true })
  releaseLayer ??= mountSheetLayer(overlay.value)
  observeSize()

  scroll.animateTo(scroll.layout.value.initial, () => {
    if (run !== generation) return
    phase.value = 'opened'
    context.animationEnd(true)
  })
}

async function exit(run: number) {
  if (phase.value === 'hidden') return
  phase.value = 'exiting'
  release()
  await nextTick()
  if (run !== generation) return
  scroll.animateTo(0, () => {
    if (run !== generation) return
    phase.value = 'hidden'
    context.animationEnd(false)
  })
}

watch(context.isOpen, (open) => {
  if (typeof document === 'undefined') return
  const run = ++generation
  scroll.cancel()
  if (open) void enter(run)
  else void exit(run)
}, { immediate: true })

watch([context.snapPoints, context.placement, context.isDetached], refreshGeometry, { flush: 'post' })

onBeforeUnmount(() => {
  generation += 1
  release()
})

function dismiss() {
  if (context.isDismissable.value && isTopSheet(overlay.value)) context.close()
}

function handleKeydown(event: KeyboardEvent) {
  if (!isTopSheet(overlay.value)) return
  if (event.key === 'Escape') {
    event.stopPropagation()
    if (!event.defaultPrevented) dismiss()
  } else {
    focus.onKeydown(event)
  }
}
</script>

<template>
  <Teleport :to="props.portalContainer">
    <div
      v-if="rendered"
      v-show="phase !== 'hidden'"
      ref="overlay"
      v-bind="$attrs"
      :class="style.overlay()"
      :aria-hidden="!context.isOpen.value || undefined"
      :data-closed="!context.isOpen.value ? '' : undefined"
      :inert="!context.isOpen.value || undefined"
      data-slot="sheet-overlay"
      @keydown="handleKeydown"
    >
      <div
        aria-hidden="true"
        :class="style.backdrop()"
        :data-stack-index="context.stackIndex"
        :style="{ opacity: scroll.fade.value }"
        data-slot="sheet-backdrop"
      />
      <div
        ref="scrollViewport"
        class="sheet__scroll"
        :data-axis="scroll.vertical.value ? 'vertical' : 'horizontal'"
        :data-moving="phase !== 'opened' || scroll.moving.value || scroll.dragging.value ? '' : undefined"
        data-sheet-scroll="true"
        @click.self="dismiss"
        @scroll="scroll.onScroll"
        @scrollend="scroll.onScrollEnd"
      >
        <div class="sheet__track" :dir="contentDirection" :style="scroll.trackStyle.value">
          <div
            v-for="(position, index) in scroll.markers.value"
            :key="index"
            aria-hidden="true"
            class="sheet__snap-marker"
            :style="{ [scroll.axisProperty.value]: `${position}px` }"
          />
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>
