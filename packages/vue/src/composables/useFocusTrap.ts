import { nextTick, onBeforeUnmount, type Ref } from 'vue'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',')

export interface UseFocusTrapOptions {
  /** Element the trap bounds. Usually the overlay/backdrop root. */
  container: Ref<HTMLElement | null>
  /** Lock background scroll while active. Defaults to true. */
  lockScroll?: boolean
}

export interface UseFocusTrapReturn {
  /** Begin trapping: focuses `initial` (or the first focusable/container) and locks scroll. */
  activate: (initial?: HTMLElement | null) => Promise<void>
  /** Release the scroll lock. Listener cleanup happens on unmount/deactivate. */
  deactivate: () => void
  /** The Tab/Shift-Tab wrap handler, for attaching to the container. */
  onKeydown: (event: KeyboardEvent) => void
}

/**
 * Modal focus trap shared by the overlays: keeps Tab within the container and
 * freezes the page behind it. Returns the keydown handler so callers can combine
 * it with their own (Escape, etc.). Works with portals because it walks the
 * live container each time rather than caching its elements.
 */
export function useFocusTrap({ container, lockScroll = true }: UseFocusTrapOptions): UseFocusTrapReturn {
  let scrollLocked = false

  const focusableElements = (): HTMLElement[] => {
    const root = container.value
    if (!root) return []
    return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((element) => {
      if (element.hasAttribute('disabled')) return false
      if (element.getAttribute('aria-hidden') === 'true') return false
      // offsetParent is null both for display:none AND for position:fixed, and is
      // always null in jsdom, so test the computed style instead.
      const style = window.getComputedStyle(element)
      return style.display !== 'none' && style.visibility !== 'hidden'
    })
  }

  const lockBodyScroll = () => {
    if (!lockScroll || scrollLocked) return
    const { body, documentElement } = document
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`
    scrollLocked = true
  }

  const unlockBodyScroll = () => {
    if (!scrollLocked) return
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
    scrollLocked = false
  }

  const onKeydown = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return
    const elements = focusableElements()
    if (elements.length === 0) {
      event.preventDefault()
      container.value?.focus()
      return
    }

    const first = elements[0]
    const last = elements[elements.length - 1]
    if (!first || !last) return
    const active = document.activeElement

    if (event.shiftKey && (active === first || !container.value?.contains(active))) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const activate = async (initial?: HTMLElement | null) => {
    lockBodyScroll()
    await nextTick()
    const target = initial ?? focusableElements()[0] ?? container.value
    target?.focus({ preventScroll: true })
  }

  const deactivate = () => {
    unlockBodyScroll()
  }

  onBeforeUnmount(unlockBodyScroll)

  return { activate, deactivate, onKeydown }
}
