import type { ComputedRef, CSSProperties, InjectionKey } from 'vue'
import type { colorSliderVariants } from '@rysinal/heroui-vue-styles'
import type { Color, ColorChannel } from '../../utils'

export interface ColorSliderContextValue {
  slots: ComputedRef<ReturnType<typeof colorSliderVariants>>
  value: ComputedRef<Color>
  displayColor: ComputedRef<Color>
  channel: ComputedRef<ColorChannel>
  /** Channel value formatted for AT, e.g. "210°" or "80%". */
  channelValueText: ComputedRef<string>
  orientation: ComputedRef<'horizontal' | 'vertical'>
  isDisabled: ComputedRef<boolean>
  /** Accessible name passed to the root; the thumb renders it on the slider. */
  ariaLabel: ComputedRef<string | undefined>
  /** ID of the element labelling the slider; forwarded onto the thumb. */
  ariaLabelledby: ComputedRef<string | undefined>
  /** True while the thumb is being dragged; color-slider.css changes the cursor. */
  isDragging: ComputedRef<boolean>
  /** Thumb position along the track, 0 to 1. */
  percent: ComputedRef<number>
  trackStyle: ComputedRef<CSSProperties>
  /** The track registers itself so the root can measure pointer positions. */
  registerTrack: (element: HTMLElement | null) => void
  onTrackPointerDown: (event: PointerEvent) => void
  onKeydown: (event: KeyboardEvent) => void
}

export const COLOR_SLIDER_CONTEXT_KEY: InjectionKey<ColorSliderContextValue> =
  Symbol('HeroUIColorSliderContext')
