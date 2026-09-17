import type { ComputedRef, InjectionKey } from 'vue'
import type { disclosureVariants } from '@rysinal/heroui-vue-styles'

type DisclosureSlots = ReturnType<typeof disclosureVariants>

export interface DisclosureContext {
  isDisabled: ComputedRef<boolean | undefined>
  isExpanded: ComputedRef<boolean>
  slots: ComputedRef<DisclosureSlots>
  toggle: () => void
  /** Stable id of the panel, so the trigger can wire aria-controls to it. */
  contentId: string
}

export const DISCLOSURE_CONTEXT_KEY: InjectionKey<DisclosureContext> = Symbol('DisclosureContext')
