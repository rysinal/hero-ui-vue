<script setup lang="ts">
import { Header, Label, Menu, Separator } from '@rysinal/heroui-vue'
</script>

<template>
  <Menu aria-label="Project options" class="max-w-56 text-sm">
    <Menu.Section :default-selected-keys="['comfortable']" disallow-empty-selection selection-mode="single">
      <Header>Density</Header>
      <Menu.Item id="comfortable"><Menu.ItemIndicator type="dot" /><Label>Comfortable</Label></Menu.Item>
      <Menu.Item id="compact"><Menu.ItemIndicator type="dot" /><Label>Compact</Label></Menu.Item>
    </Menu.Section>
    <Separator />
    <Menu.Section :default-selected-keys="['owner']" selection-mode="multiple">
      <Header>Columns</Header>
      <Menu.Item id="owner"><Menu.ItemIndicator /><Label>Owner</Label></Menu.Item>
      <Menu.Item id="due"><Menu.ItemIndicator /><Label>Due date</Label></Menu.Item>
    </Menu.Section>
  </Menu>
</template>
