import type { ComputedRef, InjectionKey, ShallowRef } from 'vue'
import type { comboBoxVariants } from '@rysinal/heroui-vue-styles'

export type ComboBoxKey = string | number
export type ComboBoxSelection = ComboBoxKey | ComboBoxKey[] | null

export interface ComboBoxValidationValue {
  inputValue: string
  selectedKey: ComboBoxKey | null
  selectedKeys: ComboBoxKey[]
}

export type ComboBoxValidate = (value: ComboBoxValidationValue) => string | string[] | boolean | null | undefined

export interface ComboBoxContextValue {
  slots: ComputedRef<ReturnType<typeof comboBoxVariants>>
  isOpen: ComputedRef<boolean>
  setOpen: (open: boolean) => void
  inputValue: ComputedRef<string>
  setInputValue: (value: string) => void
  isDisabled: ComputedRef<boolean | undefined>
  isReadOnly: ComputedRef<boolean>
  isRequired: ComputedRef<boolean | undefined>
  isInvalid: ComputedRef<boolean | undefined>
  placeholder: ComputedRef<string | undefined>
  variant: ComputedRef<'primary' | 'secondary' | undefined>
  inputElement: ShallowRef<HTMLInputElement | null>
  describedBy: ComputedRef<string | undefined>
  validationAttempted: ShallowRef<boolean>
  nativeInputError: ShallowRef<string>
  nativeRequired: ComputedRef<boolean>
  nativeMode: ComputedRef<boolean>
  nativeValidation: ComputedRef<string>
  /** Stable ids wiring the input to the popup (aria-controls/activedescendant). */
  listboxId: string
  /** id of the currently highlighted option, while open. */
  activeDescendantId: ComputedRef<string | undefined>
  /** Combobox keyboard handler bound on the text input. */
  onInputKeydown: (event: KeyboardEvent) => void
  onInputFocusChange: (focused: boolean) => void
}

export const COMBO_BOX_CONTEXT_KEY: InjectionKey<ComboBoxContextValue> =
  Symbol('HeroUIComboBoxContext')
