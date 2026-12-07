<script setup lang="ts">
import { shallowRef } from 'vue'
import { Button, Label, Menu, Popover, type MenuKey } from '@rysinal/heroui-vue'

const action = shallowRef<MenuKey>('-')
const focus = shallowRef<'first' | 'last'>('first')

function openAt(item: 'first' | 'last', open: () => void) {
  focus.value = item
  open()
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 text-sm">
    <Popover v-slot="{ close, open }">
      <Popover.Trigger as-child>
        <Button
          variant="secondary"
          @click="focus = 'first'"
          @keydown.down.prevent="openAt('first', open)"
          @keydown.up.prevent="openAt('last', open)"
        >Open actions</Button>
      </Popover.Trigger>
      <Popover.Content aria-label="File actions" align="start" class="w-56 p-0!">
        <Menu :auto-focus="focus" aria-label="Popover actions" @action="action = $event" @close="close">
          <Menu.Item id="new-file"><Label>New file</Label></Menu.Item>
          <Menu.Item id="copy-link"><Label>Copy link</Label></Menu.Item>
          <Menu.Item id="delete-file" variant="danger"><Label>Delete file</Label></Menu.Item>
        </Menu>
      </Popover.Content>
    </Popover>
    <output aria-label="Popover action" class="text-muted">{{ action }}</output>
  </div>
</template>
