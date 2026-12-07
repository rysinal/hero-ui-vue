<script setup lang="ts">
import { Avatar } from '@rysinal/heroui-vue'

const src = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg'
</script>

<template>
  <Avatar>
    <Avatar.Image as-child :src="src" height="40" width="40">
      <img alt="John Doe" />
    </Avatar.Image>
    <Avatar.Fallback>JD</Avatar.Fallback>
  </Avatar>
</template>
