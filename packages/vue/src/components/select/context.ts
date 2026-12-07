import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { selectVariants } from '@rysinal/heroui-vue-styles'
import type { UseCollectionNavigationReturn } from '../../composables/useCollectionNavigation'

export type SelectKey = string | number
export type SelectSelectionMode = 'single' | 'multiple'

export interface SelectItemRecord {
  key: SelectKey
  textValue: string
}

export interface SelectContext {
  clearSelection?: () => void
  disabledKeySet: ComputedRef<Set<SelectKey>>
  hasSelection: ComputedRef<boolean>
  initialHighlight?: boolean
  isDisabled: ComputedRef<boolean | undefined>
  isInvalid: ComputedRef<boolean | undefined>
  isOpen: ComputedRef<boolean>
  isRequired: ComputedRef<boolean | undefined>
  labelId?: Ref<string | undefined>
  openingFocus?: Ref<'first' | 'last'>
  placeholder: ComputedRef<string>
  selectedItems: ComputedRef<SelectItemRecord[]>
  selectedKeys: ComputedRef<SelectKey[]>
  selectedKeySet: ComputedRef<Set<SelectKey>>
  selectionMode: ComputedRef<SelectSelectionMode>
  slots: ComputedRef<ReturnType<typeof selectVariants>>
  triggerElement: Ref<HTMLElement | null>
  close: () => void
  hasClearButton?: () => boolean
  registerClearButton?: () => () => void
  registerItem: (item: SelectItemRecord) => void
  setOpen: (nextOpen: boolean) => void
  setSelectedKeys: (keys: SelectKey[]) => void
  setTriggerElement: (element: HTMLElement | null) => void
  unregisterItem: (key: SelectKey) => void
  /**
   * Set by ComboBox, which filters the list as the user types. Items ask
   * whether they still match; Select leaves it undefined and shows everything.
   */
  matchesFilter?: (textValue: string) => boolean
  /**
   * ComboBox owns keyboard navigation (focus stays on its input and moves an
   * aria-activedescendant). When present, the inner ListBox defers to this
   * instead of its own roving model.
   */
  collectionNavigation?: UseCollectionNavigationReturn
  /**
   * The listbox element's id, shared so a combobox input can point
   * aria-controls at it. Set by the root; the ListBox part renders it.
   */
  listboxId?: string
}

export const SELECT_CONTEXT_KEY: InjectionKey<SelectContext> = Symbol('SelectContext')

export interface SelectFieldContext {
  descriptionId: Ref<string | undefined>
  errorId: Ref<string | undefined>
  labelId: Ref<string | undefined>
  triggerId: Ref<string>
  valueId: Ref<string>
  validationMessage?: ComputedRef<string>
}

export const SELECT_FIELD_CONTEXT_KEY: InjectionKey<SelectFieldContext | null> = Symbol('SelectFieldContext')
export const SELECT_TRIGGER_DISABLED_KEY: InjectionKey<ComputedRef<boolean | undefined>> = Symbol('SelectTriggerDisabled')
