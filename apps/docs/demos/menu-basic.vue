<script setup lang="ts">
import { shallowRef } from 'vue'
import { Label, Menu, type MenuKey } from '@rysinal/heroui-vue'

const action = shallowRef<MenuKey>('-')
</script>

<template>
  <div class="w-56 max-w-full space-y-2 text-sm">
    <Menu aria-label="File actions" @action="action = $event">
      <Menu.Item id="new-file"><Label>New file</Label></Menu.Item>
      <Menu.Item id="copy-link"><Label>Copy link</Label></Menu.Item>
      <Menu.Item id="delete-file"><Label>Delete file</Label></Menu.Item>
    </Menu>
    <output aria-label="Last action" class="block px-2 text-muted">{{ action }}</output>
  </div>
</template>
