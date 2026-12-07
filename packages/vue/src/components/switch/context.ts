import type { ComputedRef, InjectionKey } from 'vue'
import type { switchVariants } from '@rysinal/heroui-vue-styles'
import type { useInteractionStates } from '../../utils'

export interface SwitchRenderState {
  checked: boolean
  isSelected: boolean
  isDisabled: boolean
  isInvalid: boolean
  isReadOnly: boolean
}

export interface SwitchContextValue extends Pick<ReturnType<typeof useInteractionStates>, 'interactionAttrs'> {
  inputId: ComputedRef<string>
  labelRoot: ComputedRef<boolean>
  slots: ComputedRef<ReturnType<typeof switchVariants>>
  state: ComputedRef<SwitchRenderState>
}

export const SWITCH_CONTEXT_KEY: InjectionKey<SwitchContextValue> = Symbol('HeroUISwitchContext')
export const SWITCH_CONTENT_KEY: InjectionKey<boolean> = Symbol('HeroUISwitchContent')
