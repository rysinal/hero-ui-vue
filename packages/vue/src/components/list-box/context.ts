import type { ComputedRef, InjectionKey } from 'vue'
import type { UseCollectionNavigationReturn } from '../../composables/useCollectionNavigation'

export type ListBoxKey = string | number
export type ListBoxSelectionMode = 'none' | 'single' | 'multiple'

/** The navigation surface each option needs; subset of the composable return. */
export type ListBoxNavigation = Pick<
  UseCollectionNavigationReturn,
  'activeKey' | 'isActive' | 'onKeydown' | 'register' | 'unregister'
>

export interface ListBoxContext {
  disabledKeySet: ComputedRef<Set<ListBoxKey>>
  isDisabled: ComputedRef<boolean | undefined>
  selectedKeySet: ComputedRef<Set<ListBoxKey>>
  selectionMode: ComputedRef<ListBoxSelectionMode>
  variant: ComputedRef<'default' | 'danger'>
  actionKey: (key: ListBoxKey) => void
  toggleKey: (key: ListBoxKey) => void
  /** Roving-tabindex model shared across all visible options. */
  navigation: ListBoxNavigation
}

export interface ListBoxItemContext {
  isDisabled: ComputedRef<boolean | undefined>
  isSelected: ComputedRef<boolean | undefined>
}

export const LIST_BOX_CONTEXT_KEY: InjectionKey<ListBoxContext> = Symbol('ListBoxContext')
export const LIST_BOX_ITEM_CONTEXT_KEY: InjectionKey<ListBoxItemContext> =
  Symbol('ListBoxItemContext')
