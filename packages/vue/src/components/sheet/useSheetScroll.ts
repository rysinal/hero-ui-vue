import { computed, onBeforeUnmount, shallowRef, type Ref } from 'vue'
import type { SheetContext } from './context'
import { isVerticalSheet, sheetEase, sheetFade, sheetOffset, sheetStops, startsAtLeadingEdge } from './geometry'

const DURATION = 500

export function useSheetScroll(scroller: Ref<HTMLElement | null>, context: SheetContext) {
  const layout = shallowRef({ viewport: 0, initial: 0, stops: [0] })
  const reveal = shallowRef(0)
  const moving = shallowRef(false)
  const dragging = shallowRef(false)
  const vertical = computed(() => isVerticalSheet(context.placement.value))
  const leading = computed(() => startsAtLeadingEdge(context.placement.value))
  const inset = computed(() => context.isDetached.value ? 8 : 0)
  const maximum = computed(() => layout.value.stops.at(-1) ?? 0)
  const expanded = computed(() => reveal.value >= maximum.value - 1)
  const fade = computed(() => sheetFade(reveal.value, layout.value.stops))
  const panel = () => scroller.value?.querySelector<HTMLElement>('[data-slot="sheet-content"]')
  const dialog = () => scroller.value?.querySelector<HTMLElement>('[data-slot="sheet-dialog"]')
  let frame = 0
  let idleTimer: ReturnType<typeof setTimeout> | undefined

  const axisProperty = computed(() => vertical.value ? 'top' : 'left')
  const trackStyle = computed(() => ({
    [vertical.value ? 'height' : 'width']: `${layout.value.viewport + maximum.value}px`,
    '--sheet-panel-position': `${leading.value ? inset.value : layout.value.viewport}px`,
  }))
  const markers = computed(() => (context.isDismissable.value ? [0, ...layout.value.stops] : layout.value.stops)
    .map((point) => sheetOffset(point, maximum.value, leading.value)))

  function measure() {
    const viewport = scroller.value
    const content = panel()
    if (!viewport || !content) return
    const { offsetHeight, offsetWidth } = content
    const extent = vertical.value ? offsetHeight : offsetWidth
    const sizes = [...content.querySelectorAll<HTMLElement>('[data-sheet-size-probe]')].map((probe) =>
      vertical.value ? probe.offsetHeight : probe.offsetWidth)
    const stops = sheetStops(sizes, extent, inset.value)
    layout.value = {
      viewport: vertical.value ? viewport.clientHeight : viewport.clientWidth,
      stops,
      initial: sizes.find((size) => size > 0 && size < extent) ?? stops.at(-1) ?? 0,
    }
  }

  function writeReveal(value: number) {
    const viewport = scroller.value
    if (!viewport) return
    const next = Math.max(0, Math.min(maximum.value, value))
    const offset = sheetOffset(next, maximum.value, leading.value)
    if (vertical.value) viewport.scrollTop = offset
    else viewport.scrollLeft = offset
    reveal.value = next
  }

  function cancel() {
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    moving.value = false
    clearTimeout(idleTimer)
  }

  function animateTo(target: number, done?: () => void) {
    cancel()
    const start = reveal.value
    if (Math.abs(target - start) < 0.5 || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      writeReveal(target)
      done?.()
      return
    }

    moving.value = true
    const clock = performance.now()
    const step = (time: number) => {
      const progress = Math.min(1, Math.max(0, (time - clock) / DURATION))
      writeReveal(progress === 1 ? target : start + (target - start) * sheetEase(progress))
      if (progress < 1) frame = requestAnimationFrame(step)
      else {
        frame = 0
        moving.value = false
        done?.()
      }
    }
    frame = requestAnimationFrame(step)
  }

  function onScrollEnd() {
    if (moving.value || dragging.value || !context.isOpen.value || maximum.value <= 0 || reveal.value > 1) return
    if (context.isDismissable.value) context.close()
    else animateTo(layout.value.stops[0] ?? 0)
  }

  function onScroll() {
    const viewport = scroller.value
    if (!viewport || moving.value || dragging.value) return
    const offset = vertical.value ? viewport.scrollTop : viewport.scrollLeft
    reveal.value = sheetOffset(offset, maximum.value, leading.value)
    if (!('onscrollend' in viewport)) {
      clearTimeout(idleTimer)
      idleTimer = setTimeout(onScrollEnd, 100)
    }
  }

  onBeforeUnmount(cancel)

  return {
    animateTo, axisProperty, cancel, dialog, dragging, expanded, fade, layout, markers,
    maximum, measure, moving, onScroll, onScrollEnd, panel, reveal, trackStyle, vertical, writeReveal,
  }
}

export type SheetScroll = ReturnType<typeof useSheetScroll>
