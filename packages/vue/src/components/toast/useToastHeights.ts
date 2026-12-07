import { shallowRef, watch, type Ref } from 'vue'

export function useToastHeights(region: Ref<HTMLElement | null>) {
  const heights = shallowRef(new Map<string, number>())

  function measure() {
    const next = new Map<string, number>()
    for (const item of region.value?.querySelectorAll<HTMLElement>('[data-toast-key]:not(.toast-stack-leave-active)') ?? []) {
      const key = item.dataset.toastKey
      if (!key) continue

      // Collapsed toasts use the front toast's height. Measure their own content
      // without triggering a height transition or publishing the temporary style.
      const { height, transition } = item.style
      item.style.transition = 'none'
      item.style.height = 'auto'
      next.set(key, item.offsetHeight)
      item.style.height = height
      item.style.transition = transition
    }
    if (next.size !== heights.value.size || [...next].some(([key, value]) => heights.value.get(key) !== value)) {
      heights.value = next
    }
  }

  watch(region, (el, _, onCleanup) => {
    if (!el) return
    let frame: number | undefined
    const schedule = () => {
      if (frame !== undefined) return
      frame = requestAnimationFrame(() => { frame = undefined; measure() })
    }
    const content = new MutationObserver(schedule)
    content.observe(el, { attributes: true, attributeFilter: ['class'], characterData: true, childList: true, subtree: true })
    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(schedule)
    resize?.observe(el)
    schedule()
    onCleanup(() => {
      content.disconnect()
      resize?.disconnect()
      if (frame !== undefined) cancelAnimationFrame(frame)
    })
  }, { flush: 'post' })

  return heights
}
