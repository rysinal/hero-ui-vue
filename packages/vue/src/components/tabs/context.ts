import type { InjectionKey } from 'vue'
import type { ComputedRef } from 'vue'
import type { tabsVariants } from '@rysinal/heroui-vue-styles'

export interface TabsContext {
  selectedValue: ComputedRef<string | undefined>
  orientation: ComputedRef<'horizontal' | 'vertical'>
  isDisabled: ComputedRef<boolean | undefined>
  slots: ReturnType<typeof tabsVariants>
}

export const TABS_CONTEXT_KEY: InjectionKey<TabsContext> = Symbol('TabsContext')
