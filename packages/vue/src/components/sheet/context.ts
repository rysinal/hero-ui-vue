import { inject, type ComputedRef, type InjectionKey } from 'vue'
import type { sheetVariants } from '@rysinal/heroui-vue-styles'

export type SheetPlacement = 'bottom' | 'top' | 'left' | 'right'
export type SheetBackdropVariant = 'opaque' | 'blur' | 'transparent'
export type SheetSnapPoint = number | string

export interface SheetProps {
  defaultOpen?: boolean
  isOpen?: boolean
  modelValue?: boolean
  isDetached?: boolean
  isDismissable?: boolean
  placement?: SheetPlacement
  snapPoints?: SheetSnapPoint[]
}

export interface SheetRenderState {
  isEntering: boolean
  isExiting: boolean
  isExpanded: boolean
  swipeDirection: SheetPlacement
  stackIndex: number
}

export interface SheetContext {
  close: () => void
  open: (trigger?: HTMLElement) => void
  animationEnd: (open: boolean) => void
  isOpen: ComputedRef<boolean>
  isDetached: ComputedRef<boolean>
  isDismissable: ComputedRef<boolean>
  placement: ComputedRef<SheetPlacement>
  snapPoints: ComputedRef<SheetSnapPoint[]>
  slots: ComputedRef<ReturnType<typeof sheetVariants>>
  dialogId: string
  trigger: ComputedRef<HTMLElement | undefined>
  stackIndex: number
  descendants: ComputedRef<number>
  updateDescendants: (change: number) => void
}

export const SHEET_CONTEXT: InjectionKey<SheetContext> = Symbol('Sheet')

export function useSheetContext() {
  const context = inject(SHEET_CONTEXT)
  if (!context) throw new Error('Sheet parts must be inside Sheet')
  return context
}
