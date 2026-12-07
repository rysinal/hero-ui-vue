<script setup lang="ts">
import { Button, Input, Label, Sheet, TextField } from '@rysinal/heroui-vue'

const fields = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter your name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'Enter your email' },
  { name: 'bio', label: 'Bio', type: 'text', placeholder: 'Tell us about yourself' },
] as const
</script>

<template>
  <Sheet placement="right">
    <Sheet.Trigger><Button variant="secondary">Edit Profile</Button></Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="w-[400px]! max-w-[96vw]">
        <Sheet.Dialog>
          <Sheet.CloseTrigger />
          <Sheet.Header><Sheet.Heading>Edit Profile</Sheet.Heading></Sheet.Header>
          <Sheet.Body>
            <form class="flex flex-col gap-4" @submit.prevent>
              <TextField v-for="field in fields" :key="field.name" :name="field.name" class="w-full">
                <Label>{{ field.label }}</Label>
                <Input :type="field.type" :placeholder="field.placeholder" variant="secondary" />
              </TextField>
            </form>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close><Button variant="secondary">Cancel</Button></Sheet.Close>
            <Sheet.Close><Button variant="secondary">Save Changes</Button></Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
