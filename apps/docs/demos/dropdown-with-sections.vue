<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" is-icon-only variant="secondary">
        <EllipsisVertical class="size-4 outline-none" />
      </Button>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <Dropdown.Menu>
        <Dropdown.Section title="Actions">
          <Dropdown.Item value="new-file" text-value="New file">
            <div class="flex h-8 items-start justify-center pt-px">
              <DropdownIcon name="plus" class="text-muted" />
            </div>
            <div class="flex flex-col">
              <Label>New file</Label>
              <Description>Create a new file</Description>
            </div>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" /><Kbd.Content>N</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
          <Dropdown.Item value="edit-file" text-value="Edit file">
            <div class="flex h-8 items-start justify-center pt-px">
              <DropdownIcon name="pencil" class="text-muted" />
            </div>
            <div class="flex flex-col">
              <Label>Edit file</Label>
              <Description>Make changes</Description>
            </div>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" /><Kbd.Content>E</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
        <Separator />
        <Dropdown.Section title="Danger zone">
          <Dropdown.Item value="delete-file" text-value="Delete file" variant="danger">
            <div class="flex h-8 items-start justify-center pt-px">
              <DropdownIcon name="trash" class="text-danger" />
            </div>
            <div class="flex flex-col">
              <Label>Delete file</Label>
              <Description>Move to trash</Description>
            </div>
            <Kbd class="ms-auto" variant="light">
              <Kbd.Abbr key-value="command" /><Kbd.Abbr key-value="shift" /><Kbd.Content>D</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>

<script setup lang="ts">
import { EllipsisVertical } from '@lucide/vue'
import { Button, Description, Dropdown, Kbd, Label, Separator } from '@rysinal/heroui-vue'
import DropdownIcon from './dropdown-icons.vue'
</script>
