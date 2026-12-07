<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { useSheetContext } from './context'
import { releaseSheet, startsAtLeadingEdge } from './geometry'
import { useSheetBehavior } from './overlayContext'

const context = useSheetContext()
const { scroll, isEntering, isExiting } = useSheetBehavior()
const coordinate = (event: PointerEvent) => scroll.vertical.value ? event.clientY : event.clientX
let drag: { id: number; origin: number; reveal: number; time: number } | undefined

function start(event: PointerEvent) {
  if (event.defaultPrevented || event.button !== 0 || drag || isEntering.value || isExiting.value) return
  scroll.cancel()
  drag = { id: event.pointerId, origin: coordinate(event), reveal: scroll.reveal.value, time: performance.now() }
  scroll.dragging.value = true
  const handle = event.currentTarget as HTMLElement
  handle.setPointerCapture?.(event.pointerId)
}

function distance(event: PointerEvent, origin: number) {
  const delta = coordinate(event) - origin
  return startsAtLeadingEdge(context.placement.value) ? delta : -delta
}

function move(event: PointerEvent) {
  if (!drag || drag.id !== event.pointerId) return
  scroll.writeReveal(drag.reveal + distance(event, drag.origin))
}

function finish(event: PointerEvent, cancelled = false) {
  if (!drag || drag.id !== event.pointerId) return
  const { origin, reveal, time } = drag
  drag = undefined
  scroll.dragging.value = false
  const target = cancelled ? reveal : releaseSheet({
    stops: scroll.layout.value.stops,
    start: reveal,
    reveal: scroll.reveal.value,
    velocity: distance(event, origin) / Math.max(1, performance.now() - time),
    dismissable: context.isDismissable.value,
  })
  if (target === 0 && scroll.maximum.value > 0 && context.isDismissable.value) {
    context.close()
    // 受控父组件如果没有接受关闭，恢复原来的停靠位置。
    void Promise.resolve().then(() => {
      if (context.isOpen.value) scroll.animateTo(reveal)
    })
  } else {
    scroll.animateTo(target)
  }
}

onBeforeUnmount(() => {
  if (drag) scroll.dragging.value = false
})
</script>

<template>
  <div
    aria-hidden="true"
    :class="context.slots.value.handle()"
    :data-dragging="scroll.dragging.value ? '' : undefined"
    data-sheet-handle
    data-slot="sheet-handle"
    @lostpointercapture="finish($event, true)"
    @pointercancel="finish($event, true)"
    @pointerdown="start"
    @pointermove="move"
    @pointerup="finish($event)"
  >
    <slot><span :class="context.slots.value.handleBar()" data-slot="sheet-handle-bar" /></slot>
  </div>
</template>
