import type { ComputedRef, InjectionKey } from 'vue'
import type { comboBoxVariants } from '@rysinal/heroui-vue-styles'

export type ComboBoxKey = string | number

export interface ComboBoxContextValue {
  slots: ComputedRef<ReturnType<typeof comboBoxVariants>>
  isOpen: ComputedRef<boolean>
  setOpen: (open: boolean) => void
  inputValue: ComputedRef<string>
  setInputValue: (value: string) => void
  isDisabled: ComputedRef<boolean | undefined>
  isRequired: ComputedRef<boolean | undefined>
  isInvalid: ComputedRef<boolean | undefined>
  placeholder: ComputedRef<string | undefined>
  /** Stable ids wiring the input to the popup (aria-controls/activedescendant). */
  listboxId: string
  /** id of the currently highlighted option, while open. */
  activeDescendantId: ComputedRef<string | undefined>
  /** Combobox keyboard handler bound on the text input. */
  onInputKeydown: (event: KeyboardEvent) => void
}

export const COMBO_BOX_CONTEXT_KEY: InjectionKey<ComboBoxContextValue> =
  Symbol('HeroUIComboBoxContext')
