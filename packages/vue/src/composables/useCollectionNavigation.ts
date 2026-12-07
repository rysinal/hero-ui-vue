import {
  computed,
  getCurrentInstance,
  onBeforeUnmount,
  ref,
  shallowRef,
  toValue,
  type ComputedRef,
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

export interface VirtualCollection {
  items: () => ReadonlyMap<CollectionKey, Omit<RegisteredItem, 'el'>>
  reveal: (key: CollectionKey) => void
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
  typeaheadTimeout?: number
}

export interface UseCollectionNavigationReturn {
  activeKey: Ref<CollectionKey | undefined>
  registeredItems: ComputedRef<ReadonlyMap<CollectionKey, RegisteredItem>>
  /** Register in onMounted and unregister in onBeforeUnmount. */
  register: (key: CollectionKey, item: RegisteredItem) => void
  unregister: (key: CollectionKey) => void
  /** Roving tabindex predicate: only the active item is in the tab order. */
  isActive: (key: CollectionKey) => boolean
  /** The active option's registered element (for aria-activedescendant). */
  activeElement: () => HTMLElement | null
  /** Move the spotlight to a key (skips disabled), focusing its element. */
  setActive: (key: CollectionKey | undefined) => void
  setVirtualCollection: (collection?: VirtualCollection) => void
  /**
   * Container keydown handler. Ignores keys it does not own so the caller can
   * handle Enter/Space/Delete etc. itself.
   */
  onKeydown: (event: KeyboardEvent) => void
  hasTypeahead: () => boolean
  /** Place the spotlight on the default/selected/first enabled item. */
  reset: (fallback?: 'first' | 'last') => void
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
 * Use DOM order so items that reappear after filtering go back to their
 * original places instead of being appended to the keyboard sequence.
 */
export function useCollectionNavigation(
  options: UseCollectionNavigationOptions = {},
): UseCollectionNavigationReturn {
  const items = shallowRef(new Map<CollectionKey, RegisteredItem>())
  const virtual = shallowRef<VirtualCollection>()
  const activeKey = ref<CollectionKey | undefined>(undefined)
  let typeahead = ''
  let typeaheadTimer: ReturnType<typeof setTimeout> | undefined
  let pendingFocus: CollectionKey | undefined

  const orderedItems = () => virtual.value ? [...virtual.value.items()] : [...items.value]
    .sort(([, a], [, b]) => {
      const position = a.el.compareDocumentPosition(b.el)
      if (position & Node.DOCUMENT_POSITION_DISCONNECTED) return 0
      if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1
      if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1
      return 0
    })

  const enabledItems = () =>
    orderedItems().flatMap(
      ([key, item]) => item.isDisabled() ? [] : [{ key, item }],
    )

  const itemFor = (key: CollectionKey) => virtual.value?.items().get(key) ?? items.value.get(key)

  const focusKey = (key: CollectionKey | undefined) => {
    if (key == null) return
    const item = itemFor(key)
    if (!item || item.isDisabled()) return
    activeKey.value = key

    const el = items.value.get(key)?.el
    if (virtual.value) virtual.value.reveal(key)
    else if (options.activedescendant) el?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
    if (!options.activedescendant && el) el.focus({ preventScroll: Boolean(virtual.value) })
    pendingFocus = !options.activedescendant && !el ? key : undefined
  }

  const setActive = (key: CollectionKey | undefined) => {
    if (key == null) return
    const item = itemFor(key)
    if (item && !item.isDisabled()) activeKey.value = key
  }

  const moveBy = (delta: number) => {
    const enabled = enabledItems()
    if (enabled.length === 0) return
    const keys = enabled.map((entry) => entry.key)
    const index = activeKey.value == null ? -1 : keys.indexOf(activeKey.value)
    let next = index < 0 ? (delta < 0 ? keys.length - 1 : 0) : index + delta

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
    }, options.typeaheadTimeout ?? TYPEAHEAD_TIMEOUT)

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

  const reset = (fallback: 'first' | 'last' = 'first') => {
    const enabled = enabledItems()
    const defaultItem = fallback === 'last' ? enabled.at(-1) : enabled[0]
    if (!defaultItem) return
    const preferred = options.defaultActiveKey?.()
    const target =
      preferred != null && enabled.some((entry) => entry.key === preferred)
        ? preferred
        : defaultItem.key
    activeKey.value = target
  }

  const focusActive = () => focusKey(activeKey.value)

  const activeElement = () => {
    const key = activeKey.value
    return key == null ? null : (items.value.get(key)?.el ?? null)
  }

  const clear = () => {
    pendingFocus = undefined
    activeKey.value = undefined
  }

  const register = (key: CollectionKey, item: RegisteredItem) => {
    const next = new Map(items.value)
    next.set(key, item)
    items.value = next
    if (key === pendingFocus && activeKey.value === key) {
      pendingFocus = undefined
      item.el.focus({ preventScroll: true })
    }
  }

  const unregister = (key: CollectionKey) => {
    if (!items.value.has(key)) return
    const next = new Map(items.value)
    next.delete(key)
    items.value = next
    if (activeKey.value === key && !virtual.value?.items().has(key)) clear()
  }

  // Tolerate being called outside a component setup (unit tests, plain usage);
  // the type-ahead timer also clears itself when it fires.
  if (getCurrentInstance()) onBeforeUnmount(() => clearTimeout(typeaheadTimer))

  return {
    activeElement,
    activeKey,
    clear,
    focusActive,
    hasTypeahead: () => typeahead.length > 0,
    isActive: (key) => activeKey.value === key,
    onKeydown,
    register,
    registeredItems: computed(() => items.value),
    reset,
    setActive,
    setVirtualCollection: (collection) => { virtual.value = collection },
    unregister,
  }
}
