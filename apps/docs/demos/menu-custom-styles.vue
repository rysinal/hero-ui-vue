<script setup lang="ts">
import { ArrowUpRight, FileText } from '@lucide/vue'
import { Label, Menu } from '@rysinal/heroui-vue'
</script>

<template>
  <Menu aria-label="Resources" class="max-w-56 rounded-xl border border-border bg-surface p-2! text-sm">
    <Menu.Item id="api" class="rounded-lg!" href="#api">
      <FileText aria-hidden="true" class="size-4 text-muted" />
      <Label>API reference</Label>
      <ArrowUpRight aria-hidden="true" class="ms-auto size-4 text-muted" />
    </Menu.Item>
    <Menu.Item id="anatomy" class="rounded-lg!" href="#anatomy">
      <FileText aria-hidden="true" class="size-4 text-muted" />
      <Label>Menu anatomy</Label>
      <ArrowUpRight aria-hidden="true" class="ms-auto size-4 text-muted" />
    </Menu.Item>
  </Menu>
</template>
