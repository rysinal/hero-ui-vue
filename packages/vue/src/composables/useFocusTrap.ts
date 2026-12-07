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
  activate: (initial?: HTMLElement | null | (() => HTMLElement | null | undefined)) => Promise<void>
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
  let active = false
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

  const activate: UseFocusTrapReturn['activate'] = async (initial) => {
    active = true
    lockBodyScroll()
    await nextTick()
    if (!active) return
    const element = typeof initial === 'function' ? initial() : initial
    const target = element ?? focusableElements()[0] ?? container.value
    target?.focus({ preventScroll: true })
  }

  const deactivate = () => {
    active = false
    unlockBodyScroll()
  }

  onBeforeUnmount(deactivate)

  return { activate, deactivate, onKeydown }
}

/** Remembers the inert/aria-hidden a node had, so it can be restored exactly. */
const previousState = new WeakMap<
  HTMLElement,
  { inert: boolean; ariaHidden: string | null }
>()

/**
 * Hide everything outside an overlay from assistive tech and the tab order.
 *
 * `aria-modal` alone does not remove the background from the accessibility tree
 * in most screen-reader/browser combinations, so the virtual cursor can still
 * wander behind a dialog. Walks up to the overlay's top-level ancestor under
 * <body> and marks every sibling `inert` (+ `aria-hidden` for older AT), which
 * also takes them out of the tab order.
 *
 * Call `setOutsideInert(container, false)` to restore. Restoration is exact:
 * pre-existing inert/aria-hidden values are preserved.
 */
export function setOutsideInert(
  container: HTMLElement | null | undefined,
  enabled: boolean,
): void {
  if (typeof document === 'undefined' || !container || !container.isConnected) return
  const { body } = document

  // The overlay may be nested (portal wrapper); hide its top-level sibling set.
  let branch: HTMLElement = container
  while (branch.parentElement && branch.parentElement !== body) {
    branch = branch.parentElement
  }
  if (branch.parentElement !== body) return

  const siblings = [...body.children].filter(
    (node): node is HTMLElement => node !== branch && node instanceof HTMLElement,
  )

  if (enabled) {
    siblings.forEach((node) => {
      if (!previousState.has(node)) {
        previousState.set(node, {
          ariaHidden: node.getAttribute('aria-hidden'),
          inert: node.hasAttribute('inert'),
        })
      }
      node.setAttribute('inert', '')
      node.setAttribute('aria-hidden', 'true')
    })
    return
  }

  siblings.forEach((node) => {
    const previous = previousState.get(node)
    if (!previous) return
    previousState.delete(node)

    if (!previous.inert) node.removeAttribute('inert')
    if (previous.ariaHidden === null) node.removeAttribute('aria-hidden')
    else node.setAttribute('aria-hidden', previous.ariaHidden)
  })
}
