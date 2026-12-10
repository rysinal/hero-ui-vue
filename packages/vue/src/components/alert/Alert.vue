<script setup lang="ts">
import { computed, provide } from 'vue'
import { alertVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import { ALERT_CONTEXT_KEY, type AlertStatus } from './context'

interface AlertProps {
  class?: string
  /**
   * ARIA role. A persistent alert rendered on load must not assertively
   * interrupt, so no role is applied by default (matching HeroUI React).
   * Pass `role="alert"` only for alerts injected after load that should
   * interrupt the user.
   */
  role?: 'alert' | 'status'
  status?: AlertStatus
}

const props = defineProps<AlertProps>()
const slots = computed(() => alertVariants({ status: props.status }))

provide(ALERT_CONTEXT_KEY, {
  get slots() {
    return slots.value
  },
  get status() {
    return props.status
  },
})

const alertClass = computed(() => composeTwClasses(props.class, slots.value.base()))
</script>

<template>
  <div :class="alertClass" :role="props.role ?? undefined" data-slot="alert-root">
    <slot />
  </div>
</template>
