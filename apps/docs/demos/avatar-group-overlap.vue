<script setup lang="ts">
import { Avatar, AvatarGroup } from '@rysinal/heroui-vue'
import { users } from './avatar-group-data'

const overlaps = ['clip', 'ring'] as const
</script>

<template>
  <div class="flex flex-col items-start gap-6">
    <div v-for="overlap in overlaps" :key="overlap" class="flex flex-col gap-2">
      <p class="m-0! text-sm text-muted">{{ overlap }}</p>
      <div class="stripes inline-flex rounded-xl p-6">
        <AvatarGroup :overlap="overlap" size="lg">
          <Avatar>
            <Avatar.Image alt="John" :src="users[0]?.image" />
            <Avatar.Fallback>JD</Avatar.Fallback>
          </Avatar>
          <Avatar><Avatar.Fallback>AB</Avatar.Fallback></Avatar>
          <Avatar>
            <Avatar.Image alt="Emily" :src="users[2]?.image" />
            <Avatar.Fallback>EC</Avatar.Fallback>
          </Avatar>
          <Avatar><Avatar.Fallback>SM</Avatar.Fallback></Avatar>
          <AvatarGroup.Count>+2</AvatarGroup.Count>
        </AvatarGroup>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stripes {
  background-color: color-mix(in oklab, var(--danger) 6%, var(--surface));
  background-image: repeating-linear-gradient(
    -45deg,
    transparent 0 10px,
    color-mix(in oklab, var(--danger) 12%, transparent) 10px 11px,
    transparent 11px 21px,
    color-mix(in oklab, var(--danger) 28%, transparent) 21px 22px
  );
  background-size: 24px 24px;
  animation: stripes 2.8s linear infinite;
}

@keyframes stripes {
  to { background-position: 24px 24px; }
}
</style>
