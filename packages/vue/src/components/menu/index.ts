import MenuRoot from './Menu.vue'
import MenuItemRoot from './MenuItem.vue'
import MenuItemIndicator from './MenuItemIndicator.vue'
import MenuItemSubmenuIndicator from './MenuItemSubmenuIndicator.vue'
import MenuSection from './MenuSection.vue'

type MenuItemCompound = typeof MenuItemRoot & {
  Root: typeof MenuItemRoot
  Indicator: typeof MenuItemIndicator
  SubmenuIndicator: typeof MenuItemSubmenuIndicator
}

type MenuCompound = typeof MenuRoot & {
  Root: typeof MenuRoot
  Item: MenuItemCompound
  ItemIndicator: typeof MenuItemIndicator
  Section: typeof MenuSection
}

export const MenuItem: MenuItemCompound = Object.assign(MenuItemRoot, {
  Root: MenuItemRoot,
  Indicator: MenuItemIndicator,
  SubmenuIndicator: MenuItemSubmenuIndicator,
})

export const Menu: MenuCompound = Object.assign(MenuRoot, {
  Root: MenuRoot,
  Item: MenuItem,
  ItemIndicator: MenuItemIndicator,
  Section: MenuSection,
})

export { MenuRoot, MenuItemRoot, MenuItemIndicator, MenuItemSubmenuIndicator, MenuSection, MenuSection as MenuSectionRoot }
export type { MenuItemProps, MenuItemState, MenuKey, MenuProps, MenuSectionProps, MenuSelection, MenuSelectionMode } from './types'
export type { MenuItemIndicatorProps, MenuItemSubmenuIndicatorProps } from './types'
export type { MenuProps as MenuRootProps, MenuItemProps as MenuItemRootProps, MenuSectionProps as MenuSectionRootProps } from './types'
export { menuVariants, menuItemVariants, menuSectionVariants } from '@rysinal/heroui-vue-styles'
export type { MenuVariants, MenuItemVariants, MenuSectionVariants } from '@rysinal/heroui-vue-styles'
