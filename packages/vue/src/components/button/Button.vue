<script setup lang="ts">
import { computed, inject, type ButtonHTMLAttributes, type Component } from 'vue'
import { buttonVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses, dataAttr, useInteractionStates } from '../../utils'
import { BUTTON_GROUP_CONTEXT_KEY, type ButtonGroupContext } from '../button-group/context'

interface ButtonProps {
  as?: string | Component
  /** @internal */
  buttonGroupChild?: boolean
  disabled?: boolean
  isDisabled?: boolean
  type?: ButtonHTMLAttributes['type']
  class?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'danger-soft' | 'outline' | 'ghost'
  fullWidth?: boolean
  isIconOnly?: boolean
  isPending?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
  as: 'button',
  disabled: undefined,
  fullWidth: undefined,
  isDisabled: undefined,
  type: 'button',
})

const buttonGroupContext = inject<ButtonGroupContext | null>(
  BUTTON_GROUP_CONTEXT_KEY,
  null,
)

const group = computed(() => !buttonGroupContext?.directOnly || props.buttonGroupChild ? buttonGroupContext : null)
const finalSize = computed(() => props.size ?? group.value?.size)
const finalVariant = computed(() => props.variant ?? group.value?.variant)
const finalIsDisabled = computed(
  () => props.disabled ?? props.isDisabled ?? group.value?.isDisabled,
)
const finalFullWidth = computed(
  () => props.fullWidth ?? group.value?.fullWidth,
)

const { interactionAttrs, interactionHandlers, isFocused, isFocusVisible, isHovered, isPressed } =
  useInteractionStates(() => finalIsDisabled.value || props.isPending)

const buttonClass = computed(() => {
  const styles = buttonVariants({
    fullWidth: finalFullWidth.value,
    isIconOnly: props.isIconOnly,
    size: finalSize.value,
    variant: finalVariant.value,
  })

  return composeTwClasses(props.class, styles)
})

function guardClick(event: MouseEvent) {
  if (!finalIsDisabled.value && !props.isPending) return
  event.preventDefault()
  event.stopImmediatePropagation()
}
</script>

<template>
  <component
    :is="props.as"
    :class="buttonClass"
    :aria-disabled="dataAttr(finalIsDisabled || props.isPending)"
    :data-disabled="dataAttr(finalIsDisabled)"
    :data-pending="dataAttr(props.isPending)"
    :disabled="finalIsDisabled"
    :type="props.type"
    data-slot="button"
    v-bind="interactionAttrs"
    v-on="interactionHandlers"
    @click.capture="guardClick"
  >
    <slot
      :is-disabled="finalIsDisabled"
      :is-focused="isFocused"
      :is-focus-visible="isFocusVisible"
      :is-hovered="isHovered"
      :is-pending="props.isPending"
      :is-pressed="isPressed"
    />
  </component>
</template>
