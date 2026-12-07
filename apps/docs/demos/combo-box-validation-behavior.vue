<script setup lang="ts">
import { reactive } from 'vue'
import { Button, ComboBox, Description, FieldError, Form, Input, Label, ListBox } from '@rysinal/heroui-vue'
import { animals } from './combo-box-data'

const examples = [
  { mode: 'native', label: 'Animal (native)', hint: 'Blocks submission when the value is missing' },
  { mode: 'aria', label: 'Animal (ARIA)', hint: 'Shows errors in realtime and does not block submission' },
] as const
const submitted = reactive({ native: false, aria: false })
</script>

<template>
  <div class="flex flex-col gap-8">
    <Form v-for="example in examples" :key="example.mode" class="flex w-64 max-w-full flex-col gap-4" @submit.prevent="submitted[example.mode] = true">
      <ComboBox class="w-full" :name="`animal-${example.mode}`" :validation-behavior="example.mode" is-required>
        <Label>{{ example.label }}</Label>
        <ComboBox.InputGroup>
          <Input placeholder="Select an animal..." />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Popover>
          <ListBox>
            <ListBox.Item v-for="animal in animals" :id="animal.id" :key="animal.id" :text-value="animal.name">
              {{ animal.name }}<ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </ComboBox.Popover>
        <Description>{{ example.hint }}</Description>
        <FieldError />
      </ComboBox>
      <Button class="w-fit" type="submit">Submit</Button>
      <p v-if="submitted[example.mode]" role="status" class="m-0! text-sm text-[color:var(--color-muted)]">
        Submitted with {{ example.mode === 'native' ? 'native' : 'ARIA' }} validation.
      </p>
    </Form>
  </div>
</template>
