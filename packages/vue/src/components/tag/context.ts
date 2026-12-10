import type { ComputedRef, InjectionKey } from 'vue'
import type { tagVariants } from '@rysinal/heroui-vue-styles'
import type { CollectionKey } from '../../composables/useCollectionNavigation'

export interface TagContext {
  isDisabled: ComputedRef<boolean | undefined>
  /** Key the tag is registered under in the group's navigation model. */
  navigationKey: ComputedRef<CollectionKey | undefined>
  remove?: () => void
  slots: ReturnType<typeof tagVariants>
  /** Accessible text of the tag, used for the remove-button label. */
  textValue: ComputedRef<string>
}

export const TAG_CONTEXT_KEY: InjectionKey<TagContext> = Symbol('TagContext')
