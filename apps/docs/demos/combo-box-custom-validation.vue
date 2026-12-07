<script setup lang="ts">
import { Button, ComboBox, FieldError, Form, Input, Label, ListBox, type ComboBoxValidate } from '@rysinal/heroui-vue'
import { animals } from './combo-box-data'

const validate: ComboBoxValidate = ({ selectedKey }) => {
  if (selectedKey === null) return 'Please select an animal'
  return selectedKey === 'snake' ? 'Snakes are not allowed' : true
}

function submit() {
  window.alert('Form submitted successfully!')
}
</script>

<template>
  <Form class="flex w-64 flex-col gap-4" @submit.prevent="submit">
    <ComboBox class="w-full" name="animal" :validate="validate" is-required>
      <Label>Favorite Animal</Label>
      <ComboBox.InputGroup>
        <Input placeholder="Search animals..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Popover>
        <ListBox>
          <ListBox.Item v-for="animal in animals" :id="animal.id" :key="animal.id" :text-value="animal.name">
            {{ animal.name }}<ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </ComboBox.Popover>
      <FieldError />
    </ComboBox>
    <Button class="w-fit" type="submit">Submit</Button>
  </Form>
</template>
