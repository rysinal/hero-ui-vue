// Dropdown carries the dot-notation parts (Dropdown.Item, ...)
// while every part stays available as a flat export below.
export { DropdownNamespace as Dropdown } from './namespace'
export { default as DropdownRoot } from './Dropdown.vue'
export { default as DropdownItem } from './DropdownItem.vue'
export { default as DropdownItemIndicator } from '../menu/MenuItemIndicator.vue'
export { default as DropdownMenu } from './DropdownMenu.vue'
export { default as DropdownPopover } from './DropdownPopover.vue'
export { default as DropdownSection } from './DropdownSection.vue'
export { default as DropdownSubmenuIndicator } from '../menu/MenuItemSubmenuIndicator.vue'
export { default as DropdownSubmenuTrigger } from './DropdownSubmenuTrigger.vue'
export { default as DropdownTrigger } from './DropdownTrigger.vue'
export type { DropdownKey, DropdownSelectionMode } from './context'
