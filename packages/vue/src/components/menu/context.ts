import type { ComputedRef, InjectionKey } from 'vue'
import type { menuItemVariants } from '@rysinal/heroui-vue-styles'
import type { UseCollectionNavigationReturn } from '../../composables/useCollectionNavigation'
import type { MenuItemState, MenuKey } from './types'
import type { useMenuSelection } from './useMenuSelection'

interface MenuContext {
  navigation: UseCollectionNavigationReturn
  disabledKeys: ComputedRef<Set<MenuKey>>
  reportAction: (key: MenuKey, value?: object) => void
  close: () => void
}

export interface MenuItemContext {
  slots: ComputedRef<ReturnType<typeof menuItemVariants>>
  isSelected: ComputedRef<boolean>
  hasSubmenu: ComputedRef<boolean>
  state?: ComputedRef<MenuItemState>
}

export const MENU_CONTEXT_KEY: InjectionKey<MenuContext> = Symbol('HeroUIMenu')
export const MENU_ITEM_CONTEXT_KEY: InjectionKey<MenuItemContext> = Symbol('HeroUIMenuItem')
export const MENU_SELECTION_KEY: InjectionKey<ComputedRef<ReturnType<typeof useMenuSelection> | undefined>> =
  Symbol('HeroUIMenuSelection')
export const MENU_CLOSE_ON_SELECT_KEY: InjectionKey<ComputedRef<boolean | undefined>> =
  Symbol('HeroUIMenuCloseOnSelect')
