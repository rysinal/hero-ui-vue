<template>
  <Surface class="w-full rounded-3xl p-6">
    <CheckboxGroup name="interests" variant="secondary">
      <Label>Select your interests</Label>
      <Description>Choose all that apply</Description>
      <Checkbox v-for="item in interests" :key="item.value" :value="item.value">
        <Checkbox.Content>
          <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
          {{ item.title }}
        </Checkbox.Content>
        <Description>{{ item.description }}</Description>
      </Checkbox>
    </CheckboxGroup>
  </Surface>
</template>

<script setup lang="ts">
import { Checkbox, CheckboxGroup, Description, Label, Surface } from '@rysinal/heroui-vue'

const interests = [
  { description: 'Love building software', title: 'Coding', value: 'coding' },
  { description: 'Enjoy creating beautiful interfaces', title: 'Design', value: 'design' },
  { description: 'Passionate about content creation', title: 'Writing', value: 'writing' },
]
</script>
