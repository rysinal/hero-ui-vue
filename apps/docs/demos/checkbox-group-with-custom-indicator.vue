<template>
  <CheckboxGroup name="features">
    <Label>Features</Label>
    <Description>Select the features you want</Description>
    <Checkbox v-for="item in features" :key="item.value" :value="item.value">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator v-slot="{ isSelected }">
            <svg
              v-if="isSelected"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Checkbox.Indicator>
        </Checkbox.Control>
        {{ item.title }}
      </Checkbox.Content>
      <Description>{{ item.description }}</Description>
    </Checkbox>
  </CheckboxGroup>
</template>

<script setup lang="ts">
import { Checkbox, CheckboxGroup, Description, Label } from '@rysinal/heroui-vue'

const features = [
  { title: 'Email notifications', value: 'notifications', description: 'Receive updates via email' },
  { title: 'Newsletter', value: 'newsletter', description: 'Get weekly newsletters' },
]
</script>
