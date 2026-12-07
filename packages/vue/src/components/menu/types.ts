import type { CollectionKey, RegisteredItem } from '../../composables/useCollectionNavigation'

export type MenuKey = CollectionKey
export type MenuSelectionMode = 'none' | 'single' | 'multiple'
export type MenuSelection = Set<MenuKey> | 'all'

export interface MenuSelectionProps {
  selectionMode?: MenuSelectionMode
  selectedKeys?: Iterable<MenuKey> | 'all'
  defaultSelectedKeys?: Iterable<MenuKey> | 'all'
  disallowEmptySelection?: boolean
}

export interface MenuProps<T extends object = object> extends MenuSelectionProps {
  autoFocus?: boolean | 'first' | 'last'
  class?: string
  disabledKeys?: Iterable<MenuKey>
  items?: Iterable<T>
  shouldCloseOnSelect?: boolean
  shouldFocusWrap?: boolean
}

export interface MenuSectionProps<T extends object = object> extends MenuSelectionProps {
  class?: string
  items?: Iterable<T>
  shouldCloseOnSelect?: boolean
}

export interface MenuItemProps {
  class?: string
  href?: string
  id?: MenuKey
  isDisabled?: boolean
  shouldCloseOnSelect?: boolean
  textValue?: string
  value?: object
  variant?: 'default' | 'danger'
}

export interface MenuItemSubmenuIndicatorProps {
  as?: string
  asChild?: boolean
  class?: string
}

export interface MenuItemIndicatorProps extends MenuItemSubmenuIndicatorProps {
  type?: 'checkmark' | 'dot'
}

export interface MenuItemState {
  hasSubmenu: boolean
  isDisabled: boolean
  isFocused: boolean
  isFocusVisible: boolean
  isHovered: boolean
  isOpen: boolean
  isPressed: boolean
  isSelected: boolean
  selectionMode: MenuSelectionMode
}

export function menuCollectionKey(entry: object, index: number): MenuKey {
  const key = 'id' in entry ? entry.id : 'key' in entry ? entry.key : undefined
  return typeof key === 'string' || typeof key === 'number' ? key : index
}

export function enabledMenuKeys(items: ReadonlyMap<MenuKey, RegisteredItem>, section?: HTMLElement) {
  return [...items]
    .filter(([, item]) => !item.isDisabled() && (!section || section.contains(item.el)))
    .sort(([, a], [, b]) => a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)
    .map(([key]) => key)
}
