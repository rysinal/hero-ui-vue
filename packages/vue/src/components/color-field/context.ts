import type { ComputedRef, InjectionKey } from 'vue'
import type { Color, ColorChannel } from '../../utils'

export interface ColorFieldContextValue {
  value: ComputedRef<Color | null>
  ariaLabel: ComputedRef<string | undefined>
  text: ComputedRef<string>
  setText: (value: string) => boolean
  commitText: () => void
  nudge: (direction: number) => void
  channel: ComputedRef<ColorChannel | undefined>
  isDisabled: ComputedRef<boolean | undefined>
  isInvalid: ComputedRef<boolean>
  isReadOnly: ComputedRef<boolean>
  isRequired: ComputedRef<boolean | undefined>
  placeholder: ComputedRef<string | undefined>
}

export const COLOR_FIELD_CONTEXT_KEY: InjectionKey<ColorFieldContextValue> =
  Symbol('HeroUIColorFieldContext')
