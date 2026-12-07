<script setup lang="ts">
import { Pencil, Plus, Trash2 } from '@lucide/vue'
import { Description, Header, Kbd, Label, Menu, Separator, Surface } from '@rysinal/heroui-vue'
</script>

<template>
  <Surface class="w-56 max-w-full text-sm">
    <Menu :disabled-keys="['delete-file']" aria-label="Project actions">
      <Menu.Section>
        <Header>Actions</Header>
        <Menu.Item id="new-file" text-value="New file">
          <Plus aria-hidden="true" class="size-4 text-muted" />
          <div class="flex flex-col">
            <Label>New file</Label>
            <Description>Create a new file</Description>
          </div>
          <Kbd :keys="['command']" class="ms-auto" slot="keyboard" variant="light">N</Kbd>
        </Menu.Item>
        <Menu.Item id="edit-file" text-value="Edit file">
          <Pencil aria-hidden="true" class="size-4 text-muted" />
          <div class="flex flex-col">
            <Label>Edit file</Label>
            <Description>Make changes</Description>
          </div>
          <Kbd :keys="['command']" class="ms-auto" slot="keyboard" variant="light">E</Kbd>
        </Menu.Item>
      </Menu.Section>
      <Separator />
      <Menu.Section>
        <Header>Danger zone</Header>
        <Menu.Item id="delete-file" text-value="Delete file" variant="danger">
          <Trash2 aria-hidden="true" class="size-4 text-danger" />
          <div class="flex flex-col">
            <Label>Delete file</Label>
            <Description>Move to trash</Description>
          </div>
          <Kbd :keys="['command', 'shift']" class="ms-auto" slot="keyboard" variant="light">D</Kbd>
        </Menu.Item>
      </Menu.Section>
    </Menu>
  </Surface>
</template>
