import type { ComputedRef, InjectionKey } from 'vue'
import type { colorSwatchPickerVariants } from '@rysinal/heroui-vue-styles'
import type { UseCollectionNavigationReturn } from '../../composables/useCollectionNavigation'
import type { Color } from '../../utils'

/** The navigation surface each swatch needs; subset of the composable return. */
export type ColorSwatchPickerNavigation = Pick<
  UseCollectionNavigationReturn,
  'activeKey' | 'isActive' | 'onKeydown' | 'register' | 'setActive' | 'unregister'
>

export interface ColorSwatchPickerContextValue {
  slots: ComputedRef<ReturnType<typeof colorSwatchPickerVariants>>
  value: ComputedRef<Color | null>
  select: (color: Color) => void
  isSelected: (color: Color) => boolean
  isDisabled: ComputedRef<boolean>
  /** Roving-tabindex grid model shared across all visible swatches. */
  navigation: ColorSwatchPickerNavigation
  /** Recompute the measured items-per-row after mount/unmount/resize. */
  remeasure: () => void
}

export interface ColorSwatchPickerItemContextValue {
  color: ComputedRef<Color>
  isSelected: ComputedRef<boolean>
  slots: ComputedRef<ReturnType<typeof colorSwatchPickerVariants>>
}

export const COLOR_SWATCH_PICKER_KEY: InjectionKey<ColorSwatchPickerContextValue> =
  Symbol('HeroUIColorSwatchPicker')

export const COLOR_SWATCH_PICKER_ITEM_KEY: InjectionKey<ColorSwatchPickerItemContextValue> =
  Symbol('HeroUIColorSwatchPickerItem')
