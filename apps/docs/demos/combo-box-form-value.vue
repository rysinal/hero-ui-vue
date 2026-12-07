<script setup lang="ts">
import { shallowRef } from 'vue'
import { Button, ComboBox, Description, FieldError, Form, Input, Label, ListBox } from '@rysinal/heroui-vue'
import { animals } from './combo-box-data'

const fields = [
  { name: 'animal', label: 'Animal', mode: 'key' },
  { name: 'animal-text', label: 'Animal (text)', mode: 'text' },
] as const
const message = shallowRef('')

function submit(event: Event) {
  const data = new FormData(event.currentTarget as HTMLFormElement)
  message.value = `Key: ${data.get('animal')}. Text: ${data.get('animal-text')}.`
}
</script>

<template>
  <Form class="flex w-64 flex-col gap-4" @submit.prevent="submit">
    <ComboBox v-for="field in fields" :key="field.name" class="w-full" :name="field.name" :form-value="field.mode" is-required>
      <Label>{{ field.label }}</Label>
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
      <Description>Submits the selected {{ field.mode }}</Description>
      <FieldError />
    </ComboBox>
    <Button class="w-fit" type="submit">Submit</Button>
    <p v-if="message" role="status" class="m-0! text-sm text-[color:var(--color-muted)]">{{ message }}</p>
  </Form>
</template>
