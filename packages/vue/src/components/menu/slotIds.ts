import { computed, inject, useId, watchEffect, type InjectionKey, type ShallowRef } from 'vue'

type MenuSlot = 'header' | 'label' | 'description' | 'keyboard'

export const MENU_SLOT_IDS_KEY: InjectionKey<Partial<Record<MenuSlot, ShallowRef<string | undefined>>>> =
  Symbol('HeroUIMenuSlotIds')

export function useMenuSlotId(slot: MenuSlot, explicitId: () => string | undefined, enabled = () => true) {
  const target = inject(MENU_SLOT_IDS_KEY, null)?.[slot]
  const fallback = target ? `heroui-menu-${slot}-${useId()}` : undefined
  const id = computed(() => explicitId() ?? (enabled() ? fallback : undefined))

  if (target) watchEffect((cleanup) => {
    const value = id.value
    if (!enabled() || !value) return
    target.value = value
    cleanup(() => { if (target.value === value) target.value = undefined })
  }, { flush: 'sync' })

  return id
}
