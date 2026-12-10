<template>
  <Dropdown>
    <Dropdown.Trigger aria-label="Jane Doe account menu" :as-child="false" class="rounded-full">
      <Avatar>
        <Avatar.Image alt="Junior Garcia" :src="avatarUrl" />
        <Avatar.Fallback :delay-ms="600">JD</Avatar.Fallback>
      </Avatar>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <div class="px-3 pt-3 pb-1">
        <div class="flex items-center gap-2">
          <Avatar size="sm">
            <Avatar.Image alt="Jane" :src="avatarUrl" />
            <Avatar.Fallback :delay-ms="600">JD</Avatar.Fallback>
          </Avatar>
          <div class="flex flex-col gap-0">
            <p class="text-sm leading-5 font-medium">Jane Doe</p>
            <p class="text-xs leading-none text-muted">jane@example.com</p>
          </div>
        </div>
      </div>
      <Dropdown.Menu>
        <Dropdown.Item value="dashboard" text-value="Dashboard"><Label>Dashboard</Label></Dropdown.Item>
        <Dropdown.Item value="profile" text-value="Profile"><Label>Profile</Label></Dropdown.Item>
        <Dropdown.Item v-for="item in actions" :key="item.id" :value="item.id" :text-value="item.label" :variant="item.variant">
          <div class="flex w-full items-center justify-between gap-2">
            <Label>{{ item.label }}</Label>
            <component :is="item.icon" aria-hidden="true" class="size-3.5" :class="item.variant === 'danger' ? 'text-danger' : 'text-muted'" />
          </div>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>

<script setup lang="ts">
import { LogOut, Settings, Users } from '@lucide/vue'
import { Avatar, Dropdown, Label } from '@rysinal/heroui-vue'

const avatarUrl = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg'
const actions = [
  { id: 'settings', label: 'Settings', icon: Settings, variant: 'default' },
  { id: 'new-project', label: 'Create Team', icon: Users, variant: 'default' },
  { id: 'logout', label: 'Log Out', icon: LogOut, variant: 'danger' },
] as const
</script>
