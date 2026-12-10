import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { tagGroupVariants } from '@rysinal/heroui-vue-styles'
import type {
  CollectionKey,
  UseCollectionNavigationReturn,
} from '../../composables/useCollectionNavigation'

export type TagGroupKey = string | number
export type TagGroupSelectionMode = 'none' | 'single' | 'multiple'

/** The navigation surface each tag needs; subset of the composable return. */
export type TagGroupNavigation = Pick<
  UseCollectionNavigationReturn,
  | 'activeKey'
  | 'focusActive'
  | 'isActive'
  | 'onKeydown'
  | 'register'
  | 'reset'
  | 'setActive'
  | 'unregister'
>

export interface TagGroupContext {
  slots: ComputedRef<ReturnType<typeof tagGroupVariants>>
  disabledKeySet: ComputedRef<Set<TagGroupKey>>
  isDisabled: ComputedRef<boolean | undefined>
  isInvalid: ComputedRef<boolean | undefined>
  selectedKeySet: ComputedRef<Set<TagGroupKey>>
  selectionMode: ComputedRef<TagGroupSelectionMode>
  size: ComputedRef<'sm' | 'md' | 'lg'>
  variant: ComputedRef<'default' | 'surface'>
  /** True once at least one rendered tag carries a remove button. */
  hasRemovable: ComputedRef<boolean>
  /** A tag list behaves as a listbox when selectable or removable. */
  isNavigable: ComputedRef<boolean>
  /** id of the group label, wired to the listbox via aria-labelledby. */
  labelId: ComputedRef<string | undefined>
  descriptionId: Ref<string | undefined>
  errorId: Ref<string | undefined>
  /** Roving-tabindex model shared across all visible tags. */
  navigation: TagGroupNavigation
  addRemovable: (navigationKey: string) => void
  removeRemovable: (navigationKey: string) => void
  isRemovable: (navigationKey: string) => boolean
  trackNavigationKey: (key: CollectionKey) => void
  untrackNavigationKey: (key: CollectionKey) => void
  removeAndRefocus: (navigationKey: CollectionKey, key: TagGroupKey) => void
  removeKey: (key: TagGroupKey) => void
  toggleKey: (key: TagGroupKey) => void
}

export const TAG_GROUP_CONTEXT_KEY: InjectionKey<TagGroupContext> = Symbol('TagGroupContext')
