import type { InjectionKey } from 'vue'

// Inside an interactive label this part is text, not a second nested label.
export const LABEL_TEXT_ONLY_KEY: InjectionKey<'composed' | 'group'> = Symbol('HeroUILabelTextOnly')
