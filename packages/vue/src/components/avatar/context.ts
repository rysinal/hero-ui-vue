import type { ComputedRef, InjectionKey, ShallowRef } from 'vue'
import type { avatarVariants } from '@rysinal/heroui-vue-styles'

export interface AvatarContext {
  slots: ComputedRef<ReturnType<typeof avatarVariants>>
  imageLoaded: ShallowRef<boolean>
}

export const AVATAR_CONTEXT_KEY: InjectionKey<AvatarContext> = Symbol('AvatarContext')
