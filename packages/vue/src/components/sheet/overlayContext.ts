import { inject, type ComputedRef, type InjectionKey, type ShallowRef } from 'vue'
import type { SheetScroll } from './useSheetScroll'

interface SheetBehavior {
  scroll: SheetScroll
  isEntering: ComputedRef<boolean>
  isExiting: ComputedRef<boolean>
}

export const SHEET_BEHAVIOR: InjectionKey<SheetBehavior> = Symbol('SheetBackdrop')
export const SHEET_HEADING: InjectionKey<ShallowRef<string | undefined>> = Symbol('SheetDialog heading')

export function useSheetBehavior() {
  const behavior = inject(SHEET_BEHAVIOR)
  if (!behavior) throw new Error('Sheet.Content needs a Sheet.Backdrop')
  return behavior
}
