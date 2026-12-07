import type { ComputedRef, InjectionKey } from 'vue'
import type { tooltipVariants } from '@rysinal/heroui-vue-styles'

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

export interface TooltipContextValue {
  slots: ComputedRef<ReturnType<typeof tooltipVariants>>
  beginHover: (event: PointerEvent) => void
  cancelClose: () => void
  dismissWithoutDelay: () => void
  leaveTrigger: (event: PointerEvent) => void
}

export const TOOLTIP_CONTEXT_KEY: InjectionKey<TooltipContextValue> = Symbol('HeroUITooltipContext')
export const TOOLTIP_ARROW_SIZE_KEY: InjectionKey<(size?: { width: number; height: number }) => void> = Symbol('HeroUITooltipArrowSize')
