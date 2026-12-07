<script setup lang="ts">
import { Avatar, AvatarGroup } from '@rysinal/heroui-vue'
import { users } from './avatar-group-data'

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium (default)' },
  { size: 'lg', label: 'Large' },
] as const
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <div v-for="item in sizes" :key="item.size" class="flex flex-col items-center gap-2">
      <p class="m-0! text-sm text-muted">{{ item.label }}</p>
      <AvatarGroup :size="item.size">
        <Avatar v-for="user in users.slice(0, 4)" :key="user.name">
          <Avatar.Image :alt="user.name" :src="user.image" />
          <Avatar.Fallback>{{ user.initials }}</Avatar.Fallback>
        </Avatar>
      </AvatarGroup>
    </div>
  </div>
</template>
