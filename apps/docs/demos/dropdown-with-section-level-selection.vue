<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Styles</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="min-w-[256px]">
      <Dropdown.Menu>
        <Dropdown.Section title="Actions">
          <Dropdown.Item v-for="{ label, shortcut } in actions" :key="label" :value="label.toLowerCase()" :text-value="label">
            <Label>{{ label }}</Label>
            <Kbd class="ms-auto" slot="keyboard" variant="light">
              <Kbd.Abbr key-value="command" /><Kbd.Content>{{ shortcut }}</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
        <Separator is-decorative />
        <Dropdown.Section v-model:selected-keys="textStyles" selection-mode="multiple" title="Text Style">
          <Dropdown.Item v-for="{ label, shortcut } in styles" :key="label" :value="label.toLowerCase()" :text-value="label">
            <Dropdown.ItemIndicator />
            <Label>{{ label }}</Label>
            <Kbd class="ms-auto" slot="keyboard" variant="light">
              <Kbd.Abbr key-value="command" /><Kbd.Content>{{ shortcut }}</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
        <Separator is-decorative />
        <Dropdown.Section v-model:selected-keys="textAlignment" selection-mode="single" title="Text Alignment">
          <Dropdown.Item v-for="{ label, shortcut } in alignments" :key="label" :value="label.toLowerCase()" :text-value="label">
            <Dropdown.ItemIndicator type="dot" />
            <Label>{{ label }}</Label>
            <Kbd class="ms-auto" slot="keyboard" variant="light">
              <Kbd.Abbr key-value="alt" /><Kbd.Content>{{ shortcut }}</Kbd.Content>
            </Kbd>
          </Dropdown.Item>
        </Dropdown.Section>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Dropdown, Kbd, Label, Separator } from '@rysinal/heroui-vue'

const textStyles = ref<Array<string | number>>(['bold', 'italic'])
const textAlignment = ref<Array<string | number>>(['left'])
const actions = [{ label: 'Cut', shortcut: 'X' }, { label: 'Copy', shortcut: 'C' }, { label: 'Paste', shortcut: 'U' }]
const styles = [{ label: 'Bold', shortcut: 'B' }, { label: 'Italic', shortcut: 'I' }, { label: 'Underline', shortcut: 'U' }]
const alignments = [{ label: 'Left', shortcut: 'A' }, { label: 'Center', shortcut: 'H' }, { label: 'Right', shortcut: 'D' }]
</script>
