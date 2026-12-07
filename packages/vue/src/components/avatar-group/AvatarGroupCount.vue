<script setup lang="ts">
import type { AvatarVariants } from '@rysinal/heroui-vue-styles'
import Avatar from '../avatar/Avatar.vue'
import AvatarFallback from '../avatar/AvatarFallback.vue'

const props = defineProps<{
  size?: AvatarVariants['size']
  variant?: AvatarVariants['variant']
  color?: AvatarVariants['color']
}>()
</script>

<template>
  <Avatar v-bind="props" class="avatar-group__count" data-slot="avatar-group-count">
    <AvatarFallback><slot /></AvatarFallback>
  </Avatar>
</template>
