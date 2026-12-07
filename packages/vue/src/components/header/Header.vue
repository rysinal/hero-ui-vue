<script setup lang="ts">
import { computed } from 'vue'
import { headerVariants } from '@rysinal/heroui-vue-styles'
import { composeTwClasses } from '../../utils'
import { useMenuSlotId } from '../menu/slotIds'

interface HeaderProps {
  class?: string
  id?: string
}

const props = defineProps<HeaderProps>()

const headerClass = computed(() => composeTwClasses(props.class, headerVariants()))
const id = useMenuSlotId('header', () => props.id)
</script>

<template>
  <header :id="id" :class="headerClass" data-slot="header">
    <slot />
  </header>
</template>
