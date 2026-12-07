import type { ComputedRef, InjectionKey } from 'vue'
import type { radioVariants } from '@rysinal/heroui-vue-styles'
import type { useInteractionStates } from '../../utils'

export interface RadioRenderState {
  isSelected: boolean
  isDisabled: boolean
  isInvalid: boolean
  isReadOnly: boolean
}

export interface RadioContextValue extends Pick<ReturnType<typeof useInteractionStates>, 'interactionAttrs' | 'interactionHandlers'> {
  inputId: ComputedRef<string>
  slots: ComputedRef<ReturnType<typeof radioVariants>>
  state: ComputedRef<RadioRenderState>
}

export const RADIO_CONTEXT_KEY: InjectionKey<RadioContextValue> = Symbol('HeroUIRadioContext')
export const RADIO_CONTENT_KEY: InjectionKey<boolean> = Symbol('HeroUIRadioContent')
