<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { Description, Label, Menu } from '@rysinal/heroui-vue'

const longLabel = 'Entlassungsanfragebearbeitung'
</script>

<template>
  <div class="w-[150px] max-w-full text-sm">
    <Menu aria-label="Narrow actions">
      <Menu.Item id="short"><Plus aria-hidden="true" class="size-4" /><Label>New file</Label></Menu.Item>
      <Menu.Item id="long"><Plus aria-hidden="true" class="size-4" /><Label>{{ longLabel }}</Label></Menu.Item>
      <Menu.Item id="details">
        <Plus aria-hidden="true" class="size-4" />
        <div class="flex flex-col"><Label>{{ longLabel }}</Label><Description>Details</Description></div>
      </Menu.Item>
    </Menu>
  </div>
</template>
