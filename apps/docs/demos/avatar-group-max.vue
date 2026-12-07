<script setup lang="ts">
import { Avatar, AvatarGroup } from '@rysinal/heroui-vue'
import { users } from './avatar-group-data'
</script>

<template>
  <AvatarGroup :max="3">
    <Avatar v-for="user in users" :key="user.name">
      <Avatar.Image :alt="user.name" :src="user.image" />
      <Avatar.Fallback>{{ user.initials }}</Avatar.Fallback>
    </Avatar>
  </AvatarGroup>
</template>
