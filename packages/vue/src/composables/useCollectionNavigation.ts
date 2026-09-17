import {
  getCurrentInstance,
  onBeforeUnmount,
  ref,
  shallowRef,
  toValue,
  type MaybeRefOrGetter,
  type Ref,
} from 'vue'

export type CollectionKey = string | number

export interface RegisteredItem {
  /** The focusable element roving moves between. */
  el: HTMLElement
  /** Disabled items are skipped and never activated. */
  isDisabled: () => boolean
  /** Text used by type-ahead. */
  textValue: () => string
}

export interface UseCollectionNavigationOptions {
  /**
   * Items per row for a 2-D grid (ColorArea/Swatch grid). 1 means a plain
   * vertical list: ArrowLeft/Right behave like ArrowUp/Down.
   */
  columnCount?: MaybeRefOrGetter<number>
  /** Whether movement wraps from the last item back to the first. */
  loop?: MaybeRefOrGetter<boolean>
  /** The key to place the roving spotlight on when reset() is called. */
  defaultActiveKey?: () => CollectionKey | undefined
  /**
   * Combobox/activedescendant mode: movement updates the spotlight but never
   * moves DOM focus — focus stays on the owning input and it points at the
   * active option via aria-activedescendant. Type-ahead is also off there,
   * because typing filters the list rather than jumping.
   */
  activedescendant?: boolean
  /** When false (combobox) printable characters do not run type-ahead. */
  enableTypeahead?: boolean
}

export interface UseCollectionNavigationReturn {
  activeKey: Ref<CollectionKey | undefined>
  /** Register in onMounted and unregister in onBeforeUnmount. */
  register: (key: CollectionKey, item: RegisteredItem) => void
  unregister: (key: CollectionKey) => void
  /** Roving tabindex predicate: only the active item is in the tab order. */
  isActive: (key: CollectionKey) => boolean
  /** The active option's registered element (for aria-activedescendant). */
  activeElement: () => HTMLElement | null
  /** Move the spotlight to a key (skips disabled), focusing its element. */
  setActive: (key: CollectionKey | undefined) => void
  /**
   * Container keydown handler. Ignores keys it does not own so the caller can
   * handle Enter/Space/Delete etc. itself.
   */
  onKeydown: (event: KeyboardEvent) => void
  /** Place the spotlight on the default/selected/first enabled item. */
  reset: () => void
  /** Move DOM focus onto whichever item currently holds the spotlight. */
  focusActive: () => void
  /** Clear the spotlight (e.g. when the popup closes). */
  clear: () => void
}

const TYPEAHEAD_TIMEOUT = 500
const PAGE_STEP = 10

/**
 * Roving-tabindex collection keyboard model shared by ListBox, TagGroup and the
 * colour grids: one tab stop for the whole widget, Arrow/Home/End movement that
 * skips disabled options, and letter type-ahead.
 *
 * Registration order is DOM order — items register on mount (document order)
 * and filtering removes them from the DOM, which unregisters them, so the
 * ordered list always reflects what is currently visible.
 */
export function useCollectionNavigation(
  options: UseCollectionNavigationOptions = {},
): UseCollectionNavigationReturn {
  const items = shallowRef(new Map<CollectionKey, RegisteredItem>())
  const activeKey = ref<CollectionKey | undefined>(undefined)
  let typeahead = ''
  let typeaheadTimer: ReturnType<typeof setTimeout> | undefined

  const orderedKeys = (): CollectionKey[] => [...items.value.keys()]

  const enabledItems = () =>
    orderedKeys()
      .map((key) => ({ key, item: items.value.get(key)! }))
      .filter(({ item }) => item && !item.isDisabled())

  const focusKey = (key: CollectionKey | undefined) => {
    if (key == null) return
    const item = items.value.get(key)
    if (item && !item.isDisabled()) {
      activeKey.value = key
      // In activedescendant mode DOM focus must stay on the owning input.
      if (!options.activedescendant) item.el.focus()
    }
  }

  const setActive = (key: CollectionKey | undefined) => {
    if (key == null) return
    const item = items.value.get(key)
    if (item && !item.isDisabled()) activeKey.value = key
  }

  const moveBy = (delta: number) => {
    const enabled = enabledItems()
    if (enabled.length === 0) return
    const keys = enabled.map((entry) => entry.key)
    const index = activeKey.value == null ? -1 : keys.indexOf(activeKey.value)
    let next = index + delta

    if (toValue(options.loop) ?? true) {
      next = (next + keys.length) % keys.length
    } else {
      next = Math.min(Math.max(next, 0), keys.length - 1)
    }

    focusKey(keys[next])
  }

  const first = () => focusKey(enabledItems()[0]?.key)
  const last = () => focusKey(enabledItems().at(-1)?.key)

  const page = (delta: number) => {
    const enabled = enabledItems()
    if (enabled.length === 0) return
    const keys = enabled.map((entry) => entry.key)
    const index = activeKey.value == null ? 0 : Math.max(0, keys.indexOf(activeKey.value))
    const target = Math.min(Math.max(index + delta, 0), keys.length - 1)
    focusKey(keys[target])
  }

  const runTypeahead = (char: string) => {
    clearTimeout(typeaheadTimer)
    typeahead += char.toLowerCase()
    typeaheadTimer = setTimeout(() => {
      typeahead = ''
    }, TYPEAHEAD_TIMEOUT)

    const enabled = enabledItems()
    const startAt = activeKey.value == null ? 0 : enabled.findIndex((e) => e.key === activeKey.value) + 1
    const ordered = [...enabled.slice(startAt), ...enabled.slice(0, startAt)]
    const match = ordered.find(({ item }) => item.textValue().toLowerCase().startsWith(typeahead))
    if (match) focusKey(match.key)
  }

  const onKeydown = (event: KeyboardEvent) => {
    const columns = Math.max(1, toValue(options.columnCount) ?? 1)
    const isGrid = columns > 1

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        moveBy(isGrid ? columns : 1)
        break
      case 'ArrowUp':
        event.preventDefault()
        moveBy(isGrid ? -columns : -1)
        break
      case 'ArrowRight':
        // A 1-D list moves along its single axis on all four arrows; a grid
        // steps across columns horizontally.
        event.preventDefault()
        moveBy(1)
        break
      case 'ArrowLeft':
        event.preventDefault()
        moveBy(-1)
        break
      case 'Home':
        event.preventDefault()
        first()
        break
      case 'End':
        event.preventDefault()
        last()
        break
      case 'PageUp':
        event.preventDefault()
        page(-PAGE_STEP)
        break
      case 'PageDown':
        event.preventDefault()
        page(PAGE_STEP)
        break
      default:
        // Type-ahead is off in a combobox, where typing filters the list.
        if (
          options.enableTypeahead !== false &&
          event.key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          event.preventDefault()
          runTypeahead(event.key)
        }
    }
  }

  const reset = () => {
    const enabled = enabledItems()
    const firstEnabled = enabled[0]
    if (!firstEnabled) return
    const preferred = options.defaultActiveKey?.()
    const target =
      preferred != null && enabled.some((entry) => entry.key === preferred)
        ? preferred
        : firstEnabled.key
    activeKey.value = target
  }

  const focusActive = () => focusKey(activeKey.value)

  const activeElement = () => {
    const key = activeKey.value
    return key == null ? null : (items.value.get(key)?.el ?? null)
  }

  const clear = () => {
    activeKey.value = undefined
  }

  const register = (key: CollectionKey, item: RegisteredItem) => {
    const next = new Map(items.value)
    next.set(key, item)
    items.value = next
  }

  const unregister = (key: CollectionKey) => {
    if (!items.value.has(key)) return
    const next = new Map(items.value)
    next.delete(key)
    items.value = next
    if (activeKey.value === key) activeKey.value = undefined
  }

  // Tolerate being called outside a component setup (unit tests, plain usage);
  // the type-ahead timer also clears itself when it fires.
  if (getCurrentInstance()) onBeforeUnmount(() => clearTimeout(typeaheadTimer))

  return {
    activeElement,
    activeKey,
    clear,
    focusActive,
    isActive: (key) => activeKey.value === key,
    onKeydown,
    register,
    reset,
    setActive,
    unregister,
  }
}
