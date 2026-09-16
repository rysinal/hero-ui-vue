import type { ComputedRef, InjectionKey } from 'vue'
import type { colorAreaVariants } from '@rysinal/heroui-vue-styles'
import type { Color, ColorChannel } from '../../utils'

export interface ColorAreaChannelMeta {
  label: string
  maxValue: number
  minValue: number
  step: number
  value: number
  valueText: string
}

export interface ColorAreaContextValue {
  slots: ComputedRef<ReturnType<typeof colorAreaVariants>>
  value: ComputedRef<Color>
  xChannel: ComputedRef<ColorChannel>
  yChannel: ComputedRef<ColorChannel>
  /** Per-channel ARIA metadata for the thumb's two axes. */
  xChannelMeta: ComputedRef<ColorAreaChannelMeta>
  yChannelMeta: ComputedRef<ColorAreaChannelMeta>
  /** Both channels announced together, e.g. "Saturation 100%, Brightness 50%". */
  valueText: ComputedRef<string>
  isDisabled: ComputedRef<boolean>
  /** Accessible name passed to the root; the thumb renders it on the slider. */
  ariaLabel: ComputedRef<string | undefined>
  /** ID of the element labelling the slider; forwarded onto the thumb. */
  ariaLabelledby: ComputedRef<string | undefined>
  /** True while the thumb is being dragged; color-area.css enlarges it. */
  isDragging: ComputedRef<boolean>
  /** Thumb position as fractions of the area, 0 to 1. */
  position: ComputedRef<{ x: number; y: number }>
}

export const COLOR_AREA_CONTEXT_KEY: InjectionKey<ColorAreaContextValue> =
  Symbol('HeroUIColorAreaContext')
