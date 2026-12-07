<template>
  <Badge.Anchor>
    <Avatar>
      <Avatar.Image
        alt="Kate Wilson"
        src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
      />
      <Avatar.Fallback>KW</Avatar.Fallback>
    </Avatar>
    <Badge class="min-w-5! font-semibold! tabular-nums" color="accent" size="sm" variant="soft">5</Badge>
  </Badge.Anchor>
</template>

<script setup lang="ts">
import { Avatar, Badge } from '@rysinal/heroui-vue'
</script>
