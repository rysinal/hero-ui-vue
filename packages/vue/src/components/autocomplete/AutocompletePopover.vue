<script setup lang="ts">
import { computed, inject, provide, useAttrs, watch } from 'vue'
import { PopoverContent, PopoverPortal } from 'radix-vue'
import { composeTwClasses, dataAttr } from '../../utils'
import { SELECT_CONTEXT_KEY, SELECT_FIELD_CONTEXT_KEY } from '../select/context'
import { AUTOCOMPLETE_CONTEXT_KEY } from './context'

defineOptions({
  inheritAttrs: false,
})

type AutocompletePlacement = 'top' | 'bottom' | 'left' | 'right'
type AutocompleteAlign = 'start' | 'center' | 'end'

interface AutocompletePopoverProps {
  align?: AutocompleteAlign
  alignOffset?: number
  avoidCollisions?: boolean
  class?: string
  collisionPadding?: number
  forceMount?: boolean
  offset?: number
  placement?: AutocompletePlacement
  portalContainer?: HTMLElement | string | null
  sideOffset?: number
}

const props = withDefaults(defineProps<AutocompletePopoverProps>(), {
  align: 'start',
  alignOffset: 0,
  avoidCollisions: true,
  collisionPadding: 12,
  forceMount: undefined,
  offset: undefined,
  placement: 'bottom',
  portalContainer: null,
  sideOffset: undefined,
})

const selectContext = inject(SELECT_CONTEXT_KEY, null)
const autocompleteContext = inject(AUTOCOMPLETE_CONTEXT_KEY, null)
provide(SELECT_FIELD_CONTEXT_KEY, null)
let interactedOutside = false
let activeList: HTMLElement | null = null
const attrs = useAttrs()
const portalTarget = computed(() => props.portalContainer ?? 'body')
const finalSideOffset = computed(() => props.sideOffset ?? props.offset ?? 8)
const popoverClass = computed(() =>
  composeTwClasses(props.class, autocompleteContext?.slots.value.popover()),
)
/**
 * React measures the trigger with a ResizeObserver and writes `--trigger-width`.
 * Radix already publishes the anchor width as a CSS variable, so we alias it and
 * skip the observer entirely.
 */
const popoverStyle = computed(() => ({
  '--trigger-anchor-point': 'var(--radix-popover-content-transform-origin)',
  '--trigger-width': 'var(--radix-popover-trigger-width)',
}))

function focusOnOpen(event: Event) {
  if (!autocompleteContext || event.defaultPrevented || !selectContext?.isOpen.value) return
  interactedOutside = false
  const content = event.target instanceof HTMLElement ? event.target : null
  activeList = content?.querySelector('[data-slot="list-box"]') ?? null
  const focus = autocompleteContext.searchElement.value ?? activeList
  if (!focus?.isConnected) return
  event.preventDefault()
  if (focus === activeList) focus.tabIndex = 0
  focus.focus({ preventScroll: true })
}

function restoreOnClose(event: Event) {
  if (event.defaultPrevented) return
  event.preventDefault()
  if (selectContext?.isOpen.value) return
  activeList = null
  const trigger = selectContext?.triggerElement.value
  if (!interactedOutside && trigger?.isConnected) trigger.focus({ preventScroll: true })
}

function onInteractOutside(event: CustomEvent<{ originalEvent: Event }>) {
  const target = event.detail.originalEvent.target
  if (target instanceof Node && selectContext?.triggerElement.value?.contains(target)) event.preventDefault()
  else interactedOutside = true
}

function onEscapeKeyDown(event: KeyboardEvent) {
  const search = autocompleteContext?.searchElement.value
  if (event.defaultPrevented || !search || event.target !== search) return
  if (event.isComposing) {
    event.preventDefault()
    return
  }
  if (!search.value || search.readOnly || search.disabled) return

  event.preventDefault()
  search.value = ''
  search.dispatchEvent(new Event('input', { bubbles: true }))
}

function navigateWithoutSearch(event: KeyboardEvent) {
  if ((event.target as HTMLElement | null)?.id === autocompleteContext?.listboxId) autocompleteContext?.onNavigationKeydown(event)
}

// A quick reopen can reuse the panel before its exit animation unmounts it.
watch(() => selectContext?.isOpen.value, (open) => {
  if (!open) return
  interactedOutside = false
  const focus = autocompleteContext?.searchElement.value ?? activeList
  if (focus?.isConnected) focus.focus({ preventScroll: true })
}, { flush: 'post' })

watch(() => autocompleteContext?.activeDescendantId.value, (id) => {
  if (!autocompleteContext || autocompleteContext.searchElement.value) return
  if (id) activeList?.setAttribute('aria-activedescendant', id)
  else activeList?.removeAttribute('aria-activedescendant')
})
</script>

<template>
  <PopoverPortal :to="portalTarget">
    <PopoverContent
      v-bind="attrs"
      :align="align"
      :align-offset="alignOffset"
      :avoid-collisions="avoidCollisions"
      :class="popoverClass"
      :collision-padding="collisionPadding"
      :data-entering="dataAttr(selectContext?.isOpen.value)"
      :data-placement="placement"
      :force-mount="forceMount"
      :side="placement"
      :side-offset="finalSideOffset"
      :style="popoverStyle"
      data-slot="autocomplete-popover"
      @close-auto-focus="restoreOnClose"
      @escape-key-down="onEscapeKeyDown"
      @interact-outside="onInteractOutside"
      @keydown="navigateWithoutSearch"
      @open-auto-focus="focusOnOpen"
    >
      <slot />
    </PopoverContent>
  </PopoverPortal>
</template>
