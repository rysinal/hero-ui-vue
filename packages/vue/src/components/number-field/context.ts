import type { ComputedRef, InjectionKey, Ref } from 'vue'

// APG spinbutton pattern: PageUp/PageDown and Shift+Arrow move ten steps.
export const NUMBER_FIELD_LARGE_STEP_SCALE = 10

export interface NumberFieldContext {
  decrement: (stepScale?: number) => void
  decrementToMin: () => void
  formatValue: (value: number | undefined) => string
  id: ComputedRef<string>
  increment: (stepScale?: number) => void
  incrementToMax: () => void
  inputRef: Ref<HTMLInputElement | null>
  inputText: ComputedRef<string>
  isDecrementDisabled: ComputedRef<boolean>
  isDisabled: ComputedRef<boolean | undefined>
  isFocused: Ref<boolean>
  isIncrementDisabled: ComputedRef<boolean>
  isInvalid: ComputedRef<boolean | undefined>
  isRequired: ComputedRef<boolean | undefined>
  maxValue: ComputedRef<number | undefined>
  minValue: ComputedRef<number | undefined>
  name: ComputedRef<string | undefined>
  parseInput: (value: string) => void
  setFocused: (focused: boolean) => void
  slots: ComputedRef<{
    base: () => string
    decrementButton: () => string
    group: () => string
    incrementButton: () => string
    input: () => string
  }>
  step: ComputedRef<number>
  value: ComputedRef<number | undefined>
  valueText: ComputedRef<string | undefined>
}

export const NUMBER_FIELD_CONTEXT_KEY: InjectionKey<NumberFieldContext> =
  Symbol('NumberFieldContext')
