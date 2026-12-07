<script setup lang="ts">
import { computed, inject } from 'vue'
import { composeTwClasses } from '../../utils'
import { CloseButton } from '../close-button'
import { TOAST_ITEM_KEY } from './context'

interface ToastCloseButtonProps {
  class?: string
}

const props = defineProps<ToastCloseButtonProps>()
const item = inject(TOAST_ITEM_KEY, null)

const closeClass = computed(() => composeTwClasses(props.class, item?.slots.value.close?.()))
</script>

<template>
  <CloseButton
    :class="closeClass"
    :tabindex="item?.interactive.value ? 0 : -1"
    aria-label="Close notification"
    data-slot="toast-close"
    type="button"
    @click="item?.close()"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </CloseButton>
</template>
