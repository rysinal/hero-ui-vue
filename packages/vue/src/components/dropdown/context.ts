import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { dropdownVariants } from '@rysinal/heroui-vue-styles'

export type DropdownKey = string | number
export type DropdownSelectionMode = 'none' | 'single' | 'multiple'

export interface DropdownMenuSelection {
  selectionMode?: DropdownSelectionMode
  selectedKeys?: DropdownKey[]
  defaultSelectedKeys?: DropdownKey[]
  onSelectionChange?: (keys: DropdownKey[]) => void
}

export interface DropdownSelectionState {
  selectionMode: ComputedRef<DropdownSelectionMode>
  selectedKeys: ComputedRef<DropdownKey[]>
  toggleKey: (key: DropdownKey) => void
}

export interface DropdownContextValue extends DropdownSelectionState {
  slots: ComputedRef<ReturnType<typeof dropdownVariants>>
  isLongPress: ComputedRef<boolean>
  longPressFocus: Ref<'first' | 'last' | null>
  openLongPress: (focus: 'first' | 'last') => void
  /** Lets Dropdown.Menu declare the selection, as React does. */
  adoptMenuSelection: (selection: DropdownMenuSelection) => void
  reportAction: (key: DropdownKey | undefined) => void
}

export const DROPDOWN_CONTEXT_KEY: InjectionKey<DropdownContextValue> =
  Symbol('HeroUIDropdownContext')

export const DROPDOWN_SECTION_SELECTION_KEY: InjectionKey<ComputedRef<DropdownSelectionState | null> | null> =
  Symbol('HeroUIDropdownSectionSelection')
export const DROPDOWN_MENU_ACTION_KEY: InjectionKey<(key: DropdownKey | undefined) => void> =
  Symbol('HeroUIDropdownMenuAction')

export function toggleDropdownKey(
  current: DropdownKey[],
  key: DropdownKey,
  mode: DropdownSelectionMode,
  disallowEmpty: boolean,
) {
  if (mode === 'none') return current
  if (mode === 'single') return current.includes(key) ? disallowEmpty ? current : [] : [key]
  if (current.includes(key)) {
    if (disallowEmpty && current.length === 1) return current
    return current.filter((item) => item !== key)
  }
  return [...current, key]
}

/** Set inside a SubmenuTrigger so the item knows to show its chevron. */
export const DROPDOWN_SUBMENU_KEY: InjectionKey<boolean> = Symbol('HeroUIDropdownSubmenu')
