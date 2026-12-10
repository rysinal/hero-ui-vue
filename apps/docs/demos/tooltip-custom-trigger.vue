<template>
  <div class="flex items-center gap-6">
    <Tooltip :delay="0">
      <Tooltip.Trigger :as-child="false" aria-label="User avatar">
        <Avatar size="sm">
          <AvatarImage alt="Jane Doe" src="https://img.heroui.chat/image/avatar?w=400&h=400&u=4" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      </Tooltip.Trigger>
      <Tooltip.Content show-arrow>
        <Tooltip.Arrow />
        <div class="flex flex-col gap-0 py-1">
          <p class="font-semibold">Jane Doe</p>
          <p class="text-xs text-muted">jane@example.com</p>
        </div>
      </Tooltip.Content>
    </Tooltip>
    <Tooltip :delay="0">
      <Tooltip.Trigger :as-child="false" aria-label="Status chip">
        <Chip color="success">
          <CircleCheck class="size-3" />
          <Chip.Label>Active</Chip.Label>
        </Chip>
      </Tooltip.Trigger>
      <Tooltip.Content class="flex items-center gap-1.5">
        <span aria-hidden="true" class="relative flex size-2">
          <span class="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" />
          <span class="relative inline-flex size-2 rounded-full bg-success" />
        </span>
        <p>Jane is currently online</p>
      </Tooltip.Content>
    </Tooltip>
    <Tooltip :delay="0">
      <Tooltip.Trigger :as-child="false" aria-label="Info icon" class="rounded-full bg-accent-soft p-2">
        <CircleHelp class="size-4 text-accent-soft-foreground" />
      </Tooltip.Trigger>
      <Tooltip.Content show-arrow>
        <Tooltip.Arrow />
        <div class="max-w-xs px-1 py-1.5">
          <p class="mb-1 font-semibold">Help Information</p>
          <p class="text-sm text-muted">
            This is a helpful tooltip with more detailed information about this feature.
          </p>
        </div>
      </Tooltip.Content>
    </Tooltip>
  </div>
</template>

<script setup lang="ts">
import { CircleCheck, CircleHelp } from '@lucide/vue'
import { Avatar, AvatarFallback, AvatarImage, Chip, Tooltip } from '@rysinal/heroui-vue'
</script>
