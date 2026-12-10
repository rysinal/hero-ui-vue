<template>
  <Dropdown>
    <Dropdown.Trigger>
      <Button aria-label="Menu" variant="secondary">Fruits</Button>
    </Dropdown.Trigger>
    <Dropdown.Popover class="min-w-[256px]">
      <Dropdown.Menu v-model:selected-keys="selected" selection-mode="single">
        <Dropdown.Section title="Select a fruit">
          <Dropdown.Item v-for="fruit in fruits" :key="fruit" :value="fruit.toLowerCase()" :text-value="fruit">
            <Dropdown.ItemIndicator v-slot="{ isSelected }">
              <CircleCheck v-if="isSelected" aria-hidden="true" class="size-4 fill-accent-soft-foreground text-surface" />
            </Dropdown.ItemIndicator>
            <Label>{{ fruit }}</Label>
          </Dropdown.Item>
        </Dropdown.Section>
        <Dropdown.Item v-for="fruit in otherFruits" :key="fruit" :value="fruit.toLowerCase()" :text-value="fruit">
          <Dropdown.ItemIndicator v-slot="{ isSelected }">
            <CircleCheck v-if="isSelected" aria-hidden="true" class="size-4 fill-accent-soft-foreground text-surface" />
          </Dropdown.ItemIndicator>
          <Label>{{ fruit }}</Label>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CircleCheck } from '@lucide/vue'
import { Button, Dropdown, Label } from '@rysinal/heroui-vue'

const fruits = ['Apple', 'Banana', 'Cherry']
const otherFruits = ['Orange', 'Pear']
const selected = ref<Array<string | number>>(['apple'])
</script>
