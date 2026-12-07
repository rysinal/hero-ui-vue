import { computed, shallowRef } from 'vue'
import type { MenuKey, MenuSelection, MenuSelectionProps } from './types'

const toSelection = (keys?: Iterable<MenuKey> | 'all'): MenuSelection =>
  keys === 'all' ? 'all' : new Set(keys)

function rangeBetween(keys: MenuKey[], from: MenuKey, to: MenuKey) {
  const a = keys.indexOf(from)
  const b = keys.indexOf(to)
  return a < 0 || b < 0 ? [] : keys.slice(Math.min(a, b), Math.max(a, b) + 1)
}

export function useMenuSelection(
  props: MenuSelectionProps,
  change: (keys: MenuSelection) => void,
  enabledKeys: () => MenuKey[],
) {
  const internal = shallowRef(toSelection(props.defaultSelectedKeys))
  const mode = computed(() => props.selectionMode ?? 'none')
  const selectedKeys = computed(() =>
    props.selectedKeys === undefined ? internal.value : toSelection(props.selectedKeys),
  )
  let anchor: MenuKey | undefined
  let rangeEnd: MenuKey | undefined

  const setSelection = (keys: MenuSelection) => {
    if (props.selectedKeys === undefined) internal.value = keys
    change(keys)
  }

  const toggle = (key: MenuKey) => {
    if (mode.value === 'none') return
    const current = new Set(selectedKeys.value === 'all' ? enabledKeys() : selectedKeys.value)
    if (current.has(key)) {
      if (props.disallowEmptySelection && current.size === 1) return
      current.delete(key)
    } else {
      if (mode.value === 'single') current.clear()
      current.add(key)
      anchor = rangeEnd = key
    }
    setSelection(current)
  }

  function extend(key: MenuKey) {
    if (mode.value !== 'multiple') return
    const keys = enabledKeys()
    const from = anchor !== undefined && keys.includes(anchor) && selectedKeys.value !== 'all' ? anchor : key
    const next = new Set(selectedKeys.value === 'all' ? [] : selectedKeys.value)
    // 缩小范围时只替换上一次的范围，保留其他已选项。
    for (const oldKey of rangeBetween(keys, from, rangeEnd ?? key)) next.delete(oldKey)
    for (const newKey of rangeBetween(keys, from, key)) next.add(newKey)
    anchor = from
    rangeEnd = key
    setSelection(next)
  }

  function selectAll() {
    const current = selectedKeys.value
    if (mode.value !== 'multiple' || current === 'all' || enabledKeys().every((key) => current.has(key))) return
    anchor = rangeEnd = undefined
    setSelection('all')
  }

  return {
    mode,
    selectedKeys,
    isSelected: (key: MenuKey, isDisabled: boolean) => mode.value !== 'none'
      && (selectedKeys.value === 'all' ? !isDisabled : selectedKeys.value.has(key)),
    toggle,
    extend,
    selectAll,
  }
}
