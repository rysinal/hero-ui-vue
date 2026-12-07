import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, type ComputedRef, type Ref } from 'vue'
import type { ToastQueue } from './queue'

const modifiers = ['altKey', 'ctrlKey', 'metaKey', 'shiftKey'] as const

export function useToastInteraction(
  region: Ref<HTMLElement | null>,
  queue: ComputedRef<ToastQueue>,
  hotkey: () => string[],
) {
  const pointerWithin = ref(false)
  const focusWithin = ref(false)
  const interacting = computed(() => pointerWithin.value || focusWithin.value)
  const interactionReason = Symbol('toast interaction')
  const visibilityReason = Symbol('toast page visibility')

  const syncFocus = () => { focusWithin.value = region.value?.contains(document.activeElement) ?? false }
  const pointerEnter = (event: PointerEvent) => { if (event.pointerType !== 'touch') pointerWithin.value = true }
  const pointerLeave = (event: PointerEvent) => { if (event.pointerType !== 'touch') pointerWithin.value = false }
  const focusOut = () => { void nextTick(syncFocus) }
  const pointerOutside = (event: PointerEvent) => { if (!region.value?.contains(event.target as Node)) pointerLeave(event) }

  function escape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || event.defaultPrevented) return
    event.preventDefault()
    pointerWithin.value = false
    if (region.value?.contains(document.activeElement)) (document.activeElement as HTMLElement).blur()
    syncFocus()
  }

  function focusByHotkey(event: KeyboardEvent) {
    const keys = hotkey()
    if (event.defaultPrevented || !queue.value.toasts.length || !keys.length || !region.value) return
    if (!modifiers.every((key) => event[key] === keys.includes(key))) return
    if (!keys.every((key) => modifiers.some((modifier) => modifier === key) || event.code === key)) return
    event.preventDefault()
    region.value.focus()
  }

  const syncVisibility = () => {
    if (document.hidden) queue.value.pauseAll(visibilityReason)
    else queue.value.resumeAll(visibilityReason)
  }

  watch([interacting, queue], ([active, current], [, previous]) => {
    if (current !== previous) previous.resumeAll(interactionReason)
    if (active) current.pauseAll(interactionReason)
    else current.resumeAll(interactionReason)
  })
  watch(queue, (_, previous) => { previous.resumeAll(visibilityReason); syncVisibility() })
  watch(() => queue.value.toasts.length, (count) => {
    if (!count) pointerWithin.value = false
    void nextTick(syncFocus)
  })

  onMounted(() => {
    document.addEventListener('keydown', focusByHotkey)
    document.addEventListener('pointerover', pointerOutside, true)
    document.addEventListener('visibilitychange', syncVisibility)
  })
  onBeforeUnmount(() => {
    document.removeEventListener('keydown', focusByHotkey)
    document.removeEventListener('pointerover', pointerOutside, true)
    document.removeEventListener('visibilitychange', syncVisibility)
    queue.value.resumeAll(interactionReason)
    queue.value.resumeAll(visibilityReason)
  })

  return { escape, focusOut, interacting, pointerEnter, pointerLeave, syncFocus }
}
