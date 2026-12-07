<script setup lang="ts">
import { Avatar, AvatarGroup } from '@rysinal/heroui-vue'
import { users } from './avatar-group-data'
</script>

<template>
  <div class="inline-flex items-center gap-2.5 rounded-full border border-[color:color-mix(in_oklab,var(--color-border)_70%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_95%,transparent)] py-1 pr-3 pl-1 shadow-sm ring-1 ring-black/[0.04] dark:border-[color:color-mix(in_oklab,var(--color-border)_80%,transparent)] dark:bg-[color:color-mix(in_oklab,var(--color-surface)_90%,transparent)] dark:ring-white/10">
    <AvatarGroup aria-label="Assignees" class="[--avatar-group-overlap:0.7rem]!" role="group" size="sm">
      <Avatar v-for="user in users.slice(0, 3)" :key="user.name">
        <Avatar.Image :alt="user.name" :src="user.image" />
        <Avatar.Fallback>{{ user.initials }}</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>
          <svg aria-hidden="true" class="size-4 shrink-0" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 8.5c3.85 0 7 2.5 7 4.5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2c0-2 3.15-4.5 7-4.5M8 10c-1.61 0-3.064.526-4.092 1.234C2.798 12.001 2.5 12.733 2.5 13a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5c0-.267-.297-1-1.408-1.766C11.064 10.526 9.609 10 8 10m0-9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m0 1.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4" />
          </svg>
        </Avatar.Fallback>
      </Avatar>
      <AvatarGroup.Count>+3</AvatarGroup.Count>
    </AvatarGroup>
    <span class="text-sm font-medium text-[color:var(--color-foreground)]">Assignees</span>
  </div>
</template>
