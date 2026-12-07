<script setup lang="ts">
import { Avatar, AvatarGroup } from '@rysinal/heroui-vue'
import { users } from './avatar-group-data'

const total = 12
</script>

<template>
  <AvatarGroup size="sm">
    <Avatar v-for="user in users.slice(0, 3)" :key="user.name">
      <Avatar.Image :alt="user.name" :src="user.image" />
      <Avatar.Fallback>{{ user.initials }}</Avatar.Fallback>
    </Avatar>
    <AvatarGroup.Count>+{{ total - 3 }}</AvatarGroup.Count>
  </AvatarGroup>
</template>
