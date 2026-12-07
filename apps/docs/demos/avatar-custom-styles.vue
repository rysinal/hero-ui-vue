<script setup lang="ts">
import { Avatar } from '@rysinal/heroui-vue'
</script>

<template>
  <Avatar class="rounded-lg!">
    <Avatar.Image alt="John Doe" src="https://img.heroui.chat/image/avatar?w=400&h=400&u=3" />
    <Avatar.Fallback class="rounded-lg!">JD</Avatar.Fallback>
  </Avatar>
</template>
